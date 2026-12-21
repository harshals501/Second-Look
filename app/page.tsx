import ReviewTool from "./components/ReviewTool";

export default function Home() {
  const auditEmail = process.env.NEXT_PUBLIC_AUDIT_EMAIL;

  return (
    <>
      <header className="site-header">
        <div className="wrap">
          <p className="brand">Second Look</p>
        </div>
      </header>

      <main id="main" className="wrap">
        <section aria-labelledby="intro-title" className="intro">
          <h1 id="intro-title">A second opinion on your senior living screen</h1>
          <p className="lede">
            Upload one screenshot of a screen used by older adults, their family caregivers or care staff. You get up to five
            UX findings from The Five Loads Lens, Second Look's own framework, each naming the check it comes from. When it can't
            tell, it says so instead of guessing.
          </p>
          <p className="privacy-note" role="note">
            <strong>Before you upload:</strong> blur names and health details. Nothing is stored.
          </p>
        </section>

        <ReviewTool />
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <p>A second opinion, not a WCAG certification or medical advice.</p>
          {auditEmail ? (
            <p>
              <a className="text-link" href={`mailto:${auditEmail}?subject=${encodeURIComponent("Second Look: human audit request")}`}>
                Request a human audit
              </a>
            </p>
          ) : null}
        </div>
      </footer>
    </>
  );
}
