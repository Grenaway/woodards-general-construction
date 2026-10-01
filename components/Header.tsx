import Link from "next/link";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="logo">
          WOODARDS
          <span>GENERAL CONSTRUCTION</span>
        </Link>

        <nav className="main-nav">
          <Link href="/">Home</Link>
          <Link href="/services">Services</Link>
          <Link href="/about">About</Link>
          <Link href="/quote">Request a Quote</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        <a href="tel:+18144032482" className="header-call-btn">
          Call Now
        </a>
      </div>
    </header>
  );
}