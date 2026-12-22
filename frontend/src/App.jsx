import { useState } from 'react'
import Header from './components/Header.jsx'
import LoginPage from './pages/LoginPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import RepositoriesPage from './pages/RepositoriesPage.jsx'

export default function App() {
  const [page, setPage] = useState('login')

  // Demo login only. When your backend has GitHub OAuth, replace this with:
  // window.location.href = 'http://localhost:5000/auth/github'
  if (page === 'login') {
    return <LoginPage onLogin={() => setPage('dashboard')} />
  }

  return (
    <>
      <Header page={page} onNavigate={setPage} onLogout={() => setPage('login')} />
      {page === 'dashboard' ? <DashboardPage /> : <RepositoriesPage />}
    </>
  )
}