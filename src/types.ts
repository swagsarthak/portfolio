// Shape of a repository as returned by the GitHub REST API (only fields we use).
export interface Repo {
  id: number
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  forks_count: number
  pushed_at: string
  fork: boolean
  topics?: string[]
}

// Accent is either a fixed hue (0–360) or the auto-cycling mode.
export type Accent = number | 'cycle'

export interface ExperienceItem {
  company: string
  role: string
  location: string
  dates: string
  points: string[]
  tags: string[]
}

export interface EducationItem {
  degree: string
  school: string
  location: string
  dates: string
  gpa?: string
  courses?: string[]
}

export interface StackGroup {
  category: string
  items: string[]
}
