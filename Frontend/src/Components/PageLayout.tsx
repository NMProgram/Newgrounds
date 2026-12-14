import { Link, Outlet } from "react-router"

export default function PageLayout() {
  return (
    <>
      <header>
        <Link to="/">Newgrounds</Link>
        <Link to="/signup">Register</Link>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}
