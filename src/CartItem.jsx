import { useDispatch, useSelector } from 'react-redux'
import Header from './Header.jsx'
import {
  removeItem,
  selectCartItems,
  updateQuantity,
} from './CartSlice.jsx'

export default function CartItem({ onNavigate }) {
  const dispatch = useDispatch()
  const items = useSelector(selectCartItems)
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalCost = items.reduce((sum, item) => sum + item.quantity * item.price, 0)

  return (
    <div className="page">
      <Header currentPage="cart" onNavigate={onNavigate} />
      <main className="container">
        <h1 className="pageTitle">Shopping Cart</h1>

        <div className="cartSummary">
          <div className="cartSummary__row">
            <span>Total plants:</span>
            <strong>{totalQuantity}</strong>
          </div>
          <div className="cartSummary__row">
            <span>Total cost:</span>
            <strong>${totalCost.toFixed(2)}</strong>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="empty">
            <p>Your cart is empty.</p>
            <button
              type="button"
              className="button"
              onClick={() => onNavigate('products')}
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cartList">
              {items.map((item) => (
                <article key={item.id} className="cartRow">
                  <img
                    className="cartRow__img"
                    src={item.image}
                    alt={item.name}
                    width="72"
                    height="72"
                  />
                  <div className="cartRow__info">
                    <div className="cartRow__name">{item.name}</div>
                    <div className="cartRow__meta">
                      <span>Unit price: ${item.price.toFixed(2)}</span>
                      <span>
                        Total: ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="cartRow__actions">
                    <div className="qty">
                      <button
                        type="button"
                        className="qty__btn"
                        onClick={() =>
                          dispatch(updateQuantity({ id: item.id, change: -1 }))
                        }
                        aria-label={`Decrease ${item.name}`}
                      >
                        −
                      </button>
                      <span className="qty__value" aria-label="Quantity">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        className="qty__btn"
                        onClick={() =>
                          dispatch(updateQuantity({ id: item.id, change: 1 }))
                        }
                        aria-label={`Increase ${item.name}`}
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="linkButton"
                      onClick={() => dispatch(removeItem(item.id))}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div className="cartFooter">
              <button
                type="button"
                className="button button--secondary"
                onClick={() => onNavigate('products')}
              >
                Continue Shopping
              </button>
              <button
                type="button"
                className="button"
                onClick={() => window.alert('Coming Soon')}
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  )
}
