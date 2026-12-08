import { useEffect, useMemo, useRef, useState } from 'react'
import styles from '../styles/home.module.css'

const products = [
  {
    id: 'headphones',
    name: 'QuietComfort Ultra Headphones',
    brand: 'Bose',
    category: 'Audio',
    price: 499,
    rating: '4.9',
    reviews: 128,
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85',
    badge: 'BESTSELLER',
    tone: 'lavender',
  },
  {
    id: 'speaker',
    name: 'Era 100 Wireless Speaker',
    brand: 'Sonos',
    category: 'Audio',
    price: 299,
    rating: '4.8',
    reviews: 86,
    image:
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85',
    badge: 'BC PICK',
    tone: 'peach',
  },
  {
    id: 'keyboard',
    name: 'Studio Mechanical Keyboard',
    brand: 'NuPhy',
    category: 'Desk',
    price: 189,
    rating: '4.7',
    reviews: 54,
    image:
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85',
    badge: 'JUST IN',
    tone: 'blue',
  },
  {
    id: 'camera',
    name: 'X100V Digital Camera',
    brand: 'Fujifilm',
    category: 'Outdoor',
    price: 1799,
    rating: '4.9',
    reviews: 213,
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85',
    badge: '',
    tone: 'sand',
  },
  {
    id: 'watch',
    name: 'ScanWatch Nova',
    brand: 'Withings',
    category: 'Wearables',
    price: 599,
    rating: '4.6',
    reviews: 47,
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85',
    badge: '',
    tone: 'mint',
  },
  {
    id: 'lamp',
    name: 'Form LED Desk Light',
    brand: 'Gantri',
    category: 'Home',
    price: 248,
    rating: '4.8',
    reviews: 32,
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85',
    badge: 'LOW IMPACT',
    tone: 'yellow',
  },
  {
    id: 'drone',
    name: 'Mini 4 Pro Drone',
    brand: 'DJI',
    category: 'Outdoor',
    price: 1149,
    rating: '4.9',
    reviews: 101,
    image:
      'https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=900&q=85',
    badge: '',
    tone: 'blue',
  },
  {
    id: 'projector',
    name: 'Freestyle Portable Projector',
    brand: 'Samsung',
    category: 'Home',
    price: 899,
    rating: '4.7',
    reviews: 63,
    image:
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=85',
    badge: 'STAFF PICK',
    tone: 'peach',
  },
]

const categories = ['All gear', 'Audio', 'Desk', 'Home', 'Wearables', 'Outdoor']
const money = (amount) =>
  new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
    maximumFractionDigits: 0,
  }).format(amount)

function Icon({ name, size = 20 }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    bag: <><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
    heart: <path d="M20.8 8.8c0 5.2-8.8 10.2-8.8 10.2S3.2 14 3.2 8.8a4.5 4.5 0 0 1 8-2.8 4.5 4.5 0 0 1 8 2.8Z" />,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    close: <><path d="m18 6-12 12" /><path d="m6 6 12 12" /></>,
    plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
    minus: <path d="M5 12h14" />,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    check: <><path d="m5 12 4 4L19 6" /></>,
  }

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  )
}

function ProductCard({ product, isFavorite, onFavorite, onAdd }) {
  return (
    <article className={styles.productCard}>
      <div className={`${styles.productImage} ${styles[product.tone]}`}>
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.badge && <span className={styles.productBadge}>{product.badge}</span>}
        <button
          className={`${styles.favoriteButton} ${isFavorite ? styles.isFavorite : ''}`}
          type="button"
          aria-label={isFavorite ? `Remove ${product.name} from saved items` : `Save ${product.name}`}
          aria-pressed={isFavorite}
          onClick={() => onFavorite(product.id)}
        >
          <Icon name="heart" size={19} />
        </button>
        <button className={styles.quickAdd} type="button" onClick={() => onAdd(product)}>
          Add to bag <Icon name="plus" size={16} />
        </button>
      </div>
      <div className={styles.productInfo}>
        <div className={styles.productMeta}>
          <span>{product.brand}</span>
          <span className={styles.rating}>★ {product.rating} <span>({product.reviews})</span></span>
        </div>
        <h3>{product.name}</h3>
        <div className={styles.productBottom}>
          <span className={styles.price}>{money(product.price)}</span>
          <span className={styles.localTag}><Icon name="pin" size={13} /> Ships from Canada</span>
        </div>
      </div>
    </article>
  )
}

