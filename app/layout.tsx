import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import Motion from "./components/Motion";
import "./globals.css";

// The same type as harshalsonar.in: Instrument Sans, with Instrument Serif italic as the accent.
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument-sans", display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Second Look: a UX review skill for Claude Code",
  description:
    "Second Look is a UX review skill for Claude Code. It learns what your product is for, walks the real screen and suggests changes while you build.",
  // Kept out of search engines until Harshal says the link can be found by search.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
        <Motion />
      </body>
    </html>
  );
}
