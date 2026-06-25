export default function SkillsPreview({ data, theme }) {
  if (!data.skills?.length) return null

  return (
    <section style={styles.section}>

      <h2 style={{ ...styles.heading, color: theme.accent }}>Skills</h2>
      <div style={{ ...styles.underline, background: theme.accent }} />

      <div style={styles.tagGrid}>
        {data.skills.map(skill => (
          <span
            key={skill}
            style={{
              ...styles.tag,
              // Use accent color with low opacity for background
              background: theme.accent + '18',   // hex + 18 = ~10% opacity
              color: theme.accent,
              border: `1px solid ${theme.accent}40`, // 40 = ~25% opacity
            }}
          >
            {skill}
          </span>
        ))}
      </div>

    </section>
  )
}

const styles = {
  section: {
    padding: '40px 32px',
    background: '#ffffff',
  },
  heading: {
    fontSize: '22px',
    fontWeight: '700',
    margin: '0 0 8px',
    letterSpacing: '-0.3px',
  },
  underline: {
    width: '36px',
    height: '3px',
    borderRadius: '2px',
    marginBottom: '20px',
  },
  tagGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
  },
  tag: {
    padding: '6px 16px',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: '600',
    letterSpacing: '0.2px',
  },
}