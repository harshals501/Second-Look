"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import SiteHeader from "../components/SiteMenu";
import FindingCard from "./FindingCard";
import {
  ACCEPTED_TYPES,
  MAX_CONTEXT_CHARS,
  MAX_FILE_BYTES,
  ROLE_LABELS,
  type ReviewError,
  type ReviewResult,
  type Usage,
} from "@/lib/types";

type State =
  | { kind: "reviewing" }
  | { kind: "result"; result: ReviewResult }
  | { kind: "error"; error: ReviewError };

const MOBILE = "(max-width: 800px)";

export default function DemoApp({
  signIn,
  signOut,
  authReady,
}: {
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  authReady: boolean;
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
      setDialogOpen(true);
      const body = new FormData();
      body.append("image", await scaleForReview(file));
      body.append("context", context);
      try {
        const res = await fetch("/api/review", { method: "POST", body });
        const data = await res.json();
        if (!res.ok) {
          const err = data as ReviewError;
          if (err.error === "sign_in_required" || err.error === "daily_limit")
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
    />
  ) : null;

  return (
    <div className={`app${started && !mobile ? " review-started" : ""}`}>
      <section className="control" aria-labelledby="demo-title">
        <SiteHeader current="demo" contextLink={{ href: "/", label: "Product page" }} />

        <main id="main">
          <p className="eyebrow">Try the demo</p>
          <h1 id="demo-title">Review one screen.</h1>
          <p className="intro">
            Upload a screenshot of a screen used by older adults, their family caregivers or care staff. You get up to five
            findings through The Five Loads Lens, most serious first.
          </p>

          <Allowance usage={usage} signIn={signIn} signOut={signOut} />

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
              placeholder="Caregiver app, mobile, used at night"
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
            <strong>Before you upload:</strong> blur names and health details. Screenshots are never stored.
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
  const left = `${usage.remaining} ${usage.remaining === 1 ? "review" : "reviews"} left`;
  return (
    <div className="allowance" role="status">
      <p>
        <span className="dot" aria-hidden="true" />
        {usage.signedIn
          ? `${usage.name ? `Signed in as ${usage.name.split(" ")[0]}. ` : ""}${left} today.`
          : usage.remaining > 0
            ? "Your first review is free, no sign-in needed."
            : "Sign in with Google for more free reviews."}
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
}: {
  state: State;
  previewUrl: string | null;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onRetry: () => void;
  onClose: () => void;
  signIn: () => Promise<void>;
  authReady: boolean;
}) {
  const live =
    state.kind === "reviewing"
      ? "Reviewing your screen. About 30 seconds."
      : state.kind === "error"
        ? state.error.message
        : !state.result.in_scope
          ? "This doesn't look like a senior living screen."
          : state.result.not_sure.flag
            ? "Not sure. No findings shown."
            : `${state.result.findings.length} ${state.result.findings.length === 1 ? "finding" : "findings"} ready.`;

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
        {state.kind === "result" ? <Result result={state.result} /> : null}
      </div>
    </>
  );
}

function heading(state: State): string {
  if (state.kind === "reviewing") return "Reviewing your screen";
  if (state.kind === "error") {
    if (state.error.error === "sign_in_required") return "Sign in to keep reviewing";
    if (state.error.error === "daily_limit") return "That's today's reviews";
    if (state.error.error === "rate_limited") return "Please wait a moment";
    return "The review didn't finish";
  }
  const r = state.result;
  if (!r.in_scope) return "This doesn't look like a senior living screen";
  if (r.not_sure.flag) return "Not sure";
  if (r.findings.length === 0) return "Nothing stood out clearly";
  return `${r.findings.length} ${r.findings.length === 1 ? "finding" : "findings"}, most serious first`;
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
        <strong>Looking through the five loads</strong>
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
  if (error.error === "sign_in_required") {
    return (
      <div className="notice">
        <div className="notice-icon calm" aria-hidden="true">
          G
        </div>
        <div>
          <h3>Your free review is used</h3>
          <p>{error.message}</p>
          <p>We only use your Google account to count reviews. Nothing you upload is stored.</p>
          {authReady ? (
            <form action={signIn}>
              <button type="submit" className="btn primary">
                Sign in with Google
              </button>
            </form>
          ) : null}
        </div>
      </div>
    );
  }
  const canRetry = error.error !== "daily_limit" && error.error !== "bad_type" && error.error !== "too_large";
  return (
    <div className="notice">
      <div className="notice-icon" aria-hidden="true">
        !
      </div>
      <div>
        <h3>{error.error === "daily_limit" ? "Come back tomorrow" : "Nothing was reviewed"}</h3>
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

function Result({ result }: { result: ReviewResult }) {
  const [dismissed, setDismissed] = useState<string[]>([]);
  const [open, setOpen] = useState<string[]>(() => (result.findings[0] ? [result.findings[0].id] : []));

  if (!result.in_scope) {
    return (
      <div className="notice">
        <div className="notice-icon" aria-hidden="true">
          ?
        </div>
        <div>
          <h3>Second Look reviews senior living screens only for now</h3>
          <p>
            This screen doesn't look like it's for older adults, their family caregivers or care staff. If it is, add a line of
            context saying who uses it and try again.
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
              <dd>{p.user_roles.map((r) => ROLE_LABELS[r]).join(", ")}</dd>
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
                    onToggle={() => setOpen((o) => (o.includes(f.id) ? o.filter((x) => x !== f.id) : [...o, f.id]))}
                    onDismiss={() => setDismissed((d) => [...d, f.id])}
                  />
                </li>
              ))}
            </ol>
          )}
        </>
      )}

      <footer className="result-footer">
        <p>
          Reviewed through <strong>{result.framework.name}</strong> v{result.framework.version} by {result.model}, with the
          knowledge base as of {result.framework.kb_updated}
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

// Opus reads screenshots best at native size up to 2576 px on the long edge.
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
