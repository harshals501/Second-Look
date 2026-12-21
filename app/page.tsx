import Link from "next/link";
import SiteHeader from "./components/SiteMenu";
import { auth, authConfigured } from "@/auth";
import { signInWithGoogle } from "./demo/actions";

// Reads the session, so the top bar shows Sign in or Open app.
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
  { big: "14 years", note: "of UX judgment" },
  { big: "140+", note: "expert checks" },
  { big: "~1 min", note: "per review" },
];

export default async function ProductPage() {
  const auditEmail = process.env.NEXT_PUBLIC_AUDIT_EMAIL;
  const session = authConfigured ? await auth().catch(() => null) : null;
  const signedIn = Boolean(session?.user?.email);
  const action = !authConfigured ? null : signedIn ? (
    <Link className="btn primary btn-small" href="/app">
      Open app
    </Link>
  ) : (
    <form action={signInWithGoogle}>
      <button type="submit" className="btn primary btn-small">
        Sign in
      </button>
    </form>
  );

  return (
    <>
      <div className="wrap">
        <SiteHeader current="product" contextLink={{ href: "/demo", label: "Open demo ↗" }} action={action} />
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
              <Link className="btn primary" href="/demo">
                Try the demo <span aria-hidden="true">→</span>
              </Link>
              <Link className="btn secondary" href="#how">
                See how it works
              </Link>
            </div>
            <p className="free-note">
              <span className="dot" aria-hidden="true" />
              <span>First review free. No sign-in.</span>
            </p>
          </div>

          <div className="hero-visual reveal delay" role="img" aria-label="Illustration: Second Look scanning a booking screen and flagging a finding">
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
