import { useState } from 'react'
import { repos } from '../data/mockRepos.js'
import './RepositoriesPage.css'

const languageColors = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#663399',
  Python: '#3572a5',
}

export default function RepositoriesPage() {
  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState(null)

  const visible = repos.filter((repo) =>
    repo.name.toLowerCase().includes(search.trim().toLowerCase())
  )
  const selected = repos.find((repo) => repo.id === selectedId)

  return (
    <main className="container">
      <h1>Your repositories</h1>

      <label htmlFor="search">Search repositories</label>
      <input
        id="search"
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Type a repository name"
      />

      <p role="status" className="status">
        {selected ? `Selected: ${selected.name}` : 'No repository selected'}
      </p>

      {visible.length === 0 && <p>No repositories match your search.</p>}

      <ul className="repo-list">
        {visible.map((repo) => {
          const isSelected = repo.id === selectedId
          return (
            <li key={repo.id} className={isSelected ? 'repo selected' : 'repo'}>
              <div>
                <h2>{repo.name}</h2>
                <p>{repo.description}</p>
                <span className="language">
                  <span
                    className="dot"
                    style={{ background: languageColors[repo.language] }}
                    aria-hidden="true"
                  />
                  {repo.language}
                </span>
              </div>
              <button
                type="button"
                className={isSelected ? 'btn btn-primary' : 'btn'}
                aria-pressed={isSelected}
                aria-label={`Select repository ${repo.name}`}
                onClick={() => setSelectedId(repo.id)}
              >
                {isSelected ? '✓ Selected' : 'Select Repository'}
              </button>
            </li>
          )
        })}
      </ul>
    </main>
  )
}