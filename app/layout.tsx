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
  title: "Second Look: expert UX judgment on any screen",
  description:
    "Upload one screenshot of any web or mobile screen and get the five most serious UX problems, each with why it matters and how to fix it. Your first review is free.",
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
