import Link from "next/link";

/** The wordmark alone: the only chrome on the marketing page and the workspace. */
export default function Brand({ href = "/", label = "Second Look, home" }: { href?: string; label?: string }) {
  return (
    <header className="topbar topbar-min">
      <Link className="brand" href={href} aria-label={label}>
        <span className="mark" aria-hidden="true" />
        Second Look
      </Link>
    </header>
  );
}
