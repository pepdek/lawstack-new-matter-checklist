export default function AppFooter() {
  return (
    <footer style={{
      borderTop: '1px solid #E8E8E6',
      padding: '40px 24px',
      textAlign: 'center',
      marginTop: 80,
    }}>
      <p style={{
        fontFamily: 'Inter, sans-serif',
        fontSize: 13,
        color: '#A8A8A5',
        margin: 0,
        lineHeight: 1.6,
      }}>
        © 2025 LawStack Inc.
        {' · '}
        <a href="https://lawstack.co/legal/terms" style={{ color: '#A8A8A5', textDecoration: 'none' }}>Terms</a>
        {' · '}
        <a href="https://lawstack.co/legal/privacy" style={{ color: '#A8A8A5', textDecoration: 'none' }}>Privacy</a>
        {' · '}
        <a href="https://lawstack.co/apps" style={{ color: '#A8A8A5', textDecoration: 'none' }}>All tools</a>
      </p>
    </footer>
  )
}
