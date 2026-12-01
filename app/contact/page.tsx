'use client'
import { useState } from 'react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
export default function ContactPage() {
  const [sent, setSent] = useState(false)

  return (
    <>
      <Header />

      <main className="container">
        {/* Hero */}
        <section className="page-hero">
          <p className="eyebrow">Get in touch</p>
          <h1 className="display">
            Start a<br />
            conversation.
          </h1>
          <p className="muted">
            Questions about a piece, an order, or simply what to choose next? We are here.
          </p>
        </section>

        {/* Form / details split */}
        <section className="section split-story">
          <div>
            {sent ? (
              <div className="success">
                <b>Message received.</b>
                <p>Thank you for reaching out. We will be in touch shortly.</p>
              </div>
            ) : (
              <form
                className="form-grid"
                onSubmit={(e) => {
                  e.preventDefault()
                  setSent(true)
                }}
              >
                <label className="field-wrap">
                  Name
                  <input className="field" required />
                </label>

                <label className="field-wrap">
                  Email
                  <input className="field" type="email" required />
                </label>

                <label className="field-wrap full">
                  Subject
                  <input className="field" required />
                </label>

                <label className="field-wrap full">
                  Message
                  <textarea className="field textarea" required minLength={20} />
                </label>

                <button className="button button-primary" type="submit">
                  Send message
                </button>
              </form>
            )}
          </div>

          <div className="story-copy">
            <p className="eyebrow">Visit / write / call</p>
            <h2 className="display">
              Keep it
              <br />
              simple.
            </h2>

            <p>
              hello@menofvalue.com
              <br />
              +1 (212) 555-0192
            </p>
            <p className="muted">
              Monday — Friday
              <br />
              9:00 — 17:00 EST
            </p>
            <p className="muted">
              158 Mercer Street
              <br />
              New York, NY 10012
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
