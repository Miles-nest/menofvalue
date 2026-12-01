import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export default function AboutPage() {
  return (
    <>
      <Header />

      <main>
        {/* Hero */}
        <section className="container page-hero">
          <p className="eyebrow">Our story</p>
          <h1 className="display">
            Value is a<br />
            way of living.
          </h1>
          <p className="muted" style={{ maxWidth: 440 }}>
            Men of Value is a modern lifestyle brand built around restraint, quality, and the
            confidence to choose less.
          </p>
        </section>

        {/* Split story */}
        <section className="section container split-story">
          <div className="story-image" />

          <div className="story-copy">
            <p className="eyebrow">A better standard</p>
            <h2 className="display">
              Objects with
              <br />
              a point of view.
            </h2>
            <p>
              We started Men of Value because the most useful things in a man's life should also
              feel personal. Our collection brings together apparel, accessories, and everyday
              rituals that reward repeat wear.
            </p>
            <p>
              Our promise is simple: thoughtful materials, honest design, and no excess for its
              own sake.
            </p>
          </div>
        </section>

        {/* Feature grid */}
        <section className="section container">
          <div className="feature-grid">
            <div className="feature">
              <p className="eyebrow">01</p>
              <h3>Integrity</h3>
              <p>We say what a piece is, and make it worth your trust.</p>
            </div>

            <div className="feature">
              <p className="eyebrow">02</p>
              <h3>Discipline</h3>
              <p>Good taste is the practice of editing what does not belong.</p>
            </div>

            <div className="feature">
              <p className="eyebrow">03</p>
              <h3>Confidence</h3>
              <p>The right things help you move through the world with ease.</p>
            </div>

            <div className="feature">
              <p className="eyebrow">04</p>
              <h3>Excellence</h3>
              <p>We keep looking for the detail that makes good feel right.</p>
            </div>
          </div>
        </section>

        {/* Newsletter / CTA */}
        <section className="newsletter">
          <div>
            <p className="eyebrow">Your next everyday</p>
            <h2 className="display">
              Find your
              <br />
              standard.
            </h2>
          </div>

          <Link href="/shop" className="button button-secondary">
            Shop the collection
          </Link>
        </section>
      </main>

      <Footer />
    </>
  )
}