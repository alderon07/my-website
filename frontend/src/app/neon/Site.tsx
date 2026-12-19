import Link from "next/link";
import { Logo } from "./Artwork";
import "./site.css";
export default function Site({
  page,
  children,
}: {
  page: string;
  children: React.ReactNode;
}) {
  return (
    <div id="top" className="d1">
      <header>
        <Link className="brand" href="/" aria-label="naqi home">
          <Logo />
        </Link>
        <nav>
          {["/", "/work", "/photography", "/shelf", "/music", "/links"].map(
            (path) => (
              <Link
                key={path}
                href={path}
                aria-current={path === page ? "page" : undefined}
              >
                {path.slice(1) || "home"}
              </Link>
            ),
          )}
        </nav>
      </header>
      <main id="main-content">{children}</main>
      <footer>
        <span>© Naqi · @alderon07</span>
        <Link href="/links">
          Find me online <b>↗</b>
        </Link>
        <a href="#top">
          Back to top <b>↑</b>
        </a>
      </footer>
    </div>
  );
}
