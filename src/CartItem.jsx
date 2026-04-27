import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import Header from './Header.jsx'
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
  selectCartItems,
  selectTotalCost,
  selectTotalQuantity,
} from './CartSlice.jsx'

export default function CartItem() {
  const dispatch = useDispatch()
  const items = useSelector(selectCartItems)
  const totalQuantity = useSelector(selectTotalQuantity)
  const totalCost = useSelector(selectTotalCost)

  return (
    <div className="page">
      <Header />
      <main className="container">
        <h1 className="pageTitle">Carrinho</h1>

        <div className="cartSummary">
          <div className="cartSummary__row">
            <span>Total de plantas:</span>
            <strong>{totalQuantity}</strong>
          </div>
          <div className="cartSummary__row">
            <span>Custo total:</span>
            <strong>R$ {totalCost.toFixed(2)}</strong>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="empty">
            <p>Seu carrinho está vazio.</p>
            <Link className="button" to="/products">
              Continuar comprando
            </Link>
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
                      <span>Unitário: R$ {item.price.toFixed(2)}</span>
                      <span>
                        Total: R$ {(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="cartRow__actions">
                    <div className="qty">
                      <button
                        type="button"
                        className="qty__btn"
                        onClick={() => dispatch(decreaseQuantity(item.id))}
                        aria-label={`Diminuir ${item.name}`}
                      >
                        −
                      </button>
                      <span className="qty__value" aria-label="Quantidade">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        className="qty__btn"
                        onClick={() => dispatch(increaseQuantity(item.id))}
                        aria-label={`Aumentar ${item.name}`}
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="linkButton"
                      onClick={() => dispatch(removeFromCart(item.id))}
                    >
                      Excluir
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div className="cartFooter">
              <Link className="button button--secondary" to="/products">
                Continuar comprando
              </Link>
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

