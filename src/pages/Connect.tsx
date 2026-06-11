import { useEffect } from 'react'
import NavBar from '../components/NavBar'
import { CLIO_AUTH_URL } from '../lib/clio'

const permissions = [
  'Read new matter names when created',
  'Read responsible attorney and practice area',
  'Register a webhook for matter.created events',
  'Read-only access — we never write to Clio. Never.',
]

export default function Connect() {
  useEffect(() => {
    document.title = 'Connect Clio — New Matter Checklist | LawStack'
  }, [])

  return (
    <>
      <NavBar />
      <main style={{ maxWidth: 640, margin: '0 auto', padding: '72px 24px' }}>

        <h2 style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 700,
          fontSize: 32,
          color: '#0A0A09',
          margin: '0 0 16px',
          letterSpacing: '-0.02em',
        }}>
          Connect your Clio account
        </h2>

        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 400,
          fontSize: 16,
          color: '#6B6B69',
          lineHeight: 1.6,
          margin: '0 0 40px',
        }}>
          New Matter Checklist uses read-only access to watch for new matters. You'll get one
          email within 60 seconds every time a new matter opens — automatically, forever.
        </p>

        <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 40px' }}>
          {permissions.map(item => (
            <li key={item} style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 400,
              fontSize: 14,
              color: '#0A0A09',
              marginBottom: 14,
              display: 'flex',
              gap: 10,
              alignItems: 'flex-start',
            }}>
              <span style={{ color: '#369EA1', flexShrink: 0, fontWeight: 600 }}>✓</span>
              {item}
            </li>
          ))}
        </ul>

        <a
          href={CLIO_AUTH_URL}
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
          Connect Clio →
        </a>

        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 400,
          fontSize: 13,
          color: '#A8A8A5',
          marginTop: 12,
          lineHeight: 1.6,
        }}>
          By connecting, you agree to LawStack's{' '}
          <a href="https://lawstack.co/legal/terms" style={{ color: '#A8A8A5' }}>Terms of Service</a>
          {' '}and{' '}
          <a href="https://lawstack.co/legal/privacy" style={{ color: '#A8A8A5' }}>Privacy Policy</a>.
        </p>

      </main>
    </>
  )
}
