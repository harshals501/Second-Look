import Link from "next/link";
import Brand from "./components/Brand";
import SampleFindings from "./components/SampleFindings";
import { auth, authConfigured } from "@/auth";
import { signInWithGoogle } from "./demo/actions";

// Reads the session: the footer offers Sign in to people who aren't signed in.
export const dynamic = "force-dynamic";

// The Friction Map: how the Second Look brain reads a screen.
const STEPS = [
  { n: "01", name: "Glance", q: "Seen at a glance?" },
  { n: "02", name: "Grasp", q: "Clear without thinking?" },
  { n: "03", name: "Decide", q: "Next step obvious?" },
  { n: "04", name: "Remember", q: "Nothing to memorise?" },
  { n: "05", name: "Reach", q: "Easy to tap?" },
];

const BRAIN = [
  { big: "14 years", note: "of UX in fintech and healthcare" },
  { big: "140+", note: "expert checks" },
  { big: "~1 min", note: "per review" },
];

const FAQ = [
  {
    q: "Is my screenshot stored?",
    a: "No. It's reviewed and then discarded. Screenshots and findings are never saved.",
  },
  {
    q: "What's free?",
    a: "Your first review: the five most serious problems on your screen, each with why it matters and how to fix it. No sign-in needed. Paid plans with more reviews are coming.",
  },
  {
    q: "What does signing up add?",
    a: "A change prompt for each finding, ready to paste into your AI design or coding tool. Signing up with Google keeps only your name, email, account ID and how many reviews you've used.",
  },
];

/** The one call to action: an eye that glances at the arrow. */
function Cta({ className = "" }: { className?: string }) {
  return (
    <Link className={`btn primary cta ${className}`} href="/demo">
      <span className="cta-eye" aria-hidden="true">
        <i />
      </span>
      Get a second look
      <span className="cta-arrow" aria-hidden="true">
        →
      </span>
    </Link>
  );
}

export default async function ProductPage() {
  const auditEmail = process.env.NEXT_PUBLIC_AUDIT_EMAIL;
  const session = authConfigured ? await auth().catch(() => null) : null;
  const signedIn = Boolean(session?.user?.email);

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
        <section className="wrap hero" aria-labelledby="hero-title">
          <div className="reveal">
            <h1 id="hero-title">
              Second <span>Look.</span>
            </h1>
            <p className="subline">Expert UX judgment on any screen.</p>
            <p className="lede">One screenshot in. The five problems that matter most, with fixes.</p>
            <div className="actions">
              <Cta />
              <a className="text-link" href="#how">
                See how it works
              </a>
            </div>
            <p className="free-note">
              <span className="dot" aria-hidden="true" />
              <span>First review free. No sign-in.</span>
            </p>
          </div>

          <div className="hero-visual reveal delay" data-tilt role="img" aria-label="Illustration: Second Look scanning a booking screen and flagging a finding">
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
              <small>Glance</small>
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
              <p className="section-intro">We find every spot where your screen makes people work too hard.</p>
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
          </div>
        </section>

        <section className="section flush-top" aria-labelledby="sample-title">
          <div className="wrap sample">
            <div className="sample-side">
              <div>
                <p className="kicker">Sample findings</p>
                <h2 id="sample-title">Specific beats vague.</h2>
              </div>
              <p>Each finding says what&apos;s wrong, why it matters and the change to make.</p>
            </div>
            <SampleFindings />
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

        <section className="section" aria-labelledby="maker-title">
          <div className="wrap maker">
            <div className="maker-photo" aria-hidden="true">
              HS
            </div>
            <div>
              <p className="kicker">Who&apos;s behind it</p>
              <h2 id="maker-title">Harshal Sonar</h2>
              <p className="maker-line">
                14 years designing products in fintech and healthcare, where a confusing screen costs people money or
                peace of mind. Second Look is that judgment, on call.
              </p>
              <Link className="text-link" href="/story">
                How and why I built it
              </Link>
            </div>
          </div>
        </section>

        <section className="section flush-top" aria-labelledby="faq-title">
          <div className="wrap faq">
            <h2 id="faq-title">Questions</h2>
            <div className="faq-list">
              {FAQ.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section flush-top" aria-labelledby="honest-title">
          <div className="wrap">
            <div className="honest">
              <div>
                <h2 id="honest-title" className="visually-hidden">
                  What Second Look is not
                </h2>
                <p>
                  <strong>An honest second opinion,</strong> not a certification. Screenshots are never stored.
                </p>
              </div>
              <Cta />
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap site-footer">
        <span>
          <strong>Second Look</strong> · First review free
        </span>
        {authConfigured && !signedIn ? (
          <form action={signInWithGoogle} className="footer-signin">
            <span>Signed up before?</span>
            <button type="submit" className="text-btn">
              Sign in
            </button>
          </form>
        ) : null}
        {auditEmail ? (
          <a href={`mailto:${auditEmail}?subject=${encodeURIComponent("Second Look: human audit request")}`}>
            Request a human audit
          </a>
        ) : null}
        <Link href="/story">How and why I built it</Link>
        <span>Made by Harshal Sonar</span>
      </footer>
    </>
  );
}
