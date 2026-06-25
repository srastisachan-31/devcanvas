// Yeh function poora portfolio ek self-contained HTML file mein convert karta hai
// Koi dependency nahi — sirf ek .html file jo kahi bhi open ho sake

export function exportHTML(portfolio) {
  const { sections, theme } = portfolio

  // Helper — sirf visible sections filter karo
  const visible = sections.filter(s => s.visible)

  // Hero section ka data
  const hero = visible.find(s => s.type === 'hero')?.data || {}
  const about = visible.find(s => s.type === 'about')?.data || {}
  const skills = visible.find(s => s.type === 'skills')?.data || {}
  const projects = visible.find(s => s.type === 'projects')?.data || {}
  const contact = visible.find(s => s.type === 'contact')?.data || {}

  // Initials for avatar fallback
  const initials = hero.name
    ? hero.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : 'YN'

  // Skills HTML
  const skillsHTML = (skills.skills || [])
    .map(s => `<span class="skill-tag">${s}</span>`)
    .join('')

  // Projects HTML
  const projectsHTML = (projects.projects || []).map(p => `
    <div class="project-card">
      <div class="project-bar"></div>
      <div class="project-body">
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.description}</p>
        <div class="tech-row">
          ${(p.tech || []).map(t => `<span class="tech-tag">${t}</span>`).join('')}
        </div>
        <div class="project-links">
          ${p.github ? `<a href="${p.github}" target="_blank">↗ GitHub</a>` : ''}
          ${p.live ? `<a href="${p.live}" target="_blank">🌐 Live Demo</a>` : ''}
        </div>
      </div>
    </div>
  `).join('')

  // About links
  const aboutLinks = [
    about.email ? `<a href="mailto:${about.email}">✉ ${about.email}</a>` : '',
    about.github ? `<a href="${about.github}" target="_blank">⌥ GitHub</a>` : '',
    about.linkedin ? `<a href="${about.linkedin}" target="_blank">in LinkedIn</a>` : '',
    about.website ? `<a href="${about.website}" target="_blank">🌐 Website</a>` : '',
  ].filter(Boolean).join('')

  // Full HTML page
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${hero.name || 'Portfolio'}</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet"/>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root { --accent: ${theme.accent}; --font: '${theme.font}', system-ui, sans-serif; }
    body { font-family: var(--font); color: #2C2C2A; line-height: 1.6; background: #f8f9fa; }
    .page { max-width: 860px; margin: 40px auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08); }

    /* Hero */
    .hero { text-align: center; padding: 56px 32px 40px; border-bottom: 3px solid var(--accent); background: #fff; }
    .avatar { width: 96px; height: 96px; border-radius: 50%; border: 3px solid var(--accent); background: #E1F5EE; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; font-size: 32px; font-weight: 700; color: var(--accent); overflow: hidden; }
    .avatar img { width: 100%; height: 100%; object-fit: cover; }
    .hero h1 { font-size: 36px; font-weight: 700; color: #085041; letter-spacing: -0.5px; margin-bottom: 8px; }
    .tagline { font-size: 17px; color: var(--accent); font-weight: 500; margin-bottom: 16px; }
    .bio { font-size: 15px; color: #5F5E5A; max-width: 500px; margin: 0 auto 12px; }
    .location { font-size: 13px; color: #888780; }

    /* Sections */
    section { padding: 44px 40px; }
    section:nth-child(even) { background: #F8FFFE; }
    h2 { font-size: 24px; font-weight: 700; color: var(--accent); margin-bottom: 8px; }
    .underline { width: 36px; height: 3px; background: var(--accent); border-radius: 2px; margin-bottom: 24px; }

    /* About */
    .about-desc { font-size: 15px; color: #5F5E5A; line-height: 1.8; margin-bottom: 20px; max-width: 600px; }
    .about-links { display: flex; flex-wrap: wrap; gap: 16px; }
    .about-links a { color: var(--accent); text-decoration: none; font-size: 14px; font-weight: 500; }

    /* Skills */
    .skills-grid { display: flex; flex-wrap: wrap; gap: 10px; }
    .skill-tag { padding: 6px 18px; border-radius: 20px; font-size: 13px; font-weight: 600; background: color-mix(in srgb, var(--accent) 12%, white); color: var(--accent); border: 1px solid color-mix(in srgb, var(--accent) 30%, white); }

    /* Projects */
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; }
    .project-card { border: 1px solid #E2E8E4; border-radius: 10px; overflow: hidden; background: #fff; }
    .project-bar { height: 4px; background: var(--accent); }
    .project-body { padding: 18px; display: flex; flex-direction: column; gap: 10px; }
    .project-title { font-size: 16px; font-weight: 700; color: #085041; }
    .project-desc { font-size: 13px; color: #5F5E5A; line-height: 1.6; }
    .tech-row { display: flex; flex-wrap: wrap; gap: 6px; }
    .tech-tag { background: #F1EFE8; color: #5F5E5A; font-size: 11px; font-weight: 600; padding: 3px 9px; border-radius: 4px; }
    .project-links { display: flex; gap: 14px; }
    .project-links a { color: var(--accent); text-decoration: none; font-size: 13px; font-weight: 600; }

    /* Contact */
    .contact { text-align: center; border-top: 3px solid var(--accent); }
    .contact h2 { font-size: 28px; color: #085041; }
    .contact p { font-size: 15px; color: #5F5E5A; max-width: 420px; margin: 12px auto 28px; }
    .email-btn { display: inline-block; background: var(--accent); color: #fff; text-decoration: none; padding: 13px 32px; border-radius: 8px; font-size: 15px; font-weight: 600; }

    @media (max-width: 600px) {
      .hero h1 { font-size: 26px; }
      section { padding: 32px 20px; }
      .projects-grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <div class="page">

    <!-- Hero -->
    <div class="hero">
      <div class="avatar">
        ${hero.avatar
          ? `<img src="${hero.avatar}" alt="${hero.name}" />`
          : initials
        }
      </div>
      <h1>${hero.name || 'Your Name'}</h1>
      <p class="tagline">${hero.tagline || ''}</p>
      ${hero.bio ? `<p class="bio">${hero.bio}</p>` : ''}
      ${hero.location ? `<p class="location">📍 ${hero.location}</p>` : ''}
    </div>

    <!-- About -->
    ${about.description ? `
    <section>
      <h2>About Me</h2>
      <div class="underline"></div>
      <p class="about-desc">${about.description}</p>
      <div class="about-links">${aboutLinks}</div>
    </section>` : ''}

    <!-- Skills -->
    ${skillsHTML ? `
    <section>
      <h2>Skills</h2>
      <div class="underline"></div>
      <div class="skills-grid">${skillsHTML}</div>
    </section>` : ''}

    <!-- Projects -->
    ${projectsHTML ? `
    <section>
      <h2>Projects</h2>
      <div class="underline"></div>
      <div class="projects-grid">${projectsHTML}</div>
    </section>` : ''}

    <!-- Contact -->
    ${contact.heading ? `
    <section class="contact">
      <h2>${contact.heading}</h2>
      <p>${contact.subtext || ''}</p>
      ${contact.email ? `<a href="mailto:${contact.email}" class="email-btn">✉ ${contact.email}</a>` : ''}
    </section>` : ''}

  </div>
</body>
</html>`

  // File download trigger karo
  const blob = new Blob([html], { type: 'text/html' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = (hero.name || 'portfolio').replace(/\s+/g, '-').toLowerCase() + '.html'
  a.click()
  URL.revokeObjectURL(url)
}