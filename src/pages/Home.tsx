import { motion } from 'framer-motion'
import { type Page } from '../App'

interface Props { onNavigate: (p: Page) => void }

const MONO: React.CSSProperties = { fontFamily: 'Space Mono, monospace' }
const SERIF: React.CSSProperties = { fontFamily: 'Playfair Display, Georgia, serif' }

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
}

const modules: { id: Page; n: string; title: string; tag: string; desc: string }[] = [
  { id: 'speech',    n: '01', title: 'Speech Practice',  tag: 'Score',    desc: 'Write your position under time pressure. Rated on 7 criteria: diplomatic language, structure, evidence, timing, and more.' },
  { id: 'mod',       n: '02', title: 'Mod Caucus',       tag: 'Simulate', desc: 'Go first in the speakers list. Read generated rival stances, deliver speeches, get scored against real debate criteria.' },
  { id: 'unmod',     n: '03', title: 'Unmod Caucus',     tag: 'Roleplay', desc: 'Write your strategy, get quizzed on your approach, then roleplay lobbying potential bloc partners in a live chat.' },
  { id: 'procedure', n: '04', title: 'Procedure Guide',  tag: 'Learn',    desc: 'Every point and motion with flashcard practice mode and a scenario quiz. Know your procedure cold before committee.' },
]

const TIPS = [
  { h: 'Third person only',             b: '"The delegation of [Country] believes…" — never "I think." The most immediate signal chairs use to judge delegate training.' },
  { h: 'Hit your time exactly',         b: 'Finishing at 95–100% of your speaking time signals preparation. Under 70% means you ran out of content.' },
  { h: 'One stat beats five claims',    b: '"67% of displaced persons lack legal ID" lands harder than three vague arguments. Specific numbers are remembered.' },
  { h: 'Unmod is where awards are won', b: 'No one wins Best Delegate from speeches alone. Lead the draft. Hold your bloc. Bring in swing votes during unmod.' },
  { h: 'Prep your bloc before Day 1',   b: 'Research which 3–5 countries share your interests. Have opening lines ready before the first unmod starts.' },
  { h: 'Reference previous speakers',  b: '"Building on what the delegate of France noted…" — shows engagement. Chairs notice this and reward it.' },
]

const RULE = () => <hr style={{ border: 'none', borderTop: '0.5px solid #C8C0B0', margin: '0' }} />

