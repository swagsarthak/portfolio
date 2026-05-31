import { Link } from 'react-router-dom'
import { PROFILE } from '../data'
import { useGitHubRepos } from '../useGitHubRepos'
import { Footer } from '../components/layout'
import { GitHubIcon, LinkedInIcon } from '../components/icons'

function Stats() {
  const { repos, loading, error } = useGitHubRepos()
  const ready = !loading && !error && repos.length > 0

  const stars = repos.reduce((sum, r) => sum + r.stargazers_count, 0)
  const langs: Record<string, number> = {}
  repos.forEach((r) => {
    if (r.language) langs[r.language] = (langs[r.language] ?? 0) + 1
  })
  const top = Object.entries(langs).sort((a, b) => b[1] - a[1])[0]

  const show = (value: string | number) => (ready ? value : '—')

  return (
    <div className="stats">
      <div className="stat"><div className="n">{show(repos.length)}</div><div className="l">Repos</div></div>
      <div className="stat"><div className="n">{show(stars)}</div><div className="l">Total Stars</div></div>
      <div className="stat"><div className="n">{show(Object.keys(langs).length)}</div><div className="l">Languages</div></div>
      <div className="stat">
        <div className="n" style={{ fontSize: 20 }}>{ready && top ? top[0] : '—'}</div>
        <div className="l">Top Language</div>
      </div>
    </div>
  )
}

const CARDS = [
  { to: '/experience', num: '01', title: 'Experience', desc: 'Four engineering roles across startups and enterprise — what I built and the impact it had.', go: 'view timeline →' },
  { to: '/education', num: '02', title: 'Education', desc: 'M.S. at Worcester Polytechnic Institute and a B.E. from Mumbai, plus relevant coursework.', go: 'view degrees →' },
  { to: '/projects', num: '03', title: 'Projects', desc: 'A live, auto-updating feed of my public GitHub repositories, sorted by stars.', go: 'browse work →' },
]

export default function Home() {
  return (
    <>
      <div className="wrap">
        <header className="hero">
          <div className="avatar-ring">
            <img src={PROFILE.avatar} alt={PROFILE.name} />
          </div>
          <div>
            <span className="status"><span className="dot" /> Open to work</span>
            <h1 className="name">
              {PROFILE.name}
              <span className="handle">{PROFILE.handle}</span>
            </h1>
            <p className="tagline">{PROFILE.tagline}</p>
            <div className="meta">
              <span>📍 {PROFILE.location}</span>
              <a href={PROFILE.github} target="_blank" rel="noopener"><GitHubIcon /> github</a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener"><LinkedInIcon /> linkedin</a>
            </div>
          </div>
        </header>

        <Stats />

        <section className="summary">
          <div className="lbl">// summary</div>
          <p>{PROFILE.summary}</p>
        </section>

        <section className="explore">
          {CARDS.map((c) => (
            <Link key={c.to} className="nav-card" to={c.to}>
              <div className="nc-num">{c.num}</div>
              <div className="nc-t">{c.title}</div>
              <div className="nc-d">{c.desc}</div>
              <div className="nc-go">{c.go}</div>
            </Link>
          ))}
        </section>
      </div>
      <Footer />
    </>
  )
}
