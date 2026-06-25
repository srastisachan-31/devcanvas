import TopBar from './components/layout/TopBar'
import SplitPanel from './components/layout/SplitPanel'
import SectionList from './components/editor/SectionList'
import PortfolioPreview from './components/preview/PortfolioPreview'
import ThemePicker from './components/ui/ThemePicker'
import { usePortfolio } from './context/PortfolioContext'
import { exportHTML } from './utils/exportHTML'

export default function App() {
  const { portfolio, resetPortfolio } = usePortfolio()

  const handleExport = () => {
    exportHTML(portfolio)
  }

  const handleReset = () => {
    if (window.confirm('Reset your portfolio to defaults?')) {
      resetPortfolio()
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <TopBar onExport={handleExport} onReset={handleReset} />
      <SplitPanel
        left={
          // Left panel mein SectionList + ThemePicker dono
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div style={{ flex: 1, overflow: 'auto' }}>
              <SectionList />
            </div>
            <ThemePicker />
          </div>
        }
        right={<PortfolioPreview />}
      />
    </div>
  )
}