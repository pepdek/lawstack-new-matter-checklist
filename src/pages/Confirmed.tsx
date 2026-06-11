import { useEffect } from 'react'
import NavBar from '../components/NavBar'

export default function Confirmed() {
  useEffect(() => {
    document.title = "You're set — New Matter Checklist | LawStack"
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
          You're set.
        </h2>

        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 400,
          fontSize: 16,
          color: '#6B6B69',
          maxWidth: 480,
          lineHeight: 1.6,
          margin: 0,
        }}>
          New Matter Checklist is now watching your Clio account. The next time you open a
          matter, your checklist arrives within 60 seconds.
        </p>

      </main>
    </>
  )
}
