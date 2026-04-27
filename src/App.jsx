import { Link, Navigate, Route, Routes } from 'react-router-dom'
import AboutUs from './AboutUs.jsx'
import CartItem from './CartItem.jsx'
import ProductList from './ProductList.jsx'
import './App.css'

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <main className="landing">
            <div className="landing__content">
              <div className="landing__brand">Paradise Nursery</div>
              <h1 className="landing__title">Plantas para o seu lar</h1>
              <AboutUs />
              <Link className="button landing__cta" to="/products">
                Get Started
              </Link>
            </div>
          </main>
        }
      />
      <Route path="/products" element={<ProductList />} />
      <Route path="/cart" element={<CartItem />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
