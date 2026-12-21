"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import SiteHeader from "../components/SiteMenu";
import FindingCard from "./FindingCard";
import {
  ACCEPTED_TYPES,
  MAX_CONTEXT_CHARS,
  MAX_FILE_BYTES,
  type ReviewError,
  type ReviewResult,
  type Usage,
} from "@/lib/types";

type State =
  | { kind: "reviewing" }
  | { kind: "result"; result: ReviewResult }
  | { kind: "error"; error: ReviewError };

const MOBILE = "(max-width: 800px)";
// A locked review waits here while the visitor signs in with Google, so the
// same review can be unlocked when they come back. The tab's own storage only.
const PENDING = "sl_pending_unlock";

function lockedCount(r: ReviewResult): number {
  return r.locked?.findings.length ?? 0;
}

// Signed-in pages listen for these: the sidebar shows the latest allowance,
// and its New review button empties the workspace.
export const USAGE_EVENT = "sl-usage";
export const NEW_REVIEW_EVENT = "sl-new-review";

export default function DemoApp({
  signIn,
  signOut,
  authReady,
  inApp = false,
}: {
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  authReady: boolean;
  /** Inside the signed-in app shell: no site header, the sidebar shows the account. */
  inApp?: boolean;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [context, setContext] = useState("");
  const [dragging, setDragging] = useState(false);
  // Null until the first Review click: the findings column stays hidden until then.
  const [state, setState] = useState<State | null>(null);
  const [usage, setUsage] = useState<Usage | null>(null);
  const [mobile, setMobile] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [unlockNote, setUnlockNote] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const ids = { file: useId(), fileHelp: useId(), fileErr: useId(), ctx: useId(), ctxHelp: useId() };

  useEffect(() => {
    const mq = window.matchMedia(MOBILE);
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    fetch("/api/usage", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((u: Usage | null) => u && setUsage(u))
      .catch(() => {});
  }, []);

  // Back from Google sign-in with a locked review waiting: unlock it.
  useEffect(() => {
    if (!usage?.signedIn) return;
    let pending: ReviewResult | null = null;
    try {
      const raw = sessionStorage.getItem(PENDING);
      sessionStorage.removeItem(PENDING);
      pending = raw ? (JSON.parse(raw) as ReviewResult) : null;
    } catch {
      pending = null;
    }
    if (!pending?.locked) return;
    const waiting = pending;
    setState({ kind: "result", result: waiting });
    setDialogOpen(true);
    setUnlockNote("Unlocking your change prompts…");
    fetch("/api/unlock", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ sealed: waiting.locked!.sealed }),
    })
      .then(async (res) => {
        const data = await res.json().catch(() => null);
        if (res.ok && Array.isArray(data?.findings)) {
          const { locked: _locked, ...rest } = waiting;
          setState({ kind: "result", result: { ...rest, findings: data.findings } });
          setUnlockNote("Your change prompts are unlocked.");
        } else {
          setUnlockNote(
            data?.message ?? "We couldn't unlock the change prompts. Nothing was stored.",
          );
        }
      })
      .catch(() => setUnlockNote("We couldn't reach Second Look to unlock the change prompts."));
  }, [usage?.signedIn]);

  useEffect(() => {
    if (usage) window.dispatchEvent(new CustomEvent(USAGE_EVENT, { detail: usage }));
  }, [usage]);

  useEffect(() => {
    function reset() {
      setState(null);
      setDialogOpen(false);
      setUnlockNote(null);
      setFile(null);
      setContext("");
      setFileError(null);
      if (inputRef.current) inputRef.current.value = "";
    }
    window.addEventListener(NEW_REVIEW_EVENT, reset);
    return () => window.removeEventListener(NEW_REVIEW_EVENT, reset);
  }, []);

  useEffect(() => {
    if (!file) return setPreviewUrl(null);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  // On a phone the results open as a full-screen dialog.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const want = mobile && dialogOpen && state !== null;
    if (want && !d.open) d.showModal();
    if (!want && d.open) d.close();
  }, [mobile, dialogOpen, state]);

  // Move focus to the outcome so keyboard and screen reader users land on it.
  useEffect(() => {
    if (state?.kind === "result" || state?.kind === "error") headingRef.current?.focus();
  }, [state, mobile]);

  function pick(f: File | undefined) {
    if (!f) return;
    if (!(ACCEPTED_TYPES as readonly string[]).includes(f.type)) {
      setFile(null);
      setFileError("That file type isn't supported. Use a PNG, JPG or WebP screenshot.");
      return;
    }
    if (f.size > MAX_FILE_BYTES) {
      setFile(null);
      setFileError("That file is over 5 MB. Try a smaller screenshot.");
      return;
    }
    setFileError(null);
    setFile(f);
  }

  const submit = useCallback(
    async (e?: React.FormEvent) => {
      e?.preventDefault();
      if (!file) {
        setFileError("Add a screenshot to review.");
        inputRef.current?.focus();
        return;
      }
      setState({ kind: "reviewing" });
      setUnlockNote(null);
      setDialogOpen(true);
      const body = new FormData();
      body.append("image", await scaleForReview(file));
      body.append("context", context);
      try {
        const res = await fetch("/api/review", { method: "POST", body });
        const data = await res.json();
        if (!res.ok) {
          const err = data as ReviewError;
          if (err.error === "paid_required")
            setUsage((u) => (u ? { ...u, remaining: 0 } : u));
          setState({ kind: "error", error: err });
        } else {
          const result = data as ReviewResult;
          if (result.usage) setUsage(result.usage);
          setState({ kind: "result", result });
        }
      } catch {
        setState({
          kind: "error",
          error: { error: "server_error", message: "We couldn't reach Second Look. Check your connection and try again." },
        });
      }
    },
    [file, context],
  );

  function clear() {
    setFile(null);
    setContext("");
    setFileError(null);
    if (inputRef.current) inputRef.current.value = "";
    inputRef.current?.focus();
  }

  const busy = state?.kind === "reviewing";
  const started = state !== null;

  const results = state ? (
    <ResultsContent
      state={state}
      previewUrl={previewUrl}
      headingRef={headingRef}
      onRetry={() => submit()}
      onClose={() => setDialogOpen(false)}
      signIn={signIn}
      authReady={authReady}
      unlockNote={unlockNote}
    />
  ) : null;

  return (
    <div className={`app${inApp ? " in-app" : ""}${started && !mobile ? " review-started" : ""}`}>
      <section className="control" aria-labelledby="demo-title">
        {inApp ? null : <SiteHeader current="demo" contextLink={{ href: "/", label: "Product page" }} />}

        <main id="main">
          {inApp ? (
            <>
              <h1 id="demo-title" tabIndex={-1}>
                New review
              </h1>
              <p className="intro">One screenshot. The five most serious problems, each with a change prompt.</p>
            </>
          ) : (
            <>
              <p className="eyebrow">Try the demo</p>
              <h1 id="demo-title">Review one screen.</h1>
              <p className="intro">
                Upload a screenshot of any web or mobile screen. Second Look runs its must-have expert checks across The
                Friction Map and shows the five most serious problems.
              </p>
              <Allowance usage={usage} signIn={signIn} signOut={signOut} />
            </>
          )}

          <form onSubmit={submit} noValidate aria-label="Review a screenshot">
            <div
              className={`dropzone${dragging ? " drag" : ""}${file ? " has-file" : ""}${fileError ? " has-error" : ""}`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                pick(e.dataTransfer.files[0]);
              }}
            >
              {file && previewUrl ? (
                <div className="file-preview">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={previewUrl} alt="Preview of the screenshot you chose" />
                  <div>
                    <strong>{file.name}</strong>
                    <span className="hint">{Math.max(1, Math.round(file.size / 1024))} KB · ready to review</span>
                    <label htmlFor={ids.file} className="text-btn change-file">
                      Choose a different screenshot
                    </label>
                  </div>
                </div>
              ) : (
                <>
                  <div className="upload-symbol" aria-hidden="true">
                    ↑
                  </div>
                  <strong>Drop a screenshot here</strong>
                  <span className="hint" id={ids.fileHelp}>
                    PNG, JPG or WebP, up to 5 MB. One screen at a time.
                  </span>
                  <label htmlFor={ids.file} className="btn secondary">
                    Choose a screenshot
                  </label>
                </>
              )}
              <input
                ref={inputRef}
                id={ids.file}
                className="visually-hidden"
                type="file"
                accept={ACCEPTED_TYPES.join(",")}
                aria-describedby={`${file ? "" : ids.fileHelp}${fileError ? ` ${ids.fileErr}` : ""}`.trim() || undefined}
                aria-invalid={fileError ? true : undefined}
                onChange={(e) => pick(e.target.files?.[0])}
              />
              {fileError ? (
                <p id={ids.fileErr} className="field-error" role="alert">
                  {fileError}
                </p>
              ) : null}
            </div>

            <label className="context-label" htmlFor={ids.ctx}>
              <span>
                Context <span className="optional">(optional)</span>
              </span>
              <span className="counter" id={ids.ctxHelp}>
                {context.length} / {MAX_CONTEXT_CHARS}
              </span>
            </label>
            <textarea
              id={ids.ctx}
              className="context"
              value={context}
              maxLength={MAX_CONTEXT_CHARS}
              onChange={(e) => setContext(e.target.value)}
              aria-describedby={ids.ctxHelp}
              placeholder="Checkout on mobile, used by first-time shoppers"
              rows={2}
            />

            <div className="controls">
              <button type="submit" className="btn primary" disabled={busy} aria-disabled={busy}>
                {busy ? "Reviewing…" : "Review this screen"}
              </button>
              {file && !busy ? (
                <button type="button" className="btn secondary" onClick={clear}>
                  Clear
                </button>
              ) : null}
              {mobile && started && !dialogOpen ? (
                <button type="button" className="btn secondary" onClick={() => setDialogOpen(true)}>
                  Show results
                </button>
              ) : null}
            </div>

            <div className="sticky-review">
              <button type="submit" className="btn primary" disabled={busy} aria-disabled={busy}>
                {busy ? "Reviewing…" : "Review this screen"}
              </button>
            </div>
          </form>

          <p className="privacy">
            <strong>Before you upload:</strong> blur names, emails and other personal details. Screenshots are never stored. If you sign up with
            Google, only your name, email, account ID and review count are kept.
          </p>
        </main>
      </section>

      {started && !mobile ? (
        <section className="results" aria-label="Review results">
          <div className="results-inner">{results}</div>
        </section>
      ) : null}

      <dialog
        ref={dialogRef}
        className="results-dialog"
        aria-label="Review results"
        onClose={() => setDialogOpen(false)}
      >
        {mobile ? <div className="results-inner">{results}</div> : null}
      </dialog>
    </div>
  );
}

