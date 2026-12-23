import type { Metadata } from "next";
import Link from "next/link";
import Brand from "../components/Brand";
import { TRIES, countBy } from "../../lib/tries";

export const metadata: Metadata = {
  title: "How I tried it · Second Look",
  description: "Two flows Claude built from a short prompt, and everything Second Look found when it reviewed them.",
  robots: { index: false, follow: false },
};

const METHOD = [
  { n: "1", t: "A short prompt", b: "I described a flow in a few lines." },
  { n: "2", t: "Claude builds it", b: "Claude wrote the whole thing and tested its own happy path." },
  { n: "3", t: "Second Look reviews it", b: "I typed /second-look in the same Claude Code session." },
  { n: "4", t: "The results", b: "Every issue, with evidence and the fix, shown here as it came back." },
];

export default function TriedPage() {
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
        <section className="wrap hero tried-hero" aria-labelledby="tried-title">
          <p className="kicker">Second Look on real builds</p>
          <h1 id="tried-title">
            How I <span>tried it.</span>
          </h1>
          <p className="lede">
            I gave Claude a prompt, it built a working flow, and then I asked Second Look to review it. Here are two of
            those tries, with every issue it found.
          </p>
          <ol className="tried-method" aria-label="How each try worked">
            {METHOD.map((m) => (
              <li key={m.n}>
                <span className="story-dot" aria-hidden="true">
                  {m.n}
                </span>
                <span>
                  <strong>{m.t}</strong>
                  <small>{m.b}</small>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section className="section" aria-labelledby="tries-title">
          <div className="wrap">
            <h2 id="tries-title" className="visually-hidden">
              The two tries
            </h2>
            <ul className="try-cards">
              {TRIES.map((t, i) => {
                const c = countBy(t);
                return (
                  <li key={t.slug} className="try-card">
                    <div className={`try-cover try-cover-${t.cover.device}`} aria-hidden="true">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={t.cover.src} width={t.cover.w} height={t.cover.h} alt="" />
                    </div>
                    <div className="try-body">
                      <p className="kicker">
                        Try {i + 1} · {t.domain}
                      </p>
                      <h3>
                        <Link href={`/how-i-tried-it/${t.slug}`} className="try-link">
                          {t.title}
                        </Link>
                      </h3>
                      <p>{t.short}</p>
                      <ul className="sev-chips" aria-label="What Second Look found">
                        {c.Blocker > 0 && <li className="sev sev-blocker">{c.Blocker} Blocker{c.Blocker > 1 ? "s" : ""}</li>}
                        {c.High > 0 && <li className="sev sev-high">{c.High} High</li>}
                        {c.Medium > 0 && <li className="sev sev-medium">{c.Medium} Medium</li>}
                        {c.Low > 0 && <li className="sev sev-low">{c.Low} Low</li>}
                        <li className="sev sev-a11y">{c.a11y} accessibility</li>
                      </ul>
                      <span className="try-more" aria-hidden="true">
                        See the prompt, the build and every issue <span>→</span>
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
            <p className="tried-note">
              Both flows are demos with made-up people and numbers. Nothing was changed between Claude&apos;s build and
              Second Look&apos;s review.
            </p>
          </div>
        </section>
      </main>

      <footer className="wrap site-footer">
        <span>
          <strong>Second Look</strong> · A UX review skill for Claude Code
        </span>
        <Link href="/">Get the skill</Link>
        <span>Made by Harshal Sonar</span>
      </footer>
    </>
  );
}
