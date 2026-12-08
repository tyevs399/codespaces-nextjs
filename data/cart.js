const CART_STORAGE_KEY = 'pacific-future-cart'

export function readCart() {
  const storedCart = window.localStorage.getItem(CART_STORAGE_KEY)
  return storedCart ? JSON.parse(storedCart) : {}
}

export function saveCart(cart) {
  window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
}
