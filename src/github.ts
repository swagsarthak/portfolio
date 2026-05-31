// GitHub's language color palette (a useful subset).
const LANG_COLORS: Record<string, string> = {
  JavaScript: '#f1e05a', TypeScript: '#3178c6', Python: '#3572A5', Java: '#b07219',
  HTML: '#e34c26', CSS: '#563d7c', 'Jupyter Notebook': '#DA5B0B', Shell: '#89e051',
  'C++': '#f34b7d', C: '#555555', 'C#': '#178600', Go: '#00ADD8', Ruby: '#701516',
  PHP: '#4F5D95', Rust: '#dea584', Kotlin: '#A97BFF', Swift: '#F05138', Dart: '#00B4AB',
  Vue: '#41b883', SCSS: '#c6538c', Dockerfile: '#384d54', 'Objective-C': '#438eff',
  R: '#198CE7', Lua: '#000080', Makefile: '#427819', PLpgSQL: '#336790',
}

export function langColor(language: string | null): string {
  if (!language) return '#7d8aa0'
  return LANG_COLORS[language] ?? '#7d8aa0'
}

export function timeAgo(iso: string): string {
  const seconds = (Date.now() - new Date(iso).getTime()) / 1000
  const units: [number, string][] = [
    [31536000, 'y'], [2592000, 'mo'], [604800, 'w'],
    [86400, 'd'], [3600, 'h'], [60, 'm'],
  ]
  for (const [s, label] of units) {
    if (seconds >= s) return Math.floor(seconds / s) + label + ' ago'
  }
  return 'just now'
}
