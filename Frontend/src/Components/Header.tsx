import { Link } from 'react-router'

export default function Header() {
  return (
    <header>
      <Link to="/">Newgrounds</Link>
      <Link to="/signup">Register</Link>
    </header>
  )
}
