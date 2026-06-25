import { useState } from 'react'
import { usePortfolio } from '../../../context/PortfolioContext'
import Field, { input } from '../../ui/Field'

export default function SkillsEditor() {
  const { portfolio, updateSection } = usePortfolio()
  const section = portfolio.sections.find(s => s.type === 'skills')
  const skills = section.data.skills

  // Local state just for the "new skill" input field
  // We don't put this in global context because it's temporary UI state
  const [newSkill, setNewSkill] = useState('')

  const addSkill = () => {
    const trimmed = newSkill.trim()
    if (!trimmed) return               // ignore empty
    if (skills.includes(trimmed)) return  // ignore duplicates
    updateSection('skills', { skills: [...skills, trimmed] })
    setNewSkill('')                    // clear the input after adding
  }

  const removeSkill = (skillToRemove) => {
    updateSection('skills', {
      skills: skills.filter(s => s !== skillToRemove)
    })
  }

  // Allow pressing Enter to add a skill (better UX)
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addSkill()
    }
  }

  return (
    <div style={styles.form}>

      {/* Existing skills as removable tags */}
      <Field label="Your Skills">
        <div style={styles.tagGrid}>
          {skills.map(skill => (
            <div key={skill} style={styles.tag}>
              <span>{skill}</span>
              <button
                style={styles.removeBtn}
                onClick={() => removeSkill(skill)}
                title={`Remove ${skill}`}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </Field>

      {/* Add new skill */}
      <Field label="Add a Skill" hint="Press Enter or click Add">
        <div style={styles.addRow}>
          <input
            style={{ ...input, flex: 1 }}
            value={newSkill}
            onChange={e => setNewSkill(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="e.g. TypeScript"
          />
          <button style={styles.addBtn} onClick={addSkill}>
            Add
          </button>
        </div>
      </Field>

    </div>
  )
}

const styles = {
  form: { display: 'flex', flexDirection: 'column', gap: '16px' },
  tagGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    padding: '4px 0',
  },
  tag: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    background: '#E1F5EE',
    border: '1px solid #9FE1CB',
    borderRadius: '20px',
    padding: '4px 10px 4px 12px',
    fontSize: '13px',
    color: '#085041',
    fontWeight: '500',
  },
  removeBtn: {
    background: 'none',
    border: 'none',
    color: '#1D9E75',
    fontSize: '16px',
    lineHeight: 1,
    padding: '0',
    cursor: 'pointer',
    fontWeight: '300',
  },
  addRow: {
    display: 'flex',
    gap: '8px',
  },
  addBtn: {
    background: '#1D9E75',
    color: '#fff',
    border: 'none',
    borderRadius: '7px',
    padding: '8px 16px',
    fontSize: '13px',
    fontWeight: '500',
    cursor: 'pointer',
  },
}