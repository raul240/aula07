export function DefaultInput({ type, placeholder, Icon }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      border: '0.0625rem solid var(--text-muted)',
      borderRadius: '0.5rem',
      padding: '0 0.5rem'
    }}>
      <Icon size="1.25rem" />

      <input
        type={type}
        placeholder={placeholder}
        style={{
          height: '3rem',
          width: '100%',
          background: 'transparent',
          border: 'none',
          outline: 'none',
          color: 'var(--text-main)',
          paddingLeft: '0.5rem'
        }}
      />
    </div>
  )
}