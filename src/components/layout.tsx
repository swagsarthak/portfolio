import type { ReactNode, CSSProperties } from 'react'
import { NavLink } from 'react-router-dom'
import type { Accent } from '../types'
import { PROFILE } from '../data'

// Decorative fixed background layers (grid, glows, scanlines).
export function Background() {
  return (
    <>
      <div className="bg-grid" />
      <div className="bg-glow" />
      <div className="bg-glow two" />
      <div className="scan" />
    </>
  )
}

const SWATCHES: { hue: number; title: string }[] = [
  { hue: 165, title: 'teal' },
  { hue: 190, title: 'cyan' },
  { hue: 218, title: 'blue' },
  { hue: 268, title: 'violet' },
  { hue: 330, title: 'magenta' },
  { hue: 32, title: 'amber' },
]

interface PaletteProps {
  accent: Accent
  onChange: (accent: Accent) => void
}

// The accent-color switcher: auto-cycle plus six fixed hues.
export function Palette({ accent, onChange }: PaletteProps) {
  return (
    <span className="palette" title="accent color">
      <button
        className={'sw auto' + (accent === 'cycle' ? ' on' : '')}
        style={{ color: '#36f0c0' }}
        title="auto-cycle"
        onClick={() => onChange('cycle')}
      />
      {SWATCHES.map((s) => (
        <button
          key={s.hue}
          className={'sw' + (accent === s.hue ? ' on' : '')}
          style={{ background: `hsl(${s.hue} 82% 60%)`, color: `hsl(${s.hue} 82% 60%)` }}
          title={s.title}
          onClick={() => onChange(s.hue)}
        />
      ))}
    </span>
  )
}

const navClass = ({ isActive }: { isActive: boolean }) => (isActive ? 'active' : undefined)

export function TopBar({ accent, onChange }: PaletteProps) {
  return (
    <div className="topbar">
      <div className="wrap">
        <NavLink className="brand" to="/">
          ~/sarthak<span className="blink">▊</span>
        </NavLink>
        <nav>
          <NavLink to="/" end className={navClass}>home</NavLink>
          <NavLink to="/experience" className={navClass}>experience</NavLink>
          <NavLink to="/education" className={navClass}>education</NavLink>
          <NavLink to="/projects" className={navClass}>projects</NavLink>
          <a href={PROFILE.github} target="_blank" rel="noopener" className="hide-sm">github</a>
          <Palette accent={accent} onChange={onChange} />
        </nav>
      </div>
    </div>
  )
}

export function Footer({ right }: { right?: ReactNode }) {
  return (
    <footer className="wrap">
      <span>© {new Date().getFullYear()} {PROFILE.name} · built as a live GitHub portfolio</span>
      <span>
        {right ?? (
          <>
            data:{' '}
            <a href={`https://api.github.com/users/${PROFILE.github.split('/').pop()}/repos`} target="_blank" rel="noopener">
              github api
            </a>{' '}
            · auto-updates
          </>
        )}
      </span>
    </footer>
  )
}

interface PageHeaderProps {
  crumb: string
  title: string
  sub: string
}

export function PageHeader({ crumb, title, sub }: PageHeaderProps) {
  return (
    <div className="phead">
      <div className="crumb">{crumb}</div>
      <h1>{title}</h1>
      <p>{sub}</p>
      <div className="rule" />
    </div>
  )
}

// Small helper so components can set the --lc CSS custom property type-safely.
export function withVar(style: CSSProperties, name: string, value: string | undefined): CSSProperties {
  if (!value) return style
  return { ...style, [name]: value } as CSSProperties
}
