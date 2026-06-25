import { usePortfolio } from '../../../context/PortfolioContext'
import Field, { input, textarea } from '../../ui/Field'
import AIButton from '../../ui/AIButton'

export default function HeroEditor() {
  const { portfolio, updateSection } = usePortfolio()
  const section = portfolio.sections.find(s => s.type === 'hero')
  const data = section.data

  const handleChange = (e) => {
    updateSection('hero', { [e.target.name]: e.target.value })
  }

  return (
    <div style={styles.form}>

      <Field label="Full Name">
        <input
          style={input}
          name="name"
          value={data.name}
          onChange={handleChange}
          placeholder="Jane Doe"
        />
      </Field>

      {/* Tagline field + AI button side by side */}
      <Field label="Tagline">
        <div style={styles.row}>
          <input
            style={{ ...input, flex: 1 }}
            name="tagline"
            value={data.tagline}
            onChange={handleChange}
            placeholder="Full-Stack Developer"
          />
          <AIButton
            prompt={`Write a short, punchy professional tagline for a developer named ${data.name}. 
            Only return the tagline text, nothing else. Max 8 words.`}
            onResult={(text) => updateSection('hero', { tagline: text })}
            small
          />
        </div>
      </Field>

      {/* Bio field + AI button */}
      <Field label="Short Bio" hint="2-3 sentences">
        <div style={styles.colStack}>
          <textarea
            style={textarea}
            name="bio"
            value={data.bio}
            onChange={handleChange}
            placeholder="I build things for the web..."
          />
          <AIButton
            prompt={`Write a short professional bio (2-3 sentences) for a developer named ${data.name} 
            whose tagline is "${data.tagline}". 
            Make it personal, confident and engaging. Only return the bio text.`}
            onResult={(text) => updateSection('hero', { bio: text })}
          />
        </div>
      </Field>

      <Field label="Location">
        <input
          style={input}
          name="location"
          value={data.location}
          onChange={handleChange}
          placeholder="New Delhi, India"
        />
      </Field>

      <Field label="Avatar URL" hint="Paste a link to your photo">
        <input
          style={input}
          name="avatar"
          value={data.avatar}
          onChange={handleChange}
          placeholder="https://..."
        />
      </Field>

    </div>
  )
}

const styles = {
  form: { display: 'flex', flexDirection: 'column', gap: '16px' },
  row: { display: 'flex', gap: '8px', alignItems: 'center' },
  colStack: { display: 'flex', flexDirection: 'column', gap: '8px' },
}