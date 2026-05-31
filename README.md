# PermitReady — AI Construction Compliance Checker

AI-powered tool to check construction plans against building codes across all major Indian states.

## Features
- All 30+ Indian states and UTs supported
- Deep regulatory knowledge: FAR/FSI, setbacks, ground coverage, parking, fire safety
- Instant compliance score + pass/fail breakdown
- Priority action list + documents required
- Print / Download PDF built in
- Mobile friendly

## Deploy in 10 Minutes

### Step 1 — Get Anthropic API Key
Go to https://console.anthropic.com → API Keys → Create key. Copy it.

### Step 2 — Push to GitHub
```bash
cd permitready
git init
git add .
git commit -m "Initial commit"
# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/permitready.git
git push -u origin main
```

### Step 3 — Deploy to Vercel (Free)
1. Go to https://vercel.com/new
2. Import your GitHub repo
3. Vercel auto-detects Next.js — click Deploy
4. Go to Project Settings → Environment Variables
5. Add: `ANTHROPIC_API_KEY` = your key from Step 1
6. Redeploy (Settings → Deployments → Redeploy)

Your app is live at `https://permitready.vercel.app` (or similar).

## Local Development

```bash
cp .env.example .env.local
# Edit .env.local and add your ANTHROPIC_API_KEY
npm install
npm run dev
```

Open http://localhost:3000

## Tech Stack
- Next.js 14 (App Router)
- TypeScript
- Claude claude-opus-4-6 API via Anthropic
- Zero external UI dependencies — pure CSS
- Deployed on Vercel

## Monetization Ideas (Future)
- Premium: Unlimited checks + PDF branding + API access (₹999/month for architects)
- White-label: Sell to municipal corporations or real estate portals
- Lead gen: Connect users with approved architects/consultants
- Document prep service: Help prepare the actual application documents
