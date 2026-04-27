import { useSelector } from 'react-redux'
import { selectTotalQuantity } from './CartSlice.jsx'

export default function Header({ currentPage, onNavigate }) {
  const totalQuantity = useSelector(selectTotalQuantity)

  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__brand">Paradise Nursery</div>
        <nav className="header__nav" aria-label="Navegação principal">
          <button
            type="button"
            className={`header__link${currentPage === 'home' ? ' active' : ''}`}
            onClick={() => onNavigate('home')}
          >
            Home
          </button>
          <button
            type="button"
            className={`header__link${currentPage === 'products' ? ' active' : ''}`}
            onClick={() => onNavigate('products')}
          >
            Plants
          </button>
          <button
            type="button"
            className={`header__link header__cart${
              currentPage === 'cart' ? ' active' : ''
            }`}
            onClick={() => onNavigate('cart')}
          >
            <span className="header__cartIcon" aria-hidden="true">
              🛒
            </span>
            <span className="header__cartLabel">Cart</span>
            <span className="header__badge" aria-label={`${totalQuantity} items`}>
              {totalQuantity}
            </span>
          </button>
        </nav>
      </div>
    </header>
  )
}
