import { GitHubDark, Spotify, Instagram } from "@ridemountainpig/svgl-react";
import { ShoppingBagIcon, SparklesIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import Site from "@/app/neon/Site";
import Image from "next/image";
export const metadata = { title: "links" };
export default function Page() {
  return (
    <>
      <Site page="/links">
        <div className="split">
          <div className="visual">
            <Image
              src="/me-square.jpg"
              alt="Naqi"
              width={900}
              height={900}
              priority
            />
          </div>
          <article className="link-list">
            <div className="intro">
              <small>05 / Elsewhere</small>
              <h1>Links</h1>
              <p className="lead">Naqi · Software developer & photographer</p>
            </div>
            <Link className="row" href="https://github.com/alderon07">
              <small>01</small>
              <GitHubDark aria-hidden="true" />
              <strong>GitHub</strong>
              <span>@alderon07</span>
              <i>↗</i>
            </Link>
            <Link className="row" href="https://naqi.darkroom.com/">
              <small>02</small>
              <ShoppingBagIcon aria-hidden="true" />
              <strong>Print shop</strong>
              <span>Darkroom</span>
              <i>↗</i>
            </Link>
            <Link className="row" href="https://cosmicindex.dev">
              <small>03</small>
              <SparklesIcon aria-hidden="true" />
              <strong>Cosmic Index</strong>
              <span>Explore</span>
              <i>↗</i>
            </Link>
            <Link className="row" href="/music">
              <small>04</small>
              <Spotify aria-hidden="true" />
              <strong>Listening</strong>
              <span>Spotify</span>
              <i>↗</i>
            </Link>
            {process.env.NEXT_PUBLIC_CONTACT_EMAIL && (
              <a
                className="row"
                href={"mailto:" + process.env.NEXT_PUBLIC_CONTACT_EMAIL}
              >
                <EnvelopeIcon aria-hidden="true" />
                <strong>email</strong>
                <i>↗</i>
              </a>
            )}
            {process.env.NEXT_PUBLIC_INSTAGRAM_URL && (
              <a className="row" href={process.env.NEXT_PUBLIC_INSTAGRAM_URL}>
                <Instagram aria-hidden="true" />
                <strong>instagram</strong>
                <i>↗</i>
              </a>
            )}
          </article>
        </div>
      </Site>
    </>
  );
}
