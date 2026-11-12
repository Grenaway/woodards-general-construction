
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Roofing, Siding & Remodeling Services in Erie, PA",
  description:
    "Explore roofing, siding, interior remodeling, kitchen and bathroom renovations, and snow removal from Woodards General Construction in Erie, PA. Request a free estimate.",
};

const services = [
  {
    title: "Roofing",
    description:
      "Professional roof installation, repairs, and replacements to protect your home or business.",
  },
  {
    title: "Siding",
    description:
      "Quality siding installation, repairs, and replacements to improve your property's appearance and protection.",
  },
  {
    title: "Interior Remodeling",
    description:
      "Transform your interior spaces with renovations, repairs, and improvements tailored to your needs.",
  },
  {
    title: "Kitchen & Bathroom Remodeling",
    description:
      "Update your kitchen or bathroom with functional, attractive renovations designed around your space.",
  },
  {
    title: "Snow Removal",
    description:
      "Dependable residential and commercial snow removal to help keep your property accessible during winter.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-content">
          <p className="page-kicker">
            WOODARDS GENERAL CONSTRUCTION
          </p>

          <h1>QUALITY WORK. BUILT TO LAST.</h1>

          <p>
            From roofing and siding to interior renovations and
            seasonal snow removal, we provide dependable
            construction services in Erie, PA and surrounding areas.
          </p>
        </div>
      </section>

      <section className="services-page-section">
        <div className="container">
          <div className="wg-section-heading">
            <div>
              <p className="wg-eyebrow">WHAT WE DO</p>
              <h2>OUR SERVICES</h2>
            </div>
          </div>

          <div className="services-page-grid">
            {services.map((service, index) => (
              <div
                className="services-page-card"
                key={service.title}
              >
                <span>
                  {String(index + 1).padStart(2, "0")} / SERVICE
                </span>

                <h2>{service.title}</h2>

                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="services-page-cta">
        <div className="container services-page-cta-inner">
          <div>
            <p className="section-label white-label">
              LET&apos;S GET STARTED
            </p>

            <h2>READY TO START YOUR PROJECT?</h2>

            <p>
              Tell us about your project and get started
              with a free estimate.
            </p>
          </div>

          <Link href="/quote" className="wg-btn wg-btn-white">
            REQUEST A FREE ESTIMATE
          </Link>
        </div>
      </section>
    </>
  );
}
