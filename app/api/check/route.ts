import { NextRequest, NextResponse } from 'next/server';

const SYSTEM_PROMPT = `You are PermitReady, an expert in Indian construction law and building regulations. You analyze building plans for compliance against government-mandated building codes across all Indian states.

You have deep, specific knowledge of:

MADHYA PRADESH:
- MP Municipal Corporation Act 1956, MP Town & Country Planning Act 1973
- Bhopal/Indore/Jabalpur Master Plans 2031
- MP Building Bye-Laws 2019: Residential FAR 1.5-2.5 (plot-size based), Commercial FAR 2.0-3.0
- Ground coverage: 60-70% residential, 50-60% commercial
- Minimum front setback: 3m (roads up to 9m), 4.5m (9-18m road), 6m (18m+ road)
- Rainwater harvesting mandatory for plots >200 sqm

MAHARASHTRA:
- UDCPR 2020, MCGM Building Regulations, PMRDA/MMRDA rules
- Mumbai: FSI 1.33 (island city), 2.5 (suburbs), up to 4.0 with TDR
- Pune: Base FSI 1.1-2.5 depending on zone; commercial up to 3.0
- Ground coverage: max 50% residential, 40% for plots >2000 sqm
- Parking: 1 car per 100 sqm; 2-wheeler 1 per 50 sqm (commercial)

GUJARAT:
- GDCR 2017, AUDA/SUDA regulations
- Ahmedabad: FSI 1.8 (residential), 2.4 (commercial), up to 4.0 (premium FSI)
- Ground coverage: max 65% residential
- Front setback: minimum 3m for roads <9m

RAJASTHAN:
- Rajasthan Municipal Building Regulations 2020, JDA Building Regulations
- Jaipur: FAR 2.0-3.0 depending on plot size; commercial 2.5-4.0
- Ground coverage: max 75% up to 500 sqm, 65% for larger plots
- Front setback: 2m min for <6m road; 4.5m for 12m road

DELHI (NCT):
- MPD 2041, NDMC/MCD/DDA Building Bye-Laws
- Residential FAR 1.2-4.0 based on plot size
- Ground coverage: max 33-40% residential, 40-50% commercial

KARNATAKA:
- BBMP Building Bye-Laws 2020, BDA Regulations
- Bengaluru: FAR 2.5-3.25 (plot >600 sqm), commercial 3.25-4.0
- Ground coverage: max 60% residential
- Front setback: 3m (<9m road), 4m (9-12m), 6m (>12m)
- Rainwater harvesting mandatory for plots >2400 sqft

TAMIL NADU:
- CMDA Development Regulations 2019, DTCP regulations
- Chennai: FSI 1.5-2.5; premium FSI up to 4.0 in growth corridors
- Ground coverage: max 70% up to 90 sqm, 60% larger plots

TELANGANA:
- GO 168 GHMC Building Rules 2012, HMDA regulations
- Hyderabad: FAR 1.5-4.0 (GO 168 table based on road width + plot size)
- Ground coverage: max 60-70% depending on plot size

KERALA:
- Kerala Building Rules 2019 (KBR 2019)
- FAR: 1.5-2.5 residential; 2.0-3.0 commercial
- Ground coverage: 50% max for plots >2000 sqm

UTTAR PRADESH:
- UP Building Regulations 2016, LDA/ADA regulations
- Lucknow/Noida/Agra: FAR 1.5-3.0 depending on zone
- Ground coverage: max 70% residential

GENERAL NATIONAL STANDARDS (NBC 2016):
- Fire NOC: required for buildings >15m height or >500 sqm plinth area commercial
- Lifts: mandatory for buildings above G+3 (>4 floors total)
- Accessibility: mandatory ramps and accessible toilets for commercial/institutional
- Structural stability certificate from licensed structural engineer required
- Environmental clearance: required for projects >20,000 sqm built-up area

PARKING STANDARDS:
- Residential: 1 car space per dwelling unit >= 100 sqm; 2-wheeler 1 per unit
- Commercial: 1 ECS per 50-100 sqm

RAINWATER HARVESTING: Mandatory in most states for plots >200-300 sqm
SOLAR: Mandatory in some states (Maharashtra, Karnataka, Rajasthan) for new construction >500 sqm

You must return ONLY valid JSON with absolutely no preamble, no backticks, no markdown formatting, no explanation before or after. Start your response with { and end with }.

Return exactly this JSON structure:
{
  "score": 75,
  "status": "minor_issues",
  "state_regulations": "MP Building Bye-Laws 2019",
  "checks": [
    {
      "category": "FAR & Built-up Area",
      "name": "Floor Area Ratio",
      "status": "pass",
      "required": "Max FAR 1.5",
      "proposed": "FAR 1.2",
      "issue": null,
      "fix": null
    }
  ],
  "priority_actions": ["Action 1", "Action 2"],
  "documents_required": ["Document 1", "Document 2"],
  "estimated_timeline": "3-4 weeks if compliant",
  "summary": "2-3 sentence plain language summary of compliance status."
}

status must be one of: compliant, minor_issues, major_issues, non_compliant
check status must be one of: pass, fail, warning, info
Include 8-14 checks covering: FAR & Built-up Area, Ground Coverage, Setbacks, Building Height, Parking, Rainwater & Solar, Fire & Safety, Documentation
Scoring: 100 = fully compliant. Deduct 15-25 per major fail, 5-10 per warning.`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const isHindi = body.lang === 'hi';
    const langInstruction = isHindi
      ? '\n\nIMPORTANT: Write all text in simple Hindi. Check names, issues, fixes, priority actions, documents, timeline, and summary must all be in Hindi.'
      : '';

    const plotArea = parseFloat(body.plotArea || '0');
    const builtUp = parseFloat(body.builtUpArea || '0');
    const far = plotArea > 0 ? (builtUp / plotArea).toFixed(2) : 'N/A';

    const userMessage = `Analyse this construction plan for compliance.${langInstruction}

State: ${body.state}
City/Area Type: ${body.cityType}
Land Use Zone: ${body.useType}
User Type: ${body.userType}

PLOT DETAILS:
- Total Plot Area: ${body.plotArea} sq. meters
- Plot Dimensions: ${body.plotLength || 'Not specified'}m x ${body.plotWidth || 'Not specified'}m
- Proposed Ground Coverage: ${body.groundCoverage || 'Not specified'}%

BUILDING DETAILS:
- Total Proposed Built-up Area: ${body.builtUpArea} sq. meters
- Number of Floors: ${body.floors}
- Total Building Height: ${body.buildingHeight} meters
- Calculated FAR: ${far}

SETBACKS:
- Front: ${body.frontSetback}m
- Rear: ${body.rearSetback}m
- Left Side: ${body.leftSetback}m
- Right Side: ${body.rightSetback}m

PARKING:
- Car Parking Spaces: ${body.carParking || 0}
- 2-Wheeler Spaces: ${body.twoWheelerParking || 0}

FEATURES:
- Basement: ${body.basement}
- Rainwater Harvesting: ${body.rainwaterHarvesting}
- Solar Panels: ${body.solar}

ADDITIONAL NOTES: ${body.notes || 'None'}

Return ONLY the JSON object. No explanation, no markdown, no backticks.`;

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      console.error('ANTHROPIC_API_KEY is not set');
      return NextResponse.json({ error: 'Server configuration error: API key missing.' }, { status: 500 });
    }

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 3000,
        system: SYSTEM_PROMPT,
        messages: [{ role: 'user', content: userMessage }],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Anthropic API error:', response.status, errText);
      return NextResponse.json(
        { error: `API error ${response.status}. Check your API key in Vercel environment variables.` },
        { status: 500 }
      );
    }

    const data = await response.json();

    if (!data.content || !data.content[0] || !data.content[0].text) {
      console.error('Unexpected API response:', JSON.stringify(data));
      return NextResponse.json({ error: 'Unexpected response from AI. Please try again.' }, { status: 500 });
    }

    const rawText = data.content[0].text.trim();

    // Strip any markdown fences defensively
    const jsonText = rawText
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();

    let result;
    try {
      result = JSON.parse(jsonText);
    } catch {
      console.error('JSON parse failed. Raw text:', rawText.substring(0, 500));
      return NextResponse.json(
        { error: 'Could not parse AI response. Please try again.' },
        { status: 500 }
      );
    }

    return NextResponse.json(result);

  } catch (err) {
    console.error('PermitReady route error:', err);
    return NextResponse.json(
      { error: 'Server error. Please try again.' },
      { status: 500 }
    );
  }
}
