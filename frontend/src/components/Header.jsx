import { Logo } from '../pages/LoginPage.jsx'

const links = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'repositories', label: 'Repositories' },
]

export default function Header({ page, onNavigate, onLogout }) {
  return (
    <header className="topbar">
      <div className="brand">
        <Logo size={32} />
        <span>AI-Powered Accessibility Fixer</span>
      </div>
      <nav aria-label="Main" className="nav">
        {links.map((link) => (
          <button
            key={link.id}
            type="button"
            className={page === link.id ? 'btn btn-primary' : 'btn'}
            aria-current={page === link.id ? 'page' : undefined}
            onClick={() => onNavigate(link.id)}
          >
            {link.label}
          </button>
        ))}
        <button type="button" className="btn" onClick={onLogout}>Log out</button>
      </nav>
    </header>
  )
}