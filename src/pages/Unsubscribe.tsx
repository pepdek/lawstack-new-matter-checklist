import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string

type Status = 'loading' | 'success' | 'already' | 'error' | 'notoken'

export default function Unsubscribe() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')
  const [status, setStatus] = useState<Status>('loading')
  const [message, setMessage] = useState('')

  useEffect(() => {
    document.title = 'Unsubscribe — New Matter Checklist | LawStack'

    if (!token) {
      setStatus('notoken')
      return
    }

    fetch(
      `${SUPABASE_URL}/functions/v1/unsubscribe-new-matter?token=${encodeURIComponent(token)}`,
      { method: 'POST' }
    )
      .then(r => r.json())
      .then((data: { success: boolean; message: string }) => {
        setMessage(data.message ?? '')
        if (data.success) {
          setStatus(data.message?.includes('already') ? 'already' : 'success')
        } else {
          setStatus('error')
        }
      })
      .catch(() => setStatus('error'))
  }, [token])

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    background: '#F7F7F6',
    padding: '24px',
  }

  const cardStyle: React.CSSProperties = {
    background: '#FFFFFF',
    border: '1px solid #E8E8E6',
    borderRadius: 6,
    padding: '40px 48px',
    maxWidth: 480,
    width: '100%',
    textAlign: 'center',
  }

  if (status === 'loading') {
    return (
      <div style={containerStyle}>
        <div style={cardStyle}>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#6B6B69', margin: 0 }}>
            Processing…
          </p>
        </div>
      </div>
    )
  }

  if (status === 'success' || status === 'already') {
    return (
      <div style={containerStyle}>
        <div style={cardStyle}>
          <h1 style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 700,
            fontSize: 20,
            color: '#0A0A09',
            margin: '0 0 12px',
          }}>
            Unsubscribed
          </h1>
          <p style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 14,
            color: '#6B6B69',
            lineHeight: 1.6,
            margin: '0 0 12px',
          }}>
            {message || "You've been unsubscribed from New Matter Checklist. Your Clio webhook has been removed."}
          </p>
          <p style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 14,
            color: '#6B6B69',
            margin: '0 0 24px',
          }}>
            You will not receive any further emails from New Matter Checklist.
          </p>
          <a
            href="https://lawstack.co"
            style={{
              color: '#369EA1',
              fontSize: 13,
              fontFamily: 'Inter, sans-serif',
              textDecoration: 'none',
            }}
          >
            ← Back to LawStack
          </a>
        </div>
      </div>
    )
  }

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1 style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 700,
          fontSize: 20,
          color: '#0A0A09',
          margin: '0 0 12px',
        }}>
          {status === 'notoken' ? 'Invalid link' : 'Something went wrong'}
        </h1>
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: 14,
          color: '#6B6B69',
          lineHeight: 1.6,
          margin: '0 0 24px',
        }}>
          {status === 'notoken'
            ? 'This unsubscribe link is invalid or incomplete.'
            : "We couldn't process your request. The link may have already been used or expired."}
        </p>
        <a
          href="https://lawstack.co"
          style={{
            color: '#369EA1',
            fontSize: 13,
            fontFamily: 'Inter, sans-serif',
            textDecoration: 'none',
          }}
        >
          ← Back to LawStack
        </a>
      </div>
    </div>
  )
}
