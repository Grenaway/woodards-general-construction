import Link from "next/link";

export default function Home() {
  return (
    <>
      <section className="hero-modern">
        <div className="hero-modern-left">
          <div className="hero-modern-content">
            <p className="hero-kicker">WOODARDS GENERAL CONSTRUCTION</p>

            <h1>
              We Build
              <span> What Lasts.</span>
            </h1>

            <p className="hero-modern-text">
              Residential and commercial construction built around quality,
              reliability, and straightforward service.
            </p>

            <div className="hero-modern-buttons">
              <Link href="/quote" className="btn btn-red">
                Get a Free Quote
              </Link>

              <Link href="/services" className="btn btn-white-outline">
                View Our Services
              </Link>
            </div>

            <div className="hero-details">
              <div>
                <strong>Residential</strong>
                <span>Construction & Remodeling</span>
              </div>

              <div>
                <strong>Commercial</strong>
                <span>Projects & Improvements</span>
              </div>

              <div>
                <strong>Local</strong>
                <span>Erie, Pennsylvania Area</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-modern-image">
          <div className="hero-image-label">
            <span>QUALITY</span>
            <strong>BUILT IN.</strong>
          </div>
        </div>
      </section>

      <section className="modern-intro">
        <div className="container modern-intro-grid">
          <div>
            <p className="section-label">WHAT WE DO</p>
            <h2>Construction Done Right.</h2>
          </div>

          <div className="modern-intro-copy">
            <p>
              From renovations and repairs to larger residential and commercial
              projects, Woodards General Construction delivers dependable
              workmanship and practical solutions.
            </p>

            <Link href="/about" className="arrow-link">
              About Woodards →
            </Link>
          </div>
        </div>
      </section>

      <section className="modern-services">
        <div className="container">
          <div className="modern-section-heading">
            <div>
              <p className="section-label">SERVICES</p>
              <h2>Built for Your Property.</h2>
            </div>

            <Link href="/services" className="arrow-link">
              See All Services →
            </Link>
          </div>

          <div className="modern-service-list">
            <Link href="/services" className="modern-service-row">
              <span className="service-number">01</span>
              <h3>General Construction</h3>
              <span className="service-arrow">→</span>
            </Link>

            <Link href="/services" className="modern-service-row">
              <span className="service-number">02</span>
              <h3>Roofing & Siding</h3>
              <span className="service-arrow">→</span>
            </Link>

            <Link href="/services" className="modern-service-row">
              <span className="service-number">03</span>
              <h3>Remodeling</h3>
              <span className="service-arrow">→</span>
            </Link>

            <Link href="/services" className="modern-service-row">
              <span className="service-number">04</span>
              <h3>Repairs & Property Improvements</h3>
              <span className="service-arrow">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="statement-section">
        <div className="container statement-grid">
          <div className="statement-number">01</div>

          <div>
            <p className="section-label white-label">WHY WOODARDS</p>

            <h2>
              No unnecessary complications.
              <br />
              Just solid work.
            </h2>

            <p>
              Clear communication. Reliable service. Quality craftsmanship.
              That's how every project should be handled.
            </p>
          </div>
        </div>
      </section>

      <section className="modern-values">
        <div className="container values-grid">
          <div>
            <span>01</span>
            <h3>Quality First</h3>
            <p>Workmanship designed to hold up long after the project is done.</p>
          </div>

          <div>
            <span>02</span>
            <h3>Reliable Service</h3>
            <p>Clear communication throughout the entire project.</p>
          </div>

          <div>
            <span>03</span>
            <h3>Practical Solutions</h3>
            <p>Construction decisions based on what your property actually needs.</p>
          </div>
        </div>
      </section>

      <section className="modern-cta">
        <div className="container modern-cta-inner">
          <div>
            <p className="section-label white-label">START YOUR PROJECT</p>
            <h2>Let's Build Something.</h2>
          </div>

          <Link href="/quote" className="btn btn-white">
            Request a Free Quote
          </Link>
        </div>
      </section>
    </>
  );
}