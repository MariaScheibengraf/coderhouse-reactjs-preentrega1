import './NavBar.css'
import CartWidget from '../CartWidget/CartWidget'

function NavBar() {
  return (
    <nav className="navbar">
      <h2>ViveVerde</h2>
      <CartWidget />
    </nav>
  )
}

export default NavBar