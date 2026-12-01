'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, ShoppingBag, User, X } from 'lucide-react'

import { useCart } from '@/components/cart/CartProvider'

export function Header() {
  const [open, setOpen] = useState(false)
  const { count } = useCart()

  return (
    <header className="site-header">
      {/* Wordmark */}
      <Link href="/" className="wordmark">
        MEN <span>OF</span> VALUE
      </Link>

      {/* Desktop navigation */}
      <nav className="desktop-nav">
        <Link href="/shop">Shop</Link>
        <Link href="/about">Our story</Link>
        <Link href="/services">Services</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/admin">Admin</Link>
      </nav>

      {/* Header actions — account, cart, menu */}
      <div className="header-actions">
        <Link
          href="/signup"
          className="account-link"
          aria-label="Sign in or create an account"
        >
          <User size={18} />
          <span>Signup</span> 
        </Link>

        <Link
          href="/cart"
          className="cart-link"
          aria-label={`Shopping bag with ${count} items`}
        >
          <ShoppingBag size={18} />
          <span>Bag ({count})</span>
        </Link>

        <button
          className="menu-button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile navigation */}
      {open && (
        <div className="mobile-nav">
          <Link href="/shop" onClick={() => setOpen(false)}>
            Shop
          </Link>
          <Link href="/about" onClick={() => setOpen(false)}>
            Our story
          </Link>
          <Link href="/services" onClick={() => setOpen(false)}>
            Services
          </Link>
          <Link href="/contact" onClick={() => setOpen(false)}>
            Contact
          </Link>
          <Link href="/login" onClick={() => setOpen(false)}>
            Signup
          </Link>
          <Link href="/cart" onClick={() => setOpen(false)}>
            Bag ({count})
          </Link>
        </div>
      )}
    </header>
  )
}