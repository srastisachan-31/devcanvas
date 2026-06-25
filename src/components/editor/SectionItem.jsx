import { useState } from 'react'
import { usePortfolio } from '../../context/PortfolioContext'

export default function SectionItem({ section, dragHandleProps, children }) {
  const { toggleSection } = usePortfolio()
  const [isOpen, setIsOpen] = useState(true)

  const labels = {
    hero:     '👤  Hero',
    about:    '📝  About',
    skills:   '⚡  Skills',
    projects: '🗂️  Projects',
    contact:  '✉️  Contact',
  }

  return (
    <div style={{
      border: '1px solid #E2E8E4',
      borderRadius: '10px',
      overflow: 'hidden',
      background: '#ffffff',
      opacity: section.visible ? 1 : 0.5,
      transition: 'opacity 0.2s',
    }}>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        padding: '10px 12px',
        background: '#FAFAF8',
        borderBottom: '1px solid #E2E8E4',
        gap: '8px',
      }}>

        <span
          style={{
            fontSize: '16px',
            color: '#B4B2A9',
            cursor: 'grab',
            lineHeight: 1,
            userSelect: 'none',
            padding: '4px',
          }}
          {...(dragHandleProps || {})}
        >
          ⠿
        </span>

        <button
          style={{
            flex: 1,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'none',
            border: 'none',
            padding: '0',
            cursor: 'pointer',
          }}
          onClick={() => setIsOpen(o => !o)}
        >
          <span style={{ fontSize: '13px', fontWeight: '600', color: '#2C2C2A' }}>
            {labels[section.type]}
          </span>
          <span style={{ fontSize: '12px', color: '#888780' }}>
            {isOpen ? '▾' : '▸'}
          </span>
        </button>

        <button
          style={{
            background: 'none',
            border: 'none',
            fontSize: '15px',
            cursor: 'pointer',
            padding: '0 4px',
            color: section.visible ? '#1D9E75' : '#B4B2A9',
          }}
          onClick={() => toggleSection(section.id)}
        >
          {section.visible ? '👁' : '👁'}
        </button>

      </div>

      {isOpen && (
        <div style={{ padding: '16px' }}>
          {children}
        </div>
      )}

    </div>
  )
}