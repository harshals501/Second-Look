import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Brand from "../../components/Brand";
import ShotZoom from "../../components/ShotZoom";
import { SEVERITIES, TRIES, countBy, getTry, type Severity } from "../../../lib/tries";

export function generateStaticParams() {
  return TRIES.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const t = getTry((await params).slug);
  return {
    title: t ? `${t.title} · How I tried it · Second Look` : "How I tried it · Second Look",
    description: t?.short,
    robots: { index: false, follow: false },
  };
}

const SEV_NOTE: Record<Severity, string> = {
  Blocker: "Stops the task or puts the person at risk. Fix before anyone uses it.",
  High: "A real person will hit this. Fix before release.",
  Medium: "Causes friction or confusion. Fix soon.",
  Low: "Polish. Fix when you're nearby.",
};

const sevClass = (s: string) => `sev sev-${s.toLowerCase().replace(/\s+/g, "-")}`;

export default async function TryPage({ params }: { params: Promise<{ slug: string }> }) {
  const t = getTry((await params).slug);
  if (!t) notFound();
  const c = countBy(t);
  const idx = TRIES.indexOf(t);
  const other = TRIES[(idx + 1) % TRIES.length];
  let n = 0;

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

      <main id="main" className="try-page">
        <section className="wrap hero tried-hero try-hero" aria-labelledby="try-title">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link href="/how-i-tried-it">How I tried it</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{t.title}</span>
          </nav>
          <p className="kicker">
            Try {idx + 1} · {t.domain}
          </p>
          <h1 id="try-title">{t.title}</h1>
          <p className="lede">{t.short}</p>
          <dl className="try-stats">
            <div className="stat-blocker">
              <dt>Blockers</dt>
              <dd>{c.Blocker}</dd>
            </div>
            <div className="stat-high">
              <dt>High</dt>
              <dd>{c.High}</dd>
            </div>
            <div>
              <dt>Medium and low</dt>
              <dd>{c.Medium + c.Low}</dd>
            </div>
            <div>
              <dt>Accessibility</dt>
              <dd>{c.a11y}</dd>
            </div>
            <div className="stat-pass">
              <dt>Checks passed</dt>
              <dd>
                {t.passedNote ? "~" : ""}
                {t.passed}
              </dd>
            </div>
          </dl>
          <ol className="try-toc" aria-label="On this page">
            <li>
              <a href="#prompt">
                <span>1</span>The prompt
              </a>
            </li>
            <li>
              <a href="#built">
                <span>2</span>What Claude built
              </a>
            </li>
            <li>
              <a href="#review">
                <span>3</span>What Second Look found
              </a>
            </li>
            <li>
              <a href="#a11y">
                <span>4</span>Accessibility
              </a>
            </li>
          </ol>
        </section>

        <section className="section" id="prompt" aria-labelledby="prompt-title">
          <div className="wrap">
            <div className="try-narrow">
            <p className="kicker">Step 1</p>
            <h2 id="prompt-title">The prompt I gave Claude</h2>
            <figure className="prompt-card">
              <blockquote>
                {t.prompt.split("\n\n").map((para, i) => (
                  <p key={i}>
                    {para.split("\n").map((line, j, arr) => (
                      <span key={j}>
                        {line}
                        {j < arr.length - 1 && <br />}
                      </span>
                    ))}
                  </p>
                ))}
              </blockquote>
              {t.promptNote && <figcaption>{t.promptNote}</figcaption>}
            </figure>
            </div>
          </div>
        </section>

        <section className="section tint" id="built" aria-labelledby="built-title">
          <div className="wrap">
            <div className="try-narrow">
              <p className="kicker">Step 2</p>
              <h2 id="built-title">What Claude built</h2>
              <ul className="built-list">
                {t.built.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <ul className={`gallery gallery-${t.output[0].device}`} aria-label="Screens Claude built">
              {t.output.map((s) => (
                <li key={s.src}>
                  <ShotZoom shot={s} />
                </li>
              ))}
            </ul>
            <p className="gallery-hint">Press any screen to see it full size.</p>
          </div>
        </section>

        <section className="section" id="review" aria-labelledby="review-title">
          <div className="wrap">
            <div className="try-narrow">
              <p className="kicker">Step 3</p>
              <h2 id="review-title">What Second Look found</h2>
              <p>
                In the same Claude Code session, I typed <code className="inline-code">/second-look review this flow</code>.
                It first settled who the flow is for, then walked the running build with Playwright and measured it.
              </p>
              <div className="profile-card">
                <p className="profile-label">Who it judged the flow for</p>
                <p>{t.profile}</p>
              </div>
              <p className="verdict">{t.verdict}</p>
            </div>

            {SEVERITIES.filter((s) => c[s] > 0).map((s) => (
              <div className="sev-group" key={s}>
                <div className="sev-head">
                  <h3>
                    <span className={sevClass(s)}>{s}</span>
                    <span className="sev-count">
                      {c[s]} issue{c[s] > 1 ? "s" : ""}
                    </span>
                  </h3>
                  <p>{SEV_NOTE[s]}</p>
                </div>
                <ol className="issues">
                  {t.issues
                    .filter((i) => i.severity === s)
                    .map((i) => {
                      n++;
                      return (
                        <li key={i.title} className={`issue issue-${s.toLowerCase()}${i.shots ? " has-shot" : ""}`}>
                          <div className="issue-main">
                            <p className="issue-meta">
                              <span className="issue-n">{String(n).padStart(2, "0")}</span>
                              <span className="step-chip">{i.step}</span>
                            </p>
                            <h4>{i.title}</h4>
                            <dl className="issue-dl">
                              <div>
                                <dt>What the person hits</dt>
                                <dd>{i.hits}</dd>
                              </div>
                              <div>
                                <dt>Evidence</dt>
                                <dd>{i.evidence}</dd>
                              </div>
                              <div className="issue-fix">
                                <dt>Fix</dt>
                                <dd>{i.fix}</dd>
                              </div>
                              {i.why && (
                                <div>
                                  <dt>Why it matters</dt>
                                  <dd>{i.why}</dd>
                                </div>
                              )}
                            </dl>
                          </div>
                          {i.shots && (
                            <div className="issue-shots">
                              {i.shots.map((sh) => (
                                <ShotZoom key={sh.src + i.title} shot={sh} />
                              ))}
                            </div>
                          )}
                        </li>
                      );
                    })}
                </ol>
              </div>
            ))}
          </div>
        </section>

        <section className="section tint" id="a11y" aria-labelledby="a11y-title">
          <div className="wrap">
            <div className="try-narrow">
              <p className="kicker">Step 4</p>
              <h2 id="a11y-title">Accessibility</h2>
              <p>Measured on the running build: contrast ratios, keyboard order, focus, labels and tap sizes.</p>
            </div>
            <div className="a11y-grid">
              {t.a11y.map((g) => (
                <section className="a11y-card" key={g.area} aria-labelledby={`a11y-${g.area.replace(/\W+/g, "-")}`}>
                  <h3 id={`a11y-${g.area.replace(/\W+/g, "-")}`}>{g.area}</h3>
                  <ul>
                    {g.items.map((it) => (
                      <li key={it.title}>
                        <span className={sevClass(it.severity)}>{it.severity}</span>
                        <strong>{it.title}</strong>
                        <p>{it.body}</p>
                        {it.measured && <p className="measured">Measured: {it.measured}</p>}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
            <p className="a11y-pass">
              <span aria-hidden="true">✓</span> {t.a11yPassed}
            </p>
          </div>
        </section>

        <section className="section" aria-labelledby="limits-title">
          <div className="wrap try-limits">
            <div className="limit-card pass-card">
              <p className="big-num">
                {t.passedNote ? "About " : ""}
                {t.passed}
              </p>
              <p>checks passed. Second Look says this is not a claim of full accessibility conformance.</p>
            </div>
            <div className="limit-card">
              <h2 id="limits-title">What it said it couldn&apos;t check</h2>
              <ul>
                {t.couldNot.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section flush-top" aria-label="The other try">
          <div className="wrap">
            <Link className="next-try" href={`/how-i-tried-it/${other.slug}`}>
              <span className="kicker">The other try · {other.domain}</span>
              <strong>{other.title}</strong>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </main>

      <footer className="wrap site-footer">
        <span>
          <strong>Second Look</strong> · A UX review skill for Claude Code
        </span>
        <Link href="/how-i-tried-it">How I tried it</Link>
        <span>Made by Harshal Sonar</span>
      </footer>
    </>
  );
}
