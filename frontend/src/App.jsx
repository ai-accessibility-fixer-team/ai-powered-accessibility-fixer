import { NavLink, Link, Outlet, Route, Routes, useNavigate } from "react-router";

import Issues from "./pages/Issues";
import FixDetails from "./pages/FixDetails";
import DiffViewer from "./pages/DiffViewer";

import LoginPage from "./pages/LoginPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import RepositoriesPage from "./pages/RepositoriesPage.jsx";
import PullRequest from "./pages/PullRequest.jsx";

function navLinkClass({ isActive }) {
  return [
    "rounded-md px-3 py-2 text-sm font-medium",
    isActive
      ? "bg-brand-100 text-brand-800"
      : "text-slate-700 hover:bg-slate-100",
  ].join(" ");
}

function Layout() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-brand-800 focus:shadow-lg"
      >
        Skip to main content
      </a>

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3">
          <Link to="/" className="text-lg font-bold text-brand-700">
            A11y Fixer
          </Link>

          <nav aria-label="Main">
            <ul className="flex flex-wrap items-center gap-1">
              <li>
                <NavLink to="/" end className={navLinkClass}>
                  Home
                </NavLink>
              </li>

              <li>
                <NavLink to="/repositories" className={navLinkClass}>
                  Repositories
                </NavLink>
              </li>

              <li>
                <NavLink to="/dashboard" className={navLinkClass}>
                  Dashboard
                </NavLink>
              </li>

              <li>
                <NavLink to="/issues" className={navLinkClass}>
                  Issues
                </NavLink>
              </li>

              <li>
                <NavLink to="/login" className={navLinkClass}>
                  Login
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto max-w-6xl px-4 py-8"
      >
        <Outlet />
      </main>
    </>
  );
}

function Placeholder({ title }) {
  return (
    <section>
      <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
      <p className="mt-2 text-slate-700">
        This page is a placeholder and will be built in Phase 2.
      </p>
    </section>
  );
}

function LoginRoute() {
  const navigate = useNavigate();

  return (
    <LoginPage onLogin={() => navigate("/dashboard")} />
  );
}

function NotFound() {
  return (
    <section>
      <h1 className="text-2xl font-bold text-slate-900">
        Page not found
      </h1>

      <p className="mt-2 text-slate-700">
        The page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="mt-4 inline-block rounded-lg bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700"
      >
        Go to the home page
      </Link>
    </section>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Placeholder title="Home" />} />

        <Route path="login" element={<LoginRoute />} />

        <Route
          path="repositories"
          element={<RepositoriesPage />}
        />

        <Route
          path="dashboard"
          element={<DashboardPage />}
        />

        <Route path="issues" element={<Issues />} />

        <Route
          path="issues/:issueId"
          element={<FixDetails />}
        />

        <Route
          path="issues/:issueId/fix"
          element={<FixDetails />}
        />

        <Route
          path="issues/:issueId/diff"
          element={<DiffViewer />}
        />
        <Route 
          path="pull-request"
          element={<PullRequest />}
        /> 

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}