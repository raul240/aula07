export function DefaultButton({ children }) {
  return (
    <button
      type="submit"
      style={{
        width: '100%',
        height: '3rem',
        background: 'var(--primary-color)',
        border: 'none',
        borderRadius: '0.5rem',
        fontWeight: 'bold',
        color: 'white',
        cursor: 'pointer',
        transition: '0.3s'
      }}
      onMouseOver={e => e.target.style.background = 'var(--secondary-color)'}
      onMouseOut={e => e.target.style.background = 'var(--primary-color)'}
    >
      {children}
    </button>
  )
}