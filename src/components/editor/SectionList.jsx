import { useState } from 'react'
import { usePortfolio } from '../../context/PortfolioContext'
import SectionItem from './SectionItem'
import HeroEditor from './editors/HeroEditor'
import AboutEditor from './editors/AboutEditor'
import SkillsEditor from './editors/SkillsEditor'
import ProjectsEditor from './editors/ProjectsEditor'
import ContactEditor from './editors/ContactEditor'

const editorMap = {
  hero:     <HeroEditor />,
  about:    <AboutEditor />,
  skills:   <SkillsEditor />,
  projects: <ProjectsEditor />,
  contact:  <ContactEditor />,
}

export default function SectionList() {
  const { portfolio, reorderSections } = usePortfolio()
  const [dragIndex, setDragIndex] = useState(null)
  const [overIndex, setOverIndex] = useState(null)

  const handleDragStart = (index) => {
    setDragIndex(index)
  }

  const handleDragOver = (e, index) => {
    e.preventDefault()
    setOverIndex(index)
  }

  const handleDrop = (index) => {
    if (dragIndex === null || dragIndex === index) {
      setDragIndex(null)
      setOverIndex(null)
      return
    }
    reorderSections(dragIndex, index)
    setDragIndex(null)
    setOverIndex(null)
  }

  const handleDragEnd = () => {
    setDragIndex(null)
    setOverIndex(null)
  }

  return (
    <div style={{ padding: '16px' }}>
      {portfolio.sections.map((section, index) => (
        <div
          key={section.id}
          draggable
          onDragStart={() => handleDragStart(index)}
          onDragOver={(e) => handleDragOver(e, index)}
          onDrop={() => handleDrop(index)}
          onDragEnd={handleDragEnd}
          style={{
            marginBottom: '12px',
            opacity: dragIndex === index ? 0.4 : 1,
            borderRadius: '10px',
            border: overIndex === index && dragIndex !== index
              ? '2px dashed #1D9E75'
              : '2px solid transparent',
            transition: 'opacity 0.2s, border 0.15s',
          }}
        >
          <SectionItem section={section}>
            {editorMap[section.type]}
          </SectionItem>
        </div>
      ))}
    </div>
  )
}