export default function Home({ onNavigate }: Props) {
  return (
    <div style={{ background: '#F5F0E8', minHeight: '100vh' }}>

      {/* ── HERO ── */}
      <section style={{ maxWidth: 900, margin: '0 auto', padding: '80px 40px 100px' }}>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>

          {/* Label */}
          <p style={{ ...MONO, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#7A7268', marginBottom: 32 }}>
            · Rostrum Model UN
          </p>

          {/* Headline */}
          <h1 style={{ ...SERIF, fontWeight: 900, fontSize: 'clamp(36px, 6vw, 64px)', lineHeight: 1.04, letterSpacing: '-0.02em', color: '#0A0A0A', marginBottom: 36, maxWidth: 700 }}>
            Win awards at<br />
            <em style={{ fontStyle: 'italic' }}>Model UN.</em>
          </h1>

          {/* Subtitle */}
          <p style={{ ...MONO, fontSize: 13, lineHeight: 1.8, color: '#4A4A4A', maxWidth: 500, marginBottom: 44 }}>
            Practice speeches with real judging criteria, simulate caucuses with generated country stances, and master procedure — the way Distinguished Delegates prepare.
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 72 }}>
            <button onClick={() => onNavigate('speech')} className="btn btn-primary" style={{ padding: '11px 28px' }}>
              Start Practicing →
            </button>
            <button onClick={() => onNavigate('procedure')} className="btn btn-ghost" style={{ padding: '11px 22px' }}>
              Learn procedure first
            </button>
          </div>

          {/* Stats */}
          <RULE />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', paddingTop: 28, gap: 0 }}>
            {[['25+', 'Countries'], ['9', 'Committees'], ['7', 'Score criteria'], ['3', 'Practice modes']].map(([n, l], i) => (
              <div key={l} style={{ borderRight: i < 3 ? '0.5px solid #C8C0B0' : 'none', paddingRight: 20, marginRight: 20 }}>
                <div style={{ ...SERIF, fontWeight: 900, fontSize: 26, color: '#0A0A0A' }}>{n}</div>
                <div style={{ ...MONO, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#7A7268', marginTop: 5 }}>{l}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <RULE />

      {/* ── WHAT WE OFFER ── */}
      <section style={{ maxWidth: 900, margin: '0 auto', padding: '80px 40px' }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}>
          <span style={{ ...MONO, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#7A7268', display: 'block', paddingBottom: 12, borderBottom: '0.5px solid #C8C0B0', marginBottom: 32 }}>
            Practice Modules
          </span>

          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 40 }}>
            <h2 style={{ ...SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 'clamp(28px, 4vw, 40px)', color: '#0A0A0A', textAlign: 'center' }}>
              Four ways to get better
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 0 }}>
            {modules.map((m, i) => (
              <motion.button key={m.id}
                initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}
                onClick={() => onNavigate(m.id)}
                style={{
                  textAlign: 'left', padding: '28px 0',
                  background: 'none', border: 'none', cursor: 'pointer',
                  borderTop: '0.5px solid #C8C0B0',
                  borderRight: i % 2 === 0 ? '0.5px solid #C8C0B0' : 'none',
                  paddingRight: i % 2 === 0 ? 32 : 0,
                  paddingLeft: i % 2 === 1 ? 32 : 0,
                  transition: 'opacity 0.14s',
                }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.65')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
                  <span style={{ ...MONO, fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#7A7268' }}>{m.tag}</span>
                  <span style={{ ...MONO, fontSize: 9, color: '#C8C0B0' }}>{m.n}</span>
                </div>
                <h3 style={{ ...SERIF, fontWeight: 700, fontSize: 18, color: '#0A0A0A', marginBottom: 10 }}>{m.title}</h3>
                <p style={{ ...MONO, fontSize: 11.5, color: '#4A4A4A', lineHeight: 1.72, marginBottom: 16 }}>{m.desc}</p>
                <span style={{ ...MONO, fontSize: 10, color: '#0A0A0A', textDecoration: 'underline', textUnderlineOffset: 3 }}>Open →</span>
              </motion.button>
            ))}
          </div>
          {/* Bottom border for last two */}
          <div style={{ borderTop: '0.5px solid #C8C0B0' }} />
        </motion.div>
      </section>

      <RULE />

      {/* ── STRATEGY ── */}
      <section style={{ maxWidth: 900, margin: '0 auto', padding: '80px 40px' }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}>
          <span style={{ ...MONO, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#7A7268', display: 'block', paddingBottom: 12, borderBottom: '0.5px solid #C8C0B0', marginBottom: 32 }}>
            Strategy
          </span>

          <h2 style={{ ...SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 'clamp(28px, 4vw, 40px)', color: '#0A0A0A', textAlign: 'center', marginBottom: 40 }}>
            What separates good from great
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)' }}>
            {TIPS.map((tip, i) => (
              <motion.div key={i}
                initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}
                style={{
                  padding: '24px 0',
                  borderTop: '0.5px solid #C8C0B0',
                  borderRight: i % 2 === 0 ? '0.5px solid #C8C0B0' : 'none',
                  paddingRight: i % 2 === 0 ? 32 : 0,
                  paddingLeft: i % 2 === 1 ? 32 : 0,
                }}
              >
                <div style={{ ...SERIF, fontWeight: 700, fontSize: 15, color: '#0A0A0A', marginBottom: 10 }}>{tip.h}</div>
                <p style={{ ...MONO, fontSize: 11.5, color: '#4A4A4A', lineHeight: 1.75 }}>{tip.b}</p>
              </motion.div>
            ))}
          </div>
          <div style={{ borderTop: '0.5px solid #C8C0B0' }} />
        </motion.div>
      </section>

      <RULE />

      {/* ── CTA ── */}
      <section style={{ maxWidth: 900, margin: '0 auto', padding: '80px 40px 100px' }}>
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}
          style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 40, alignItems: 'center' }}
        >
          <div>
            <span style={{ ...MONO, fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#7A7268', display: 'block', marginBottom: 14 }}>Ready to start</span>
            <h2 style={{ ...SERIF, fontWeight: 900, fontSize: 'clamp(22px, 3.5vw, 36px)', color: '#0A0A0A', marginBottom: 12, lineHeight: 1.08 }}>
              The best delegates<br />are the most prepared.
            </h2>
            <p style={{ ...MONO, fontSize: 12, color: '#4A4A4A', lineHeight: 1.75 }}>
              Winning isn't about being the smartest in the room.<br />
              It's about doing the work before you enter it.
            </p>
          </div>
          <button onClick={() => onNavigate('speech')} className="btn btn-primary" style={{ padding: '13px 30px', flexShrink: 0 }}>
            Begin Practice →
          </button>
        </motion.div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: '#0A0A0A', color: '#fff' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '56px 40px 40px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 40 }}>

          {/* Col 1 — Logo + about */}
          <div>
            {/* Geometric mark (white) */}
            <div style={{ position: 'relative', width: 28, height: 22, marginBottom: 14 }}>
              <div style={{ position: 'absolute', top: 0, left: 0, width: 18, height: 8, border: '1px solid rgba(255,255,255,0.5)', borderRadius: 4 }} />
              <div style={{ position: 'absolute', top: 4, left: 6, width: 3, height: 3, borderRadius: '50%', background: '#fff' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 4, width: 22, height: 8, border: '1px solid rgba(255,255,255,0.5)', borderRadius: 4 }} />
              <div style={{ position: 'absolute', bottom: 2, left: 18, width: 3, height: 3, borderRadius: '50%', background: '#fff' }} />
            </div>
            <div style={{ ...MONO, fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#fff', marginBottom: 10 }}>Rostrum</div>
            <p style={{ ...MONO, fontSize: 10.5, color: 'rgba(255,255,255,0.45)', lineHeight: 1.75 }}>
              Free Model UN practice platform for delegates who want to win.
            </p>
          </div>

          {/* Col 2 — Navigation */}
          <div>
            <div style={{ ...MONO, fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: 16 }}>Practice</div>
            {[['Speech Practice', 'speech'], ['Mod Caucus', 'mod'], ['Unmod Caucus', 'unmod'], ['Procedure Guide', 'procedure']].map(([label]) => (
              <div key={label} style={{ ...MONO, fontSize: 11, color: 'rgba(255,255,255,0.55)', marginBottom: 9 }}>{label}</div>
            ))}
          </div>

          {/* Col 3 — Info */}
          <div>
            <div style={{ ...MONO, fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: 16 }}>About</div>
            <p style={{ ...MONO, fontSize: 10.5, color: 'rgba(255,255,255,0.45)', lineHeight: 1.75 }}>
              Built for high school and college delegates preparing for NMUN, HMUN, NYMUN, and conference circuits worldwide.
            </p>
          </div>
        </div>

        <div style={{ maxWidth: 900, margin: '0 auto', padding: '20px 40px', borderTop: '0.5px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ ...MONO, fontSize: 9, color: 'rgba(255,255,255,0.2)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
            © 2026 Rostrum — Model UN Practice Platform
          </span>
        </div>
      </footer>

    </div>
  )
}
