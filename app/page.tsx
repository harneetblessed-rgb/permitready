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

function LangToggle({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <button
      onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
      style={{
        background: 'rgba(255,255,255,.12)', border: '1px solid rgba(255,255,255,.25)',
        color: 'white', borderRadius: 8, padding: '6px 14px', fontSize: 13,
        fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
        transition: 'background .2s',
      }}
      title="Switch language / भाषा बदलें"
    >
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
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2">
              <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"/>
            </svg>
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

function Hero({ onStart, lang }: { onStart: () => void; lang: Lang }) {
  const tx = t[lang];
  return (
    <section style={{ background: 'var(--navy)', padding: '80px 24px 100px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(ellipse at 70% 50%, rgba(37,99,235,.18) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(232,98,10,.12) 0%, transparent 50%)' }} />
      <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center', position: 'relative' }}>
        <span className="badge" style={{ background: 'rgba(248,159,11,.18)', color: 'var(--gold)', marginBottom: 20, display: 'inline-flex' }}>
          {tx.heroBadge}
        </span>
        <h1 style={{ fontFamily: 'Syne', fontSize: 'clamp(32px, 6vw, 62px)', fontWeight: 800, color: 'white', lineHeight: 1.15, marginBottom: 24, letterSpacing: '-.02em' }}>
          {tx.heroTitle1}<br />
          <span style={{ color: 'var(--saffron)' }}>{tx.heroTitle2}</span>
        </h1>
        <p style={{ fontSize: 18, color: 'rgba(255,255,255,.72)', maxWidth: 560, margin: '0 auto 40px', lineHeight: 1.65 }}>
          {tx.heroSubtitle}
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn-primary" onClick={onStart} style={{ fontSize: 16, padding: '15px 36px' }}>{tx.heroCta}</button>
          <a href="#how-it-works" style={{ color: 'rgba(255,255,255,.75)', fontSize: 15, display: 'flex', alignItems: 'center', gap: 6, textDecoration: 'none', padding: '15px 20px', fontWeight: 500 }}>{tx.heroHowLink}</a>
        </div>
        <div style={{ display: 'flex', gap: 32, justifyContent: 'center', marginTop: 56, flexWrap: 'wrap' }}>
          {[[tx.stat1Title, tx.stat1Sub], [tx.stat2Title, tx.stat2Sub], [tx.stat3Title, tx.stat3Sub]].map(([title, sub]) => (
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

function Field({ label, required, children, hint }: { label: string; required?: boolean; children: React.ReactNode; hint?: string }) {
  return (
    <div>
      <label style={{ display: 'block', fontWeight: 500, fontSize: 14, color: 'var(--text)', marginBottom: 6 }}>
        {label} {required && <span style={{ color: 'var(--danger)' }}>*</span>}
      </label>
      {children}
      {hint && <p style={{ fontSize: 12, color: 'var(--text-light)', marginTop: 4 }}>{hint}</p>}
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

function CheckForm({ onSubmit, loading, lang }: { onSubmit: (d: FormData) => void; loading: boolean; lang: Lang }) {
  const [form, setForm] = useState<FormData>(defaultForm);
  const tx = t[lang];
  const set = (k: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const cardStyle = { background: 'var(--surface)', borderRadius: 16, padding: '28px 28px', border: '1px solid var(--border)', boxShadow: 'var(--shadow)', marginBottom: 20 };
  const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 };

  return (
    <section id="checker" style={{ padding: '64px 24px 80px', background: 'var(--bg)' }}>
      <div className="container-sm">
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <h2 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 32, color: 'var(--navy)', marginBottom: 10 }}>{tx.formTitle}</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: 15 }}>{tx.formSubtitle}</p>
        </div>
        <form onSubmit={e => { e.preventDefault(); onSubmit(form); }}>
          <div style={cardStyle}>
            <SectionHeading sub={tx.sec1Sub}>{tx.sec1Title}</SectionHeading>
            <div style={gridStyle}>
              <Field label={tx.userTypeLabel} required>
                <select value={form.userType} onChange={set('userType')} required>
                  <option value="">{tx.userTypePlaceholder}</option>
                  <option value="Property Owner">{tx.userTypeOwner}</option>
                  <option value="Architect / Engineer">{tx.userTypeArchitect}</option>
                  <option value="Contractor / Builder">{tx.userTypeContractor}</option>
                  <option value="Government / Institution">{tx.userTypeGovt}</option>
                </select>
              </Field>
              <Field label={tx.stateLabel} required>
                <select value={form.state} onChange={set('state')} required>
                  <option value="">{tx.statePlaceholder}</option>
                  {STATES.map(s => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <Field label={tx.cityTypeLabel} required>
                <select value={form.cityType} onChange={set('cityType')} required>
                  <option value="">{tx.cityTypePlaceholder}</option>
                  <option value="Metropolitan / Tier-1 City">{tx.cityMetro}</option>
                  <option value="Tier-2 / Tier-3 City">{tx.cityTier2}</option>
                  <option value="Municipal Area">{tx.cityMunicipal}</option>
                  <option value="Nagar Panchayat">{tx.cityNagar}</option>
                  <option value="Gram Panchayat / Village">{tx.cityGram}</option>
                </select>
              </Field>
              <Field label={tx.useTypeLabel} required>
                <select value={form.useType} onChange={set('useType')} required>
                  <option value="">{tx.useTypePlaceholder}</option>
                  <option value="Residential Low Density">{tx.useLowRes}</option>
                  <option value="Residential High Density">{tx.useHighRes}</option>
                  <option value="Commercial">{tx.useCommercial}</option>
                  <option value="Mixed Use">{tx.useMixed}</option>
                  <option value="Industrial">{tx.useIndustrial}</option>
                  <option value="Institutional">{tx.useInstitutional}</option>
                </select>
              </Field>
            </div>
          </div>

          <div style={cardStyle}>
            <SectionHeading sub={tx.sec2Sub}>{tx.sec2Title}</SectionHeading>
            <div style={gridStyle}>
              <Field label={tx.plotAreaLabel} required hint={tx.plotAreaHint}>
                <input type="number" placeholder={tx.plotAreaPlaceholder} value={form.plotArea} onChange={set('plotArea')} required min="1" />
              </Field>
              <Field label={tx.plotLengthLabel}>
                <input type="number" placeholder={tx.plotLengthPlaceholder} value={form.plotLength} onChange={set('plotLength')} />
              </Field>
              <Field label={tx.plotWidthLabel}>
                <input type="number" placeholder={tx.plotWidthPlaceholder} value={form.plotWidth} onChange={set('plotWidth')} />
              </Field>
              <Field label={tx.builtUpLabel} required hint={tx.builtUpHint}>
                <input type="number" placeholder={tx.builtUpPlaceholder} value={form.builtUpArea} onChange={set('builtUpArea')} required min="1" />
              </Field>
              <Field label={tx.floorsLabel} required hint={tx.floorsHint}>
                <input type="number" placeholder={tx.floorsPlaceholder} value={form.floors} onChange={set('floors')} required min="1" />
              </Field>
              <Field label={tx.heightLabel} required>
                <input type="number" placeholder={tx.heightPlaceholder} value={form.buildingHeight} onChange={set('buildingHeight')} required min="1" />
              </Field>
              <Field label={tx.coverageLabel} hint={tx.coverageHint}>
                <input type="number" placeholder={tx.coveragePlaceholder} value={form.groundCoverage} onChange={set('groundCoverage')} min="1" max="100" />
              </Field>
            </div>
          </div>

          <div style={cardStyle}>
            <SectionHeading sub={tx.sec3Sub}>{tx.sec3Title}</SectionHeading>
            <div style={gridStyle}>
              <Field label={tx.frontSetbackLabel} required hint={tx.frontSetbackHint}>
                <input type="number" placeholder={tx.setbackPlaceholder} value={form.frontSetback} onChange={set('frontSetback')} required min="0" step="0.1" />
              </Field>
              <Field label={tx.rearSetbackLabel} required>
                <input type="number" placeholder={tx.setbackPlaceholder} value={form.rearSetback} onChange={set('rearSetback')} required min="0" step="0.1" />
              </Field>
              <Field label={tx.leftSetbackLabel} required>
                <input type="number" placeholder={tx.setbackPlaceholder} value={form.leftSetback} onChange={set('leftSetback')} required min="0" step="0.1" />
              </Field>
              <Field label={tx.rightSetbackLabel} required>
                <input type="number" placeholder={tx.setbackPlaceholder} value={form.rightSetback} onChange={set('rightSetback')} required min="0" step="0.1" />
              </Field>
            </div>
          </div>

          <div style={cardStyle}>
            <SectionHeading sub={tx.sec4Sub}>{tx.sec4Title}</SectionHeading>
            <div style={gridStyle}>
              <Field label={tx.carParkingLabel}>
                <input type="number" placeholder={tx.carParkingPlaceholder} value={form.carParking} onChange={set('carParking')} min="0" />
              </Field>
              <Field label={tx.twoWheelerLabel}>
                <input type="number" placeholder={tx.twoWheelerPlaceholder} value={form.twoWheelerParking} onChange={set('twoWheelerParking')} min="0" />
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

          <div style={{ display: 'flex', justifyContent: 'center' }}>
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

function ScoreRing({ score }: { score: number }) {
  const r = 54, circ = 2 * Math.PI * r;
  const fill = circ * (1 - score / 100);
  const color = score >= 80 ? '#16A34A' : score >= 60 ? '#D97706' : '#DC2626';
  return (
    <svg width="140" height="140" viewBox="0 0 140 140">
      <circle cx="70" cy="70" r={r} fill="none" stroke="#E5E2D9" strokeWidth="10" />
      <circle cx="70" cy="70" r={r} fill="none" stroke={color} strokeWidth="10"
        strokeDasharray={circ} strokeDashoffset={fill} strokeLinecap="round"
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
    compliant:    { label: tx.statusCompliant, bg: '#F0FDF4', color: '#16A34A', border: '#86EFAC' },
    minor_issues: { label: tx.statusMinor,     bg: '#FFFBEB', color: '#D97706', border: '#FCD34D' },
    major_issues: { label: tx.statusMajor,     bg: '#FEF2F2', color: '#DC2626', border: '#FCA5A5' },
    non_compliant:{ label: tx.statusNon,       bg: '#FEF2F2', color: '#DC2626', border: '#FCA5A5' },
  };

  const st = STATUS_MAP[result.status];
  const byCategory = result.checks.reduce((acc, c) => {
    acc[c.category] = acc[c.category] || [];
    acc[c.category].push(c);
    return acc;
  }, {} as Record<string, Check[]>);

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

        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: '28px 28px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 28, flexWrap: 'wrap' }}>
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
              {result.priority_actions.map((a, i) => (
                <li key={i} style={{ color: '#7C2D12', fontSize: 14, lineHeight: 1.55 }}>{a}</li>
              ))}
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

export default function Home() {
  const [lang, setLang] = useState<Lang>('en');
  const [view, setView] = useState<'landing' | 'form' | 'results'>('landing');
  const [result, setResult] = useState<ComplianceResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const tx = t[lang];

  const handleStart = () => {
    setView('form');
    setTimeout(() => document.getElementById('checker')?.scrollIntoView({ behavior: 'smooth' }), 100);
  };

  const handleSubmit = async (data: FormData) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, lang }),
      });
      if (!res.ok) throw new Error('Failed to analyse. Please try again.');
      setResult(await res.json());
      setView('results');
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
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
          {error && (
            <div style={{ background: '#FEF2F2', border: '1px solid #FCA5A5', color: '#DC2626', padding: '14px 24px', textAlign: 'center', fontSize: 14 }}>
              ⚠️ {error}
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