function Allowance({
  usage,
  signIn,
  signOut,
}: {
  usage: Usage | null;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
}) {
  if (!usage?.enforced) return null;
  return (
    <div className="allowance" role="status">
      <p>
        <span className="dot" aria-hidden="true" />
        {usage.signedIn
          ? `${usage.name ? `Signed in as ${usage.name.split(" ")[0]}. ` : ""}${
              usage.remaining > 0 ? "Your free review is ready." : "More reviews are coming with paid plans."
            }`
          : usage.remaining > 0
            ? "Your first review is free, no sign-in needed. Sign up free after it to get change prompts."
            : "You've used your free review. More reviews are coming with paid plans."}
      </p>
      <form action={usage.signedIn ? signOut : signIn}>
        <button type="submit" className="text-btn">
          {usage.signedIn ? "Sign out" : "Sign in with Google"}
        </button>
      </form>
    </div>
  );
}

function ResultsContent({
  state,
  previewUrl,
  headingRef,
  onRetry,
  onClose,
  signIn,
  authReady,
  unlockNote,
}: {
  state: State;
  previewUrl: string | null;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onRetry: () => void;
  onClose: () => void;
  signIn: () => Promise<void>;
  authReady: boolean;
  unlockNote: string | null;
}) {
  const live =
    state.kind === "reviewing"
      ? "Reviewing your screen. About 30 seconds."
      : state.kind === "error"
        ? state.error.message
        : !state.result.in_scope
          ? "That doesn't look like a product screen."
          : state.result.not_sure.flag
            ? "Not sure. No findings shown."
            : `${countText(state.result)} ready.${
                lockedCount(state.result) ? ` ${lockedCount(state.result)} of them are locked until you sign in.` : ""
              }`;

  return (
    <>
      <div className="results-head">
        <div>
          <p className="eyebrow">Second Look</p>
          <h2 ref={headingRef} tabIndex={-1}>
            {heading(state)}
          </h2>
          <p className="live" role="status" aria-live="polite">
            {live}
          </p>
        </div>
        <button type="button" className="btn secondary close-results" onClick={onClose}>
          Close results
        </button>
      </div>

      <div className="state" key={state.kind}>
        {state.kind === "reviewing" ? <Loading previewUrl={previewUrl} /> : null}
        {state.kind === "error" ? <ErrorNotice error={state.error} onRetry={onRetry} signIn={signIn} authReady={authReady} /> : null}
        {state.kind === "result" ? (
          <Result result={state.result} signIn={signIn} authReady={authReady} unlockNote={unlockNote} />
        ) : null}
      </div>
    </>
  );
}

