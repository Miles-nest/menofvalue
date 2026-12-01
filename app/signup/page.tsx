'use client'

import {
  useId,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from 'react'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { signupUser } from '@/services/auth'

/* ---------------------------------------------------------------
   Form model + validation  (unchanged)
---------------------------------------------------------------- */
const FIELDS = ['name', 'email', 'password', 'confirmPassword'] as const

type FieldName = (typeof FIELDS)[number]
type FormValues = Record<FieldName, string>
type FieldErrors = Partial<Record<FieldName, string>>

type Status = { tone: 'idle' | 'success' | 'error'; message: string }

const EMPTY_FORM: FormValues = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MIN_PASSWORD_LENGTH = 8

function validate(values: FormValues): FieldErrors {
  const errors: FieldErrors = {}

  const name = values.name.trim()
  if (!name) errors.name = 'Please enter your full name.'
  else if (name.length < 2) errors.name = 'Name must be at least 2 characters.'

  const email = values.email.trim()
  if (!email) errors.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(email)) errors.email = 'Enter a valid email address.'

  if (!values.password) {
    errors.password = 'Please choose a password.'
  } else if (values.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.'
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match.'
  }

  return errors
}

function getErrorMessage(error: unknown): string {
  const fallback = 'Signup failed. Please try again.'
  if (typeof error === 'string' && error.trim()) return error

  if (error && typeof error === 'object') {
    const candidate = error as {
      response?: { data?: { message?: unknown } }
      message?: unknown
    }
    const apiMessage = candidate.response?.data?.message
    if (typeof apiMessage === 'string' && apiMessage.trim()) return apiMessage
    if (typeof candidate.message === 'string' && candidate.message.trim()) {
      return candidate.message
    }
  }
  return fallback
}

/* ---------------------------------------------------------------
   Reusable text field — themed for the global design system
---------------------------------------------------------------- */
type TextFieldProps = {
  id: string
  name: FieldName
  labelText: string
  type: 'text' | 'email' | 'password'
  value: string
  placeholder?: string
  autoComplete?: string
  error?: string
  focused: boolean
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
  onFocus: () => void
  onBlur: () => void
  trailing?: ReactNode
}

function TextField({
  id,
  name,
  labelText,
  type,
  value,
  placeholder,
  autoComplete,
  error,
  focused,
  onChange,
  onFocus,
  onBlur,
  trailing,
}: TextFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-[var(--muted-foreground)]"
      >
        {labelText}
      </label>

      <div className="relative">
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required
          aria-required="true"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={onChange}
          onFocus={onFocus}
          onBlur={onBlur}
          className={[
            'w-full border-0 border-b bg-transparent py-3.5 text-base text-[var(--foreground)] outline-none transition-[border-color] duration-200 [font-family:inherit] placeholder:text-[var(--muted-foreground)]/60',
            trailing ? 'pr-16' : 'pr-0',
            error
              ? 'border-[#9b2c2c]'
              : focused
                ? 'border-[var(--bronze)]'
                : 'border-[var(--border)]',
          ].join(' ')}
        />

        {trailing ? (
          <div className="absolute right-0 top-1/2 -translate-y-1/2">
            {trailing}
          </div>
        ) : null}
      </div>

      <p
        id={`${id}-error`}
        aria-live="polite"
        className="mt-1.5 min-h-4 text-xs leading-4 tracking-[0.01em] text-[#9b2c2c]"
      >
        {error ?? ''}
      </p>
    </div>
  )
}

