'use client'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { AddToCartButton } from '@/components/cart/CartProvider'
import { categories, money, products } from '@/data/products'

export default function ShopPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('Featured')

  const filtered = useMemo(
    () =>
      products
        .filter(
          (p) =>
            (category === 'All' || p.category === category) &&
            `${p.name} ${p.category} ${p.description} ${p.tags.join(' ')}`
              .toLowerCase()
              .includes(query.toLowerCase())
        )
        .sort((a, b) =>
          sort === 'Price: Low to High'
            ? a.price - b.price
            : sort === 'Price: High to Low'
              ? b.price - a.price
              : sort === 'Best Rated'
                ? b.rating - a.rating
                : 0
        ),
    [query, category, sort]
  )

  return (
    <>
      <Header />

      <main className="container">
        {/* Hero */}
        <section className="page-hero">
          <p className="eyebrow">The collection</p>
          <h1 className="display">
            Everything
            <br />
            in its place.
          </h1>
          <p className="muted">
            A considered selection of modern essentials, made to be worn often.
          </p>
        </section>

        {/* Toolbar: categories + search/sort */}
        <div className="shop-toolbar">
          <div className="filter-row">
            {categories.map((item) => (
              <button
                key={item}
                className={`filter ${category === item ? 'active' : ''}`}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="filter-row">
            <input
              className="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search collection"
              aria-label="Search collection"
            />

            <select
              className="select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort products"
            >
              <option>Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Best Rated</option>
            </select>
          </div>
        </div>

        {/* Result count */}
        <p className="muted" style={{ margin: '24px 0' }}>
          {filtered.length} pieces
        </p>

        {/* Product grid, or empty state */}
        {filtered.length ? (
          <div className="product-grid" style={{ paddingBottom: 110 }}>
            {filtered.map((p) => (
              <article className="product-card" key={p.id}>
                <Link href={`/product/${p.id}`}>
                  <div className="product-image">
                    <img src={p.image} alt={p.name} />
                  </div>

                  <div className="product-meta">
                    <div className="product-meta-row">
                      <div>
                        <h3>{p.name}</h3>
                        <p className="muted">
                          {p.category} · ★ {p.rating}
                        </p>
                      </div>
                      <span className="price">{money(p.price)}</span>
                    </div>
                  </div>
                </Link>

                <AddToCartButton product={p} className="w-full" />
              </article>
            ))}
          </div>
        ) : (
          <div className="section" style={{ textAlign: 'center' }}>
            <h2 className="display">Nothing found.</h2>
            <p className="muted">Try another search or category.</p>
          </div>
        )}
      </main>

      <Footer />
    </>
  )
}
