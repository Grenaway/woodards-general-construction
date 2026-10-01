import Link from "next/link";

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-content">
          <p className="page-kicker">CONTACT US</p>

          <h1>Let&apos;s Talk About Your Project.</h1>

          <p>
            Reach out to Woodards General Construction for questions, project
            details, or to request an estimate.
          </p>
        </div>
      </section>

      <section className="contact-section">
        <div className="container contact-grid">
          <div className="contact-info">
            <p className="section-label">GET IN TOUCH</p>

            <h2>We&apos;re Ready to Help.</h2>

            <p>
              Whether you have a specific project in mind or just want to ask a
              few questions, contact us and we&apos;ll help you figure out the
              next step.
            </p>

            <div className="contact-list">
              <div>
                <span>PHONE</span>
                <a href="tel:+18144032482">814-403-2482</a>
              </div>

              <div>
                <span>EMAIL</span>
                <a href="mailto:stonecold3372@gmail.com">
                  stonecold3372@gmail.com
                </a>
              </div>

              <div>
                <span>SERVICE AREA</span>
                <p>Erie, Pennsylvania and surrounding areas</p>
              </div>
            </div>
          </div>

          <div className="contact-card">
            <p className="section-label">NEED AN ESTIMATE?</p>

            <h3>Request a Free Quote</h3>

            <p>
              Tell us what kind of work you need and we&apos;ll review the
              project details.
            </p>

            <Link href="/quote" className="btn btn-red">
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}