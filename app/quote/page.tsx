export default function QuotePage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-content">
          <p className="page-kicker">REQUEST AN ESTIMATE</p>

          <h1>Tell Us About Your Project.</h1>

          <p>
            Share a few details about the work you need done and Woodards
            General Construction will follow up with you about your estimate.
          </p>
        </div>
      </section>

      <section className="quote-section">
        <div className="container quote-grid">
          <div className="quote-info">
            <p className="section-label">GET STARTED</p>

            <h2>Let&apos;s Talk About the Work.</h2>

            <p>
              Whether you need repairs, remodeling, roofing, property
              improvements, or a larger construction project, send us the basic
              details and we&apos;ll take it from there.
            </p>

            <div className="quote-info-list">
              <div>
                <strong>Residential</strong>
                <span>
                  Homes, rentals, repairs, remodeling, and improvements
                </span>
              </div>

              <div>
                <strong>Commercial</strong>
                <span>
                  Businesses, commercial properties, repairs, and construction
                  work
                </span>
              </div>

              <div>
                <strong>Local Service</strong>
                <span>Erie, Pennsylvania and surrounding areas</span>
              </div>
            </div>
          </div>

          <form
            className="quote-form"
            action="https://formsubmit.co/stonecold3372@gmail.com"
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

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name *</label>

                <input
                  type="text"
                  id="name"
                  name="Name"
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone *</label>

                <input
                  type="tel"
                  id="phone"
                  name="Phone"
                  placeholder="Your phone number"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>

              <input
                type="email"
                id="email"
                name="Email"
                placeholder="Your email address"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="address">Project Address</label>

              <input
                type="text"
                id="address"
                name="Project Address"
                placeholder="Street, city, state"
              />
            </div>

            <div className="form-group">
              <label htmlFor="service">
                What type of work do you need? *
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

                <option value="General Construction">
                  General Construction
                </option>

                <option value="Roofing">
                  Roofing
                </option>

                <option value="Siding">
                  Siding
                </option>

                <option value="Remodeling">
                  Remodeling
                </option>

                <option value="Decks">
                  Decks
                </option>

                <option value="Drywall">
                  Drywall
                </option>

                <option value="Flooring">
                  Flooring
                </option>

                <option value="Painting">
                  Painting
                </option>

                <option value="Repairs">
                  Repairs
                </option>

                <option value="Property Improvements">
                  Property Improvements
                </option>

                <option value="Residential Construction">
                  Residential Construction
                </option>

                <option value="Commercial Construction">
                  Commercial Construction
                </option>

                <option value="Other">
                  Other
                </option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="details">
                Tell us about the project *
              </label>

              <textarea
                id="details"
                name="Project Details"
                rows={7}
                placeholder="Describe the work you need done..."
                required
              />
            </div>

            <button
              type="submit"
              className="quote-submit"
            >
              Request My Free Estimate
            </button>

            <p className="form-note">
              Your estimate request will be sent directly to Woodards General
              Construction.
            </p>
          </form>
        </div>
      </section>
    </>
  );
}