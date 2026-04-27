import { useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Header from './Header.jsx'
import { addItem, selectCartItemsById } from './CartSlice.jsx'
import heroImg from './assets/hero.png'
import reactImg from './assets/react.svg'
import viteImg from './assets/vite.svg'

const PLANTS = [
  {
    id: 'easy-snake-plant',
    name: 'Snake Plant',
    price: 39.9,
    category: 'Easy Care',
    image: heroImg,
  },
  {
    id: 'easy-pothos',
    name: 'Pothos',
    price: 39.9,
    category: 'Easy Care',
    image: reactImg,
  },
  {
    id: 'easy-zz-plant',
    name: 'ZZ Plant',
    price: 59.9,
    category: 'Easy Care',
    image: viteImg,
  },
  {
    id: 'easy-spider-plant',
    name: 'Spider Plant',
    price: 34.9,
    category: 'Easy Care',
    image: heroImg,
  },
  {
    id: 'easy-rubber-plant',
    name: 'Rubber Plant',
    price: 64.9,
    category: 'Easy Care',
    image: reactImg,
  },
  {
    id: 'easy-peace-lily',
    name: 'Peace Lily',
    price: 49.9,
    category: 'Easy Care',
    image: viteImg,
  },
  {
    id: 'foliage-monstera',
    name: 'Monstera',
    price: 89.9,
    category: 'Foliage',
    image: heroImg,
  },
  {
    id: 'foliage-calathea',
    name: 'Calathea',
    price: 69.9,
    category: 'Foliage',
    image: reactImg,
  },
  {
    id: 'foliage-philodendron',
    name: 'Philodendron',
    price: 54.9,
    category: 'Foliage',
    image: viteImg,
  },
  {
    id: 'foliage-anthurium',
    name: 'Anthurium',
    price: 72.9,
    category: 'Foliage',
    image: heroImg,
  },
  {
    id: 'foliage-fiddle-leaf-fig',
    name: 'Fiddle Leaf Fig',
    price: 99.9,
    category: 'Foliage',
    image: reactImg,
  },
  {
    id: 'foliage-chinese-evergreen',
    name: 'Chinese Evergreen',
    price: 58.9,
    category: 'Foliage',
    image: viteImg,
  },
  {
    id: 'succulents-mix',
    name: 'Succulent Mix',
    price: 24.9,
    category: 'Succulents',
    image: heroImg,
  },
  {
    id: 'succulents-mini-cactus',
    name: 'Mini Cactus',
    price: 19.9,
    category: 'Succulents',
    image: reactImg,
  },
  {
    id: 'succulents-haworthia',
    name: 'Haworthia',
    price: 22.9,
    category: 'Succulents',
    image: viteImg,
  },
  {
    id: 'succulents-echeveria',
    name: 'Echeveria',
    price: 21.9,
    category: 'Succulents',
    image: heroImg,
  },
  {
    id: 'succulents-aloe',
    name: 'Aloe Vera',
    price: 27.9,
    category: 'Succulents',
    image: reactImg,
  },
  {
    id: 'succulents-jade-plant',
    name: 'Jade Plant',
    price: 28.9,
    category: 'Succulents',
    image: viteImg,
  },
]

export default function ProductList({ onNavigate }) {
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
      <Header currentPage="products" onNavigate={onNavigate} />
      <main className="container">
        <h1 className="pageTitle">Plants</h1>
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
                        ${plant.price.toFixed(2)}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="button"
                      disabled={inCart}
                      onClick={() => dispatch(addItem(plant))}
                    >
                      {inCart ? 'Added' : 'Add to Cart'}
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
