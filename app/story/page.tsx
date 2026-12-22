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
  {
    date: "Dec 16, 2026",
    title: "The idea",
    body: "A builder uploads a screenshot of a screen they prototyped and gets expert UX judgment on it: what's off, and what to do about it. The judgment comes from a knowledge base I build myself, starting with about five minutes of critique a day.",
  },
  {
    date: "Dec 17",
    title: "A name and a PRD",
    body: "I named it Second Look and wrote the PRD on my own PRD template. Product, design and code all ran through one framework I use as a full stack builder.",
  },
  {
    date: "Dec 21",
    title: "A web app, then a turn",
    body: "The first version went live here as a web app: upload a screen, get findings. The same evening I saw who it was really for. My developers build in Claude Code every day, so the review should live there, as a skill, and suggest changes while they build.",
  },
  {
    date: "Dec 22",
    title: "Two homes",
    body: "Second Look now lives in two places: on harshalsonar.in, next to the story of how it was made, and here, where developers learn what the skill does and download it.",
  },
];

const STEPS = [
  {
    n: "01 / Understand",
    title: "Understand first",
    body: "Before it looks at a pixel, it reads the PRD or statement of work to learn who the users are, who the stakeholders are and what the business needs. It asks only what those documents don't answer.",
  },
  {
    n: "02 / Look",
    title: "Look at the real screen",
    body: "It finds the developer's running app, or starts it, and walks it with Playwright at phone and desktop sizes. It takes its own screenshots and reads the code for states a walk can't reach.",
  },
  {
    n: "03 / Check",
    title: "Check what fits",
    body: "It pulls only the checks that fit that screen and that product from my knowledge base, so the list stays short and relevant.",
  },
  {
    n: "04 / Suggest",
    title: "Suggest the change",
    body: "Findings come back in the developer's own Claude Code, as changes they can make right away, before a pull request.",
  },
];

const FRICTION_MAP = [
  { n: "01", name: "Glance", q: "Seen at a glance?" },
  { n: "02", name: "Grasp", q: "Clear without thinking?" },
  { n: "03", name: "Decide", q: "Next step obvious?" },
  { n: "04", name: "Remember", q: "Nothing to memorise?" },
  { n: "05", name: "Reach", q: "Easy to tap?" },
];

const LAYERS = [
  { n: "1", title: "The classics", body: "What good screens have always needed, from clear hierarchy to error states." },
  { n: "2", title: "How AI-built screens fail", body: "The ways screens made with AI tools go wrong, many of them provable by walking the app." },
  { n: "3", title: "The UX of AI features", body: "What a product owes its users when part of it is AI." },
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
            <p className="lede">
              A UX review my developers run inside Claude Code while they build. It learns what the product is for, looks
              at the real screen, and suggests changes from checks I wrote.
            </p>
            <div className="actions">
              <Link className="btn primary" href="/#install">
                Get the skill
              </Link>
              <Link className="text-link" href="/">
                Back to Second Look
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
              {/* UNCONFIRMED: the screenshots-to-me habit is not yet in Harshal's own words. */}
              <p>
                My team builds screens with AI every day, and too often the UX review was me, looking at a screenshot after
                the fact. I wanted the judgment I&apos;d give in that review to be there while the screen is being built.
              </p>
              <p>
                Screens built with AI also fail in their own ways. They can look finished before they are. A general review
                doesn&apos;t know that, and it doesn&apos;t know the product, its users or its business. Second Look starts
                there.
              </p>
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

        <section className="section tint" aria-labelledby="skill-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="kicker">How it works</p>
                <h2 id="skill-title">Four steps, inside Claude Code</h2>
              </div>
            </div>
            <ol className="steps story-steps">
              {STEPS.map((s) => (
                <li className="step" key={s.title}>
                  <span className="step-num">{s.n}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" aria-labelledby="map-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="kicker">The lens</p>
                <h2 id="map-title">The Friction Map.</h2>
              </div>
              <p className="section-intro">Every screen gets the same five questions, in the order a person meets it.</p>
            </div>
            <ol className="loads">
              {FRICTION_MAP.map((l) => (
                <li className="load" key={l.n}>
                  <div className="load-icon" aria-hidden="true">
                    {l.n}
                  </div>
                  <h3>{l.name}</h3>
                  <p>{l.q}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section tint" aria-labelledby="kb-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="kicker">The knowledge base</p>
                <h2 id="kb-title">Three layers, kept private</h2>
              </div>
            </div>
            <ol className="audiences">
              {LAYERS.map((l) => (
                <li className="audience" key={l.title}>
                  <div className="load-icon" aria-hidden="true">
                    {l.n}
                  </div>
                  <h3>{l.title}</h3>
                  <p>{l.body}</p>
                </li>
              ))}
            </ol>
            <div className="honest story-private">
              <p>
                <strong>The knowledge base lives in one private place that only I edit.</strong> The skill a developer
                installs is a short file with no knowledge in it: each time it runs, it asks my server for its instructions
                and only the checks that fit the screen. Nothing from the knowledge base is in the code.
              </p>
            </div>
          </div>
        </section>

        <section className="section" aria-label="Process and status">
          <div className="wrap">
            <ul className="audiences story-two">
              <li className="audience">
                <h2>Built end to end</h2>
                <p>
                  I took Second Look from zero to one myself, as a full stack builder: the product thinking and PRD, the
                  design, and the code with Claude Code. Every build prompt is logged with what it changed, so the whole
                  journey can be retraced.
                </p>
              </li>
              <li className="audience">
                <h2>Where it stands</h2>
                {/* UNCONFIRMED: whether to say anything about sharing results later. */}
                <p>
                  The skill is rolling out to my own dev team first. It isn&apos;t open to the public, and the knowledge base
                  stays private. I&apos;ll share what it catches, and what it misses, as it goes.
                </p>
              </li>
            </ul>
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
