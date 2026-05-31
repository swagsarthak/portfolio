import { useEffect, useState } from 'react'
import type { Repo } from './types'
import { USER } from './data'

interface State {
  repos: Repo[]
  loading: boolean
  error: string | null
}

// Fetches public, non-fork repos for USER (excluding the profile-README repo).
// Runs client-side, so it reflects the live state of the GitHub account.
export function useGitHubRepos(): State {
  const [repos, setRepos] = useState<Repo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`,
          { headers: { Accept: 'application/vnd.github+json' } },
        )
        if (!res.ok) throw new Error('GitHub API responded ' + res.status)
        const data = (await res.json()) as Repo[]
        if (cancelled) return
        setRepos(data.filter((r) => !r.fork && r.name.toLowerCase() !== USER.toLowerCase()))
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : 'Unknown error')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  return { repos, loading, error }
}
