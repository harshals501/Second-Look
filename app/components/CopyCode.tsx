"use client";

import { useState } from "react";

/** A command on its own line with a Copy button. Falls back to selecting the text. */
export default function CopyCode({ code, label }: { code: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
      window.prompt?.("Copy this command:", code);
    }
  }

  return (
    <div className="copy-code">
      {label ? <p className="copy-label">{label}</p> : null}
      <div className="copy-row">
        <pre className="install-code">
          <code>{code}</code>
        </pre>
        <button type="button" className="copy-btn" onClick={copy} aria-label={label ? `Copy the ${label} command` : "Copy"}>
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <span className="visually-hidden" role="status" aria-live="polite">
        {copied ? "Copied to the clipboard" : ""}
      </span>
    </div>
  );
}
