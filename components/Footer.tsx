import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <h3>WOODARDS GENERAL CONSTRUCTION</h3>

          <p>
            Reliable residential and commercial construction services built
            around quality workmanship, clear communication, and lasting
            results.
          </p>
        </div>

        <div>
          <h4>Quick Links</h4>

          <Link href="/">Home</Link>
          <Link href="/services">Services</Link>
          <Link href="/about">About</Link>
          <Link href="/quote">Request a Quote</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div>
          <h4>Contact</h4>

          <a href="tel:+18144032482">814-403-2482</a>

          <a href="mailto:woodardsgeneralconstruction@gmail.com">
            woodardsgeneralconstruction@gmail.com
          </a>

          <p>Serving Erie, Pennsylvania and surrounding areas</p>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Woodards General Construction. All rights reserved.
      </div>
    </footer>
  );
}