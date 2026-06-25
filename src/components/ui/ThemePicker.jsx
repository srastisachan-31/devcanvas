import { usePortfolio } from '../../context/PortfolioContext'

// Preset colors — user inme se choose kar sakta hai
const COLORS = [
  { name: 'Teal',    value: '#1D9E75' },
  { name: 'Blue',    value: '#2563EB' },
  { name: 'Purple',  value: '#7C3AED' },
  { name: 'Rose',    value: '#E11D48' },
  { name: 'Orange',  value: '#EA580C' },
  { name: 'Indigo',  value: '#4F46E5' },
]

const FONTS = ['Inter', 'Georgia', 'Courier New']

export default function ThemePicker() {
  const { portfolio, updateTheme } = usePortfolio()
  const { theme } = portfolio

  return (
    <div style={styles.container}>

      <p style={styles.label}>ACCENT COLOR</p>
      <div style={styles.colorRow}>
        {COLORS.map(color => (
          <button
            key={color.value}
            title={color.name}
            onClick={() => updateTheme({ accent: color.value })}
            style={{
              ...styles.colorBtn,
              background: color.value,
              // Ring around selected color
              boxShadow: theme.accent === color.value
                ? `0 0 0 2px #fff, 0 0 0 4px ${color.value}`
                : 'none',
            }}
          />
        ))}

        {/* Custom color input */}
        <input
          type="color"
          value={theme.accent}
          onChange={e => updateTheme({ accent: e.target.value })}
          style={styles.colorInput}
          title="Custom color"
        />
      </div>

      <p style={styles.label}>FONT</p>
      <div style={styles.fontRow}>
        {FONTS.map(font => (
          <button
            key={font}
            onClick={() => updateTheme({ font })}
            style={{
              ...styles.fontBtn,
              fontFamily: font,
              background: theme.font === font ? theme.accent : '#F1EFE8',
              color: theme.font === font ? '#fff' : '#5F5E5A',
              borderColor: theme.font === font ? theme.accent : '#E2E8E4',
            }}
          >
            {font}
          </button>
        ))}
      </div>

    </div>
  )
}

const styles = {
  container: {
    padding: '14px 16px',
    borderTop: '1px solid #E2E8E4',
    background: '#FAFAF8',
  },
  label: {
    fontSize: '10px',
    fontWeight: '700',
    color: '#888780',
    letterSpacing: '0.6px',
    margin: '0 0 8px',
  },
  colorRow: {
    display: 'flex',
    gap: '8px',
    alignItems: 'center',
    marginBottom: '14px',
  },
  colorBtn: {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    border: 'none',
    cursor: 'pointer',
    transition: 'box-shadow 0.15s',
    flexShrink: 0,
  },
  colorInput: {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    border: '1px solid #E2E8E4',
    padding: '0',
    cursor: 'pointer',
    background: 'none',
  },
  fontRow: {
    display: 'flex',
    gap: '8px',
  },
  fontBtn: {
    padding: '5px 12px',
    borderRadius: '6px',
    border: '1px solid',
    fontSize: '12px',
    cursor: 'pointer',
    transition: 'all 0.15s',
  },
}