
import Link from "next/link";

const formUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSddOR5WyG_BsfuU1Y0YXhmmliZawJbWop62K2Zf9HDx5n4rbg/viewform";

export default function QuotePage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-content">
          <p className="page-kicker">
            WOODARDS GENERAL CONSTRUCTION
          </p>

          <h1>LET&apos;S GET YOUR PROJECT STARTED.</h1>

          <p>
            Quality construction. Professional service.
            Tell us about your project and request your
            free estimate today.
          </p>
        </div>
      </section>

      <section className="quote-section">
        <div className="container quote-grid">
          <div className="quote-info">
            <p
              className="section-label"
              style={{ color: "#b32025" }}
            >
              REQUEST A FREE ESTIMATE
            </p>

            <h2>LET&apos;S BUILD SOMETHING TOGETHER.</h2>

            <p>
              Whether you are planning a renovation,
              improving your property, or addressing
              an important repair, our team is ready
              to help.
            </p>

            <div className="quote-info-list">
              <div>
                <strong>Roofing &amp; Siding</strong>
                <span>
                  Installation, repairs, and replacements
                  to protect and improve your property.
                </span>
              </div>

              <div>
                <strong>Interior Remodeling</strong>
                <span>
                  Quality interior renovations, including
                  kitchen and bathroom remodeling.
                </span>
              </div>

              <div>
                <strong>Snow Removal</strong>
                <span>
                  Reliable residential and commercial
                  snow removal services.
                </span>
              </div>

              <div>
                <strong>Locally Owned</strong>
                <span>
                  Proudly serving Erie, Pennsylvania
                  and surrounding communities.
                </span>
              </div>
            </div>

            <div style={{ marginTop: "35px" }}>
              <p>
                Prefer to speak with someone directly?
              </p>

              <a
                href="tel:+18144032482"
                className="wg-btn wg-btn-red"
              >
                CALL (814) 403-2482
              </a>

              <p
                style={{
                  marginTop: "20px",
                  fontSize: "15px",
                  overflowWrap: "anywhere",
                }}
              >
                <a href="mailto:woodardsgeneralconstruction@gmail.com">
                  woodardsgeneralconstruction@gmail.com
                </a>
              </p>
            </div>
          </div>

          <div
            style={{
              width: "100%",
              minWidth: 0,
              background: "#ffffff",
            }}
          >
            <iframe
              src={`${formUrl}?embedded=true`}
              title="Woodards General Construction Free Estimate Request"
              width="100%"
              height="1100"
              style={{
                border: "none",
                display: "block",
                width: "100%",
                maxWidth: "100%",
              }}
            >
              Loading estimate form...
            </iframe>

            <p
              style={{
                textAlign: "center",
                fontSize: "13px",
                color: "#666666",
                margin: "16px 0",
              }}
            >
              Having trouble viewing the form?{" "}
              <a
                href={formUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "#b32025",
                  fontWeight: "bold",
                }}
              >
                Open estimate form →
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="wg-final-cta">
        <div className="container wg-final-cta-inner">
          <div>
            <p className="wg-eyebrow wg-eyebrow-light">
              BUILT IN ERIE. ROOTED IN COMMUNITY.
            </p>

            <h2>QUALITY WORK. LASTING RESULTS.</h2>

            <p>
              Contact Woodards General Construction
              to discuss your next project.
            </p>
          </div>

          <div className="wg-final-actions">
            <Link
              href="/services"
              className="wg-btn wg-btn-white"
            >
              EXPLORE OUR SERVICES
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
