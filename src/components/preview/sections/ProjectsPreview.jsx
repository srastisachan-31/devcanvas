export default function ProjectsPreview({ data, theme }) {
  if (!data.projects?.length) return null

  return (
    <section style={styles.section}>
      <h2 style={{ ...styles.heading, color: theme.accent }}>Projects</h2>
      <div style={{ ...styles.underline, background: theme.accent }} />
      <div style={styles.grid}>
        {data.projects.map(project => (
          <div key={project.id} style={styles.card}>
            <div style={{ ...styles.cardBar, background: theme.accent }} />
            <div style={styles.cardBody}>
              <h3 style={styles.projectTitle}>{project.title}</h3>
              <p style={styles.projectDesc}>{project.description}</p>
              {project.tech?.length > 0 && (
                <div style={styles.techRow}>
                  {project.tech.map(t => (
                    <span key={t} style={styles.techTag}>{t}</span>
                  ))}
                </div>
              )}
              <div style={styles.cardLinks}>
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" style={{ ...styles.cardLink, color: theme.accent }}>
                    GitHub
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer" style={{ ...styles.cardLink, color: theme.accent }}>
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

const styles = {
  section: { padding: '40px 32px', background: '#F8FFFE' },
  heading: { fontSize: '22px', fontWeight: '700', margin: '0 0 8px', letterSpacing: '-0.3px' },
  underline: { width: '36px', height: '3px', borderRadius: '2px', marginBottom: '20px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' },
  card: { border: '1px solid #E2E8E4', borderRadius: '10px', overflow: 'hidden', background: '#ffffff' },
  cardBar: { height: '4px' },
  cardBody: { padding: '18px', display: 'flex', flexDirection: 'column', gap: '10px' },
  projectTitle: { fontSize: '15px', fontWeight: '700', color: '#085041', margin: 0 },
  projectDesc: { fontSize: '13px', color: '#5F5E5A', lineHeight: '1.6', margin: 0 },
  techRow: { display: 'flex', flexWrap: 'wrap', gap: '6px' },
  techTag: { background: '#F1EFE8', color: '#5F5E5A', fontSize: '11px', fontWeight: '600', padding: '3px 9px', borderRadius: '4px' },
  cardLinks: { display: 'flex', gap: '14px', marginTop: '4px' },
  cardLink: { fontSize: '13px', fontWeight: '600', textDecoration: 'none' },
}