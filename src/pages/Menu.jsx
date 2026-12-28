import { useState, useEffect } from 'react'
import MenuCard from '../components/MenuCard'

const menuImages = import.meta.glob(
  '/src/assets/menu/*',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
)

const flowerImages = {
  Roses: menuImages['/src/assets/menu/roses.jpeg'],
  Tulips: menuImages['/src/assets/menu/tulips.jpeg'],
  'Mixed Flowers': menuImages['/src/assets/menu/mixed.jpeg'],
}

const categories = [
  'All',
  'Signature Drinks',
  'Hot Coffee',
  'Iced Drinks',
  'Desserts',
  'Bakery Corner',
  'Ice Cream Bar',
  'The Bloom Collection',
]

function Menu() {
  const [menuItems, setMenuItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  // Fetch products from MySQL through the backend
  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/products`
        )

        if (!response.ok) {
          throw new Error('Failed to load products')
        }

        const data = await response.json()

        const products = data.map((product) => ({
          ...product,

          id: product.id,

          isCustomBouquet:
            product.is_custom_bouquet === true ||
            Number(product.is_custom_bouquet) === 1,

          image:
            menuImages[product.image_path] ||
            product.image_path,

          flavors: product.flavors?.length
            ? product.flavors
            : undefined,

          flowerImages:
            Number(product.is_custom_bouquet) === 1
              ? flowerImages
              : undefined,
        }))

        setMenuItems(products)
      } catch (err) {
        console.error('Error loading products:', err)
        setError('Unable to load menu. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  // Filter products by category
  const filteredItems =
    activeCategory === 'All'
      ? menuItems
      : menuItems.filter(
          (item) => item.category === activeCategory
        )

  // Add products to the order
  function handleAdd(item) {
    const savedOrder = JSON.parse(
      localStorage.getItem('breathOrder') || '[]'
    )

    const itemKey = item.cartKey || String(item.id)

    const existingItem = savedOrder.find(
      (product) =>
        (product.cartKey || String(product.id)) === itemKey
    )

    if (existingItem) {
      existingItem.quantity += 1
    } else {
      savedOrder.push({
        ...item,
        cartKey: itemKey,
        quantity: 1,
      })
    }

    localStorage.setItem(
      'breathOrder',
      JSON.stringify(savedOrder)
    )

    const alertName = item.flavor
      ? `${item.flavor} ${item.name.replace(' Collection', '')}`
      : item.name

    alert(`${alertName} added to your order! ♡`)
  }

  return (
    <main className="menu-page">

      <section className="menu-heading">
        <p className="menu-label">
          A LITTLE TASTE OF HAPPINESS
        </p>

        <h1>
          Our <span>Menu</span>
        </h1>

        <p>
          Discover your favorite drinks, sweet treats,
          and little moments of happiness.
        </p>
      </section>

      <section className="menu-categories">
        {categories.map((category) => (
          <button
            key={category}
            className={
              activeCategory === category
                ? 'category-btn selected'
                : 'category-btn'
            }
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </section>

      <section className="menu-grid">

        {loading && (
          <p>Loading menu...</p>
        )}

        {!loading && error && (
          <p>{error}</p>
        )}

        {!loading && !error && filteredItems.length === 0 && (
          <p>No products found in this category.</p>
        )}

        {!loading && !error && filteredItems.map((item) => (
          <MenuCard
            key={item.id}
            item={item}
            onAdd={handleAdd}
          />
        ))}

      </section>

    </main>
  )
}

export default Menu