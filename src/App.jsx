import { useState } from 'react'
import AboutUs from './AboutUs.jsx'
import CartItem from './CartItem.jsx'
import ProductList from './ProductList.jsx'
import './App.css'

function App() {
  const [showProductList, setShowProductList] = useState(false)
  const [showCart, setShowCart] = useState(false)

  const handleNavigate = (page) => {
    if (page === 'home') {
      setShowProductList(false)
      setShowCart(false)
      return
    }
    if (page === 'products') {
      setShowProductList(true)
      setShowCart(false)
      return
    }
    if (page === 'cart') {
      setShowProductList(false)
      setShowCart(true)
    }
  }

  const showLanding = !showProductList && !showCart

  return (
    <>
      {showLanding ? (
        <main className="landing background-image">
          <div className="landing__content">
            <h1 className="landing__title">Welcome to Paradise Nursery</h1>
            <AboutUs />
            <button
              type="button"
              className="button landing__cta"
              onClick={() => setShowProductList(true)}
            >
              Get Started
            </button>
          </div>
        </main>
      ) : null}

      {showProductList ? <ProductList onNavigate={handleNavigate} /> : null}
      {showCart ? <CartItem onNavigate={handleNavigate} /> : null}
    </>
  )
}

export default App
