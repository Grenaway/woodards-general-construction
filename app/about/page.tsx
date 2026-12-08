
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Michael Woodard | Erie PA Construction Contractor",
  description:
    "Meet Michael Woodard, owner of Woodards General Construction in Erie, PA. Learn about his roofing and remodeling services, local projects, and commitment to the Erie community.",
};

const projects = [
  "/images/FB_IMG_1725224060504.jpeg",
  "/images/FB_IMG_1725223803832.jpeg",
  "/images/FB_IMG_1725223878854.jpeg",
  "/images/FB_IMG_1725224154414.jpeg",
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-content">
          <p className="page-kicker">
            ABOUT WOODARDS GENERAL CONSTRUCTION
          </p>

          <h1>BUILT IN ERIE. ROOTED IN COMMUNITY.</h1>

          <p>
            Get to know the person behind the work and the
            values behind Woodards General Construction.
          </p>
        </div>
      </section>

      <section className="about-intro">
        <div className="container about-intro-grid">
          <div>
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "500px",
                overflow: "hidden",
              }}
            >
              <Image
                src="/images/IMG_20260410_102411260.jpeg"
                alt="Michael Woodard, owner of Woodards General Construction"
                fill
                priority
                sizes="(max-width: 950px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
              />
            </div>

            <p className="section-label" style={{ marginTop: 20 }}>
              MICHAEL WOODARD | OWNER
            </p>
          </div>

          <div className="about-copy">
            <p className="section-label">MEET MICHAEL WOODARD</p>

            <h2
              style={{
                color: "#151515",
                marginBottom: 26,
              }}
            >
              MORE THAN A CONTRACTOR.
            </h2>

            <p>
              Some people build houses. Others help build the
              communities that make those houses feel like home.
            </p>

            <p>
              <strong>
                For Michael Woodard, the two have always
                belonged together.
              </strong>
            </p>

            <p>
              As the owner of Woodards General Construction,
              Michael understands that behind every home is a
              family, behind every business is someone&apos;s
              livelihood, and behind every neighborhood are
              people who depend on one another.
            </p>

            <p>
              His work may begin with construction, but his
              commitment to the Erie community reaches far
              beyond it.
            </p>

            <Link href="/quote" className="wg-btn wg-btn-red">
              REQUEST A FREE ESTIMATE
            </Link>
          </div>
        </div>
      </section>

      <section className="about-dark">
        <div className="container about-dark-grid">
          <div className="about-dark-number">01</div>

          <div>
            <p className="section-label white-label">
              THE WORK BEHIND THE NAME
            </p>

            <h2>QUALITY WORK. PERSONAL COMMITMENT.</h2>

            <p>
              Woodards General Construction helps homeowners
              and businesses protect, maintain, and improve
              their properties through roofing, siding,
              interior remodeling, kitchen and bathroom
              renovations, and snow removal.
            </p>

            <p>
              Michael recognizes that choosing a contractor
              means placing trust in someone to work on a
              property you value. His approach emphasizes
              practical solutions, attention to detail,
              and clear communication.
            </p>

            <Link href="/services" className="wg-btn wg-btn-outline">
              EXPLORE OUR SERVICES
            </Link>
          </div>
        </div>
      </section>

      <section className="wg-projects">
        <div className="container">
          <div className="wg-section-heading">
            <div>
              <p className="wg-eyebrow">OUR PROJECTS</p>
              <h2>SEE OUR WORK.</h2>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
              gap: "18px",
            }}
          >
            {projects.map((photo, index) => (
              <div
                key={photo}
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "4 / 3",
                  overflow: "hidden",
                  background: "#eeeeee",
                }}
              >
                <Image
                  src={photo}
                  alt={`Woodards General Construction project ${index + 1}`}
                  fill
                  sizes="(max-width: 850px) 100vw, 50vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-intro">
        <div className="container about-intro-grid">
          <div>
            <p className="section-label">BEYOND THE JOB SITE</p>

            <h2>SHOWING UP FOR OUR COMMUNITY.</h2>
          </div>

          <div className="about-copy">
            <p>
              Michael believes that strong communities are
              built by people willing to look out for
              one another.
            </p>

            <p>
              Through clothing drives, food drives, and
              winter coat collections, he has worked to
              support local families and individuals
              facing difficult circumstances.
            </p>

            <p>
              During Erie&apos;s historic snowstorm in December
              2024, Michael was also among those who helped
              remove dangerous snow accumulation from the
              Fairfield Hose Company fire station roof
              in Harborcreek.
            </p>

            <p>
              It was an example of neighbors coming together
              to protect a place that protects others.
            </p>

            <a
              href="https://www.firehouse.com/stations/video/55248000/community-helps-shovel-snow-off-roof-of-erie-pa-fire-station"
              target="_blank"
              rel="noopener noreferrer"
              className="arrow-link"
            >
              READ THE COMMUNITY NEWS STORY →
            </a>
          </div>
        </div>
      </section>

      <section className="wg-final-cta">
        <div className="container wg-final-cta-inner">
          <div>
            <p className="wg-eyebrow wg-eyebrow-light">
              LET&apos;S GET STARTED
            </p>

            <h2>LET&apos;S BUILD SOMETHING TOGETHER.</h2>

            <p>
              Whether you need roofing, siding, remodeling,
              or snow removal, Woodards General Construction
              is ready to discuss your project.
            </p>
          </div>

          <div className="wg-final-actions">
            <Link href="/quote" className="wg-btn wg-btn-white">
              REQUEST A FREE ESTIMATE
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
