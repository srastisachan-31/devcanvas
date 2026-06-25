import { usePortfolio } from '../../../context/PortfolioContext'
import Field, { input, textarea } from '../../ui/Field'
import AIButton from '../../ui/AIButton'

export default function ProjectsEditor() {
  const { portfolio, addProject, updateProject, deleteProject } = usePortfolio()
  const section = portfolio.sections.find(s => s.type === 'projects')
  const projects = section.data.projects

  const handleProjectChange = (projectId, e) => {
    updateProject(projectId, { [e.target.name]: e.target.value })
  }

  const handleTechChange = (projectId, value) => {
    const techArray = value.split(',').map(t => t.trim()).filter(Boolean)
    updateProject(projectId, { tech: techArray })
  }

  return (
    <div style={styles.container}>
      {projects.map((project, index) => (
        <div key={project.id} style={styles.card}>

          <div style={styles.cardHeader}>
            <span style={styles.cardTitle}>Project {index + 1}</span>
            <button style={styles.deleteBtn}
              onClick={() => deleteProject(project.id)}>
              Delete
            </button>
          </div>

          <div style={styles.form}>

            <Field label="Project Title">
              <input style={input} name="title" value={project.title}
                onChange={e => handleProjectChange(project.id, e)}
                placeholder="My Awesome Project" />
            </Field>

            <Field label="Description">
              <div style={styles.colStack}>
                <textarea
                  style={textarea}
                  name="description"
                  value={project.description}
                  onChange={e => handleProjectChange(project.id, e)}
                  placeholder="A web app that..."
                />
                <AIButton
                  prompt={`Write a concise project description (2-3 sentences) for a developer portfolio.
                  Project name: ${project.title}
                  Tech stack: ${project.tech.join(', ') || 'not specified'}
                  Focus on what it does, the problem it solves, and what makes it interesting.
                  Only return the description text.`}
                  onResult={(text) => updateProject(project.id, { description: text })}
                />
              </div>
            </Field>

            <Field label="Tech Stack" hint="Comma separated">
              <input style={input}
                value={project.tech.join(', ')}
                onChange={e => handleTechChange(project.id, e.target.value)}
                placeholder="React, Node.js, MongoDB" />
            </Field>

            <Field label="GitHub URL">
              <input style={input} name="github" value={project.github}
                onChange={e => handleProjectChange(project.id, e)}
                placeholder="https://github.com/..." />
            </Field>

            <Field label="Live URL" hint="Optional">
              <input style={input} name="live" value={project.live}
                onChange={e => handleProjectChange(project.id, e)}
                placeholder="https://myapp.com" />
            </Field>

          </div>
        </div>
      ))}

      <button style={styles.addBtn} onClick={addProject}>
        + Add Project
      </button>
    </div>
  )
}

const styles = {
  container: { display: 'flex', flexDirection: 'column', gap: '16px' },
  card: { border: '1px solid #E2E8E4', borderRadius: '10px', overflow: 'hidden' },
  cardHeader: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '10px 14px', background: '#FAFAF8', borderBottom: '1px solid #E2E8E4',
  },
  cardTitle: { fontSize: '12px', fontWeight: '600', color: '#5F5E5A', textTransform: 'uppercase', letterSpacing: '0.4px' },
  deleteBtn: { background: 'none', border: '1px solid #E2E8E4', borderRadius: '6px', padding: '3px 10px', fontSize: '12px', color: '#888780', cursor: 'pointer' },
  form: { display: 'flex', flexDirection: 'column', gap: '14px', padding: '14px' },
  colStack: { display: 'flex', flexDirection: 'column', gap: '8px' },
  addBtn: { width: '100%', padding: '10px', background: 'none', border: '1px dashed #9FE1CB', borderRadius: '8px', color: '#1D9E75', fontSize: '13px', fontWeight: '500', cursor: 'pointer' },
}