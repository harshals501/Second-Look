import Link from "next/link";

/** The wordmark and the page links: how I tried it, how to use the skill, and how and why it was built. */
export default function Brand({ href = "/", label = "Second Look, home" }: { href?: string; label?: string }) {
  return (
    <header className="topbar topbar-min">
      <Link className="brand" href={href} aria-label={label}>
        <span className="mark" aria-hidden="true" />
        Second Look
      </Link>
      <nav aria-label="Primary" className="site-nav">
        <ul>
          <li>
            <Link className="navlink" href="/how-i-tried-it">
              How I tried it
            </Link>
          </li>
          <li>
            <Link className="navlink" href="/#install">
              How to use it
            </Link>
          </li>
          <li>
            <Link className="navlink" href="/#story">
              How and why I built it
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
