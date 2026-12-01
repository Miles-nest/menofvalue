import Link from 'next/link'
export function Footer() {
  return (
    <footer className="footer">
      {/* Brand */}
      <div>
        <Link href="/" className="wordmark">
          MEN <span>OF</span> VALUE
        </Link>
        <p className="muted footer-copy">
          A considered wardrobe for the modern man. Fewer, better things.
        </p>
      </div>

      {/* Link columns */}
      <div className="footer-links">
        <div>
          <b>Explore</b>
          <Link href="/shop">Shop all</Link>
          <Link href="/about">Our story</Link>
        </div>

        <div>
          <b>Support</b>
          <Link href="/contact">Contact</Link>
          <Link href="/cart">Shipping &amp; returns</Link>
        </div>

        <div>
          <b>Follow</b>
          <a href="#">Instagram</a>
          <a href="#">Journal</a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <span>© 2026 Men of Value</span>
        <span>Built with intention.</span>
      </div>
    </footer>
  )
}
