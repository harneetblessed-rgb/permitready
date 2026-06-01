'use client';

import { useState } from 'react';
import { t, Lang } from './translations';

const STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat',
  'Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh',
  'Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab',
  'Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh',
  'Uttarakhand','West Bengal','Delhi (NCT)','Chandigarh (UT)','Puducherry (UT)',
];

interface FormData {
  userType: string; state: string; cityType: string; useType: string;
  plotArea: string; plotLength: string; plotWidth: string;
  builtUpArea: string; floors: string; buildingHeight: string; groundCoverage: string;
  frontSetback: string; rearSetback: string; leftSetback: string; rightSetback: string;
  carParking: string; twoWheelerParking: string;
  basement: string; rainwaterHarvesting: string; solar: string; notes: string;
}

interface Check {
  category: string; name: string; status: 'pass' | 'fail' | 'warning' | 'info';
  required: string; proposed: string; issue: string | null; fix: string | null;
}

interface ComplianceResult {
  score: number; status: 'compliant' | 'minor_issues' | 'major_issues' | 'non_compliant';
  state_regulations: string; checks: Check[];
  priority_actions: string[]; documents_required: string[];
  estimated_timeline: string; summary: string;
}

const defaultForm: FormData = {
  userType: '', state: '', cityType: '', useType: '',
  plotArea: '', plotLength: '', plotWidth: '',
  builtUpArea: '', floors: '', buildingHeight: '', groundCoverage: '',
  frontSetback: '', rearSetback: '', leftSetback: '', rightSetback: '',
  carParking: '', twoWheelerParking: '',
  basement: 'no', rainwaterHarvesting: 'no', solar: 'no', notes: '',
};

// ── Validation ──────────────────────────────────────────────────────────────

type Errors = Partial<Record<keyof FormData, string>>;

const errMsg = {
  en: {
    required: 'This field is required',
    selectRequired: 'Please select an option',
    mustBePositive: 'Must be greater than 0',
    setbackNegative: 'Cannot be negative (use 0 if no setback)',
    maxCoverage: 'Ground coverage cannot exceed 100%',
    minCoverage: 'Ground coverage must be at least 1%',
    maxFloors: 'Cannot exceed 100 floors',
    maxHeight: 'Building height cannot exceed 500 meters',
    maxPlot: 'Plot area seems too large (max 1,00,000 sqm). Please recheck.',
    builtExceedsPlot: 'Built-up area cannot be more than 10× the plot area. Please recheck.',
    lengthWidthMismatch: 'Length × Width does not match plot area (allow 5% tolerance). Please recheck.',
    heightFloorMismatch: 'Height is too low for the number of floors — minimum ~2.5m per floor.',
    setbackTooLarge: 'Setback value seems too large (max 50m). Please recheck.',
    parkingNegative: 'Parking spaces cannot be negative',
    parkingTooMany: 'Value seems unusually high. Please recheck.',
    integerRequired: 'Must be a whole number (e.g. 1, 2, 3)',
  },
  hi: {
    required: 'यह फ़ील्ड आवश्यक है',
    selectRequired: 'कृपया एक विकल्प चुनें',
    mustBePositive: '0 से अधिक होना चाहिए',
    setbackNegative: 'नकारात्मक नहीं हो सकता (सेटबैक न हो तो 0 लिखें)',
    maxCoverage: 'भूमि आच्छादन 100% से अधिक नहीं हो सकता',
    minCoverage: 'भूमि आच्छादन कम से कम 1% होना चाहिए',
    maxFloors: '100 मंजिल से अधिक नहीं हो सकता',
    maxHeight: 'भवन ऊंचाई 500 मी. से अधिक नहीं हो सकती',
    maxPlot: 'प्लॉट क्षेत्र बहुत अधिक लग रहा है (अधिकतम 1,00,000 वर्ग मी.)। कृपया जांचें।',
    builtExceedsPlot: 'निर्मित क्षेत्र, प्लॉट क्षेत्र के 10 गुना से अधिक नहीं हो सकता। कृपया जांचें।',
    lengthWidthMismatch: 'लंबाई × चौड़ाई, प्लॉट क्षेत्र से मेल नहीं खाती (5% अंतर स्वीकार्य)। कृपया जांचें।',
    heightFloorMismatch: 'मंजिलों की संख्या के लिए ऊंचाई बहुत कम है — प्रति मंजिल न्यूनतम ~2.5 मी.।',
    setbackTooLarge: 'सेटबैक बहुत अधिक लग रहा है (अधिकतम 50 मी.)। कृपया जांचें।',
    parkingNegative: 'पार्किंग स्थान नकारात्मक नहीं हो सकते',
    parkingTooMany: 'मान असामान्य रूप से अधिक लग रहा है। कृपया जांचें।',
    integerRequired: 'पूर्ण संख्या होनी चाहिए (जैसे 1, 2, 3)',
  },
};

