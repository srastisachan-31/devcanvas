export default function ContactPreview({ data, theme }) {
  return (
    <section style={{
      padding: '48px 32px',
      textAlign: 'center',
      background: '#ffffff',
      borderTop: '3px solid ' + theme.accent
    }}>

      <h2 style={styles.heading}>
        {data.heading}
      </h2>

      <p style={styles.subtext}>
        {data.subtext}
      </p>

      {data.email && (
        <a
          href={`mailto:${data.email}`}
          style={{
            ...styles.emailBtn,
            background: theme.accent
          }}
        >
          {data.email}
        </a>
      )}

    </section>
  )
}


const styles = {
  heading: {
    fontSize: '26px',
    fontWeight: '700',
    color: '#085041',
    margin: '0 0 12px',
    letterSpacing: '-0.4px',
  },

  subtext: {
    fontSize: '14px',
    color: '#5F5E5A',
    maxWidth: '420px',
    margin: '0 auto 28px',
    lineHeight: '1.7',
  },

  emailBtn: {
    display: 'inline-block',
    color: '#ffffff',
    textDecoration: 'none',
    padding: '12px 28px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
  },
}