function Home() {
  const [activeCategory, setActiveCategory] = useState('All gear')
  const [search, setSearch] = useState('')
  const [sortOrder, setSortOrder] = useState('featured')
  const [favorites, setFavorites] = useState([])
  const [showFavorites, setShowFavorites] = useState(false)
  const [cart, setCart] = useState({})
  const [cartOpen, setCartOpen] = useState(false)
  const searchInputRef = useRef(null)

  useEffect(() => {
    function focusSearch(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchInputRef.current?.focus()
      }
    }

    window.addEventListener('keydown', focusSearch)
    return () => window.removeEventListener('keydown', focusSearch)
  }, [])

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase()
    const matching = products.filter((product) => {
      const matchesCategory =
        activeCategory === 'All gear' || product.category === activeCategory
      const matchesFavorites = !showFavorites || favorites.includes(product.id)
      const matchesSearch =
        !query ||
        `${product.name} ${product.brand} ${product.category}`.toLowerCase().includes(query)
      return matchesCategory && matchesFavorites && matchesSearch
    })

    if (sortOrder === 'price-low') return matching.sort((a, b) => a.price - b.price)
    if (sortOrder === 'price-high') return matching.sort((a, b) => b.price - a.price)
    return matching
  }, [activeCategory, favorites, search, showFavorites, sortOrder])

  const cartItems = products.filter((product) => cart[product.id])
  const cartCount = Object.values(cart).reduce((total, quantity) => total + quantity, 0)
  const subtotal = cartItems.reduce(
    (total, product) => total + product.price * cart[product.id],
    0
  )

  function addToCart(product) {
    setCart((current) => ({ ...current, [product.id]: (current[product.id] || 0) + 1 }))
  }

  function changeQuantity(productId, amount) {
    setCart((current) => {
      const quantity = (current[productId] || 0) + amount
      if (quantity <= 0) {
        const next = { ...current }
        delete next[productId]
        return next
      }
      return { ...current, [productId]: quantity }
    })
  }

  function toggleFavorite(productId) {
    setFavorites((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId]
    )
  }

  return (
    <div className={styles.site}>
      <div className={styles.announcement}>
        <span>GOOD TECH. GOOD PEOPLE.</span>
        <span>Free shipping on orders over $100 <span className={styles.announcementDivider}>✳</span> Proudly based in BC</span>
        <a href="#about">Meet your new favourite shop <span aria-hidden="true">↗</span></a>
      </div>

      <header className={styles.header}>
        <a className={styles.wordmark} href="#" aria-label="Pacific Future home">
          <span className={styles.wordmarkIcon}>p<span>·</span></span>
          <span className={styles.wordmarkText}>pacific<span>future</span></span>
        </a>
        <form className={styles.search} role="search" onSubmit={(event) => event.preventDefault()}>
          <Icon name="search" size={19} />
          <input
            ref={searchInputRef}
            type="search"
            placeholder="Search products, brands, good ideas..."
            aria-label="Search products"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <kbd>⌘ K</kbd>
        </form>
        <div className={styles.headerActions}>
          <button
            className={`${styles.savedAction} ${showFavorites ? styles.savedActive : ''}`}
            type="button"
            onClick={() => {
              setActiveCategory('All gear')
              setShowFavorites((current) => !current)
              document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
            }}
            aria-pressed={showFavorites}
            aria-label={`Saved items, ${favorites.length} saved`}
          >
            <Icon name="heart" size={19} /><span>Saved</span>
            {favorites.length > 0 && <span className={styles.savedCount}>{favorites.length}</span>}
          </button>
          <button className={styles.bagButton} type="button" onClick={() => setCartOpen(true)}>
            <Icon name="bag" size={19} /><span>Bag</span><span className={styles.bagCount}>{cartCount}</span>
          </button>
        </div>
      </header>

      <nav className={styles.navigation} aria-label="Main navigation">
        <div className={styles.navLinks}>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={activeCategory === category ? styles.activeNav : ''}
              onClick={() => {
                setActiveCategory(category)
                setShowFavorites(false)
                document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              {category}
            </button>
          ))}
        </div>
        <a href="#about" className={styles.sellLink}>The local edit <span>↗</span></a>
      </nav>

      <main>
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <div className={styles.eyebrow}><span className={styles.eyebrowDot} /> GOOD THINGS, FOUND HERE</div>
            <h1>Meet your<br />next <em>favourite</em><br />thing.</h1>
            <p>A thoughtful collection of tomorrow&apos;s tech, picked by people who love the details.</p>
            <a className={styles.heroButton} href="#products">Explore the collection <Icon name="arrow" size={17} /></a>
            <div className={styles.heroFootnote}><Icon name="pin" size={15} /> Curated on the coast. Ships across Canada.</div>
          </div>
          <div className={styles.heroVisual}>
            <img
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1500&q=90"
              alt="Sculptural wireless headphones in warm studio light"
            />
            <div className={styles.heroImageLabel}>
              <span className={styles.imageLabelOverline}>THE EVERYDAY UPGRADE</span>
              <span className={styles.imageLabelTitle}>Sound, reimagined.</span>
              <span className={styles.imageLabelPrice}>From $299 <span>↗</span></span>
            </div>
            <div className={styles.heroStamp}>GOOD<br />BY<br />DESIGN</div>
            <div className={styles.heroImageCount}>01 <span>/</span> 04</div>
          </div>
          <div className={styles.heroIndex}>VANCOUVER, BC <span>49° 16&apos; N</span></div>
        </section>

        <section className={styles.promiseBar} aria-label="Our promises">
          <div><span className={styles.promiseIcon}>✳</span><span><strong>Thoughtfully picked</strong><small>Only the things worth keeping</small></span></div>
          <div><span className={styles.promiseIcon}>⌁</span><span><strong>Independent by nature</strong><small>Big ideas, smaller footprint</small></span></div>
          <div><span className={styles.promiseIcon}>↗</span><span><strong>Canadian, always</strong><small>Prices in CAD. No surprises.</small></span></div>
          <div><span className={styles.promiseIcon}>♡</span><span><strong>People over products</strong><small>Real humans, here to help</small></span></div>
        </section>

        <section className={styles.collection} id="products">
          <div className={styles.sectionHeading}>
            <div>
              <div className={styles.eyebrow}>A FEW THINGS WE LOVE</div>
              <h2>Good tech, <em>great taste.</em></h2>
              <p>Considered essentials and little sparks of joy.</p>
            </div>
            <label className={styles.sortControl}>
              <span>Sort by</span>
              <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)} aria-label="Sort products">
                <option value="featured">Featured</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
              </select>
            </label>
          </div>

          <div className={styles.filterRow} aria-label="Filter products by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={activeCategory === category ? styles.activeFilter : ''}
                onClick={() => {
                  setActiveCategory(category)
                  setShowFavorites(false)
                }}
              >
                {category}
                {category === 'All gear' && <span>{products.length}</span>}
              </button>
            ))}
            {(search || showFavorites) && (
              <span className={styles.searchNote}>
                {showFavorites && 'Saved items'}
                {showFavorites && search && ' · '}
                {search && `Results for “${search}”`}
              </span>
            )}
          </div>

          {visibleProducts.length ? (
            <div className={styles.productGrid}>
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isFavorite={favorites.includes(product.id)}
                  onFavorite={toggleFavorite}
                  onAdd={addToCart}
                />
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <span>Nothing in the signal.</span>
              <p>Try a different search or browse all of our good gear.</p>
              <button type="button" onClick={() => { setSearch(''); setActiveCategory('All gear') }}>Show all gear</button>
            </div>
          )}
          <div className={styles.collectionFooter}>
            <span>Showing {visibleProducts.length} of {products.length} considered things</span>
            <span>More good things coming soon <span aria-hidden="true">✳</span></span>
          </div>
        </section>

        <section className={styles.localBanner} id="about">
          <div className={styles.localArt}>
            <img
              src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1100&q=85"
              alt="Modern architecture framed by the coastal landscape"
              loading="lazy"
            />
            <span>MADE FOR HERE <span>↗</span></span>
          </div>
          <div className={styles.localCopy}>
            <div className={styles.eyebrow}><span className={styles.eyebrowDot} /> A LITTLE MORE LOCAL</div>
            <h2>Coast to<br /><em>coast.</em></h2>
            <p>We&apos;re a small BC-born shop with a soft spot for clever design, independent makers, and things that make everyday life a bit better.</p>
            <a href="mailto:hello@pacificfuture.ca">A little more about us <Icon name="arrow" size={17} /></a>
            <div className={styles.localLocation}><Icon name="pin" size={16} /> Vancouver, British Columbia</div>
          </div>
        </section>

        <section className={styles.newsletter}>
          <div><span className={styles.eyebrow}>A GOOD EMAIL, ONCE IN A WHILE</span><h2>Stay a little <em>curious.</em></h2></div>
          <form onSubmit={(event) => event.preventDefault()}>
            <label htmlFor="newsletter-email">The occasional good find, straight to your inbox.</label>
            <div className={styles.emailInput}>
              <input id="newsletter-email" type="email" placeholder="Your email address" />
              <button type="submit" aria-label="Subscribe"><Icon name="arrow" size={19} /></button>
            </div>
            <small>No noise. Unsubscribe whenever.</small>
          </form>
        </section>
      </main>

      <footer className={styles.footer}>
        <a className={styles.wordmark} href="#" aria-label="Pacific Future home">
          <span className={styles.wordmarkIcon}>p<span>·</span></span>
          <span className={styles.wordmarkText}>pacific<span>future</span></span>
        </a>
        <span>Good tech for the good life. <span>Vancouver, BC · Canada</span></span>
        <span>© 2025 Pacific Future</span>
      </footer>

      {cartOpen && (
        <div className={styles.cartOverlay} onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false) }}>
          <aside className={styles.cartDrawer} aria-label="Shopping bag">
            <div className={styles.cartHeader}>
              <div><span className={styles.eyebrow}>YOUR GOOD FINDS</span><h2>Your bag <span>({cartCount})</span></h2></div>
              <button type="button" className={styles.closeButton} onClick={() => setCartOpen(false)} aria-label="Close shopping bag"><Icon name="close" /></button>
            </div>
            {cartItems.length ? (
              <>
                <div className={styles.cartItems}>
                  {cartItems.map((product) => (
                    <div className={styles.cartItem} key={product.id}>
                      <div className={`${styles.cartItemImage} ${styles[product.tone]}`}><img src={product.image} alt="" /></div>
                      <div className={styles.cartItemInfo}>
                        <span>{product.brand}</span><strong>{product.name}</strong><b>{money(product.price)}</b>
                        <div className={styles.quantityControl}>
                          <button type="button" onClick={() => changeQuantity(product.id, -1)} aria-label={`Remove one ${product.name}`}><Icon name="minus" size={14} /></button>
                          <span>{cart[product.id]}</span>
                          <button type="button" onClick={() => changeQuantity(product.id, 1)} aria-label={`Add one ${product.name}`}><Icon name="plus" size={14} /></button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className={styles.cartSummary}>
                  <div><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
                  <p>Shipping and taxes calculated at checkout.</p>
                  <button type="button" className={styles.checkoutButton} onClick={() => setCartOpen(false)}>Continue to checkout <Icon name="arrow" size={17} /></button>
                  <span className={styles.checkoutNote}><Icon name="check" size={14} /> Prices in CAD · Ships from Canada</span>
                </div>
              </>
            ) : (
              <div className={styles.emptyCart}>
                <span className={styles.emptyCartIcon}><Icon name="bag" size={27} /></span>
                <h3>Your bag is taking a breather.</h3>
                <p>Good things are just around the corner.</p>
                <button type="button" onClick={() => setCartOpen(false)}>Explore the collection <Icon name="arrow" size={16} /></button>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  )
}

export default Home
