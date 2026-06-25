export default function HeroPreview({ data, theme }) {
  return (
    <section style={{ ...styles.section, borderBottom: `3px solid ${theme.accent}` }}>

      {/* Avatar — shows initials if no image URL provided */}
      <div style={{ ...styles.avatar, border: `3px solid ${theme.accent}` }}>
        {data.avatar
          ? <img src={data.avatar} alt={data.name} style={styles.avatarImg} />
          : <span style={{ ...styles.initials, color: theme.accent }}>
              {data.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
            </span>
        }
      </div>

      <h1 style={styles.name}>{data.name}</h1>

      <p style={{ ...styles.tagline, color: theme.accent }}>{data.tagline}</p>

      {data.bio && <p style={styles.bio}>{data.bio}</p>}

      {data.location && (
        <p style={styles.location}>📍 {data.location}</p>
      )}

    </section>
  )
}

const styles = {
  section: {
    textAlign: 'center',
    padding: '48px 32px 36px',
    background: '#ffffff',
  },
  avatar: {
    width: '88px',
    height: '88px',
    borderRadius: '50%',
    margin: '0 auto 20px',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#E1F5EE',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  initials: {
    fontSize: '28px',
    fontWeight: '700',
  },
  name: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#085041',
    letterSpacing: '-0.5px',
    margin: '0 0 8px',
  },
  tagline: {
    fontSize: '16px',
    fontWeight: '500',
    margin: '0 0 16px',
  },
  bio: {
    fontSize: '14px',
    color: '#5F5E5A',
    maxWidth: '480px',
    margin: '0 auto 12px',
    lineHeight: '1.7',
  },
  location: {
    fontSize: '13px',
    color: '#888780',
    margin: 0,
  },
}