function heading(state: State): string {
  if (state.kind === "reviewing") return "Reviewing your screen";
  if (state.kind === "error") {
    if (state.error.error === "paid_required") return "That's your free review";
    if (state.error.error === "rate_limited") return "Please wait a moment";
    return "The review didn't finish";
  }
  const r = state.result;
  if (!r.in_scope) return "That doesn't look like a product screen";
  if (r.not_sure.flag) return "Not sure";
  if (r.findings.length === 0) return "Nothing stood out clearly";
  return `${countText(r)}, most serious first`;
}

function countText(r: ReviewResult): string {
  const n = r.findings.length + lockedCount(r);
  return `${n} ${n === 1 ? "finding" : "findings"}`;
}

function Loading({ previewUrl }: { previewUrl: string | null }) {
  return (
    <div>
      <div className="review-stage" aria-hidden="true">
        <div className="stage-top">
          <span className="mono">Reading / one screen</span>
          <span className="stage-dots">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="stage-screen">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {previewUrl ? <img src={previewUrl} alt="" /> : null}
        </div>
        <div className="stage-progress">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className="loading-box">
        <div className="pulse" aria-hidden="true" />
        <strong>Mapping the friction</strong>
        <p>About 30 seconds to complete this.</p>
      </div>
    </div>
  );
}