function validateForm(form: FormData, lang: Lang): Errors {
  const e = errMsg[lang];
  const errors: Errors = {};
  const n = (v: string) => parseFloat(v);
  const empty = (v: string) => !v || v.trim() === '';

  if (empty(form.userType)) errors.userType = e.selectRequired;
  if (empty(form.state))    errors.state    = e.selectRequired;
  if (empty(form.cityType)) errors.cityType = e.selectRequired;
  if (empty(form.useType))  errors.useType  = e.selectRequired;

  if (empty(form.plotArea))           errors.plotArea = e.required;
  else if (n(form.plotArea) <= 0)     errors.plotArea = e.mustBePositive;
  else if (n(form.plotArea) > 100000) errors.plotArea = e.maxPlot;

  if (!empty(form.plotLength) && n(form.plotLength) <= 0) errors.plotLength = e.mustBePositive;
  if (!empty(form.plotWidth)  && n(form.plotWidth)  <= 0) errors.plotWidth  = e.mustBePositive;

  if (!empty(form.plotLength) && !empty(form.plotWidth) && !empty(form.plotArea)) {
    const computed = n(form.plotLength) * n(form.plotWidth);
    const area = n(form.plotArea);
    if (area > 0 && Math.abs(computed - area) / area > 0.05) {
      errors.plotLength = e.lengthWidthMismatch;
    }
  }

  if (empty(form.builtUpArea))            errors.builtUpArea = e.required;
  else if (n(form.builtUpArea) <= 0)      errors.builtUpArea = e.mustBePositive;
  else if (!empty(form.plotArea) && n(form.builtUpArea) > n(form.plotArea) * 10)
    errors.builtUpArea = e.builtExceedsPlot;

  if (empty(form.floors))                          errors.floors = e.required;
  else if (n(form.floors) <= 0)                    errors.floors = e.mustBePositive;
  else if (n(form.floors) > 100)                   errors.floors = e.maxFloors;
  else if (!Number.isInteger(n(form.floors)))      errors.floors = e.integerRequired;

  if (empty(form.buildingHeight))          errors.buildingHeight = e.required;
  else if (n(form.buildingHeight) <= 0)    errors.buildingHeight = e.mustBePositive;
  else if (n(form.buildingHeight) > 500)   errors.buildingHeight = e.maxHeight;
  else if (!empty(form.floors) && n(form.buildingHeight) < n(form.floors) * 2.5)
    errors.buildingHeight = e.heightFloorMismatch;

  if (!empty(form.groundCoverage)) {
    if (n(form.groundCoverage) <= 0)      errors.groundCoverage = e.minCoverage;
    else if (n(form.groundCoverage) > 100) errors.groundCoverage = e.maxCoverage;
  }

  const setbacks: Array<keyof FormData> = ['frontSetback','rearSetback','leftSetback','rightSetback'];
  for (const key of setbacks) {
    const val = form[key] as string;
    if (empty(val))       errors[key] = e.required;
    else if (n(val) < 0)  errors[key] = e.setbackNegative;
    else if (n(val) > 50) errors[key] = e.setbackTooLarge;
  }

  if (!empty(form.carParking)) {
    if (n(form.carParking) < 0)      errors.carParking = e.parkingNegative;
    else if (n(form.carParking) > 5000) errors.carParking = e.parkingTooMany;
  }
  if (!empty(form.twoWheelerParking)) {
    if (n(form.twoWheelerParking) < 0)        errors.twoWheelerParking = e.parkingNegative;
    else if (n(form.twoWheelerParking) > 10000) errors.twoWheelerParking = e.parkingTooMany;
  }

  return errors;
}

// ── UI helpers ───────────────────────────────────────────────────────────────

function Field({ label, required, children, hint, error }: {
  label: string; required?: boolean; children: React.ReactNode; hint?: string; error?: string;
}) {
  return (
    <div>
      <label style={{ display: 'block', fontWeight: 500, fontSize: 14, color: 'var(--text)', marginBottom: 6 }}>
        {label} {required && <span style={{ color: 'var(--danger)' }}>*</span>}
      </label>
      {children}
      {error ? (
        <p style={{ fontSize: 12, color: 'var(--danger)', marginTop: 5, display: 'flex', alignItems: 'flex-start', gap: 4 }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ flexShrink: 0, marginTop: 1 }}>
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          {error}
        </p>
      ) : hint ? (
        <p style={{ fontSize: 12, color: 'var(--text-light)', marginTop: 4 }}>{hint}</p>
      ) : null}
    </div>
  );
}

