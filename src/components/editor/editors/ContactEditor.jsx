import { usePortfolio } from '../../../context/PortfolioContext'
import Field, { input, textarea } from '../../ui/Field'

export default function ContactEditor() {
  const { portfolio, updateSection } = usePortfolio()
  const section = portfolio.sections.find(s => s.type === 'contact')
  const data = section.data

  const handleChange = (e) => {
    updateSection('contact', { [e.target.name]: e.target.value })
  }

  return (
    <div style={styles.form}>

      <Field label="Section Heading">
        <input
          style={input}
          name="heading"
          value={data.heading}
          onChange={handleChange}
          placeholder="Let's work together"
        />
      </Field>

      <Field label="Subtext" hint="A sentence inviting people to reach out">
        <textarea
          style={{ ...textarea, minHeight: '60px' }}
          name="subtext"
          value={data.subtext}
          onChange={handleChange}
          placeholder="I am open to freelance and full-time roles..."
        />
      </Field>

      <Field label="Contact Email">
        <input
          style={input}
          name="email"
          value={data.email}
          onChange={handleChange}
          placeholder="you@email.com"
        />
      </Field>

    </div>
  )
}

const styles = { form: { display: 'flex', flexDirection: 'column', gap: '16px' } }