function ErrorNotice({
  error,
  onRetry,
  signIn,
  authReady,
}: {
  error: ReviewError;
  onRetry: () => void;
  signIn: () => Promise<void>;
  authReady: boolean;
}) {
  if (error.error === "paid_required") {
    return (
      <div className="notice">
        <div className="notice-icon calm" aria-hidden="true">
          ✓
        </div>
        <div>
          <h3>Your free review is used</h3>
          <p>More reviews are coming with paid plans. Nothing was reviewed or stored.</p>
        </div>
      </div>
    );
  }
  void signIn;
  void authReady;
  const canRetry = error.error !== "bad_type" && error.error !== "too_large";
  return (
    <div className="notice">
      <div className="notice-icon" aria-hidden="true">
        !
      </div>
      <div>
        <h3>Nothing was reviewed</h3>
        <p>{error.message}</p>
        {canRetry ? (
          <button type="button" className="btn primary" onClick={onRetry}>
            Try again
          </button>
        ) : null}
      </div>
    </div>
  );
}

function Result({
  result,
  signIn,
  authReady,
  unlockNote,
}: {
  result: ReviewResult;
  signIn: () => Promise<void>;
  authReady: boolean;
  unlockNote: string | null;
}) {
  const [dismissed, setDismissed] = useState<string[]>([]);
  const [open, setOpen] = useState<string[]>(() => (result.findings[0] ? [result.findings[0].id] : []));

  if (!result.in_scope) {
    return (
      <div className="notice">
        <div className="notice-icon" aria-hidden="true">
          ?
        </div>
        <div>
          <h3>Second Look reviews product screens</h3>
          <p>
            This looks like a photo, document, slide or drawing rather than a screen from a website or app. Try a screenshot of
            the screen itself.
          </p>
        </div>
      </div>
    );
  }

  const visible = result.findings.filter((f) => !dismissed.includes(f.id));
  const allOpen = visible.length > 0 && visible.every((f) => open.includes(f.id));
  const p = result.screen_profile;

  return (
    <>
      {p ? (
        <section className="profile" aria-label="Who this screen is for">
          <p className="eyebrow">What Second Look assumed</p>
          <dl>
            <div>
              <dt>Used by</dt>
              <dd>{p.audience}</dd>
            </div>
            <div>
              <dt>Device</dt>
              <dd>{p.device}</dd>
            </div>
            <div>
              <dt>Moment</dt>
              <dd>{p.task_moment}</dd>
            </div>
          </dl>
          <p className="hint">If this is wrong, add a line of context and review again.</p>
        </section>
      ) : null}

      {result.not_sure.flag ? (
        <div className="notice">
          <div className="notice-icon calm" aria-hidden="true">
            ~
          </div>
          <div>
            <h3>Rather than guess, no findings</h3>
            <p>{result.not_sure.reason ?? "No check clearly applies to this screen."}</p>
            <p>Try a sharper or larger screenshot, or add context.</p>
          </div>
        </div>
      ) : result.findings.length === 0 ? (
        <div className="notice">
          <div className="notice-icon calm" aria-hidden="true">
            ✓
          </div>
          <div>
            <h3>No confident findings</h3>
            <p>
              That isn't a pass. It only means nothing stood out clearly from one screenshot.
            </p>
          </div>
        </div>
      ) : (
        <>
          {visible.length > 1 ? (
            <div className="results-actions">
              <button
                type="button"
                className="text-btn"
                onClick={() => setOpen(allOpen ? [] : visible.map((f) => f.id))}
              >
                {allOpen ? "Collapse all" : "Expand all"}
              </button>
            </div>
          ) : null}
          {visible.length === 0 ? (
            <p className="hint">You dismissed every finding.</p>
          ) : (
            <ol className="findings">
              {visible.map((f, i) => (
                <li key={f.id}>
                  <FindingCard
                    finding={f}
                    index={i + 1}
                    total={visible.length}
                    framework={result.framework.name}
                    open={open.includes(f.id)}
                    promptLocked={Boolean(result.locked)}
                    onToggle={() => setOpen((o) => (o.includes(f.id) ? o.filter((x) => x !== f.id) : [...o, f.id]))}
                    onDismiss={() => setDismissed((d) => [...d, f.id])}
                  />
                </li>
              ))}
            </ol>
          )}
          {result.locked ? <Locked result={result} signIn={signIn} authReady={authReady} /> : null}
        </>
      )}

      {unlockNote ? (
        <p className="unlock-note" role="status">
          {unlockNote}
        </p>
      ) : null}

      <p className="full-review-note">
        This free review ran Second Look&apos;s must-have checks and shows up to the 5 most serious findings. The full
        review runs all 140-plus expert checks. It&apos;s coming with paid plans.
      </p>

      <footer className="result-footer">
        <p>
          Reviewed by the Second Look brain on <strong>{result.framework.name}</strong>, with checks
          as of {result.framework.kb_updated}
          {result.framework.kb_source === "snapshot" ? " (a saved copy, because the live one couldn't be reached)" : ""}.
        </p>
        <details>
          <summary>What one screenshot can't show</summary>
          <ul>
            {result.framework.never_claim.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </details>
      </footer>
    </>
  );
}

// The model reads screenshots best at native size up to 2576 px on the long edge.
// Larger images are scaled down here so the upload stays small.
const MAX_EDGE = 2576;

async function scaleForReview(file: File): Promise<Blob> {
  try {
    const bitmap = await createImageBitmap(file);
    const longEdge = Math.max(bitmap.width, bitmap.height);
    if (longEdge <= MAX_EDGE) return file;
    const scale = MAX_EDGE / longEdge;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const type = file.type === "image/png" ? "image/png" : "image/jpeg";
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, type, 0.92));
    return blob && blob.size <= MAX_FILE_BYTES ? blob : file;
  } catch {
    return file;
  }
}

