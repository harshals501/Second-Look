"use client";

import Link from "next/link";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";

export type Page = "product" | "demo";

const ITEMS = [
  { href: "/", label: "Product page", num: "01", page: "product" },
  { href: "/demo", label: "Try the demo", num: "02", page: "demo" },
  { href: "/#how", label: "How it works", num: "03", page: null },
  { href: "/#friction-map", label: "The Friction Map", num: "04", page: null },
] as const;

/** The shared header: wordmark, one contextual link and the Menu popover. */
export default function SiteHeader({
  current,
  contextLink,
  action,
}: {
  current: Page;
  contextLink?: { href: string; label: string };
  /** Sign in, or Open app when signed in. */
  action?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    function onClick(e: MouseEvent) {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  return (
    <header className="topbar">
      <Link className="brand" href="/" aria-label="Second Look, product page">
        <span className="mark" aria-hidden="true" />
        Second Look
      </Link>
      <div className="nav-actions">
        {contextLink ? (
          <Link className="navlink" href={contextLink.href}>
            {contextLink.label}
          </Link>
        ) : null}
        {action}
        <div className="menu-wrap" ref={wrapRef}>
          <button
            ref={buttonRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="menu-icon" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            Menu
          </button>
          {open ? (
            <nav className="menu-popover" id={menuId} aria-label="Site">
              <ul>
                {ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={item.page === current ? "page" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      <span className="menu-label">{item.label}</span>
                      <small aria-hidden="true">{item.num}</small>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </div>
      </div>
    </header>
  );
}
