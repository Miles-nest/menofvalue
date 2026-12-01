export type Product = { id: string; name: string; category: string; price: number; compareAt?: number; rating: number; reviews: number; description: string; image: string; stock: number; featured?: boolean; tags: string[] }

export const products: Product[] = [
  { id: 'atlas-overshirt', name: 'Atlas Overshirt', category: 'Jackets', price: 168, rating: 4.9, reviews: 38, description: 'A structured cotton overshirt with considered proportions and a brushed finish.', image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=1200&q=85', stock: 18, featured: true, tags: ['cotton', 'layering', 'new'] },
  { id: 'meridian-knit', name: 'Meridian Knit Polo', category: 'Shirts', price: 124, rating: 4.8, reviews: 26, description: 'A fine-gauge knit polo cut for a clean, easy drape.', image: 'https://images.unsplash.com/photo-1625910513413-5fc45e42f9e4?auto=format&fit=crop&w=1200&q=85', stock: 24, featured: true, tags: ['knit', 'essential'] },
  { id: 'form-trouser', name: 'Form Trouser', category: 'Trousers', price: 148, rating: 4.7, reviews: 19, description: 'Relaxed tailoring in a softly brushed wool blend.', image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1200&q=85', stock: 12, featured: true, tags: ['wool', 'tailoring'] },
  { id: 'crown-derby', name: 'Crown Derby', category: 'Shoes', price: 215, compareAt: 245, rating: 4.9, reviews: 44, description: 'A refined leather derby with a grounded rubber sole.', image: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=1200&q=85', stock: 9, featured: true, tags: ['leather', 'sale'] },
  { id: 'standard-tee', name: 'Standard Tee', category: 'T-Shirts', price: 58, rating: 4.6, reviews: 61, description: 'The everyday tee, elevated by weight, shape and handfeel.', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=85', stock: 52, tags: ['cotton', 'essential'] },
  { id: 'field-watch', name: 'Field Watch 38', category: 'Watches', price: 289, rating: 4.8, reviews: 14, description: 'A quiet mechanical-inspired silhouette with a canvas strap.', image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1200&q=85', stock: 7, tags: ['accessories'] },
  { id: 'weekender-bag', name: 'Weekender No. 02', category: 'Bags', price: 198, rating: 4.9, reviews: 22, description: 'Full-grain leather, generous capacity and a considered interior.', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=85', stock: 11, tags: ['leather', 'travel'] },
  { id: 'leather-wallet', name: 'Fold Wallet', category: 'Wallets', price: 76, rating: 4.7, reviews: 35, description: 'A slim leather wallet that earns its place in every pocket.', image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1200&q=85', stock: 29, tags: ['leather', 'gift'] },
  { id: 'monarch-sunglasses', name: 'Monarch Sunglasses', category: 'Accessories', price: 132, rating: 4.8, reviews: 17, description: 'Angular acetate frames with a warm, understated tint.', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1200&q=85', stock: 16, tags: ['summer'] },
  { id: 'daily-grooming-set', name: 'Daily Grooming Set', category: 'Grooming', price: 64, rating: 4.6, reviews: 28, description: 'A considered trio for the daily ritual.', image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=1200&q=85', stock: 31, tags: ['ritual', 'gift'] },
  { id: 'meridian-shirt', name: 'Meridian Oxford', category: 'Shirts', price: 112, rating: 4.7, reviews: 23, description: 'An Oxford shirt with a softer collar and an impeccable finish.', image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1200&q=85', stock: 20, tags: ['cotton', 'essential'] },
  { id: 'civic-belt', name: 'Civic Belt', category: 'Belts', price: 88, rating: 4.8, reviews: 12, description: 'Polished hardware and supple leather, designed to age well.', image: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=1200&q=85', stock: 13, tags: ['leather'] },
]

export const categories = ['All', 'Jackets', 'Shirts', 'T-Shirts', 'Trousers', 'Shoes', 'Watches', 'Bags', 'Accessories', 'Grooming']
export const money = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value)
export const findProduct = (id: string) => products.find((product) => product.id === id)
export const shippingFor = (subtotal: number) => subtotal >= 200 ? 0 : 14
export const cartSubtotal = (items: { product: Product; quantity: number }[]) => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
export const cartTotal = (items: { product: Product; quantity: number }[]) => cartSubtotal(items) + shippingFor(cartSubtotal(items))
export const relatedProducts = (product: Product) => products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 3)

export type CartItem = { productId: string; quantity: number }

export const orders = [
  { id: '#MV-1048', customer: 'James Whitfield', date: 'Sep 06, 2026', amount: 336, payment: 'Paid', status: 'Shipped' },
  { id: '#MV-1047', customer: 'Noah Bennett', date: 'Sep 05, 2026', amount: 198, payment: 'Paid', status: 'Processing' },
  { id: '#MV-1046', customer: 'Elias Morgan', date: 'Sep 04, 2026', amount: 412, payment: 'Paid', status: 'Delivered' },
  { id: '#MV-1045', customer: 'Oliver Reed', date: 'Sep 03, 2026', amount: 76, payment: 'Pending', status: 'Processing' },
  { id: '#MV-1044', customer: 'Henry Clarke', date: 'Sep 02, 2026', amount: 289, payment: 'Paid', status: 'Delivered' },
]

export const customers = [
  { name: 'James Whitfield', email: 'james@example.com', orders: 8, spent: 1240, status: 'Active', joined: 'Jan 14, 2026' },
  { name: 'Noah Bennett', email: 'noah@example.com', orders: 5, spent: 876, status: 'Active', joined: 'Feb 02, 2026' },
  { name: 'Elias Morgan', email: 'elias@example.com', orders: 12, spent: 2384, status: 'Active', joined: 'Nov 21, 2025' },
  { name: 'Oliver Reed', email: 'oliver@example.com', orders: 2, spent: 214, status: 'Inactive', joined: 'Mar 08, 2026' },
  { name: 'Henry Clarke', email: 'henry@example.com', orders: 7, spent: 1098, status: 'Active', joined: 'Dec 19, 2025' },
]

export const sales = [42, 58, 47, 78, 64, 91, 76, 88, 72, 108, 96, 124]
export const topProducts = products.slice(0, 4).map((product, index) => ({ ...product, sold: [84, 67, 52, 41][index], revenue: [14112, 8308, 7696, 8815][index] }))
