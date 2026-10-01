import Link from "next/link";

const services = [
  {
    title: "General Construction",
    description:
      "Residential and commercial construction services for new projects, improvements, repairs, and upgrades.",
  },
  {
    title: "Roofing",
    description:
      "Roof installation, replacement, repair, and related exterior work designed to protect your property.",
  },
  {
    title: "Siding",
    description:
      "Siding installation and replacement to improve appearance, durability, and protection.",
  },
  {
    title: "Remodeling",
    description:
      "Interior and exterior remodeling for homes, businesses, and investment properties.",
  },
  {
    title: "Decks",
    description:
      "Deck construction, repairs, upgrades, and improvements for outdoor living spaces.",
  },
  {
    title: "Drywall",
    description:
      "Drywall installation, finishing, patching, and repair for residential and commercial spaces.",
  },
  {
    title: "Flooring",
    description:
      "Flooring installation and replacement for a wide range of residential and commercial projects.",
  },
  {
    title: "Painting",
    description:
      "Interior and exterior painting services for homes, businesses, rentals, and property improvements.",
  },
  {
    title: "Repairs",
    description:
      "General repairs and maintenance solutions for damaged, worn, or outdated areas of your property.",
  },
  {
    title: "Property Improvements",
    description:
      "Practical upgrades and improvements designed to increase function, appearance, and value.",
  },
  {
    title: "Residential Construction",
    description:
      "Construction and improvement services tailored to homeowners and residential properties.",
  },
  {
    title: "Commercial Construction",
    description:
      "Reliable construction and property improvement services for commercial buildings and businesses.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-content">
          <p className="page-kicker">OUR SERVICES</p>

          <h1>Construction Services Built Around Your Project.</h1>

          <p>
            From repairs and remodeling to larger residential and commercial
            projects, Woodards General Construction provides practical,
            dependable construction services throughout the Erie area.
          </p>
        </div>
      </section>

      <section className="services-page-section">
        <div className="container">
          <div className="services-page-grid">
            {services.map((service, index) => (
              <div className="services-page-card" key={service.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>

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
            <p className="section-label white-label">NEED SOMETHING ELSE?</p>

            <h2>Tell Us About Your Project.</h2>

            <p>
              Not every construction project fits neatly into a list. Tell us
              what you need and we can discuss the best way to move forward.
            </p>
          </div>

          <Link href="/quote" className="btn btn-white">
            Request a Free Quote
          </Link>
        </div>
      </section>
    </>
  );
}