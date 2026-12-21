import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Second Look: a second opinion on senior living screens",
  description:
    "Upload one screenshot of a senior living healthcare screen and get up to five expert UX findings, each naming the check it comes from.",
  robots: { index: false, follow: false }, // Not public until Harshal says yes.
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to the review tool
        </a>
        {children}
      </body>
    </html>
  );
}
