export default function AboutPreview({ data, theme }) {
  return (
    <section style={styles.section}>

      <h2 style={{ ...styles.heading, color: theme.accent }}>About Me</h2>
      <div style={{ ...styles.underline, background: theme.accent }} />

      <p style={styles.description}>{data.description}</p>

      {/* Links row — only shows links that have a value */}
      <div style={styles.links}>
        {data.email && (
          <a href={`mailto:${data.email}`} style={{ ...styles.link, color: theme.accent }}>
            ✉ {data.email}
          </a>
        )}
        {data.github && (
          <a href={data.github} target="_blank" rel="noreferrer"
            style={{ ...styles.link, color: theme.accent }}>
            ⌥ GitHub
          </a>
        )}
        {data.linkedin && (
          <a href={data.linkedin} target="_blank" rel="noreferrer"
            style={{ ...styles.link, color: theme.accent }}>
            in LinkedIn
          </a>
        )}
        {data.website && (
          <a href={data.website} target="_blank" rel="noreferrer"
            style={{ ...styles.link, color: theme.accent }}>
            🌐 Website
          </a>
        )}
      </div>

    </section>
  )
}

const styles = {
  section: {
    padding: '40px 32px',
    background: '#F8FFFE',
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
  description: {
    fontSize: '14px',
    color: '#5F5E5A',
    lineHeight: '1.8',
    maxWidth: '600px',
    margin: '0 0 24px',
  },
  links: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '16px',
  },
  link: {
    fontSize: '13px',
    fontWeight: '500',
    textDecoration: 'none',
  },
}