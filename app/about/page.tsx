import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-content">
          <p className="page-kicker">ABOUT WOODARDS</p>

          <h1>Built on Quality, Reliability, and Solid Work.</h1>

          <p>
            Woodards General Construction provides residential and commercial
            construction services with a straightforward approach and a focus on
            doing the job right.
          </p>
        </div>
      </section>

      <section className="about-intro">
        <div className="container about-intro-grid">
          <div>
            <p className="section-label">WHO WE ARE</p>

            <h2>Construction Without the Runaround.</h2>
          </div>

          <div className="about-copy">
            <p>
              We believe construction should be simple to understand. You should
              know what is being done, what to expect, and who you are working
              with.
            </p>

            <p>
              Woodards General Construction works with homeowners, property
              owners, and businesses on a wide range of construction,
              remodeling, repair, and improvement projects.
            </p>

            <p>
              Whether the project is large or small, the goal stays the same:
              dependable service, quality workmanship, and results built to
              last.
            </p>
          </div>
        </div>
      </section>

      <section className="about-dark">
        <div className="container about-dark-grid">
          <div className="about-dark-number">01</div>

          <div>
            <p className="section-label white-label">OUR APPROACH</p>

            <h2>Clear Communication. Solid Work.</h2>

            <p>
              Construction projects can be stressful when communication is poor
              or expectations are unclear. We aim to keep the process
              straightforward from the first conversation through project
              completion.
            </p>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="container">
          <div className="about-values-heading">
            <p className="section-label">WHAT MATTERS</p>
            <h2>The Standards Behind Our Work.</h2>
          </div>

          <div className="about-values-grid">
            <div>
              <span>01</span>
              <h3>Quality</h3>
              <p>
                We focus on workmanship and details that contribute to a strong,
                finished result.
              </p>
            </div>

            <div>
              <span>02</span>
              <h3>Reliability</h3>
              <p>
                We believe showing up, communicating clearly, and following
                through matters.
              </p>
            </div>

            <div>
              <span>03</span>
              <h3>Respect</h3>
              <p>
                We treat your property and your project with the attention they
                deserve.
              </p>
            </div>

            <div>
              <span>04</span>
              <h3>Practical Solutions</h3>
              <p>
                We focus on what makes sense for the property, the project, and
                the long-term result.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-service-area">
        <div className="container about-service-area-grid">
          <div>
            <p className="section-label">LOCAL SERVICE</p>
            <h2>Serving Erie and the Surrounding Area.</h2>
          </div>

          <div>
            <p>
              Woodards General Construction serves residential and commercial
              customers in Erie, Pennsylvania and nearby communities.
            </p>

            <Link href="/contact" className="arrow-link">
              Contact Us →
            </Link>
          </div>
        </div>
      </section>

      <section className="modern-cta">
        <div className="container modern-cta-inner">
          <div>
            <p className="section-label white-label">READY TO START?</p>
            <h2>Let's Talk About Your Project.</h2>
          </div>

          <Link href="/quote" className="btn btn-white">
            Request a Free Quote
          </Link>
        </div>
      </section>
    </>
  );
}