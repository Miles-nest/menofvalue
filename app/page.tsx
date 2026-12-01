import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { AddToCartButton } from '@/components/cart/CartProvider'
import { products } from '@/data/products'

export default function Page() {
  const featured = products.filter((p) => p.featured)

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow">The autumn edit / 2026</p>
            <h1 className="display">
              Built for
              <br />
              your standard.
            </h1>
            <p>
              Quiet confidence, considered materials, and the pieces that make
              the everyday feel intentional.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/shop">
                Shop the collection
              </Link>
              <Link className="button button-secondary" href="/login">
                Sign in
              </Link>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="section container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">The essentials</p>
              <h2 className="display">Selected pieces</h2>
            </div>
            <Link className="text-link" href="/shop">
              View all
            </Link>
          </div>
          <div className="product-grid">
            {featured.map((product) => (
              <article className="product-card" key={product.id}>
                <Link href={`/product/${product.id}`}>
                  <div className="product-image">
                    <img src={product.image} alt={product.name} />
                  </div>
                  <div className="product-meta">
                    <div className="product-meta-row">
                      <div>
                        <h3>{product.name}</h3>
                        <p className="muted">{product.category}</p>
                      </div>
                      <span className="price">${product.price}</span>
                    </div>
                  </div>
                </Link>
                <AddToCartButton product={product} className="w-full" />
              </article>
            ))}
          </div>
        </section>

        {/* Categories */}
        <section className="section container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Find your form</p>
              <h2 className="display">
                A wardrobe
                <br />
                with range.
              </h2>
            </div>
          </div>
          <div className="category-grid">
            <Link
              className="category-card"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&w=1000&q=85')",
              }}
              href="/shop?category=Jackets"
            >
              <h3>Layers</h3>
            </Link>
            <Link
              className="category-card"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1000&q=85')",
              }}
              href="/shop?category=Shoes"
            >
              <h3>Footwear</h3>
            </Link>
            <Link
              className="category-card"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=85')",
              }}
              href="/shop?category=Bags"
            >
              <h3>Carry</h3>
            </Link>
          </div>
        </section>

        {/* Story Section */}
        <section className="section container split-story">
          <div className="story-image" />
          <div className="story-copy">
            <p className="eyebrow">The Men of Value standard</p>
            <h2 className="display">
              Own less.
              <br />
              Choose well.
            </h2>
            <p>
              We believe personal style is less about keeping up and more about
              knowing what stays. Every piece is selected for its material, its
              function, and its ability to become part of your story.
            </p>
            <Link className="text-link" href="/about">
              Discover our approach
            </Link>
          </div>
        </section>

        {/* Features */}
        <section className="section container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Why value matters</p>
              <h2 className="display">
                The details
                <br />
                do the talking.
              </h2>
            </div>
          </div>
          <div className="feature-grid">
            <div className="feature">
              <p className="eyebrow">01</p>
              <h3>Considered quality</h3>
              <p>Natural materials and construction that rewards attention.</p>
            </div>
            <div className="feature">
              <p className="eyebrow">02</p>
              <h3>Curated selection</h3>
              <p>Less noise. Pieces that earn a place in your rotation.</p>
            </div>
            <div className="feature">
              <p className="eyebrow">03</p>
              <h3>Timeless style</h3>
              <p>Designed for now, made to move through the years.</p>
            </div>
            <div className="feature">
              <p className="eyebrow">04</p>
              <h3>Built with intent</h3>
              <p>Confidence starts with the things you choose daily.</p>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="newsletter">
          <div>
            <p className="eyebrow">The journal</p>
            <h2 className="display">
              Good things,
              <br />
              occasionally.
            </h2>
          </div>
          <form className="newsletter-form">
            <input
              aria-label="Email address"
              placeholder="Your email address"
              type="email"
              required
            />
            <button>Subscribe</button>
          </form>
        </section>
      </main>
      <Footer />
    </>
  )
}