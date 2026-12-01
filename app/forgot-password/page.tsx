'use client'

import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

/* ---------------------------------------------------------------
   Design tokens — shared inline styles
   (Matches the signup and login pages exactly)
---------------------------------------------------------------- */
const COLORS = {
  bg: '#0a0a0a',
  surface: '#111111',
  border: '#1f1f1f',
  text: '#ffffff',
  muted: '#8a8a8a',
  soft: '#a3a3a3',
}

const eyebrow: React.CSSProperties = {
  fontSize: '12px',
  letterSpacing: '0.28em',
  textTransform: 'uppercase',
  color: COLORS.muted,
  margin: '0 0 20px',
  fontWeight: 500,
}

const display: React.CSSProperties = {
  fontSize: 'clamp(2rem, 5vw, 3.75rem)',
  lineHeight: 1.05,
  fontWeight: 500,
  letterSpacing: '-0.02em',
  color: COLORS.text,
  margin: '0 0 24px',
}

const section: React.CSSProperties = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '96px 24px',
}

const label: React.CSSProperties = {
  fontSize: '11px',
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
  color: COLORS.muted,
  marginBottom: '8px',
  display: 'block',
}

const input: React.CSSProperties = {
  width: '100%',
  padding: '14px 0',
  fontSize: '16px',
  color: COLORS.text,
  backgroundColor: 'transparent',
  border: 'none',
  borderBottom: `1px solid ${COLORS.border}`,
  outline: 'none',
  fontFamily: 'inherit',
}

const buttonPrimary: React.CSSProperties = {
  display: 'block',
  width: '100%',
  padding: '18px 32px',
  fontSize: '12px',
  letterSpacing: '0.24em',
  textTransform: 'uppercase',
  fontWeight: 500,
  color: '#0a0a0a',
  backgroundColor: '#ffffff',
  border: '1px solid #ffffff',
  borderRadius: '2px',
  textAlign: 'center',
  textDecoration: 'none',
  cursor: 'pointer',
  fontFamily: 'inherit',
}

const buttonSecondary: React.CSSProperties = {
  ...buttonPrimary,
  color: '#ffffff',
  backgroundColor: 'transparent',
  border: `1px solid ${COLORS.border}`,
}

export default function ForgotPasswordPage() {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)

    const email = String(formData.get('email') ?? '').trim()

    // Validation
    if (!email) {
      alert('Please enter your email address.')
      return
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address.')
      return
    }

    alert('If an account exists with that email, a reset link has been sent.')

    // Send the form data to the server (you can use fetch or XMLHttpRequest)

    // For demonstration purposes, we'll just log the data to the console
    console.log({ email })

    // Reset the form after submission
    form.reset()
  }

  return (
    <>
      <Header />

      <main
        style={{
          backgroundColor: COLORS.bg,
          color: COLORS.text,
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif',
        }}
      >
        {/* -------------------------------------------------------
            HERO
        ------------------------------------------------------- */}
        <section
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '120px 24px 64px',
          }}
        >
          <p style={eyebrow}>Account recovery</p>
          <h1
            style={{
              ...display,
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            }}
          >
            Reset your
            <br />
            password.
          </h1>
          <p
            style={{
              maxWidth: '480px',
              fontSize: '17px',
              lineHeight: 1.65,
              color: COLORS.soft,
              margin: 0,
            }}
          >
            Enter the email associated with your account and we&apos;ll send you a
            link to reset your password.
          </p>
        </section>

        {/* -------------------------------------------------------
            SPLIT: image panel + forgot password form
        ------------------------------------------------------- */}
        <section
          style={{
            ...section,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '64px',
            alignItems: 'center',
          }}
        >
          {/* Cinematic image / gradient panel */}
          <div
            style={{
              position: 'relative',
              minHeight: '560px',
              borderRadius: '4px',
              overflow: 'hidden',
              background:
                'linear-gradient(135deg, #1a1a1a 0%, #0d0d0d 50%, #1f1f1f 100%)',
              border: `1px solid ${COLORS.border}`,
              boxShadow:
                '0 40px 80px -20px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.04)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.08), transparent 60%)',
                pointerEvents: 'none',
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: '40px',
                left: '40px',
                right: '40px',
              }}
            >
              <p
                style={{
                  fontSize: '11px',
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  color: COLORS.muted,
                  margin: '0 0 12px',
                }}
              >
                Secure access
              </p>
              <p
                style={{
                  fontSize: '20px',
                  lineHeight: 1.4,
                  letterSpacing: '-0.01em',
                  color: '#e5e5e5',
                  margin: 0,
                }}
              >
                Your standard, kept in one place.
              </p>
            </div>
          </div>

          {/* Form panel */}
          <div>
            <p style={eyebrow}>Forgot password</p>
            <h2 style={display}>
              Let&apos;s get you
              <br />
              back in.
            </h2>

            <form
              id="forgot-password-form"
              onSubmit={handleSubmit}
              noValidate
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '28px',
                marginTop: '40px',
              }}
            >
              <div>
                <label htmlFor="email" style={label}>
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  style={input}
                />
              </div>

              <button
                type="submit"
                style={{ ...buttonPrimary, marginTop: '16px' }}
              >
                Send reset link
              </button>
            </form>

            {/* Divider */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                margin: '32px 0',
              }}
            >
              <span
                style={{ flex: 1, height: '1px', backgroundColor: COLORS.border }}
              />
              <span
                style={{
                  fontSize: '11px',
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  color: COLORS.muted,
                }}
              >
                or
              </span>
              <span
                style={{ flex: 1, height: '1px', backgroundColor: COLORS.border }}
              />
            </div>

            {/* Back to login button */}
            <Link href="/login" style={buttonSecondary}>
              Back to sign in
            </Link>

            <p
              style={{
                fontSize: '13px',
                color: COLORS.muted,
                textAlign: 'center',
                margin: '20px 0 0',
              }}
            >
              Remembered your password?{' '}
              <Link
                href="/login"
                style={{
                  color: COLORS.soft,
                  textDecoration: 'none',
                  borderBottom: `1px solid ${COLORS.border}`,
                  transition: 'color 0.2s ease, border-color 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = COLORS.text
                  e.currentTarget.style.borderBottomColor = COLORS.text
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = COLORS.soft
                  e.currentTarget.style.borderBottomColor = COLORS.border
                }}
              >
                Sign in
              </Link>
            </p>
          </div>
        </section>

        {/* -------------------------------------------------------
            CLOSING CTA
        ------------------------------------------------------- */}
        <section
          style={{
            borderTop: `1px solid ${COLORS.border}`,
            marginTop: '32px',
          }}
        >
          <div
            style={{
              maxWidth: '1200px',
              margin: '0 auto',
              padding: '96px 24px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '48px',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <p style={eyebrow}>Not a member yet</p>
              <h2 style={display}>
                Find your
                <br />
                standard.
              </h2>
            </div>

            <Link
              href="/shop"
              style={{ ...buttonSecondary, width: 'auto', minWidth: '240px' }}
            >
              Shop the collection
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}