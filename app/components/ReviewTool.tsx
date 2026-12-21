"use client";

import { useEffect, useId, useRef, useState } from "react";
import FindingCard from "./FindingCard";
import { FRAMEWORK_NAME, FRAMEWORK_VERSION, NOT_JUDGEABLE } from "@/lib/framework";
import {
  ACCEPTED_TYPES,
  MAX_CONTEXT_CHARS,
  MAX_FILE_BYTES,
  ROLE_LABELS,
  type ReviewError,
  type ReviewResult,
} from "@/lib/types";

type State =
  | { kind: "empty" }
  | { kind: "reviewing" }
  | { kind: "result"; result: ReviewResult }
  | { kind: "error"; error: ReviewError };

export default function ReviewTool() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [context, setContext] = useState("");
  const [dragging, setDragging] = useState(false);
  const [state, setState] = useState<State>({ kind: "empty" });

  const inputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);
  const ids = { file: useId(), fileHelp: useId(), fileErr: useId(), ctx: useId(), ctxHelp: useId() };

  useEffect(() => {
    if (!file) return setPreviewUrl(null);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  // Move focus to the outcome so keyboard and screen reader users land on it.
  useEffect(() => {
    if (state.kind === "result" || state.kind === "error") resultRef.current?.focus();
  }, [state]);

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
    setState({ kind: "empty" });
  }

  async function submit(e?: React.FormEvent) {
    e?.preventDefault();
    if (!file) {
      setFileError("Add a screenshot to review.");
      inputRef.current?.focus();
      return;
    }
    setState({ kind: "reviewing" });
    const body = new FormData();
    body.append("image", await scaleForReview(file));
    body.append("context", context);
    try {
      const res = await fetch("/api/review", { method: "POST", body });
      const data = await res.json();
      if (!res.ok) setState({ kind: "error", error: data as ReviewError });
      else setState({ kind: "result", result: data as ReviewResult });
    } catch {
      setState({
        kind: "error",
        error: { error: "server_error", message: "We couldn't reach Second Look. Check your connection and try again." },
      });
    }
  }

  function reset() {
    setFile(null);
    setContext("");
    setState({ kind: "empty" });
    if (inputRef.current) inputRef.current.value = "";
    inputRef.current?.focus();
  }

  const busy = state.kind === "reviewing";

  return (
    <>
      <form className="panel" onSubmit={submit} aria-labelledby="upload-title" noValidate>
        <h2 id="upload-title">Your screen</h2>

        <div
          className={`dropzone${dragging ? " is-dragging" : ""}${fileError ? " has-error" : ""}`}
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
          {previewUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="thumb" src={previewUrl} alt="Preview of the screenshot you chose" />
          ) : null}
          <label htmlFor={ids.file} className="button button-secondary">
            {file ? "Choose a different screenshot" : "Choose a screenshot"}
          </label>
          <input
            ref={inputRef}
            id={ids.file}
            className="visually-hidden-input"
            type="file"
            accept={ACCEPTED_TYPES.join(",")}
            aria-describedby={`${ids.fileHelp}${fileError ? ` ${ids.fileErr}` : ""}`}
            aria-invalid={fileError ? true : undefined}
            onChange={(e) => pick(e.target.files?.[0])}
          />
          <p id={ids.fileHelp} className="help">
            {file ? <span className="file-name">{file.name}</span> : "or drag and drop it here."} PNG, JPG or WebP, up to 5 MB.
            One screen at a time.
          </p>
          {fileError ? (
            <p id={ids.fileErr} className="field-error" role="alert">
              {fileError}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor={ids.ctx}>
            Context <span className="optional">(optional)</span>
          </label>
          <input
            id={ids.ctx}
            type="text"
            value={context}
            maxLength={MAX_CONTEXT_CHARS}
            onChange={(e) => setContext(e.target.value)}
            aria-describedby={ids.ctxHelp}
            placeholder="Caregiver app, mobile, used at night"
          />
          <p id={ids.ctxHelp} className="help">
            One line on who uses it and when. {context.length} of {MAX_CONTEXT_CHARS} characters.
          </p>
        </div>

        <div className="actions">
          <button type="submit" className="button button-primary" disabled={busy} aria-disabled={busy}>
            {busy ? "Reviewing…" : "Review this screen"}
          </button>
          {state.kind !== "empty" && !busy ? (
            <button type="button" className="button button-secondary" onClick={reset}>
              Start over
            </button>
          ) : null}
        </div>
      </form>

      <section className="outcome" aria-live="polite" aria-busy={busy}>
        {state.kind === "reviewing" ? (
          <div className="panel status">
            <span className="spinner" aria-hidden="true" />
            <p>Reading your screen. This can take up to 30 seconds.</p>
          </div>
        ) : null}

        {state.kind === "error" ? (
          <div className="panel notice notice-error">
            <h2 ref={resultRef} tabIndex={-1}>
              {state.error.error === "rate_limited" ? "Please wait a moment" : "The review didn't finish"}
            </h2>
            <p>{state.error.message}</p>
            <button type="button" className="button button-primary" onClick={() => submit()}>
              Try again
            </button>
          </div>
        ) : null}

        {state.kind === "result" ? <Result result={state.result} headingRef={resultRef} /> : null}
      </section>
    </>
  );
}

function Result({ result, headingRef }: { result: ReviewResult; headingRef: React.RefObject<HTMLHeadingElement | null> }) {
  const [dismissed, setDismissed] = useState<string[]>([]);

  if (!result.in_scope) {
    return (
      <div className="panel notice">
        <h2 ref={headingRef} tabIndex={-1}>
          Second Look reviews senior living screens only for now
        </h2>
        <p>
          This screen doesn't look like it's for older adults, their family caregivers or care staff. If it is, add a line of
          context saying who uses it and try again.
        </p>
        {result.placeholder ? <PlaceholderNote /> : null}
      </div>
    );
  }

  const visible = result.findings.filter((f) => !dismissed.includes(f.id));

  return (
    <div className="result">
      <div className="panel">
        <h2 ref={headingRef} tabIndex={-1}>
          Who this screen is for
        </h2>
        {result.placeholder ? <PlaceholderNote /> : null}
        {result.screen_profile ? (
          <dl className="profile">
            <div>
              <dt>Used by</dt>
              <dd>{result.screen_profile.user_roles.map((r) => ROLE_LABELS[r]).join(", ")}</dd>
            </div>
            <div>
              <dt>Device</dt>
              <dd>{result.screen_profile.device}</dd>
            </div>
            <div>
              <dt>Moment</dt>
              <dd>{result.screen_profile.task_moment}</dd>
            </div>
          </dl>
        ) : null}
        <p className="help">This is what Second Look assumed. If it's wrong, add context and review again.</p>
      </div>

      {result.not_sure.flag ? (
        <div className="panel notice">
          <h3>Not sure</h3>
          <p>{result.not_sure.reason ?? "No check clearly applies to this screen."}</p>
          <p>Rather than guess, Second Look shows no findings. Try a sharper or larger screenshot, or add context.</p>
        </div>
      ) : (
        <>
          <h3 className="findings-title">
            {result.findings.length} {result.findings.length === 1 ? "finding" : "findings"}, most serious first
          </h3>
          {result.findings.length === 0 ? (
            <div className="panel notice">
              <p>
                No issues Second Look is confident about on this screen. That isn't a pass: it only means nothing stood out
                clearly from one screenshot.
              </p>
            </div>
          ) : visible.length === 0 ? (
            <p className="help">You dismissed every finding.</p>
          ) : (
            <ol className="findings">
              {visible.map((f, i) => (
                <li key={f.id}>
                  <FindingCard finding={f} index={i + 1} onDismiss={() => setDismissed((d) => [...d, f.id])} />
                </li>
              ))}
            </ol>
          )}
        </>
      )}
      <p className="help method-note">
        Reviewed through {FRAMEWORK_NAME} v{FRAMEWORK_VERSION} by {result.model}. One screenshot can't show some things, so
        Second Look never checks them: {NOT_JUDGEABLE.join("; ")}.
      </p>
    </div>
  );
}

// Claude reads screenshots best at native size up to 2576 px on the long edge.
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

function PlaceholderNote() {
  return (
    <p className="placeholder-note" role="note">
      <strong>Sample output.</strong> The review logic isn't built yet, so this result is fixed sample text, not a review of
      your screenshot.
    </p>
  );
}
