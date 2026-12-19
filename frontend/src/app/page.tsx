import Link from "next/link";
import Site from "@/app/neon/Site";
import Image from "next/image";
import { Camera, ShelfArt } from "./neon/Artwork";
import { getSiteUrl } from "./site";
export default function Home() {
  const siteUrl = getSiteUrl();
  const sameAs = [
    "https://github.com/alderon07",
    process.env.NEXT_PUBLIC_LINKEDIN_URL,
  ].filter(Boolean);

  // JSON-LD structured data for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Naqi",
    url: siteUrl,
    image: `${siteUrl}/me-square.jpg`,
    jobTitle: "Remote Software Developer",
    worksFor: {
      "@type": "Organization",
      name: "Haley Marketing",
    },
    sameAs,
    knowsAbout: [
      "TypeScript",
      "JavaScript",
      "Go",
      "React",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "Docker",
      "Perl",
      "GCP",
      "Jira",
      "Git",
      "GitHub",
      "CI/CD",
      "Full Stack Development",
      "Backend Development",
      "Web Development",
      "MySQL",
      "jQuery",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Python",
      "Linux",
      "C",
    ],
    areaServed: [
      "Remote",
      "United States",
      "North Carolina",
      "New York",
      "Seattle",
    ],
    description:
      "Remote software developer specializing in full-stack applications with TypeScript, Go, Next.js, and React.",
  };

  return (
    <>
      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Site page="/">
        <section className="hero">
          <article>
            <small>✦ Player 01 / Full stack engineer</small>
            <h1>Hey, I’m Naqi.</h1>
            <p className="lead">
              I build software at Haley Marketing. After work, I’m usually
              behind a camera, playing guitar, or in a team fight on Summoner’s
              Rift.
            </p>
            <div className="actions">
              <Link href="/work" className="pill">
                See my work ↗
              </Link>
              <Link href="/shelf" className="">
                Explore my shelf →
              </Link>
            </div>
          </article>
          <div className="visual">
            <Image
              src="/me-square.jpg"
              alt="Naqi"
              width={900}
              height={900}
              priority
            />
            <div className="tag">● Naqi / @alderon07</div>
          </div>
        </section>
        <div className="bar">
          <h2>Beyond the code</h2>
          <small>03 collections</small>
        </div>
        <div className="tiles">
          <Link href="/photography" className="tile">
            <Camera />
            <span>Photography</span>
            <i>↗</i>
          </Link>
          <Link href="/shelf" className="tile">
            <ShelfArt />
            <span>My shelf</span>
            <i>↗</i>
          </Link>
          <Link href="/music" className="tile">
            <div className="discArt" aria-hidden="true">
              <div className="vinyl">
                <div className="sticker"></div>
              </div>
            </div>
            <span>Music</span>
            <i>↗</i>
          </Link>
        </div>
        <div className="bar">
          <h2>Selected work</h2>
          <Link href="/work" className="">
            All work →
          </Link>
        </div>
        <Link className="row" href="https://cosmicindex.dev">
          <small>01</small>
          <strong>Cosmic Index</strong>
          <span>Next.js · Turso</span>
          <i>↗</i>
        </Link>
      </Site>
    </>
  );
}
