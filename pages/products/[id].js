import { useEffect, useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { products, money } from '../../data/products'
import { readCart, saveCart } from '../../data/cart'
import styles from '../../styles/product.module.css'

function ArrowIcon() {
  return (
    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  )
}

function ProductPage({ product }) {
  const [cartCount, setCartCount] = useState(0)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    const cart = readCart()
    setCartCount(Object.values(cart).reduce((total, quantity) => total + quantity, 0))
  }, [])

  function addToBag() {
    const cart = readCart()
    const updatedCart = {
      ...cart,
      [product.id]: (cart[product.id] || 0) + 1,
    }
    saveCart(updatedCart)
    setCartCount(Object.values(updatedCart).reduce((total, quantity) => total + quantity, 0))
    setAdded(true)
  }

  const relatedProducts = products
    .filter((item) => item.id !== product.id && item.category === product.category)
    .concat(products.filter((item) => item.id !== product.id && item.category !== product.category))
    .slice(0, 3)

  return (
    <div className={styles.page}>
      <Head>
        <title>{product.name} | Pacific Future</title>
        <meta name="description" content={product.description} />
      </Head>

      <div className={styles.topNote}>
        GOOD TECH. GOOD PEOPLE. <span>Free shipping over $100 · Proudly based in BC</span>
      </div>
      <header className={styles.header}>
        <Link className={styles.wordmark} href="/" aria-label="Pacific Future home">
          <span className={styles.wordmarkIcon}>p<span>·</span></span>
          <span className={styles.wordmarkText}>pacific<span>future</span></span>
        </Link>
        <Link className={styles.backLink} href="/#products">Back to the collection <ArrowIcon /></Link>
      </header>

      <main>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link><span>/</span>
          <Link href="/#products">{product.category}</Link><span>/</span>
          <span aria-current="page">{product.name}</span>
        </nav>

        <section className={styles.productLayout}>
          <div className={`${styles.gallery} ${styles[product.tone]}`}>
            <img className={styles.mainImage} src={product.image} alt={product.name} />
            {product.badge && <span className={styles.badge}>{product.badge}</span>}
            <span className={styles.imageCaption}>A GOOD FIND, PICKED FOR YOU</span>
          </div>

          <div className={styles.productInfo}>
            <div className={styles.eyebrow}>{product.brand} <span>·</span> {product.category}</div>
            <h1>{product.name}</h1>
            <div className={styles.rating} aria-label={`${product.rating} out of 5 stars`}>
              <span aria-hidden="true">★</span> {product.rating}
              <span className={styles.reviewCount}>({product.reviews} reviews)</span>
            </div>
            <div className={styles.price}>{money(product.price)} <span>CAD</span></div>
            <p className={styles.description}>{product.description}</p>

            <div className={styles.shippingNote}>
              <span className={styles.shippingDot} />
              <span><strong>Ships from Canada</strong><small>Free shipping on orders over $100</small></span>
            </div>

            <button className={styles.addButton} type="button" onClick={addToBag}>
              {added ? 'Added to your bag' : 'Add to bag'}
              {added ? <span aria-hidden="true">✓</span> : <ArrowIcon />}
            </button>
            <p className={styles.cartFeedback} aria-live="polite">
              {added ? `Your bag has ${cartCount} ${cartCount === 1 ? 'item' : 'items'}.` : 'Thoughtfully picked. Priced in CAD.'}
            </p>

            <div className={styles.infoDivider} />
            <div className={styles.productFacts}>
              <div><span>Category</span><strong>{product.category}</strong></div>
              <div><span>Selected by</span><strong>Pacific Future · Vancouver, BC</strong></div>
              <div><span>Community rating</span><strong>★ {product.rating} from {product.reviews} reviews</strong></div>
            </div>
            <a className={styles.askLink} href={`mailto:hello@pacificfuture.ca?subject=${encodeURIComponent(`A question about ${product.name}`)}`}>
              Questions about this pick? Get in touch <ArrowIcon />
            </a>
          </div>
        </section>

        <section className={styles.story}>
          <div>
            <span className={styles.eyebrow}>WHY IT MADE THE CUT</span>
            <h2>Good by <em>design.</em></h2>
          </div>
          <p>{product.description} We look for thoughtful design, everyday usefulness, and the little details that make a product worth bringing home.</p>
        </section>

        <section className={styles.related}>
          <div className={styles.relatedHeading}>
            <div><span className={styles.eyebrow}>A FEW MORE GOOD THINGS</span><h2>Keep looking around.</h2></div>
            <Link href="/#products">View the collection <ArrowIcon /></Link>
          </div>
          <div className={styles.relatedGrid}>
            {relatedProducts.map((item) => (
              <Link className={styles.relatedCard} href={`/products/${item.id}`} key={item.id}>
                <div className={`${styles.relatedImage} ${styles[item.tone]}`}>
                  <img src={item.image} alt="" loading="lazy" />
                </div>
                <span>{item.brand}</span>
                <strong>{item.name}</strong>
                <b>{money(item.price)}</b>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <Link className={styles.wordmark} href="/" aria-label="Pacific Future home">
          <span className={styles.wordmarkIcon}>p<span>·</span></span>
          <span className={styles.wordmarkText}>pacific<span>future</span></span>
        </Link>
        <span>Good tech for the good life. · Vancouver, BC</span>
        <Link href="/#products">Shop all gear <ArrowIcon /></Link>
      </footer>
    </div>
  )
}

export async function getStaticPaths() {
  return {
    paths: products.map((product) => ({ params: { id: product.id } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const product = products.find((item) => item.id === params.id)
  if (!product) return { notFound: true }
  return { props: { product } }
}

export default ProductPage
