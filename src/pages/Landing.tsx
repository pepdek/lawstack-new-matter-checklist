import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import NavBar from '../components/NavBar'
import AppFooter from '../components/AppFooter'

const steps = [
  {
    n: '1',
    title: 'Connect Clio',
    body: "One OAuth button. 90 seconds. You're done forever.",
  },
  {
    n: '2',
    title: 'We watch your matters',
    body: 'Every time a new matter opens in Clio, we see it within seconds.',
  },
  {
    n: '3',
    title: 'Checklist in your inbox',
    body: 'One plain-text email, 60 seconds after the matter opens. Every task. Every time.',
  },
]

export default function Landing() {
  useEffect(() => {
    document.title = 'New Matter Checklist for Clio — Automatic 48-Hour Intake Email | LawStack'
  }, [])

  return (
    <>
      <NavBar />
      <main style={{ maxWidth: 720, margin: '0 auto', padding: '72px 24px 0' }}>

        {/* Eyebrow */}
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 500,
          fontSize: 12,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          color: '#A8A8A5',
          margin: '0 0 20px',
        }}>
          For solo attorneys on Clio
        </p>

        {/* H1 */}
        <h1 style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 800,
          fontSize: 'clamp(32px, 5vw, 48px)',
          color: '#0A0A09',
          maxWidth: 640,
          lineHeight: 0.95,
          letterSpacing: '-0.03em',
          margin: '0 0 24px',
        }}>
          Every new matter. Every first step. Automatic.
        </h1>

        {/* Subhead */}
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 400,
          fontSize: 'clamp(16px, 2vw, 18px)',
          color: '#6B6B69',
          maxWidth: 500,
          lineHeight: 1.6,
          margin: '0 0 20px',
        }}>
          When you open a new matter in Clio, one email arrives within 60 seconds: every task
          that needs to happen in the first 48 hours. You handle it once — LawStack handles it
          on every matter after that.
        </p>

        {/* Pain stat */}
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 400,
          fontSize: 14,
          color: '#A8A8A5',
          fontStyle: 'italic',
          margin: '0 0 32px',
        }}>
          The average attorney spends 2+ hours per new matter on intake admin. New Matter
          Checklist eliminates the part that runs on memory.
        </p>

        {/* Primary CTA */}
        <Link
          to="/connect"
          style={{
            display: 'inline-block',
            background: '#369EA1',
            color: '#0A0A09',
            fontFamily: 'Inter, sans-serif',
            fontWeight: 600,
            fontSize: 15,
            padding: '13px 28px',
            borderRadius: 6,
            textDecoration: 'none',
            transition: 'background 120ms ease-out',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#2B7E81' }}
          onMouseLeave={e => { e.currentTarget.style.background = '#369EA1' }}
        >
          Connect Clio — free for 14 days →
        </Link>

        {/* Below CTA */}
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 400,
          fontSize: 13,
          color: '#A8A8A5',
          marginTop: 12,
          marginBottom: 80,
        }}>
          $29/month · 14-day free trial · No credit card until day 15
        </p>

        {/* Three steps */}
        <div style={{ marginBottom: 80 }}>
          {steps.map(step => (
            <div key={step.n} style={{
              display: 'flex',
              gap: 24,
              marginBottom: 40,
              alignItems: 'flex-start',
            }}>
              <span style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 800,
                fontSize: 32,
                color: '#369EA1',
                lineHeight: 1,
                flexShrink: 0,
                minWidth: 28,
              }}>
                {step.n}
              </span>
              <div>
                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 600,
                  fontSize: 16,
                  color: '#0A0A09',
                  margin: '0 0 4px',
                }}>
                  {step.title}
                </p>
                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  fontSize: 15,
                  color: '#6B6B69',
                  margin: 0,
                  lineHeight: 1.55,
                }}>
                  {step.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Email preview card */}
        <div style={{ marginBottom: 80 }}>
          <p style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 500,
            fontSize: 11,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: '#A8A8A5',
            margin: '0 0 12px',
          }}>
            THIS IS WHAT ARRIVES WITHIN 60 SECONDS
          </p>
          <div style={{
            background: '#0A0A09',
            borderRadius: 6,
            padding: 24,
            overflowX: 'auto',
          }}>
            <pre style={{
              fontFamily: '"Geist Mono", monospace',
              fontWeight: 500,
              fontSize: 13,
              color: '#6B6B69',
              margin: 0,
              whiteSpace: 'pre',
              lineHeight: 1.7,
            }}>
{`Subject: New matter: Rodriguez v. Martinez — your 48-hour checklist
────────────────────────────────────────
New Matter Checklist
Rodriguez v. Martinez
Opened: January 14, 2025 at 9:42am PT
────────────────────────────────────────
Your 48-hour checklist:
□ Send intake form to client
□ Collect signed retainer agreement
□ Book initial consultation
□ Set first deadline or court date in Clio calendar
□ Create matter folder (Drive / Dropbox / Clio Documents)
□ Add matter to weekly deadline tracking
────────────────────────────────────────`}
            </pre>
          </div>
        </div>

        {/* Privacy line */}
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 400,
          fontSize: 14,
          color: '#6B6B69',
          textAlign: 'center',
          maxWidth: 480,
          margin: '0 auto',
          lineHeight: 1.6,
        }}>
          New Matter Checklist reads your Clio matter names only. We never access client
          communications, case facts, or confidential content. Read-only access, always.
        </p>

      </main>
      <AppFooter />
    </>
  )
}
