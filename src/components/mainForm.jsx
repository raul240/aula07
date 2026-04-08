export function MainForm({ children }) {
  return (
    <form style={{
      width: '100%',
      maxWidth: '25rem',
      padding: '2.5rem',
      borderRadius: '0.75rem',
      background: 'var(--bg-card)',
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem'
    }}>
      {children}
    </form>
  )
}