const SEV_LABEL = { critical: "Critical", major: "Major", minor: "Minor" } as const;

// Before sign-up: placeholders for the findings past the top five (only their
// severity reaches the browser; the lines are drawn, not blurred real text),
// and the sign-up box that unlocks them and every change prompt.
function Locked({
  result,
  signIn,
  authReady,
}: {
  result: ReviewResult;
  signIn: () => Promise<void>;
  authReady: boolean;
}) {
  const titleId = useId();
  const locked = result.locked!.findings;
  const counts = (["critical", "major", "minor"] as const)
    .map((s) => [s, locked.filter((f) => f.severity === s).length] as const)
    .filter(([, n]) => n > 0)
    .map(([s, n]) => `${n} ${SEV_LABEL[s].toLowerCase()}`)
    .join(", ");

  function keepForLater() {
    try {
      sessionStorage.setItem(PENDING, JSON.stringify(result));
    } catch {
      // Storage is off: signing in still works, the prompts just can't be shown.
    }
  }

  return (
    <section className="locked" aria-labelledby={titleId}>
      {locked.length ? (
        <ol className="findings locked-list" aria-hidden="true">
          {locked.map((f) => (
            <li key={f.id}>
              <div className="finding locked-card">
                <span className={`severity ${f.severity}`}>{SEV_LABEL[f.severity]}</span>
                <span className="locked-lines">
                  <span />
                  <span />
                </span>
              </div>
            </li>
          ))}
        </ol>
      ) : null}
      <div className="unlock-box">
        <h3 id={titleId}>
          {locked.length
            ? `${locked.length} more ${locked.length === 1 ? "finding" : "findings"} locked`
            : "Get a change prompt for each finding"}
        </h3>
        <p>
          {locked.length ? `${counts}. ` : ""}Sign up free with Google to copy a change prompt for each finding, ready to
          paste into your AI tool. Your screen isn&apos;t reviewed again.
        </p>
        <p className="signup-privacy">
          Signing up saves your name, email, Google account ID and how many reviews you&apos;ve used, so your free
          review counts once. It&apos;s never shared or sold, and screenshots are never stored.
        </p>
        {authReady ? (
          <form action={signIn} onSubmit={keepForLater}>
            <button type="submit" className="btn primary">
              Sign up to unlock
            </button>
          </form>
        ) : null}
      </div>
    </section>
  );
}
