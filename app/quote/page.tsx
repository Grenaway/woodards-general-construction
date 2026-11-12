
import Link from "next/link";

export default function QuotePage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-content">
          <p className="page-kicker">
            WOODARDS GENERAL CONSTRUCTION
          </p>

          <h1>LET'S GET YOUR PROJECT STARTED.</h1>

          <p>
            From roofing and siding to home renovations and
            snow removal, we're here to help you take the
            next step. Tell us what you need and request
            your free estimate.
          </p>
        </div>
      </section>

      <section className="quote-section">
        <div className="container quote-grid">
          <div className="quote-info">
            <p className="section-label">
              REQUEST A FREE ESTIMATE
            </p>

            <h2>QUALITY WORK STARTS WITH A CONVERSATION.</h2>

            <p>
              Every property and every project is different.
              Whether you're planning an improvement or
              addressing an important repair, Woodards General
              Construction is ready to learn more about
              what you need.
            </p>

            <div className="quote-info-list">
              <div>
                <strong>Roofing & Siding</strong>
                <span>
                  Installation, repairs, and replacements
                  to protect and improve your property.
                </span>
              </div>

              <div>
                <strong>Interior Remodeling</strong>
                <span>
                  Interior renovations, including kitchen
                  and bathroom remodeling.
                </span>
              </div>

              <div>
                <strong>Snow Removal</strong>
                <span>
                  Residential and commercial snow removal
                  services.
                </span>
              </div>

              <div>
                <strong>Locally Owned</strong>
                <span>
                  Serving Erie, Pennsylvania and
                  surrounding communities.
                </span>
              </div>
            </div>

            <p style={{ marginTop: "30px" }}>
              Prefer to speak with someone directly?
            </p>

            <a
              href="tel:+18144032482"
              className="arrow-link"
            >
              CALL (814) 403-2482 →
            </a>
          </div>

          <form
            className="quote-form"
            action="https://formsubmit.co/woodardsgeneralconstruction@gmail.com"
            method="POST"
          >
            <input
              type="hidden"
              name="_subject"
              value="New Estimate Request - Woodards General Construction"
            />

            <input
              type="hidden"
              name="_captcha"
              value="false"
            />

            <input
              type="hidden"
              name="_template"
              value="table"
            />

            <h2
              style={{
                fontSize: "28px",
                margin: "0 0 12px",
              }}
            >
              REQUEST YOUR FREE ESTIMATE
            </h2>

            <p
              style={{
                color: "#555",
                marginBottom: "30px",
                lineHeight: "1.6",
              }}
            >
              Complete the form below and we'll follow up
              to discuss your project.
            </p>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>

                <input
                  type="text"
                  id="name"
                  name="Name"
                  placeholder="Your full name"
                  autoComplete="name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>

                <input
                  type="tel"
                  id="phone"
                  name="Phone"
                  placeholder="Your phone number"
                  autoComplete="tel"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="Your email address"
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="address">Project Location</label>

              <input
                type="text"
                id="address"
                name="Project Address"
                placeholder="Street address or city"
                autoComplete="street-address"
              />
            </div>

            <div className="form-group">
              <label htmlFor="service">
                What Service Do You Need? *
              </label>

              <select
                id="service"
                name="Service Requested"
                required
                defaultValue=""
              >
                <option value="" disabled>
                  Select a service
                </option>

                <option value="Roofing">Roofing</option>

                <option value="Siding">Siding</option>

                <option value="Interior Remodeling">
                  Interior Remodeling
                </option>

                <option value="Kitchen & Bathroom Remodeling">
                  Kitchen & Bathroom Remodeling
                </option>

                <option value="Snow Removal">
                  Snow Removal
                </option>

                <option value="Other">
                  Other / Not Sure
                </option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="details">
                Tell Us About Your Project *
              </label>

              <textarea
                id="details"
                name="Project Details"
                rows={6}
                placeholder="Describe the work you need, your goals, and any important details..."
                required
              />
            </div>

            <button
              type="submit"
              className="quote-submit"
            >
              SEND MY FREE ESTIMATE REQUEST
            </button>

            <p className="form-note">
              Your information will be submitted to
              Woodards General Construction for review
              and follow-up.
            </p>
          </form>
        </div>
      </section>

      <section className="wg-final-cta">
        <div className="container wg-final-cta-inner">
          <div>
            <p className="wg-eyebrow wg-eyebrow-light">
              HAVE QUESTIONS?
            </p>

            <h2>WE'RE HERE TO TALK ABOUT YOUR PROJECT.</h2>

            <p>
              Get in touch with Woodards General Construction
              to discuss your construction or remodeling needs.
            </p>
          </div>

          <div className="wg-final-actions">
            <Link
              href="/contact"
              className="wg-btn wg-btn-white"
            >
              CONTACT US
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
