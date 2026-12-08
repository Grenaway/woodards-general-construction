
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Roofing",
    description: "Roofing installation, repairs, and replacements.",
  },
  {
    title: "Siding",
    description: "Siding installation, repairs, and replacements.",
  },
  {
    title: "Interior Remodeling",
    description: "Quality interior renovations and improvements.",
  },
  {
    title: "Kitchen & Bathroom Remodeling",
    description: "Custom kitchen and bathroom renovations.",
  },
  {
    title: "Snow Removal",
    description: "Reliable residential and commercial snow removal.",
  },
];

const projects = [
  "/images/FB_IMG_1725224060504.jpeg",
  "/images/FB_IMG_1725223803832.jpeg",
  "/images/FB_IMG_1725223878854.jpeg",
  "/images/IMG_20260410_102411260.jpeg",
  "/images/FB_IMG_1725224154414.jpeg",
];

export default function Home() {
  return (
    <>
      <section className="wg-hero">
        <Image
          src="/images/FB_IMG_1725224060504.jpeg"
          alt="Woodards General Construction project"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="wg-hero-photo"
        />

        <div className="wg-hero-overlay" />

        <div className="wg-hero-content">
          <p className="wg-eyebrow wg-eyebrow-light">
            PROUDLY SERVING ERIE, PA &amp; SURROUNDING AREAS
          </p>

          <h1>
            BUILDING QUALITY.
            <br />
            BUILDING TRUST.
          </h1>

          <p className="wg-hero-description">
            Professional roofing, siding, interior remodeling,
            kitchen and bathroom renovations, and snow removal.
            Quality work with attention to detail.
          </p>

          <div className="wg-hero-actions">
            <Link href="/quote" className="wg-btn wg-btn-red">
              REQUEST A FREE ESTIMATE
            </Link>

            <Link href="/services" className="wg-btn wg-btn-outline">
              VIEW SERVICES
            </Link>
          </div>
        </div>

        <div className="wg-hero-bottom">
          <span>WOODARDS GENERAL CONSTRUCTION</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section className="wg-services">
        <div className="container">
          <div className="wg-section-heading">
            <div>
              <p className="wg-eyebrow">WHAT WE DO</p>
              <h2>OUR SERVICES</h2>
            </div>
          </div>

          <div className="wg-service-grid">
            {services.map((service, index) => (
              <Link
                href="/services"
                className="wg-service-card"
                key={service.title}
              >
                <div className="wg-service-content">
                  <span>
                    {String(index + 1).padStart(2, "0")} / SERVICE
                  </span>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <strong>LEARN MORE ↗</strong>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wg-projects">
        <div className="container">
          <div className="wg-section-heading">
            <div>
              <p className="wg-eyebrow">OUR WORK</p>
              <h2>PROJECT SHOWCASE</h2>
            </div>
          </div>

          <div className="wg-project-grid">
            {projects.map((photo, index) => (
              <div className="wg-project-photo" key={photo}>
                <Image
                  src={photo}
                  alt={`Woodards General Construction project ${index + 1}`}
                  fill
                  sizes={
                    index < 2 || index === projects.length - 1
                      ? "(max-width: 650px) 100vw, (max-width: 950px) 100vw, 50vw"
                      : "(max-width: 650px) 100vw, (max-width: 950px) 50vw, 33vw"
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wg-final-cta">
        <div className="container wg-final-cta-inner">
          <div>
            <p className="wg-eyebrow wg-eyebrow-light">
              LET&apos;S GET STARTED
            </p>

            <h2>READY TO START YOUR PROJECT?</h2>

            <p>
              Tell us what you need and request a free estimate.
            </p>
          </div>

          <div className="wg-final-actions">
            <Link href="/quote" className="wg-btn wg-btn-white">
              REQUEST A FREE ESTIMATE
            </Link>

            <a href="tel:+18144032482" className="wg-call-link">
              CALL (814) 403-2482
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
