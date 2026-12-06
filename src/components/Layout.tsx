import { Link, Outlet } from 'react-router'

export default function Layout() {
  return (
    <>
      <header className="site-header">
        <div className="container d-flex align-items-center">
          <Link to="/" className="brand">
            <img src="/logo.png" alt="" height="32" />
            Spoiled Potatoes
          </Link>
        </div>
      </header>

      <main className="container my-4">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container">&copy; 2026 Spoiled Potatoes</div>
      </footer>
    </>
  )
}