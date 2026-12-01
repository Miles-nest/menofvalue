'use client'

import { createContext, useContext, useMemo, useState } from 'react'
import { CartItem, Product, cartSubtotal, cartTotal, findProduct, shippingFor } from '@/data/products'

type CartContextValue = { items: CartItem[]; count: number; subtotal: number; shipping: number; total: number; add: (product: Product, quantity?: number) => void; update: (id: string, quantity: number) => void; remove: (id: string) => void }
const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const resolved = useMemo(() => items.flatMap((item) => { const product = findProduct(item.productId); return product ? [{ product, quantity: item.quantity }] : [] }), [items])
  const subtotal = cartSubtotal(resolved)
  const value = { items, count: items.reduce((sum, item) => sum + item.quantity, 0), subtotal, shipping: shippingFor(subtotal), total: cartTotal(resolved), add: (product: Product, quantity = 1) => setItems((current) => { const existing = current.find((item) => item.productId === product.id); return existing ? current.map((item) => item.productId === product.id ? { ...item, quantity: item.quantity + quantity } : item) : [...current, { productId: product.id, quantity }] }), update: (id: string, quantity: number) => setItems((current) => quantity < 1 ? current.filter((item) => item.productId !== id) : current.map((item) => item.productId === id ? { ...item, quantity } : item)), remove: (id: string) => setItems((current) => current.filter((item) => item.productId !== id)) }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
export function useCart() { const value = useContext(CartContext); if (!value) throw new Error('useCart must be used inside CartProvider'); return value }
export function useCartProducts() { const { items } = useCart(); return items.flatMap((item) => { const product = findProduct(item.productId); return product ? [{ product, quantity: item.quantity }] : [] }) }

export function AddToCartButton({ product, quantity = 1, className = '' }: { product: Product; quantity?: number; className?: string }) { const { add } = useCart(); const [added, setAdded] = useState(false); return <button className={`button button-primary ${className}`} onClick={() => { add(product, quantity); setAdded(true); setTimeout(() => setAdded(false), 1400) }}>{added ? 'Added to bag' : 'Add to bag'}</button> }
