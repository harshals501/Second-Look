import type { Metadata } from "next";
import Link from "next/link";
import Brand from "../components/Brand";

/*
 * Second Look: how and why Harshal built it.
 *
 * The same story as the Second Look page on harshalsonar.in (branch
 * second-look-skill, src/pages/SecondLookPage.tsx), adapted to this site's
 * design system. Lines tagged UNCONFIRMED are not in Harshal's own words yet
 * and need his check before this page goes live.
 *
 * Kept off this page on purpose (his rules): the internal name of the review
 * lens, the standards and heuristics behind the checks, model names, and any
 * check from the knowledge base.
 */

export const metadata: Metadata = {
  title: "How and why I built Second Look",
  description: "How and why Harshal Sonar built Second Look, a UX review his developers use in Claude Code while they build.",
};

const TIMELINE = [
  { date: "Dec 16, 2026", title: "The idea", body: "Expert UX judgment on any screen a builder prototypes." },
  { date: "Dec 17", title: "A name and a PRD", body: "Named it Second Look and wrote the PRD on my own template." },
  { date: "Dec 21", title: "The turn", body: "My developers build in Claude Code every day, so the review moved there, as a skill." },
  { date: "Dec 22", title: "Two homes", body: "On harshalsonar.in, and here, where developers download it." },
];

export default function StoryPage() {
  return (
    <>
      <div className="site-header">
        <div className="wrap">
          <Brand />
        </div>
        <span className="scroll-progress" aria-hidden="true">
          <i />
        </span>
      </div>

      <main id="main">
        <section className="wrap hero story-hero" aria-labelledby="story-title">
          <div className="reveal">
            <p className="kicker">Built in public</p>
            <h1 id="story-title">
              How and why I built Second <span>Look.</span>
            </h1>
            <p className="lede">A UX review my developers run inside Claude Code while they build.</p>
            <div className="actions">
              <Link className="btn primary" href="/#install">
                Get the skill
              </Link>
            </div>
          </div>
        </section>

        <section className="section tint" aria-labelledby="why-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="kicker">Why</p>
                <h2 id="why-title">Why I built it</h2>
              </div>
            </div>
            <div className="story-why">
              <p>Screens built with AI can look finished before they are.</p>
              <p>A general review doesn&apos;t know your product, its users or its business. Second Look starts there.</p>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="journey-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="kicker">The journey</p>
                <h2 id="journey-title">From a screenshot tool to a skill</h2>
              </div>
            </div>
            <ol className="audiences story-timeline">
              {TIMELINE.map((t) => (
                <li className="audience" key={t.title}>
                  <span className="step-num">{t.date}</span>
                  <h3>{t.title}</h3>
                  <p>{t.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section flush-top" aria-labelledby="built-title">
          <div className="wrap">
            <div className="honest story-private">
              <div>
                <h2 id="built-title">Built end to end, by one person</h2>
                <p>Product, design and code, with every build prompt logged. The knowledge base stays private.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap site-footer">
        <span>
          <strong>Second Look</strong> · Made by Harshal Sonar
        </span>
        <Link href="/">Back to Second Look</Link>
      </footer>
    </>
  );
}
