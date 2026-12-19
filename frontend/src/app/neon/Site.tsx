import Link from "next/link";
import { Logo } from "./Artwork";
import {
  HomeIcon,
  BriefcaseIcon,
  CameraIcon,
  BookOpenIcon,
  MusicalNoteIcon,
  LinkIcon,
} from "@heroicons/react/24/outline";
import "./site.css";

const navigation = [
  ["/", "home", HomeIcon],
  ["/work", "work", BriefcaseIcon],
  ["/photography", "photography", CameraIcon],
  ["/shelf", "shelf", BookOpenIcon],
  ["/music", "music", MusicalNoteIcon],
  ["/links", "links", LinkIcon],
] as const;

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
        <nav aria-label="main">
          {navigation.map(([path, label, Icon]) => (
            <Link
              key={path}
              href={path}
              aria-label={label}
              title={label}
              aria-current={path === page ? "page" : undefined}
            >
              <Icon aria-hidden="true" />
              <span>{label}</span>
            </Link>
          ))}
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
