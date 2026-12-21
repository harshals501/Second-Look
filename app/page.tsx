import Link from "next/link";
import SiteHeader from "./components/SiteMenu";

// The Friction Map: how the Second Look brain reads a screen.
const STEPS = [
  { n: "01", name: "Glance", q: "Can people see it at a glance?" },
  { n: "02", name: "Grasp", q: "Does it make sense without thinking?" },
  { n: "03", name: "Decide", q: "Is the next step effortless?" },
  { n: "04", name: "Remember", q: "Does the screen remember, so people don't have to?" },
  { n: "05", name: "Reach", q: "Is every tap easy to land?" },
];

const BRAIN = [
  { big: "14 years", note: "of hands-on UX judgment, built into one brain" },
  { big: "140+", note: "expert checks, and the list keeps growing" },
  { big: "About a minute", note: "from one screenshot to a ranked list of fixes" },
];

export default function ProductPage() {
  const auditEmail = process.env.NEXT_PUBLIC_AUDIT_EMAIL;

  return (
    <>
      <div className="wrap">
        <SiteHeader current="product" contextLink={{ href: "/demo", label: "Open demo ↗" }} />
      </div>

      <main id="main">
        <section className="wrap hero" aria-labelledby="hero-title">
          <div className="reveal">
            <p className="eyebrow">A second pair of eyes for any screen</p>
            <h1 id="hero-title">
              Second <span>Look.</span>
            </h1>
            <p className="subline">Expert UX judgment on any screen.</p>
            <p className="lede">
              Upload one screenshot of a web, mobile, tablet or desktop screen. Second Look finds the five problems that
              matter most, most serious first, each with why it matters and how to fix it.
            </p>
            <p className="free-note">
              <span className="dot" aria-hidden="true" />
              <span>Your first review is free and needs no sign-in. Sign up free with Google to copy a change prompt for each finding. The full review, with all 140-plus expert checks, is coming with paid plans. Signing up keeps only your name, email, Google account ID and review count; screenshots are never stored.</span>
            </p>
            <div className="actions">
              <Link className="btn primary" href="/demo">
                Try the demo <span aria-hidden="true">→</span>
              </Link>
              <Link className="btn secondary" href="#how">
                See how it works
              </Link>
            </div>
          </div>

          <div className="hero-visual reveal delay" role="img" aria-label="Illustration: Second Look scanning a booking screen and flagging a contrast finding">
            <div className="visual-label" aria-hidden="true">
              Reviewing / one screen
            </div>
            <div className="scan-shell" aria-hidden="true">
              <div className="mock-head">
                <span className="mock-logo">Willow</span>
                <span className="mock-nav">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              <div className="mock-main">
                <div>
                  <p className="mock-title">Book a time that feels easy.</p>
                  <div className="mock-line" />
                  <div className="mock-line short" />
                  <div className="mock-button" />
                </div>
                <div className="mock-calendar">
                  <div className="mock-line short" />
                  <div className="days">
                    {Array.from({ length: 21 }, (_, i) => (
                      <i key={i} className={i === 9 ? "on" : undefined} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="finding-float" aria-hidden="true">
              <span className="severity major">Major · High confidence</span>
              <strong>Unselected dates are too close in tone to the page background.</strong>
              <small>Glance · contrast</small>
            </div>
          </div>
        </section>

        <section className="section tint" id="how" aria-labelledby="how-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="kicker">How it works</p>
                <h2 id="how-title">Small input. Useful judgment.</h2>
              </div>
              <p className="section-intro">
                No audit theatre. Just a focused read of the moment your user is trying to get through.
              </p>
            </div>
            <ol className="steps">
              <li className="step">
                <span className="step-num">01 / Upload</span>
                <h3>Upload a screenshot</h3>
                <p>One screen at a time. Add a line of context if it helps Second Look see the moment.</p>
                <div className="arrow" aria-hidden="true">↘</div>
              </li>
              <li className="step">
                <span className="step-num">02 / Review</span>
                <h3>The brain reads it</h3>
                <p>14 years of UX experience and 140-plus expert checks walk your screen along The Friction Map.</p>
                <div className="arrow" aria-hidden="true">↘</div>
              </li>
              <li className="step">
                <span className="step-num">03 / Return</span>
                <h3>Get the next moves</h3>
                <p>The five most serious problems, with the reason and a practical fix for each.</p>
                <div className="arrow" aria-hidden="true">↗</div>
              </li>
            </ol>
          </div>
        </section>

        <section className="section" id="friction-map" aria-labelledby="map-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="kicker">How the Second Look brain works</p>
                <h2 id="map-title">The Friction Map.</h2>
              </div>
              <p className="section-intro">
                We find every spot where your screen makes people work too hard. The brain walks your screen the way a
                seasoned designer would, in five moves, and marks each place where someone slows down, hesitates or gives up.
              </p>
            </div>
            <ol className="loads">
              {STEPS.map((l) => (
                <li className="load" key={l.n}>
                  <div className="load-icon" aria-hidden="true">
                    {l.n}
                  </div>
                  <h3>{l.name}</h3>
                  <p>{l.q}</p>
                </li>
              ))}
            </ol>
            <ul className="layers brain">
              {BRAIN.map((l) => (
                <li key={l.big}>
                  <b>{l.big}</b>
                  <span>{l.note}</span>
                </li>
              ))}
            </ul>
            <p className="note">
              Fourteen years of reviewing real products, distilled into one brain that never gets tired and never skims. You
              don&apos;t get a checklist. You get the few things that matter most on this screen, why they matter to the person
              using it, and the change to make.
            </p>
          </div>
        </section>

        <section className="section flush-top" aria-labelledby="sample-title">
          <div className="wrap sample">
            <div className="sample-side">
              <div>
                <p className="kicker">A sample finding</p>
                <h2 id="sample-title">Specific beats vague.</h2>
              </div>
              <p>Good feedback helps a team decide what to do next, not just what went wrong.</p>
            </div>
            <article className="review-card" aria-label="Sample finding">
              <div className="review-top">
                <span className="mono">Finding 02 of 05</span>
                <span className="severity critical">Critical</span>
                <span className="confidence">High confidence</span>
              </div>
              <h3>The Delete account button is styled like routine actions.</h3>
              <div className="review-columns">
                <div>
                  <h4>Why it matters</h4>
                  <p>
                    People scan for a strong signal before a step they can't undo. Giving Delete the same weight as Save makes
                    the riskiest action easy to hit by mistake.
                  </p>
                </div>
                <div>
                  <h4>Fix</h4>
                  <p>Give Delete a distinct danger treatment, a clear label, a confirm step and space from routine controls.</p>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="section tint" aria-labelledby="who-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="kicker">Made for the people in the room</p>
                <h2 id="who-title">Useful from first draft to final handoff.</h2>
              </div>
            </div>
            <ul className="audiences">
              <li className="audience">
                <div className="load-icon" aria-hidden="true">✦</div>
                <h3>Product designers</h3>
                <p>Pressure-test the screen before the critique, handoff or usability session.</p>
              </li>
              <li className="audience">
                <div className="load-icon" aria-hidden="true">↗</div>
                <h3>Product managers</h3>
                <p>Turn “this feels hard” into a prioritised conversation your team can act on.</p>
              </li>
              <li className="audience">
                <div className="load-icon" aria-hidden="true">+</div>
                <h3>Small dev teams</h3>
                <p>Catch high-impact friction without a dedicated research or accessibility team.</p>
              </li>
            </ul>
          </div>
        </section>

        <section className="section" aria-labelledby="honest-title">
          <div className="wrap">
          <div className="honest">
            <div>
              <h2 id="honest-title" className="visually-hidden">
                What Second Look is not
              </h2>
              <p>
                <strong>An honest second opinion.</strong> Not an accessibility certification or medical advice. One screenshot can't show
                everything, like keyboard use or screen reader labels. Screenshots are never stored.
              </p>
            </div>
            <Link className="btn primary" href="/demo">
              Try the demo <span aria-hidden="true">→</span>
            </Link>
          </div>
          </div>
        </section>
      </main>

      <footer className="wrap site-footer">
        <span>
          <strong>Second Look</strong> · First review free
        </span>
        {auditEmail ? (
          <a href={`mailto:${auditEmail}?subject=${encodeURIComponent("Second Look: human audit request")}`}>
            Request a human audit
          </a>
        ) : null}
        <span>Made by Harshal Sonar</span>
      </footer>
    </>
  );
}
