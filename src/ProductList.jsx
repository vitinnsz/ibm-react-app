import { useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Header from './Header.jsx'
import { addToCart, selectCartItemsById } from './CartSlice.jsx'
import heroImg from './assets/hero.png'
import reactImg from './assets/react.svg'
import viteImg from './assets/vite.svg'

const PLANTS = [
  {
    id: 'snake-plant',
    name: 'Espada-de-São-Jorge',
    price: 39.9,
    category: 'Fáceis de Cuidar',
    image: heroImg,
  },
  {
    id: 'pothos',
    name: 'Jiboia',
    price: 29.9,
    category: 'Fáceis de Cuidar',
    image: reactImg,
  },
  {
    id: 'zz-plant',
    name: 'Zamioculca',
    price: 59.9,
    category: 'Fáceis de Cuidar',
    image: viteImg,
  },
  {
    id: 'monstera',
    name: 'Costela-de-Adão',
    price: 89.9,
    category: 'Folhagens',
    image: heroImg,
  },
  {
    id: 'calathea',
    name: 'Calatéia',
    price: 69.9,
    category: 'Folhagens',
    image: reactImg,
  },
  {
    id: 'peace-lily',
    name: 'Lírio-da-Paz',
    price: 49.9,
    category: 'Folhagens',
    image: viteImg,
  },
  {
    id: 'succulent-mix',
    name: 'Mix de Suculentas',
    price: 24.9,
    category: 'Cactos e Suculentas',
    image: heroImg,
  },
  {
    id: 'cactus',
    name: 'Cacto Mini',
    price: 19.9,
    category: 'Cactos e Suculentas',
    image: reactImg,
  },
  {
    id: 'haworthia',
    name: 'Haworthia',
    price: 22.9,
    category: 'Cactos e Suculentas',
    image: viteImg,
  },
]

export default function ProductList() {
  const dispatch = useDispatch()
  const itemsById = useSelector(selectCartItemsById)

  const categories = useMemo(() => {
    const grouped = new Map()
    for (const plant of PLANTS) {
      if (!grouped.has(plant.category)) grouped.set(plant.category, [])
      grouped.get(plant.category).push(plant)
    }
    return Array.from(grouped.entries())
  }, [])

  return (
    <div className="page">
      <Header />
      <main className="container">
        <h1 className="pageTitle">Plantas</h1>
        {categories.map(([categoryName, plants]) => (
          <section key={categoryName} className="category">
            <h2 className="category__title">{categoryName}</h2>
            <div className="grid">
              {plants.map((plant) => {
                const inCart = Boolean(itemsById[plant.id])
                return (
                  <article key={plant.id} className="card">
                    <img
                      className="card__img"
                      src={plant.image}
                      alt={plant.name}
                      width="96"
                      height="96"
                    />
                    <div className="card__body">
                      <div className="card__name">{plant.name}</div>
                      <div className="card__price">
                        R$ {plant.price.toFixed(2)}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="button"
                      disabled={inCart}
                      onClick={() => dispatch(addToCart(plant))}
                    >
                      {inCart ? 'Adicionado' : 'Add to Cart'}
                    </button>
                  </article>
                )
              })}
            </div>
          </section>
        ))}
      </main>
    </div>
  )
}

