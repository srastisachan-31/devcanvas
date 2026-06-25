import { usePortfolio } from '../../../context/PortfolioContext'
import Field, { input, textarea } from '../../ui/Field'
import AIButton from '../../ui/AIButton'

export default function AboutEditor() {
  const { portfolio, updateSection } = usePortfolio()
  const section = portfolio.sections.find(s => s.type === 'about')
  const data = section.data

  // Hero data bhi lete hain taaki AI ko context mile
  const hero = portfolio.sections.find(s => s.type === 'hero')
  const heroData = hero.data

  const handleChange = (e) => {
    updateSection('about', { [e.target.name]: e.target.value })
  }

  return (
    <div style={styles.form}>

      <Field label="About Description">
        <div style={styles.colStack}>
          <textarea
            style={textarea}
            name="description"
            value={data.description}
            onChange={handleChange}
            placeholder="I am a passionate developer..."
          />
          <AIButton
            prompt={`Write a compelling "About Me" paragraph for a developer portfolio.
            Name: ${heroData.name}
            Tagline: ${heroData.tagline}
            Location: ${heroData.location}
            Write 3-4 sentences. Be genuine, professional, and specific. 
            Only return the paragraph text.`}
            onResult={(text) => updateSection('about', { description: text })}
          />
        </div>
      </Field>

      <Field label="Email">
        <input style={input} name="email" value={data.email}
          onChange={handleChange} placeholder="you@email.com" />
      </Field>

      <Field label="GitHub URL">
        <input style={input} name="github" value={data.github}
          onChange={handleChange} placeholder="https://github.com/username" />
      </Field>

      <Field label="LinkedIn URL">
        <input style={input} name="linkedin" value={data.linkedin}
          onChange={handleChange} placeholder="https://linkedin.com/in/username" />
      </Field>

      <Field label="Personal Website" hint="Optional">
        <input style={input} name="website" value={data.website}
          onChange={handleChange} placeholder="https://yoursite.com" />
      </Field>

    </div>
  )
}

const styles = {
  form: { display: 'flex', flexDirection: 'column', gap: '16px' },
  colStack: { display: 'flex', flexDirection: 'column', gap: '8px' },
}