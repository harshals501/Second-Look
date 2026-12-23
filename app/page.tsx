import Brand from "./components/Brand";
import CopyCode from "./components/CopyCode";

// Second Look is a skill for Claude Code. This site explains what it does and
// lets a developer download it. There is no product here: no uploads, no
// sign-in, no reviews run on this site.

const SKILL_FILE = "/skill/second-look/SKILL.md";

// Copyable set-up lines for Step 2 and Step 3 of "How to use it".
const MOVE_MAC = "mkdir -p ~/.claude/skills/second-look && mv ~/Downloads/SKILL.md ~/.claude/skills/second-look/SKILL.md";
const MOVE_WIN =
  'New-Item -ItemType Directory -Force "$HOME\\.claude\\skills\\second-look" | Out-Null; Move-Item "$HOME\\Downloads\\SKILL.md" "$HOME\\.claude\\skills\\second-look\\SKILL.md" -Force';
const KEY_MAC = "echo 'export SECOND_LOOK_TEAM_KEY=\"your-key\"' >> ~/.zshrc";
const KEY_WIN = 'setx SECOND_LOOK_TEAM_KEY "your-key"';
const RUN = "/second-look review this flow https://your-app-address";

const STEPS = [
  {
    n: "01 / Understand",
    title: "Understand first",
    body: "Before it looks at a pixel, it reads the PRD or statement of work to learn who the users are, who the stakeholders are and what the business needs. It asks only what those documents don't answer.",
  },
  {
    n: "02 / Look",
    title: "Look at the real screen",
    body: "It finds your running app, or starts it, and walks it with Playwright at phone and desktop sizes. It takes its own screenshots and reads the code for states a walk can't reach.",
  },
  {
    n: "03 / Check",
    title: "Check what fits",
    body: "It pulls only the checks that fit that screen and that product from Harshal's knowledge base, so the list stays short and relevant.",
  },
  {
    n: "04 / Suggest",
    title: "Suggest the change",
    body: "Findings come back in your own Claude Code, as changes you can make right away, before a pull request.",
  },
];

// The Friction Map: the five questions every screen gets.
const MAP = [
  { n: "01", name: "Glance", q: "Seen at a glance?" },
  { n: "02", name: "Grasp", q: "Clear without thinking?" },
  { n: "03", name: "Decide", q: "Next step obvious?" },
  { n: "04", name: "Remember", q: "Nothing to memorise?" },
  { n: "05", name: "Reach", q: "Easy to tap?" },
];

// What the checks cover, in plain words. Counts come from Harshal's Notion
// checks database (Dec 22, 2026: 391 checks written, 140 switched on;
// the skill only sends switched-on checks). No
// check, standard or heuristic name goes on this page.
const CHECKS_WRITTEN = "390+";

const AREAS = [
  { icon: "◐", name: "Accessibility", body: "Contrast, focus, labels, tap targets and screen reader basics, measured on the real screen." },
  { icon: "✦", name: "Core design principles", body: "Hierarchy, clarity, feedback and consistency: whether the screen reads the way people expect." },
  { icon: "✎", name: "Forms, errors and states", body: "Inputs, validation, empty and loading states, and what happens when something goes wrong." },
  { icon: "◎", name: "AI-built screens", body: "The ways screens made with AI tools look finished before they are." },
  { icon: "◇", name: "AI features", body: "What a product owes its users when part of it is AI." },
  { icon: "▦", name: "Domain packs", body: "Extra checks for fintech, healthcare, e-commerce, privacy, dashboards and mobile apps." },
];

// How and why I built it, in four steps (Harshal's words on a call, Dec 22, 2026).
const JOURNEY = ["An idea", "A screenshot tool", "Found a gap", "A skill"];

const FAQ = [
  {
    q: "Who can use it?",
    a: "Harshal's own dev team, for now. The skill needs a team key from Harshal to fetch its instructions and checks. You don't need a Notion account or the Notion connector.",
  },
  {
    q: "Is the knowledge base in the file?",
    a: "No. The file you download is a short stub with no checks in it. Each time it runs, it asks this site for its instructions and only the checks that fit the screen.",
  },
  {
    q: "Does my code leave my machine?",
    a: "The review runs in your own Claude Code. This site only sends the skill its instructions and checks. It never receives your code or screenshots, and it stores nothing.",
  },
];