function SectionHeading({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div style={{ marginBottom: 20, paddingBottom: 12, borderBottom: '1.5px solid var(--border)' }}>
      <h3 style={{ fontFamily: 'Syne', fontWeight: 600, fontSize: 17, color: 'var(--navy)' }}>{children}</h3>
      {sub && <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 3 }}>{sub}</p>}
    </div>
  );
}

// ── Header ───────────────────────────────────────────────────────────────────

function LangToggle({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <button onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
      style={{ background: 'rgba(255,255,255,.12)', border: '1px solid rgba(255,255,255,.25)', color: 'white', borderRadius: 8, padding: '6px 14px', fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
      {lang === 'en' ? '🇮🇳 हिंदी' : '🇬🇧 English'}
    </button>
  );
}

function Header({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const tx = t[lang];
  return (
    <header style={{ background: 'var(--navy)', padding: '0 24px', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 12px rgba(0,0,0,.2)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, background: 'var(--saffron)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"/></svg>
          </div>
          <span style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 20, color: 'white', letterSpacing: '-.02em' }}>
            Permit<span style={{ color: 'var(--saffron)' }}>Ready</span>
          </span>
        </div>
        <nav style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <LangToggle lang={lang} setLang={setLang} />
          <a href="#how-it-works" style={{ color: 'rgba(255,255,255,.7)', fontSize: 14, textDecoration: 'none', padding: '6px 12px', borderRadius: 6 }}>{tx.navHowItWorks}</a>
          <a href="#checker" style={{ background: 'var(--saffron)', color: 'white', fontSize: 14, fontWeight: 600, textDecoration: 'none', padding: '8px 18px', borderRadius: 8 }}>{tx.navCheckPlan}</a>
        </nav>
      </div>
    </header>
  );
}

// ── Hero ─────────────────────────────────────────────────────────────────────

function Hero({ onStart, lang }: { onStart: () => void; lang: Lang }) {
  const tx = t[lang];
  return (
    <section style={{ background: 'var(--navy)', padding: '80px 24px 100px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(ellipse at 70% 50%, rgba(37,99,235,.18) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(232,98,10,.12) 0%, transparent 50%)' }} />
      <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center', position: 'relative' }}>
        <span className="badge" style={{ background: 'rgba(248,159,11,.18)', color: 'var(--gold)', marginBottom: 20, display: 'inline-flex' }}>{tx.heroBadge}</span>
        <h1 style={{ fontFamily: 'Syne', fontSize: 'clamp(32px, 6vw, 62px)', fontWeight: 800, color: 'white', lineHeight: 1.15, marginBottom: 24, letterSpacing: '-.02em' }}>
          {tx.heroTitle1}<br /><span style={{ color: 'var(--saffron)' }}>{tx.heroTitle2}</span>
        </h1>
        <p style={{ fontSize: 18, color: 'rgba(255,255,255,.72)', maxWidth: 560, margin: '0 auto 40px', lineHeight: 1.65 }}>{tx.heroSubtitle}</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn-primary" onClick={onStart} style={{ fontSize: 16, padding: '15px 36px' }}>{tx.heroCta}</button>
          <a href="#how-it-works" style={{ color: 'rgba(255,255,255,.75)', fontSize: 15, display: 'flex', alignItems: 'center', gap: 6, textDecoration: 'none', padding: '15px 20px', fontWeight: 500 }}>{tx.heroHowLink}</a>
        </div>
        <div style={{ display: 'flex', gap: 32, justifyContent: 'center', marginTop: 56, flexWrap: 'wrap' }}>
          {[[tx.stat1Title, tx.stat1Sub],[tx.stat2Title, tx.stat2Sub],[tx.stat3Title, tx.stat3Sub]].map(([title, sub]) => (
            <div key={title} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 22, color: 'white' }}>{title}</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,.5)', marginTop: 2 }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── How it works ─────────────────────────────────────────────────────────────

function HowItWorks({ lang }: { lang: Lang }) {
  const tx = t[lang];
  const steps = [
    { icon: '📋', title: tx.step1Title, desc: tx.step1Desc },
    { icon: '🤖', title: tx.step2Title, desc: tx.step2Desc },
    { icon: '📊', title: tx.step3Title, desc: tx.step3Desc },
  ];
  return (
    <section id="how-it-works" style={{ padding: '80px 24px', background: 'var(--surface)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <h2 style={{ fontFamily: 'Syne', fontSize: 36, fontWeight: 700, color: 'var(--navy)', marginBottom: 12 }}>{tx.howTitle}</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: 16, maxWidth: 480, margin: '0 auto' }}>{tx.howSubtitle}</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
          {steps.map((s, i) => (
            <div key={i} style={{ background: 'var(--bg)', borderRadius: 16, padding: '32px 28px', border: '1px solid var(--border)', position: 'relative' }}>
              <div style={{ width: 52, height: 52, background: 'var(--navy)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, marginBottom: 20 }}>{s.icon}</div>
              <div style={{ position: 'absolute', top: 28, right: 28, fontFamily: 'Syne', fontWeight: 800, fontSize: 48, color: 'var(--border)', lineHeight: 1 }}>{i + 1}</div>
              <h3 style={{ fontFamily: 'Syne', fontWeight: 600, fontSize: 18, marginBottom: 10, color: 'var(--navy)' }}>{s.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.65 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Check Form ────────────────────────────────────────────────────────────────

function CheckForm({ onSubmit, loading, lang }: { onSubmit: (d: FormData) => void; loading: boolean; lang: Lang }) {
  const [form, setForm] = useState<FormData>(defaultForm);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const tx = t[lang];

  const set = (k: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const newForm = { ...form, [k]: e.target.value };
    setForm(newForm);
    setTouched(prev => ({ ...prev, [k]: true }));
    const newErrors = validateForm(newForm, lang);
    setErrors(prev => ({ ...prev, [k]: newErrors[k] }));
  };

  const getError = (k: keyof FormData): string | undefined =>
    (submitAttempted || touched[k]) ? errors[k] : undefined;

  const borderStyle = (k: keyof FormData): React.CSSProperties => getError(k)
    ? { borderColor: 'var(--danger)', boxShadow: '0 0 0 3px rgba(220,38,38,.1)' }
    : {};

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);
    const allErrors = validateForm(form, lang);
    setErrors(allErrors);
    if (Object.keys(allErrors).length > 0) {
      const firstKey = Object.keys(allErrors)[0];
      document.querySelector(`[data-field="${firstKey}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    onSubmit(form);
  };

  const errorCount = submitAttempted ? Object.keys(validateForm(form, lang)).length : 0;
  const card: React.CSSProperties = { background: 'var(--surface)', borderRadius: 16, padding: '28px 28px', border: '1px solid var(--border)', boxShadow: 'var(--shadow)', marginBottom: 20 };
  const grid: React.CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 };

  return (
    <section id="checker" style={{ padding: '64px 24px 80px', background: 'var(--bg)' }}>
      <div className="container-sm">
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <h2 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 32, color: 'var(--navy)', marginBottom: 10 }}>{tx.formTitle}</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: 15 }}>{tx.formSubtitle}</p>
        </div>

        {submitAttempted && errorCount > 0 && (
          <div style={{ background: '#FEF2F2', border: '1px solid #FCA5A5', borderRadius: 12, padding: '14px 18px', marginBottom: 20, display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2" style={{ flexShrink: 0, marginTop: 1 }}>
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <div>
              <p style={{ fontSize: 14, fontWeight: 600, color: '#DC2626', marginBottom: 2 }}>
                {lang === 'en'
                  ? `Please fix ${errorCount} error${errorCount > 1 ? 's' : ''} before submitting`
                  : `जमा करने से पहले ${errorCount} त्रुटि${errorCount > 1 ? 'याँ' : ''} ठीक करें`}
              </p>
              <p style={{ fontSize: 12, color: '#991B1B' }}>
                {lang === 'en' ? 'Scroll down — fields with errors are highlighted in red.' : 'नीचे स्क्रॉल करें — त्रुटि वाले फ़ील्ड लाल रंग में दिखेंगे।'}
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>

          {/* Section 1 */}
          <div style={card}>
            <SectionHeading sub={tx.sec1Sub}>{tx.sec1Title}</SectionHeading>
            <div style={grid}>
              <Field label={tx.userTypeLabel} required error={getError('userType')}>
                <div data-field="userType">
                  <select value={form.userType} onChange={set('userType')} style={borderStyle('userType')}>
                    <option value="">{tx.userTypePlaceholder}</option>
                    <option value="Property Owner">{tx.userTypeOwner}</option>
                    <option value="Architect / Engineer">{tx.userTypeArchitect}</option>
                    <option value="Contractor / Builder">{tx.userTypeContractor}</option>
                    <option value="Government / Institution">{tx.userTypeGovt}</option>
                  </select>
                </div>
              </Field>
              <Field label={tx.stateLabel} required error={getError('state')}>
                <div data-field="state">
                  <select value={form.state} onChange={set('state')} style={borderStyle('state')}>
                    <option value="">{tx.statePlaceholder}</option>
                    {STATES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </Field>
              <Field label={tx.cityTypeLabel} required error={getError('cityType')}>
                <div data-field="cityType">
                  <select value={form.cityType} onChange={set('cityType')} style={borderStyle('cityType')}>
                    <option value="">{tx.cityTypePlaceholder}</option>
                    <option value="Metropolitan / Tier-1 City">{tx.cityMetro}</option>
                    <option value="Tier-2 / Tier-3 City">{tx.cityTier2}</option>
                    <option value="Municipal Area">{tx.cityMunicipal}</option>
                    <option value="Nagar Panchayat">{tx.cityNagar}</option>
                    <option value="Gram Panchayat / Village">{tx.cityGram}</option>
                  </select>
                </div>
              </Field>
              <Field label={tx.useTypeLabel} required error={getError('useType')}>
                <div data-field="useType">
                  <select value={form.useType} onChange={set('useType')} style={borderStyle('useType')}>
                    <option value="">{tx.useTypePlaceholder}</option>
                    <option value="Residential Low Density">{tx.useLowRes}</option>
                    <option value="Residential High Density">{tx.useHighRes}</option>
                    <option value="Commercial">{tx.useCommercial}</option>
                    <option value="Mixed Use">{tx.useMixed}</option>
                    <option value="Industrial">{tx.useIndustrial}</option>
                    <option value="Institutional">{tx.useInstitutional}</option>
                  </select>
                </div>
              </Field>
            </div>
          </div>

          {/* Section 2 */}
          <div style={card}>
            <SectionHeading sub={tx.sec2Sub}>{tx.sec2Title}</SectionHeading>
            <div style={grid}>
              <Field label={tx.plotAreaLabel} required hint={getError('plotArea') ? undefined : tx.plotAreaHint} error={getError('plotArea')}>
                <div data-field="plotArea"><input type="number" placeholder={tx.plotAreaPlaceholder} value={form.plotArea} onChange={set('plotArea')} min="1" style={borderStyle('plotArea')} /></div>
              </Field>
              <Field label={tx.plotLengthLabel} hint={lang === 'en' ? 'Optional — used to verify plot area' : 'वैकल्पिक — प्लॉट क्षेत्र सत्यापन हेतु'} error={getError('plotLength')}>
                <div data-field="plotLength"><input type="number" placeholder={tx.plotLengthPlaceholder} value={form.plotLength} onChange={set('plotLength')} style={borderStyle('plotLength')} /></div>
              </Field>
              <Field label={tx.plotWidthLabel} hint={lang === 'en' ? 'Optional — used to verify plot area' : 'वैकल्पिक — प्लॉट क्षेत्र सत्यापन हेतु'} error={getError('plotWidth')}>
                <div data-field="plotWidth"><input type="number" placeholder={tx.plotWidthPlaceholder} value={form.plotWidth} onChange={set('plotWidth')} style={borderStyle('plotWidth')} /></div>
              </Field>
              <Field label={tx.builtUpLabel} required hint={getError('builtUpArea') ? undefined : tx.builtUpHint} error={getError('builtUpArea')}>
                <div data-field="builtUpArea"><input type="number" placeholder={tx.builtUpPlaceholder} value={form.builtUpArea} onChange={set('builtUpArea')} min="1" style={borderStyle('builtUpArea')} /></div>
              </Field>
              <Field label={tx.floorsLabel} required hint={getError('floors') ? undefined : tx.floorsHint} error={getError('floors')}>
                <div data-field="floors"><input type="number" placeholder={tx.floorsPlaceholder} value={form.floors} onChange={set('floors')} min="1" style={borderStyle('floors')} /></div>
              </Field>
              <Field label={tx.heightLabel} required error={getError('buildingHeight')}>
                <div data-field="buildingHeight"><input type="number" placeholder={tx.heightPlaceholder} value={form.buildingHeight} onChange={set('buildingHeight')} min="1" style={borderStyle('buildingHeight')} /></div>
              </Field>
              <Field label={tx.coverageLabel} hint={getError('groundCoverage') ? undefined : tx.coverageHint} error={getError('groundCoverage')}>
                <div data-field="groundCoverage"><input type="number" placeholder={tx.coveragePlaceholder} value={form.groundCoverage} onChange={set('groundCoverage')} min="1" max="100" style={borderStyle('groundCoverage')} /></div>
              </Field>
            </div>
          </div>

          {/* Section 3 */}
          <div style={card}>
            <SectionHeading sub={tx.sec3Sub}>{tx.sec3Title}</SectionHeading>
            <div style={grid}>
              <Field label={tx.frontSetbackLabel} required hint={getError('frontSetback') ? undefined : tx.frontSetbackHint} error={getError('frontSetback')}>
                <div data-field="frontSetback"><input type="number" placeholder={tx.setbackPlaceholder} value={form.frontSetback} onChange={set('frontSetback')} min="0" step="0.1" style={borderStyle('frontSetback')} /></div>
              </Field>
              <Field label={tx.rearSetbackLabel} required error={getError('rearSetback')}>
                <div data-field="rearSetback"><input type="number" placeholder={tx.setbackPlaceholder} value={form.rearSetback} onChange={set('rearSetback')} min="0" step="0.1" style={borderStyle('rearSetback')} /></div>
              </Field>
              <Field label={tx.leftSetbackLabel} required error={getError('leftSetback')}>
                <div data-field="leftSetback"><input type="number" placeholder={tx.setbackPlaceholder} value={form.leftSetback} onChange={set('leftSetback')} min="0" step="0.1" style={borderStyle('leftSetback')} /></div>
              </Field>
              <Field label={tx.rightSetbackLabel} required error={getError('rightSetback')}>
                <div data-field="rightSetback"><input type="number" placeholder={tx.setbackPlaceholder} value={form.rightSetback} onChange={set('rightSetback')} min="0" step="0.1" style={borderStyle('rightSetback')} /></div>
              </Field>
            </div>
          </div>

          {/* Section 4 */}
          <div style={card}>
            <SectionHeading sub={tx.sec4Sub}>{tx.sec4Title}</SectionHeading>
            <div style={grid}>
              <Field label={tx.carParkingLabel} error={getError('carParking')}>
                <div data-field="carParking"><input type="number" placeholder={tx.carParkingPlaceholder} value={form.carParking} onChange={set('carParking')} min="0" style={borderStyle('carParking')} /></div>
              </Field>
              <Field label={tx.twoWheelerLabel} error={getError('twoWheelerParking')}>
                <div data-field="twoWheelerParking"><input type="number" placeholder={tx.twoWheelerPlaceholder} value={form.twoWheelerParking} onChange={set('twoWheelerParking')} min="0" style={borderStyle('twoWheelerParking')} /></div>
              </Field>
              <Field label={tx.basementLabel}>
                <select value={form.basement} onChange={set('basement')}>
                  <option value="no">{tx.basementNo}</option>
                  <option value="yes">{tx.basementYes}</option>
                </select>
              </Field>
              <Field label={tx.rainwaterLabel}>
                <select value={form.rainwaterHarvesting} onChange={set('rainwaterHarvesting')}>
                  <option value="no">{tx.rainwaterNo}</option>
                  <option value="yes">{tx.rainwaterYes}</option>
                </select>
              </Field>
              <Field label={tx.solarLabel}>
                <select value={form.solar} onChange={set('solar')}>
                  <option value="no">{tx.solarNo}</option>
                  <option value="yes">{tx.solarYes}</option>
                </select>
              </Field>
            </div>
            <div style={{ marginTop: 16 }}>
              <Field label={tx.notesLabel} hint={tx.notesHint}>
                <textarea rows={3} placeholder={tx.notesPlaceholder} value={form.notes} onChange={set('notes')} style={{ resize: 'vertical' }} />
              </Field>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            {submitAttempted && errorCount > 0 && (
              <p style={{ fontSize: 13, color: 'var(--danger)', fontWeight: 500 }}>
                {lang === 'en' ? `↑ Fix ${errorCount} error${errorCount > 1 ? 's' : ''} above first` : `↑ पहले ऊपर की ${errorCount} त्रुटि ठीक करें`}
              </p>
            )}
            <button type="submit" className="btn-primary" disabled={loading}
              style={{ fontSize: 16, padding: '16px 48px', opacity: loading ? .7 : 1, cursor: loading ? 'not-allowed' : 'pointer', minWidth: 240 }}>
              {loading ? tx.loadingBtn : tx.submitBtn}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

// ── Results ───────────────────────────────────────────────────────────────────

function ScoreRing({ score }: { score: number }) {
  const r = 54, circ = 2 * Math.PI * r;
  const color = score >= 80 ? '#16A34A' : score >= 60 ? '#D97706' : '#DC2626';
  return (
    <svg width="140" height="140" viewBox="0 0 140 140">
      <circle cx="70" cy="70" r={r} fill="none" stroke="#E5E2D9" strokeWidth="10" />
      <circle cx="70" cy="70" r={r} fill="none" stroke={color} strokeWidth="10"
        strokeDasharray={circ} strokeDashoffset={circ * (1 - score / 100)} strokeLinecap="round"
        transform="rotate(-90 70 70)" style={{ transition: 'stroke-dashoffset .8s ease' }} />
      <text x="70" y="66" textAnchor="middle" fontFamily="Syne" fontWeight="800" fontSize="30" fill={color}>{score}</text>
      <text x="70" y="84" textAnchor="middle" fontFamily="DM Sans" fontSize="12" fill="#6B7280">/ 100</text>
    </svg>
  );
}

const CHECK_COLORS = {
  pass:    { bg: '#F0FDF4', border: '#86EFAC', icon: '✓', color: '#16A34A' },
  fail:    { bg: '#FEF2F2', border: '#FCA5A5', icon: '✗', color: '#DC2626' },
  warning: { bg: '#FFFBEB', border: '#FCD34D', icon: '!', color: '#D97706' },
  info:    { bg: '#EFF6FF', border: '#93C5FD', icon: 'i', color: '#2563EB' },
};

function Results({ result, onReset, lang }: { result: ComplianceResult; onReset: () => void; lang: Lang }) {
  const tx = t[lang];
  const STATUS_MAP = {
    compliant:     { label: tx.statusCompliant, bg: '#F0FDF4', color: '#16A34A', border: '#86EFAC' },
    minor_issues:  { label: tx.statusMinor,     bg: '#FFFBEB', color: '#D97706', border: '#FCD34D' },
    major_issues:  { label: tx.statusMajor,     bg: '#FEF2F2', color: '#DC2626', border: '#FCA5A5' },
    non_compliant: { label: tx.statusNon,       bg: '#FEF2F2', color: '#DC2626', border: '#FCA5A5' },
  };
  const st = STATUS_MAP[result.status];
  const byCategory = result.checks.reduce((acc, c) => { acc[c.category] = acc[c.category] || []; acc[c.category].push(c); return acc; }, {} as Record<string, Check[]>);
  const passed   = result.checks.filter(c => c.status === 'pass').length;
  const failed   = result.checks.filter(c => c.status === 'fail').length;
  const warnings = result.checks.filter(c => c.status === 'warning').length;

  return (
    <section style={{ padding: '48px 24px 80px', background: 'var(--bg)' }}>
      <div className="container-sm">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h2 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 28, color: 'var(--navy)', marginBottom: 4 }}>{tx.resultsTitle}</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>{result.state_regulations}</p>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }} className="no-print">
            <button className="btn-secondary" onClick={() => window.print()} style={{ padding: '10px 20px', fontSize: 14 }}>{tx.printBtn}</button>
            <button className="btn-primary" onClick={onReset} style={{ padding: '10px 20px', fontSize: 14 }}>{tx.checkAnotherBtn}</button>
          </div>
        </div>

        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: '28px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 28, flexWrap: 'wrap' }}>
          <ScoreRing score={result.score} />
          <div style={{ flex: 1 }}>
            <span className="badge" style={{ background: st.bg, color: st.color, border: `1px solid ${st.border}`, marginBottom: 10 }}>{st.label}</span>
            <p style={{ color: 'var(--text)', fontSize: 15, lineHeight: 1.65, marginBottom: 16 }}>{result.summary}</p>
            <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 14, color: 'var(--success)', fontWeight: 600 }}>✓ {passed} {tx.passedLabel}</span>
              {failed > 0 && <span style={{ fontSize: 14, color: 'var(--danger)', fontWeight: 600 }}>✗ {failed} {tx.failedLabel}</span>}
              {warnings > 0 && <span style={{ fontSize: 14, color: 'var(--warning)', fontWeight: 600 }}>⚠ {warnings} {tx.warningsLabel}</span>}
              <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>⏱ {tx.estimatedLabel} {result.estimated_timeline}</span>
            </div>
          </div>
        </div>

        {result.priority_actions.length > 0 && (
          <div style={{ background: '#FFF7ED', border: '1px solid #FED7AA', borderRadius: 16, padding: '24px 28px', marginBottom: 20 }}>
            <h3 style={{ fontFamily: 'Syne', fontWeight: 600, fontSize: 16, color: '#9A3412', marginBottom: 14 }}>{tx.priorityTitle}</h3>
            <ol style={{ paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {result.priority_actions.map((a, i) => <li key={i} style={{ color: '#7C2D12', fontSize: 14, lineHeight: 1.55 }}>{a}</li>)}
            </ol>
          </div>
        )}

        {Object.entries(byCategory).map(([cat, checks]) => (
          <div key={cat} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: '24px 28px', marginBottom: 16 }}>
            <h3 style={{ fontFamily: 'Syne', fontWeight: 600, fontSize: 16, color: 'var(--navy)', marginBottom: 14 }}>{cat}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {checks.map((c, i) => {
                const cs = CHECK_COLORS[c.status];
                return (
                  <div key={i} style={{ background: cs.bg, border: `1px solid ${cs.border}`, borderRadius: 10, padding: '14px 16px', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <span style={{ background: cs.color, color: 'white', width: 22, height: 22, borderRadius: 99, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>{cs.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--text)', marginBottom: 4 }}>{c.name}</div>
                      <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: c.issue ? 6 : 0 }}>
                        {tx.required}: <strong>{c.required}</strong> &nbsp;|&nbsp; {tx.proposed}: <strong>{c.proposed}</strong>
                      </div>
                      {c.issue && <div style={{ fontSize: 13, color: cs.color, fontWeight: 500 }}>{c.issue}</div>}
                      {c.fix && <div style={{ fontSize: 13, color: 'var(--text)', marginTop: 4, padding: '6px 10px', background: 'rgba(255,255,255,.7)', borderRadius: 6 }}>💡 {c.fix}</div>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {result.documents_required.length > 0 && (
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: '24px 28px', marginBottom: 16 }}>
            <h3 style={{ fontFamily: 'Syne', fontWeight: 600, fontSize: 16, color: 'var(--navy)', marginBottom: 14 }}>{tx.docsTitle}</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 8 }}>
              {result.documents_required.map((d, i) => (
                <div key={i} style={{ background: '#F8F7F4', border: '1px solid var(--border)', borderRadius: 8, padding: '10px 14px', fontSize: 14, color: 'var(--text)' }}>📄 {d}</div>
              ))}
            </div>
          </div>
        )}

        <div style={{ background: '#F1F5F9', border: '1px solid #CBD5E1', borderRadius: 12, padding: '16px 20px', fontSize: 13, color: '#475569', marginTop: 8 }}>
          <strong>Disclaimer:</strong> {tx.disclaimer}
        </div>
      </div>
    </section>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────

export default function Home() {
  const [lang, setLang] = useState<Lang>('en');
  const [view, setView] = useState<'landing' | 'form' | 'results'>('landing');
  const [result, setResult] = useState<ComplianceResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const tx = t[lang];

  const handleStart = () => {
    setView('form');
    setTimeout(() => document.getElementById('checker')?.scrollIntoView({ behavior: 'smooth' }), 100);
  };

  const handleSubmit = async (data: FormData) => {
    setLoading(true);
    setApiError(null);
    try {
      const res = await fetch('/api/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, lang }),
      });
      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.error || 'Failed to analyse. Please try again.');
      }
      setResult(await res.json());
      setView('results');
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
    } catch (e: unknown) {
      setApiError(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header lang={lang} setLang={setLang} />
      {view === 'landing' && (
        <>
          <Hero onStart={handleStart} lang={lang} />
          <HowItWorks lang={lang} />
          <div style={{ background: 'var(--navy)', padding: '64px 24px', textAlign: 'center' }}>
            <h2 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 32, color: 'white', marginBottom: 14 }}>{tx.ctaTitle}</h2>
            <p style={{ color: 'rgba(255,255,255,.65)', marginBottom: 28, fontSize: 16 }}>{tx.ctaSubtitle}</p>
            <button className="btn-primary" onClick={handleStart} style={{ fontSize: 16, padding: '15px 40px' }}>{tx.ctaBtn}</button>
          </div>
        </>
      )}
      {view === 'form' && (
        <>
          {apiError && (
            <div style={{ background: '#FEF2F2', border: '1px solid #FCA5A5', color: '#DC2626', padding: '14px 24px', textAlign: 'center', fontSize: 14 }}>
              ⚠️ {apiError}
            </div>
          )}
          <CheckForm onSubmit={handleSubmit} loading={loading} lang={lang} />
        </>
      )}
      {view === 'results' && result && (
        <Results result={result} onReset={() => { setView('landing'); window.scrollTo({ top: 0 }); }} lang={lang} />
      )}
    </>
  );
}
