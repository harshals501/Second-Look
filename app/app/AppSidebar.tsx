"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Usage } from "@/lib/types";
import { NEW_REVIEW_EVENT, USAGE_EVENT } from "../demo/DemoApp";

function initials(name: string | null): string {
  if (!name) return "·";
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? (parts.at(-1)?.[0] ?? "") : "")).toUpperCase() || "·";
}

/** The signed-in sidebar: new review, the account and its allowance, sign out. */
export default function AppSidebar({ name, signOut }: { name: string | null; signOut: () => Promise<void> }) {
  const [usage, setUsage] = useState<Usage | null>(null);

  useEffect(() => {
    const on = (e: Event) => setUsage((e as CustomEvent<Usage>).detail);
    window.addEventListener(USAGE_EVENT, on);
    return () => window.removeEventListener(USAGE_EVENT, on);
  }, []);

  const used = usage ? Math.max(0, usage.limit - usage.remaining) : null;

  return (
    <aside className="sidebar" aria-label="Second Look">
      <Link className="brand" href="/" aria-label="Second Look, product page">
        <span className="mark" aria-hidden="true" />
        Second Look
      </Link>

      <button
        type="button"
        className="btn primary sidebar-new"
        onClick={() => {
          window.dispatchEvent(new Event(NEW_REVIEW_EVENT));
          document.getElementById("demo-title")?.focus();
        }}
      >
        <span aria-hidden="true">+</span> New review
      </button>

      <nav className="sidebar-nav" aria-label="App">
        <a href="#main" aria-current="page">
          Review
        </a>
        <Link href="/#friction-map">The Friction Map</Link>
        <Link href="/">Product page</Link>
      </nav>

      <div className="sidebar-plan">
        <p className="sidebar-label">Free plan</p>
        <p>
          {used === null ? "Checking your reviews…" : `${used} of ${usage!.limit} free review${usage!.limit === 1 ? "" : "s"} used`}
        </p>
        <p className="sidebar-muted">More reviews are coming with paid plans.</p>
      </div>

      <div className="sidebar-account">
        <span className="avatar" aria-hidden="true">
          {initials(name)}
        </span>
        <span className="sidebar-name">{name ?? "Signed in"}</span>
        <form action={signOut}>
          <button type="submit" className="text-btn">
            Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}