export default function SkillPage() {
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
            <p className="subline">A UX review skill for Claude Code.</p>
            <p className="lede">
              It learns what your product is for, walks the real screen, and suggests changes from expert checks, while
              you build.
            </p>
            <div className="actions">
              <a className="btn primary cta" href={SKILL_FILE} download="SKILL.md">
                <span className="cta-eye" aria-hidden="true">
                  <i />
                </span>
                Download the skill
                <span className="cta-arrow" aria-hidden="true">
                  ↓
                </span>
              </a>
              <a className="text-link" href="#how">
                See how it works
              </a>
            </div>
            <p className="free-note">
              <span className="dot" aria-hidden="true" />
              <span>Needs a team key from Harshal.</span>
            </p>
          </div>

          <div className="hero-visual reveal delay" data-tilt role="img" aria-label="Illustration: Second Look reviewing a booking screen and flagging a finding">
            <div className="visual-label" aria-hidden="true">
              Reviewing / in Claude Code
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
                <h2 id="how-title">Four steps, inside Claude Code</h2>
              </div>
              <p className="section-intro">Ask Claude Code for a second look on the screen you're building.</p>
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

        <section className="section" id="friction-map" aria-labelledby="map-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="kicker">The lens</p>
                <h2 id="map-title">The Friction Map.</h2>
              </div>
              <p className="section-intro">Every screen gets the same five questions, in the order a person meets it.</p>
            </div>
            <ol className="loads">
              {MAP.map((l) => (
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

        <section className="section" id="checks" aria-labelledby="checks-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="kicker">What it checks</p>
                <h2 id="checks-title">
                  {CHECKS_WRITTEN} expert checks, <span className="serif-accent">and growing</span>
                </h2>
              </div>
              <p className="section-intro">
                Written by Harshal from 14 years of UX work. Each review picks the checks that fit your screen and your
                product.
              </p>
            </div>
            <ul className="audiences check-areas">
              {AREAS.map((a) => (
                <li className="audience" key={a.name}>
                  <div className="load-icon" aria-hidden="true">
                    {a.icon}
                  </div>
                  <h3>{a.name}</h3>
                  <p>{a.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section tint" id="install" aria-labelledby="install-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="kicker">How to use it</p>
                <h2 id="install-title">Three steps, about two minutes</h2>
              </div>
              <p className="section-intro">Set it up once per computer. After that, it&apos;s always there in Claude Code.</p>
            </div>
            <ol className="steps install-steps">
              <li className="step">
                <span className="step-num">Step 1</span>
                <h3>Get the file</h3>
                <p>
                  <a href={SKILL_FILE} download="SKILL.md">
                    Download SKILL.md
                  </a>
                  . It&apos;s a short file with no checks in it. Your browser saves it in your Downloads folder.
                </p>
              </li>
              <li className="step">
                <span className="step-num">Step 2</span>
                <h3>Put it in Claude Code</h3>
                <p>
                  Move the file into Claude Code&apos;s skills folder, at <code className="inline-code">~/.claude/skills/second-look/SKILL.md</code>.
                  Run the line for your computer in a terminal:
                </p>
                <CopyCode label="Mac or Linux" code={MOVE_MAC} />
                <CopyCode label="Windows (PowerShell)" code={MOVE_WIN} />
                <p>Then add the team key Harshal gave you, so the skill can fetch its checks:</p>
                <CopyCode label="Mac or Linux" code={KEY_MAC} />
                <CopyCode label="Windows (PowerShell)" code={KEY_WIN} />
                <p className="step-note">Open a new terminal after this, so the key is picked up. The key is all you need: no Notion account or connector.</p>
              </li>
              <li className="step">
                <span className="step-num">Step 3</span>
                <h3>Run it</h3>
                <p>Start a new Claude Code session in your project and type the command below, with the address of the screen or flow you want reviewed:</p>
                <CopyCode code={RUN} />
                <p className="step-note">
                  The review comes back in Claude Code, grouped by how serious each problem is, with the change to make.
                </p>
              </li>
            </ol>
          </div>
        </section>

        <section className="section" id="story" aria-labelledby="story-title">
          <div className="wrap">
            <div className="story-card">
              <div className="maker">
                <div className="maker-photo" aria-hidden="true">
                  HS
                </div>
                <div>
                  <p className="kicker">How and why I built it</p>
                  <h2 id="story-title">
                    From idea to <span className="serif-accent">skill</span>
                  </h2>
                  <p className="maker-line">
                    I started out building a tool to review screenshots of screens. Along the way I noticed our team was
                    going straight from requirements to working screens with Claude. So I turned it into a skill that runs
                    where the code is written. It&apos;s an early version, and I&apos;m testing it with my own team first.
                  </p>
                </div>
              </div>
              <ol className="story-path" aria-label="The journey">
                {JOURNEY.map((j, i) => (
                  <li key={j}>
                    <span className="story-dot" aria-hidden="true">
                      {i + 1}
                    </span>
                    {j}
                  </li>
                ))}
              </ol>
              <p className="story-by">
                <strong>Harshal Sonar.</strong> 14 years designing products in fintech and healthcare.
              </p>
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
      </main>

      <footer className="wrap site-footer">
        <span>
          <strong>Second Look</strong> · A UX review skill for Claude Code
        </span>
        <a href="#story">How and why I built it</a>
        <span>Made by Harshal Sonar</span>
      </footer>
    </>
  );
}
