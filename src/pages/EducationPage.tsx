import { Link } from 'react-router-dom'
import { EDUCATION } from '../data'
import { Footer, PageHeader } from '../components/layout'

export default function EducationPage() {
  return (
    <>
      <div className="wrap">
        <PageHeader
          crumb="// 02 — education"
          title="Education"
          sub="A graduate degree in Computer Science and an undergraduate degree in Computer Engineering."
        />

        <div className="edu-grid">
          {EDUCATION.map((ed) => (
            <div className="edu" key={ed.school}>
              <div className="deg">{ed.degree}</div>
              <div className="school">{ed.school}</div>
              <div className="edu-meta">
                <span>📍 {ed.location}</span>
                <span>{ed.dates}</span>
              </div>
              {ed.gpa && <div style={{ marginTop: 12 }}><span className="gpa">{ed.gpa}</span></div>}
              {ed.courses && (
                <>
                  <div className="course-l">Selected Coursework</div>
                  <div className="courses">
                    {ed.courses.map((c) => <span key={c}>{c}</span>)}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
      <Footer right={<Link to="/projects">next: projects →</Link>} />
    </>
  )
}
