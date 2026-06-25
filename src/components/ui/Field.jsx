// Field is a pure UI component — just label + input wrapper.
// We use it in every editor form. Keeping it here means if we
// ever want to change input styling globally, we change it once.

export default function Field({ label, hint, children }) {
  return (
    <div style={styles.field}>
      <label style={styles.label}>{label}</label>
      {hint && <p style={styles.hint}>{hint}</p>}
      {children}
    </div>
  )
}

// Shared input styles — export these so editors can use them directly
export const input = {
  width: '100%',
  padding: '8px 10px',
  border: '1px solid #E2E8E4',
  borderRadius: '7px',
  fontSize: '13px',
  color: '#2C2C2A',
  background: '#ffffff',
  outline: 'none',
  transition: 'border-color 0.15s',
}

export const textarea = {
  ...input,
  resize: 'vertical',
  minHeight: '80px',
  lineHeight: '1.5',
}

const styles = {
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
  },
  label: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#5F5E5A',
    textTransform: 'uppercase',
    letterSpacing: '0.4px',
  },
  hint: {
    fontSize: '11px',
    color: '#888780',
    marginTop: '-2px',
  },
}