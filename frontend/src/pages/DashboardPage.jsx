import { repos } from '../data/mockRepos.js'
import { stats } from '../data/mockStats.js'
import './Dashboard.css'

export default function DashboardPage() {
  const { totalScans, fixedIssues, pendingIssues, accessibilityScore } = stats
  const totalIssues = fixedIssues + pendingIssues
  const fixedPercent = totalIssues ? Math.round((fixedIssues / totalIssues) * 100) : 0

  const cards = [
    { label: 'Total repositories', value: repos.length },
    { label: 'Total scans', value: totalScans },
    { label: 'Total issues', value: totalIssues },
    { label: 'Fixed issues', value: fixedIssues },
    { label: 'Pending issues', value: pendingIssues },
  ]

  const rating =
    accessibilityScore >= 90 ? 'Good' : accessibilityScore >= 50 ? 'Needs improvement' : 'Poor'

  return (
    <main className="container">
      <h1>Dashboard</h1>

      <dl className="stats">
        {cards.map((card) => (
          <div key={card.label} className="card">
            <dt>{card.label}</dt>
            <dd>{card.value}</dd>
          </div>
        ))}
      </dl>

      <section className="card panel">
        <h2>Accessibility score</h2>
        <p className="score">{accessibilityScore}<span> / 100</span></p>
        <progress max="100" value={accessibilityScore} aria-label="Accessibility score" />
        <p>{rating}</p>
      </section>

      <section className="card panel">
        <h2>Fix progress</h2>
        <progress max="100" value={fixedPercent} aria-label="Issues fixed" />
        <p>
          {fixedIssues} of {totalIssues} issues fixed ({fixedPercent}%), {pendingIssues} pending
        </p>
      </section>
    </main>
  )
}