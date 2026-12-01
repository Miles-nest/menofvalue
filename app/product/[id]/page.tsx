import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { AddToCartButton } from '@/components/cart/CartProvider'
import { findProduct, money, relatedProducts } from '@/data/products'

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const product = findProduct(id)

  if (!product) notFound()

  const related = relatedProducts(product)

  return (
    <>
      <Header />

      <main className="container">
        <div className="detail-grid">
          {/* Gallery + breadcrumbs */}
          <div>
            <p className="breadcrumbs">
              <Link href="/shop">Shop</Link> / {product.category}
            </p>

            <div className="gallery-main" style={{ marginTop: 20 }}>
              <img src={product.image} alt={product.name} />
            </div>
          </div>

          {/* Product info */}
          <div className="detail-info">
            <p className="eyebrow">{product.category}</p>
            <h1 className="display">{product.name}</h1>

            <p className="price" style={{ fontSize: 22 }}>
              {money(product.price)}{' '}
              {product.compareAt && (
                <span className="old-price">{money(product.compareAt)}</span>
              )}
            </p>

            <p>{product.description}</p>

            <p className="muted">
              ★★★★★ {product.rating} · {product.reviews} reviews
            </p>
            <p className="muted">
              {product.stock} in stock · Ships within 2 business days
            </p>

            <AddToCartButton product={product} />

            <div className="reviews">
              <p className="eyebrow">Details</p>
              <p className="muted">
                Designed with a relaxed, versatile fit and finished with the details you
                expect from a piece you will keep reaching for.
              </p>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <section className="section" style={{ paddingTop: 0 }}>
            <div className="section-heading">
              <h2 className="display">You may also like</h2>
            </div>

            <div className="product-grid">
              {related.map((p) => (
                <Link
                  className="product-card"
                  key={p.id}
                  href={`/product/${p.id}`}
                >
                  <div className="product-image">
                    <img src={p.image} alt={p.name} />
                  </div>

                  <div className="product-meta">
                    <div className="product-meta-row">
                      <h3>{p.name}</h3>
                      <span className="price">{money(p.price)}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  )
}
