import { workspaceThemes } from '../../data/themesAndBackgrounds.js'
import PortfolioCanvasArt from './PortfolioCanvasArt.jsx'

export default function WorkspaceBackground({ theme }) {
  return (
    <div
      className={`workspace-background canvas-${theme} pointer-events-none fixed inset-0 -z-10 overflow-hidden`}
      aria-hidden="true"
    >
      {workspaceThemes.map((background) => (
        <div
          key={background.id}
          className={`workspace-layer workspace-${background.id} ${theme === background.id ? 'opacity-100' : 'opacity-0'}`}
        />
      ))}
      <div className="canvas-glow canvas-glow-lilac" />
      <div className="canvas-glow canvas-glow-mint" />
      <div className="canvas-dot-grid" />
      <PortfolioCanvasArt />
    </div>
  )
}
