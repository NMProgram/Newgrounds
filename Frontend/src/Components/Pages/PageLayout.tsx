import { Link, Outlet } from "react-router"

function Header() {
  return (
    <header>
      <Link to="/">Newgrounds</Link>
      <Link to="/signup">Register</Link>
    </header>
  )
}

export default function PageLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
    </>
  )
}
