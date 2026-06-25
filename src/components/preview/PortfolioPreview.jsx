import { usePortfolio } from '../../context/PortfolioContext'
import HeroPreview from './sections/HeroPreview'
import AboutPreview from './sections/AboutPreview'
import SkillsPreview from './sections/SkillsPreview'
import ProjectsPreview from './sections/ProjectsPreview'
import ContactPreview from './sections/ContactPreview'

const previewMap = {
  hero:     HeroPreview,
  about:    AboutPreview,
  skills:   SkillsPreview,
  projects: ProjectsPreview,
  contact:  ContactPreview,
}

export default function PortfolioPreview() {
  const { portfolio } = usePortfolio()
  const { sections, theme } = portfolio

  return (
    <div style={{
      ...styles.page,
      // Font yahan apply hota hai — sab child elements inherit karenge
      fontFamily: `'${theme.font}', system-ui, sans-serif`,
    }}>
      {sections
        .filter(s => s.visible)
        .map(section => {
          const PreviewComponent = previewMap[section.type]
          if (!PreviewComponent) return null
          return (
            <PreviewComponent
              key={section.id}
              data={section.data}
              theme={theme}
            />
          )
        })}
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100%',
    background: '#ffffff',
    boxShadow: '0 0 0 1px #E2E8E4',
    margin: '16px',
    borderRadius: '8px',
    overflow: 'hidden',
  },
}