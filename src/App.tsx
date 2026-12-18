import { useEffect, useMemo, useState } from 'react'
import { Search, ShoppingBag, X } from 'lucide-react'
import { products } from './data/products'
import type { Product } from './types/product'
import './index.css'

const categories = ['All', ...Array.from(new Set(products.map((product) => product.category)))]

function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={product.name} onMouseDown={onClose}>
      <div className="modal" onMouseDown={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close"><X size={22} /></button>
        <img src={product.image} alt={product.name} />
        <div className="modal-copy">
          <p className="eyebrow">{product.category}</p>
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <strong>₹{product.price}</strong>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState<Product | null>(null)

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [selected])

  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = category === 'All' || product.category === category
    const query = search.trim().toLowerCase()
    const matchesSearch = !query || `${product.name} ${product.description}`.toLowerCase().includes(query)
    return matchesCategory && matchesSearch
  }), [category, search])

  return (
    <main>
      <nav className="nav">
        <img className="brand-logo" src="./images/hot-crispy-king-logo.png" alt="Hot Crispy King" />
        <div className="nav-title">Hot Crispy King</div>
        <ShoppingBag aria-hidden="true" />
      </nav>

      <header className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Crispy. Hot. Royal.</p>
          <h1>THE KING OF <span>CRISPY</span></h1>
          <p>Big flavour, serious crunch and a feast fit for a king.</p>
          <a href="#menu">Explore menu</a>
        </div>
        <img src="./images/fried-chicken.png" alt="Crispy fried chicken" />
      </header>

      <section className="menu" id="menu">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Our favourites</p>
            <h2>CHOOSE YOUR FEAST</h2>
          </div>
          <label className="search">
            <Search size={18} />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search your favourite food..." />
          </label>
        </div>

        <label className="category-filter">
          <span>Category</span>
          <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by category">
            {categories.map((item) => (
              <option key={item} value={item}>{item === 'All' ? 'All categories' : item}</option>
            ))}
          </select>
        </label>

        <div className="grid">
          {visibleProducts.map((product) => (
            <article className="card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <div className="card-copy">
                <p className="eyebrow">{product.category}</p>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="card-footer">
                  <strong>₹{product.price}</strong>
                  <button onClick={() => setSelected(product)}>View details</button>
                </div>
              </div>
            </article>
          ))}
        </div>
        {visibleProducts.length === 0 && <p className="empty">No products found.</p>}
      </section>

      <footer>© 2026 Hot Crispy King</footer>
      {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
    </main>
  )
}
