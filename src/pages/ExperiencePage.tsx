import { Link } from 'react-router-dom'
import { EXPERIENCE } from '../data'
import { Footer, PageHeader } from '../components/layout'

export default function ExperiencePage() {
  return (
    <>
      <div className="wrap">
        <PageHeader
          crumb="// 01 — experience"
          title="Where I've worked"
          sub="Four software engineering roles across startups and enterprise teams, spanning full-stack development, API performance, cloud infrastructure, and data pipelines."
        />

        <div className="timeline">
          {EXPERIENCE.map((xp, i) => (
            <div className="xp" key={xp.company} style={{ animationDelay: `${i * 90}ms` }}>
              <div className="xp-head">
                <span className="xp-co">{xp.company}</span>
                <span className="xp-date">{xp.dates}</span>
              </div>
              <div className="xp-role">{xp.role} <b>·</b> {xp.location}</div>
              <ul className="xp-pts">
                {xp.points.map((p, j) => <li key={j}>{p}</li>)}
              </ul>
              <div className="xp-tags">
                {xp.tags.map((t) => <span key={t}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer right={<Link to="/education">next: education →</Link>} />
    </>
  )
}
