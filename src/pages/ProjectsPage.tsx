import { useMemo, useState, type CSSProperties } from 'react'
import type { Repo } from '../types'
import { STACK, USER } from '../data'
import { useGitHubRepos } from '../useGitHubRepos'
import { langColor, timeAgo } from '../github'
import { Footer, PageHeader, withVar } from '../components/layout'
import { StarIcon, ForkIcon, RepoIcon, SearchIcon } from '../components/icons'

type SortMode = 'stars' | 'updated' | 'name'

function ProjectCard({ repo, index }: { repo: Repo; index: number }) {
  const lc = repo.language ? langColor(repo.language) : undefined
  const style = withVar(
    { animationDelay: `${Math.min(index * 45, 500)}ms` } as CSSProperties,
    '--lc',
    lc,
  )
  const topics = (repo.topics ?? []).slice(0, 4)

  return (
    <a className="card" href={repo.html_url} target="_blank" rel="noopener" style={style}>
      <div className="top">
        <RepoIcon />
        <span className="nm">{repo.name}</span>
        {repo.stargazers_count >= 1 && <span className="pin">★ {repo.stargazers_count}</span>}
      </div>
      <div className="desc">
        {repo.description ?? <span style={{ color: 'var(--text-faint)' }}>No description provided.</span>}
      </div>
      {topics.length > 0 && (
        <div className="topics">{topics.map((t) => <span key={t}>{t}</span>)}</div>
      )}
      <div className="foot">
        {repo.language ? (
          <span className="lang">
            <span className="ld" style={{ background: langColor(repo.language) }} />
            {repo.language}
          </span>
        ) : (
          <span className="lang" style={{ color: 'var(--text-faint)' }}>—</span>
        )}
        <span className="mini"><StarIcon />{repo.stargazers_count}</span>
        <span className="mini"><ForkIcon />{repo.forks_count}</span>
        <span className="when">{timeAgo(repo.pushed_at)}</span>
      </div>
    </a>
  )
}

function Grid() {
  const { repos, loading, error } = useGitHubRepos()
  const [query, setQuery] = useState('')
  const [sortMode, setSortMode] = useState<SortMode>('stars')

  const list = useMemo(() => {
    const q = query.toLowerCase().trim()
    const filtered = repos.filter(
      (r) =>
        !q ||
        r.name.toLowerCase().includes(q) ||
        (r.description ?? '').toLowerCase().includes(q) ||
        (r.language ?? '').toLowerCase().includes(q) ||
        (r.topics ?? []).some((t) => t.includes(q)),
    )
    return [...filtered].sort((a, b) => {
      if (sortMode === 'stars')
        return b.stargazers_count - a.stargazers_count ||
          new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
      if (sortMode === 'updated')
        return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
      return a.name.localeCompare(b.name)
    })
  }, [repos, query, sortMode])

  const sorts: { key: SortMode; label: string }[] = [
    { key: 'stars', label: '★ stars' },
    { key: 'updated', label: '↻ recent' },
    { key: 'name', label: 'a–z' },
  ]

  return (
    <>
      <div className="controls">
        <label className="search">
          <SearchIcon />
          <input
            type="text"
            placeholder="filter projects…"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div className="sort">
          {sorts.map((s) => (
            <button
              key={s.key}
              className={sortMode === s.key ? 'on' : undefined}
              onClick={() => setSortMode(s.key)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div id="grid">
        {loading && (
          <div className="state" style={{ gridColumn: '1/-1' }}>
            <div className="loader" />
            <div className="blip">fetching repositories from github…</div>
          </div>
        )}

        {error && (
          <div className="state" style={{ gridColumn: '1/-1' }}>
            <div className="blip" style={{ color: 'var(--warn)' }}>⚠ couldn't reach the GitHub API</div>
            <p style={{ marginTop: 10, fontSize: 12, color: 'var(--text-dim)' }}>
              {error}. This is usually a temporary rate limit — refresh in a minute, or view the repos directly on{' '}
              <a href={`https://github.com/${USER}?tab=repositories`} style={{ color: 'var(--acc)' }}>GitHub</a>.
            </p>
          </div>
        )}

        {!loading && !error && list.length === 0 && (
          <div className="empty">no projects match “{query}”</div>
        )}

        {!loading && !error && list.map((repo, i) => <ProjectCard key={repo.id} repo={repo} index={i} />)}
      </div>
    </>
  )
}

export default function ProjectsPage() {
  return (
    <>
      <div className="wrap">
        <PageHeader
          crumb="// 03 — projects"
          title="What I've built"
          sub="This list is pulled live from the GitHub API and sorted by stars — push a new repo or edit a description and it shows up here automatically."
        />

        <section className="stack">
          <div className="sec-head"><span className="tag">//</span><h2>Stack</h2><span className="rule" /></div>
          {STACK.map((group) => (
            <div className="stack-row" key={group.category}>
              <span className="cat">{group.category}</span>
              {group.items.map((item) => <span className="chip" key={item}>{item}</span>)}
            </div>
          ))}
        </section>

        <section>
          <div className="sec-head"><span className="tag">//</span><h2>Repositories</h2><span className="rule" /></div>
          <Grid />
        </section>
      </div>
      <Footer />
    </>
  )
}
