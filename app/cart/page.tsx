'use client'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { useCart, useCartProducts } from '@/components/cart/CartProvider'
import { money } from '@/data/products'

export default function CartPage() {
  const items = useCartProducts()
  const { update, remove, subtotal, shipping, total } = useCart()

  return (
    <>
      <Header />

      <main className="container">
        {/* Hero */}
        <section className="page-hero">
          <p className="eyebrow">Your selection</p>
          <h1 className="display">The bag.</h1>
        </section>

        {items.length ? (
          <div className="cart-layout">
            {/* Line items */}
            <div>
              {items.map(({ product, quantity }) => (
                <div className="cart-item" key={product.id}>
                  <img
                    className="cart-item-image"
                    src={product.image}
                    alt={product.name}
                  />

                  <div className="cart-item-info">
                    <h3>{product.name}</h3>
                    <p className="muted">{product.category}</p>

                    <div className="cart-item-actions">
                      <div className="quantity">
                        <button
                          onClick={() => update(product.id, quantity - 1)}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span>{quantity}</span>
                        <button
                          onClick={() => update(product.id, quantity + 1)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      <button
                        className="text-link"
                        style={{ background: 'none', border: 0 }}
                        onClick={() => remove(product.id)}
                      >
                        Remove
                      </button>

                      <span className="price">
                        {money(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order summary */}
            <aside className="summary">
              <p className="eyebrow">Order summary</p>
              <h2 className="display">
                Ready when
                <br />
                you are.
              </h2>

              <div className="summary-line">
                <span>Subtotal</span>
                <span>{money(subtotal)}</span>
              </div>
              <div className="summary-line">
                <span>Shipping</span>
                <span>{shipping ? money(shipping) : 'Complimentary'}</span>
              </div>
              <div className="summary-line summary-total">
                <span>Total</span>
                <span>{money(total)}</span>
              </div>

              <button className="button button-primary">Checkout</button>

              <p className="muted" style={{ fontSize: 12 }}>
                Checkout is a visual prototype. No payment will be processed.
              </p>
            </aside>
          </div>
        ) : (
          <section className="section" style={{ textAlign: 'center' }}>
            <h2 className="display">Your bag is quiet.</h2>
            <p className="muted">Start with something considered.</p>
            <Link
              href="/shop"
              className="button button-primary"
              style={{ marginTop: 22 }}
            >
              Continue shopping
            </Link>
          </section>
        )}
      </main>

      <Footer />
    </>
  )
}
