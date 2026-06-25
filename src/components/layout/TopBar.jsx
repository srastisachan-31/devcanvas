// TopBar is a pure presentational component.
// It receives callback props from App — it doesn't know what they do.
// This keeps it reusable and easy to test.

export default function TopBar({ onExport, onReset }) {
  return (
    <header style={styles.bar}>

      {/* ── Brand ── */}
      <div style={styles.brand}>
        <div style={styles.dot} />
        <span style={styles.logo}>DevCanvas</span>
      </div>

      {/* ── Actions ── */}
      <div style={styles.actions}>
        <button style={styles.ghostBtn} onClick={onReset}>
          Reset
        </button>
        <button style={styles.exportBtn} onClick={onExport}>
          ↓ Export HTML
        </button>
      </div>

    </header>
  )
}

// ── Styles ────────────────────────────────────────────────────────────────────
// We use plain JS objects for styles here (no CSS file needed for layout
// components). For larger components we'll use a separate CSS file.

const styles = {
  bar: {
    height: '52px',
    background: '#ffffff',
    borderBottom: '1px solid #E2E8E4',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 20px',
    flexShrink: 0,       // ← important: don't let TopBar shrink
    zIndex: 10,
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  dot: {
    width: '22px',
    height: '22px',
    borderRadius: '6px',
    background: '#1D9E75',
  },
  logo: {
    fontWeight: '600',
    fontSize: '16px',
    color: '#085041',
    letterSpacing: '-0.3px',
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  ghostBtn: {
    background: 'none',
    border: '1px solid #D3D1C7',
    borderRadius: '8px',
    padding: '6px 14px',
    fontSize: '13px',
    color: '#5F5E5A',
    fontWeight: '500',
  },
  exportBtn: {
    background: '#1D9E75',
    border: 'none',
    borderRadius: '8px',
    padding: '6px 16px',
    fontSize: '13px',
    color: '#ffffff',
    fontWeight: '500',
  },
}