/* ---------------------------------------------------------------
   Page
---------------------------------------------------------------- */
export default function SignupPage() {
  const uid = useId()
  const fieldId = (field: FieldName) => `${uid}-${field}`

  const [values, setValues] = useState<FormValues>(EMPTY_FORM)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({})
  const [status, setStatus] = useState<Status>({ tone: 'idle', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [focusedField, setFocusedField] = useState<FieldName | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [hoverPrimary, setHoverPrimary] = useState(false)

  function clearFieldError(field: FieldName) {
    setErrors((prev) => {
      if (!prev[field]) return prev
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  function handleChange(field: FieldName) {
    return (event: ChangeEvent<HTMLInputElement>) => {
      const value = event.target.value
      setValues((prev) => ({ ...prev, [field]: value }))
      clearFieldError(field)
      if (field === 'password') clearFieldError('confirmPassword')
      if (status.tone !== 'idle') setStatus({ tone: 'idle', message: '' })
    }
  }

  function handleFocus(field: FieldName) {
    return () => setFocusedField(field)
  }

  function handleBlur(field: FieldName) {
    return () => {
      setFocusedField(null)
      setTouched((prev) => ({ ...prev, [field]: true }))
      const fieldError = validate(values)[field]
      setErrors((prev) => ({ ...prev, [field]: fieldError }))
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return

    const nextErrors = validate(values)
    setTouched({
      name: true,
      email: true,
      password: true,
      confirmPassword: true,
    })

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setStatus({ tone: 'error', message: 'Please fix the highlighted fields.' })
      const firstInvalid = FIELDS.find((field) => nextErrors[field])
      if (firstInvalid) {
        document.getElementById(fieldId(firstInvalid))?.focus()
      }
      return
    }

    setErrors({})
    setSubmitting(true)
    setStatus({ tone: 'idle', message: '' })

    try {
      const response = await signupUser({
        name: values.name.trim(),
        email: values.email.trim().toLowerCase(),
        password: values.password,
      })

      setStatus({
        tone: 'success',
        message: response?.message || 'Account created successfully!',
      })
      setValues(EMPTY_FORM)
      setTouched({})
    } catch (error) {
      setStatus({ tone: 'error', message: getErrorMessage(error) })
    } finally {
      setSubmitting(false)
    }
  }

  const showHideToggle = (
    <button
      type="button"
      className="cursor-pointer border-none bg-transparent py-1 pl-2 pr-0 text-[11px] uppercase tracking-[0.16em] text-[var(--muted-foreground)] [font-family:inherit]"
      onClick={() => setShowPassword((prev) => !prev)}
      aria-pressed={showPassword}
      aria-controls={`${fieldId('password')} ${fieldId('confirmPassword')}`}
    >
      {showPassword ? 'Hide' : 'Show'}
    </button>
  )

  return (
    <>
      <Header />

      <main>
        {/* -------------------------------------------------------
            HERO
        ------------------------------------------------------- */}
        <section className="container pb-16 pt-[120px]">
          <p className="eyebrow mb-5">Join us</p>
          <h1 className="display mb-6 text-[clamp(2.5rem,6vw,5rem)] leading-[.9]">
            Create your
            <br />
            account.
          </h1>
          <p className="muted m-0 max-w-[480px] text-[17px] leading-[1.65]">
            Save your favourite pieces, track orders, and build a wardrobe that
            lasts.
          </p>
        </section>

        {/* -------------------------------------------------------
            SPLIT: image panel + signup form
        ------------------------------------------------------- */}
        <section className="container grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] items-center gap-16 py-24">
          {/* Cinematic image / gradient panel — kept dark to mirror
              the footer / newsletter contrast in the design system */}
          <div className="relative min-h-[560px] overflow-hidden rounded border border-white/5 bg-[linear-gradient(135deg,#1a1a1a_0%,#0d0d0d_50%,#1f1f1f_100%)] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.04)]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent_60%)]" />
            <div className="absolute bottom-10 left-10 right-10">
              <p className="mb-3 text-[11px] uppercase tracking-[0.3em] text-[#8a8a8a]">
                Est. 2025
              </p>
              <p className="m-0 text-xl leading-[1.4] tracking-[-0.01em] text-[#e5e5e5]">
                Objects with a point of view.
              </p>
            </div>
          </div>

          {/* Form panel */}
          <div>
            <p className="eyebrow mb-5">New member</p>
            <h2 className="display mb-6 text-[clamp(2rem,5vw,3.75rem)] leading-[.9]">
              Start your
              <br />
              standard.
            </h2>

            {/* Status banner */}
            {status.message ? (
              <div
                role={status.tone === 'error' ? 'alert' : 'status'}
                aria-live="polite"
                className={[
                  'mt-8 rounded-[2px] border px-4 py-3.5 text-[13px] leading-normal',
                  status.tone === 'success'
                    ? 'border-[rgba(54,83,52,0.3)] bg-[#d9e3d4] text-[#365334]'
                    : 'border-[rgba(155,44,44,0.3)] bg-[rgba(155,44,44,0.07)] text-[#9b2c2c]',
                ].join(' ')}
              >
                {status.message}
              </div>
            ) : null}

            <form
              id="signup-form"
              onSubmit={handleSubmit}
              noValidate
              aria-busy={submitting}
              className={[
                'flex flex-col gap-2.5',
                status.message ? 'mt-6' : 'mt-10',
              ].join(' ')}
            >
              <TextField
                id={fieldId('name')}
                name="name"
                labelText="Full name"
                type="text"
                value={values.name}
                autoComplete="name"
                placeholder="John Doe"
                error={touched.name ? errors.name : undefined}
                focused={focusedField === 'name'}
                onChange={handleChange('name')}
                onFocus={handleFocus('name')}
                onBlur={handleBlur('name')}
              />

              <TextField
                id={fieldId('email')}
                name="email"
                labelText="Email"
                type="email"
                value={values.email}
                autoComplete="email"
                placeholder="you@example.com"
                error={touched.email ? errors.email : undefined}
                focused={focusedField === 'email'}
                onChange={handleChange('email')}
                onFocus={handleFocus('email')}
                onBlur={handleBlur('email')}
              />

              <TextField
                id={fieldId('password')}
                name="password"
                labelText="Password"
                type={showPassword ? 'text' : 'password'}
                value={values.password}
                autoComplete="new-password"
                placeholder="••••••••"
                error={touched.password ? errors.password : undefined}
                focused={focusedField === 'password'}
                onChange={handleChange('password')}
                onFocus={handleFocus('password')}
                onBlur={handleBlur('password')}
                trailing={showHideToggle}
              />

              <TextField
                id={fieldId('confirmPassword')}
                name="confirmPassword"
                labelText="Confirm password"
                type={showPassword ? 'text' : 'password'}
                value={values.confirmPassword}
                autoComplete="new-password"
                placeholder="••••••••"
                error={
                  touched.confirmPassword ? errors.confirmPassword : undefined
                }
                focused={focusedField === 'confirmPassword'}
                onChange={handleChange('confirmPassword')}
                onFocus={handleFocus('confirmPassword')}
                onBlur={handleBlur('confirmPassword')}
              />

              {/* ✨ Beautiful Create account button — uses primary tokens */}
              <button
                type="submit"
                disabled={submitting}
                onMouseEnter={() => setHoverPrimary(true)}
                onMouseLeave={() => setHoverPrimary(false)}
                className={[
                  'relative mt-4 block w-full overflow-hidden rounded-[2px] border border-[var(--primary)] bg-[var(--primary)] px-8 py-[18px] text-center text-xs font-medium uppercase text-[var(--primary-foreground)] [font-family:inherit]',
                  '[transition:transform_0.35s_cubic-bezier(0.2,0.8,0.2,1),box-shadow_0.35s_ease,letter-spacing_0.35s_ease,opacity_0.2s_ease]',
                  submitting
                    ? 'cursor-progress opacity-75'
                    : 'cursor-pointer opacity-100',
                  hoverPrimary && !submitting
                    ? '-translate-y-0.5 tracking-[0.3em] shadow-[0_20px_40px_-10px_rgba(23,23,21,0.4),0_0_40px_-10px_rgba(162,123,82,0.3)]'
                    : 'translate-y-0 tracking-[0.24em] shadow-[0_10px_30px_-10px_rgba(23,23,21,0.3)]',
                ].join(' ')}
              >
                {/* Shimmer sweep overlay — subtle light on dark */}
                <span
                  aria-hidden
                  className={[
                    'pointer-events-none absolute left-0 top-0 h-full w-full bg-[linear-gradient(120deg,transparent_30%,rgba(255,255,255,0.2)_50%,transparent_70%)]',
                    '[transition:transform_0.9s_cubic-bezier(0.2,0.8,0.2,1)]',
                    hoverPrimary && !submitting
                      ? 'translate-x-[120%]'
                      : '-translate-x-[120%]',
                  ].join(' ')}
                />
                <span className="relative z-[1]">
                  {submitting ? 'Creating account…' : 'Create account'}
                </span>
              </button>
            </form>

            {/* Divider */}
            <div className="my-8 flex items-center gap-4">
              <span className="h-px flex-1 bg-[var(--border)]" />
              <span className="text-[11px] uppercase tracking-[0.24em] text-[var(--muted-foreground)]">
                or
              </span>
              <span className="h-px flex-1 bg-[var(--border)]" />
            </div>

            {/* Login button — uses shared .button.button-secondary */}
            <Link href="/login" className="button button-secondary w-full">
              Sign in to your account
            </Link>

            <p className="muted mt-5 text-center text-[13px]">
              Already have an account? Use the button above.
            </p>
          </div>
        </section>

        {/* -------------------------------------------------------
            CLOSING CTA
        ------------------------------------------------------- */}
        <section className="mt-8 border-t border-[var(--border)]">
          <div className="container flex flex-wrap items-center justify-between gap-12 py-24">
            <div>
              <p className="eyebrow mb-5">Just browsing?</p>
              <h2 className="display mb-6 text-[clamp(2rem,5vw,3.75rem)] leading-[.9]">
                Find your
                <br />
                standard.
              </h2>
            </div>

            <Link
              href="/shop"
              className="button button-secondary min-w-[240px]"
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