
import Link from "next/link";

export default function ContactPage() {
  return (
    <>
      {/* PAGE HEADER */}
      <section className="page-hero">
        <div className="container page-hero-content">
          <p className="page-kicker">
            WOODARDS GENERAL CONSTRUCTION
          </p>

          <h1>LET'S TALK ABOUT YOUR PROJECT.</h1>

          <p>
            Have a project in mind? We're here to help you take
            the next step. Contact Woodards General Construction
            to discuss your construction or remodeling needs.
          </p>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="contact-section">
        <div className="container contact-grid">
          <div className="contact-info">
            <p className="section-label">GET IN TOUCH</p>

            <h2>READY WHEN YOU ARE.</h2>

            <p>
              Whether you're planning a home improvement,
              need an important repair, or have questions
              about our services, we'd love to hear from you.
            </p>

            <div className="contact-list">
              <div>
                <span>GIVE US A CALL</span>

                <a href="tel:+18144032482">
                  (814) 403-2482
                </a>
              </div>

              <div>
                <span>SEND US AN EMAIL</span>

                <a
                  href="mailto:woodardsgeneralconstruction@gmail.com"
                  style={{
                    overflowWrap: "anywhere",
                    fontSize: "clamp(15px, 2vw, 20px)",
                  }}
                >
                  woodardsgeneralconstruction@gmail.com
                </a>
              </div>

              <div>
                <span>PROUDLY SERVING</span>

                <p>
                  Erie, Pennsylvania and surrounding
                  communities
                </p>
              </div>
            </div>
          </div>

          {/* ESTIMATE CARD */}
          <div className="contact-card">
            <p className="section-label white-label">
              START YOUR PROJECT
            </p>

            <h3>QUALITY WORK STARTS HERE.</h3>

            <p>
              From roofing and siding to interior remodeling,
              kitchen and bathroom renovations, and snow
              removal, we're ready to learn more about
              your project.
            </p>

            <p>
              Tell us what you need, and we'll follow up
              to discuss the next steps.
            </p>

            <Link href="/quote" className="wg-btn wg-btn-red">
              REQUEST A FREE ESTIMATE
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="wg-final-cta">
        <div className="container wg-final-cta-inner">
          <div>
            <p className="wg-eyebrow wg-eyebrow-light">
              LOCALLY OWNED. COMMUNITY FOCUSED.
            </p>

            <h2>LET'S BUILD SOMETHING TOGETHER.</h2>

            <p>
              Woodards General Construction is proud
              to serve the Erie community with
              dependable construction and
              property improvement services.
            </p>
          </div>

          <div className="wg-final-actions">
            <Link href="/quote" className="wg-btn wg-btn-white">
              GET YOUR FREE ESTIMATE
            </Link>

            <a
              href="tel:+18144032482"
              className="wg-call-link"
            >
              CALL (814) 403-2482
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
