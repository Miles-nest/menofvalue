import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

const SERVICES = [
  {
    number: '01',
    title: 'Personal styling',
    body: 'One-on-one sessions to build a wardrobe that fits how you actually live.',
  },
  {
    number: '02',
    title: 'Wardrobe audit',
    body: 'We review what you own, keep what earns its place, and fill only the gaps.',
  },
  {
    number: '03',
    title: 'Made to measure',
    body: 'Considered tailoring, cut to your frame and finished by hand.',
  },
  {
    number: '04',
    title: 'Corporate gifting',
    body: 'Curated sets for teams, clients, and moments worth marking well.',
  },
]

const PROCESS = [
  {
    step: '01',
    title: 'Consultation',
    body: 'A short conversation to understand your needs, your space, and your standard.',
  },
  {
    step: '02',
    title: 'Proposal',
    body: 'A clear plan with recommendations, timelines, and pricing — no surprises.',
  },
  {
    step: '03',
    title: 'Delivery',
    body: 'We handle the details and hand over something you will keep reaching for.',
  },
]

export default function ServicesPage() {
  return (
    <>
      <Header />

      <main>
        {/* Hero */}
        <section className="container page-hero">
          <p className="eyebrow">What we offer</p>
          <h1 className="display">
            Service is a<br />
            form of respect.
          </h1>
          <p className="muted" style={{ maxWidth: 440 }}>
            From personal styling to made-to-measure, every service is built around the same
            idea: fewer, better decisions made with care.
          </p>
        </section>

        {/* Intro / split story */}
        <section className="section container split-story">
          <div className="story-image" />
          <div className="story-copy">
            <p className="eyebrow">How we work</p>
            <h2 className="display">
              Considered from
              <br />
              the first question.
            </h2>
            <p>
              We do not begin with a product. We begin with what you actually need — the way you
              dress, the rooms you live in, the people you buy for. Everything else follows from
              there.
            </p>
            <p>
              Every engagement is led by a single point of contact, so you always know who to
              ask and where things stand.
            </p>
          </div>
        </section>

        {/* Services grid */}
        <section className="section container">
          <div className="section-heading">
            <p className="eyebrow">Our services</p>
            <h2 className="display">Four ways to begin.</h2>
          </div>

          <div className="feature-grid">
            {SERVICES.map(({ number, title, body }) => (
              <div className="feature" key={number}>
                <p className="eyebrow">{number}</p>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="section container split-story">
          <div className="story-copy">
            <p className="eyebrow">The process</p>
            <h2 className="display">
              Simple by
              <br />
              design.
            </h2>
            <p>
              No lengthy forms, no opaque quotes. Three steps from first contact to a finished
              result you are glad to own.
            </p>
          </div>

          <div className="feature-grid">
            {PROCESS.map(({ step, title, body }) => (
              <div className="feature" key={step}>
                <p className="eyebrow">{step}</p>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="newsletter">
          <div>
            <p className="eyebrow">Ready when you are</p>
            <h2 className="display">
              Let us begin
              <br />
              with a conversation.
            </h2>
          </div>
          <Link href="/contact" className="button button-secondary">
            Book a consultation
          </Link>
        </section>
      </main>

      <Footer />
    </>
  )
}