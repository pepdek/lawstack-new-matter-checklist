import { Link } from 'react-router-dom'

export default function NavBar() {
  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: '#FFFFFF',
      borderBottom: '1px solid #E8E8E6',
      padding: '0 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 56,
    }}>
      <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <span style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 800,
            fontSize: 20,
            color: '#0A0A09',
            lineHeight: 1,
          }}>
            L
          </span>
          <div style={{
            height: 2.5,
            width: '100%',
            backgroundColor: '#369EA1',
            marginTop: 2,
          }} />
        </div>
        <span style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 700,
          fontSize: 13,
          letterSpacing: '0.09em',
          textTransform: 'uppercase',
          color: '#0A0A09',
        }}>
          LAWSTACK
        </span>
      </Link>

      <a
        href="https://lawstack.co/apps"
        style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 400,
          fontSize: 13,
          color: '#6B6B69',
          textDecoration: 'none',
        }}
      >
        All LawStack tools →
      </a>
    </nav>
  )
}
