import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import NavBar from '../components/NavBar'

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string

export default function Subscribe() {
  const [searchParams] = useSearchParams()
  const firmId = searchParams.get('firm_id') ?? ''
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    document.title = 'Start Free Trial — New Matter Checklist | LawStack'
  }, [])

  const handleStartTrial = async () => {
    if (!firmId) {
      setError('Missing firm ID. Please reconnect your Clio account.')
      return
    }
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(
        `${SUPABASE_URL}/functions/v1/create-new-matter-checkout-session`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ firm_id: firmId }),
        }
      )
      const data = await res.json() as { url?: string; error?: string }
      if (data.url) {
        window.location.href = data.url
      } else {
        setError(data.error ?? 'Something went wrong. Please try again.')
        setLoading(false)
      }
    } catch {
      setError('Something went wrong. Please try again.')
      setLoading(false)
    }
  }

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
          Clio connected.
        </h2>

        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 400,
          fontSize: 16,
          color: '#6B6B69',
          maxWidth: 480,
          lineHeight: 1.6,
          margin: '0 0 32px',
        }}>
          Every time you open a new matter in Clio, you'll receive one email within 60 seconds
          listing everything that needs to happen in the first 48 hours. Your first checklist
          arrives the next time you open a matter.
        </p>

        <div style={{ marginBottom: 8 }}>
          <span style={{
            fontFamily: '"Geist Mono", monospace',
            fontWeight: 500,
            fontSize: 18,
            color: '#369EA1',
          }}>
            $29/month
          </span>
        </div>

        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 400,
          fontSize: 14,
          color: '#A8A8A5',
          margin: '0 0 32px',
        }}>
          14-day free trial — no charge until day 15
        </p>

        {error && (
          <p style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 14,
            color: '#B91C1C',
            marginBottom: 16,
          }}>
            {error}
          </p>
        )}

        <button
          onClick={handleStartTrial}
          disabled={loading}
          style={{
            display: 'inline-block',
            background: loading ? '#2B7E81' : '#369EA1',
            color: '#0A0A09',
            fontFamily: 'Inter, sans-serif',
            fontWeight: 600,
            fontSize: 15,
            padding: '13px 28px',
            borderRadius: 6,
            border: 'none',
            cursor: loading ? 'wait' : 'pointer',
            transition: 'background 120ms ease-out',
          }}
          onMouseEnter={e => { if (!loading) (e.currentTarget as HTMLButtonElement).style.background = '#2B7E81' }}
          onMouseLeave={e => { if (!loading) (e.currentTarget as HTMLButtonElement).style.background = '#369EA1' }}
        >
          {loading ? 'Loading…' : 'Start free trial →'}
        </button>

      </main>
    </>
  )
}
