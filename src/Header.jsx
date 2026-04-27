import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectTotalQuantity } from './CartSlice.jsx'

export default function Header() {
  const totalQuantity = useSelector(selectTotalQuantity)
  const linkClass = ({ isActive }) =>
    `header__link${isActive ? ' active' : ''}`

  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__brand">Paradise Nursery</div>
        <nav className="header__nav" aria-label="Navegação principal">
          <NavLink className={linkClass} to="/">
            Início
          </NavLink>
          <NavLink className={linkClass} to="/products">
            Plantas
          </NavLink>
          <NavLink className={({ isActive }) =>
            `header__link header__cart${isActive ? ' active' : ''}`
          } to="/cart">
            <span className="header__cartIcon" aria-hidden="true">
              🛒
            </span>
            <span className="header__cartLabel">Carrinho</span>
            <span className="header__badge" aria-label={`${totalQuantity} itens`}>
              {totalQuantity}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
