"use client";

import { useId, useState } from "react";
import type { CheckInfo, Finding } from "@/lib/types";

const SEVERITY = { critical: "Critical", major: "Major", minor: "Minor" } as const;
const CONFIDENCE = { high: "High confidence", medium: "Medium confidence", low: "Low confidence" } as const;

type Vote = "helpful" | "not_helpful" | null;

export default function FindingCard({
  finding,
  index,
  total,
  framework,
  open,
  promptLocked,
  onToggle,
  onDismiss,
}: {
  finding: Finding;
  index: number;
  total: number;
  framework: string;
  open: boolean;
  promptLocked: boolean;
  onToggle: () => void;
  onDismiss: () => void;
}) {
  const [vote, setVote] = useState<Vote>(null);
  const bodyId = useId();
  const { check, entry } = finding;

  return (
    <article className={`finding${open ? " open" : ""}`}>
      <h3>
        <button type="button" className="finding-summary" aria-expanded={open} aria-controls={bodyId} onClick={onToggle}>
          <span className={`severity ${finding.severity}`}>{SEVERITY[finding.severity]}</span>
          <span className="finding-title">
            <span className="visually-hidden">
              Finding {index} of {total}:{" "}
            </span>
            {finding.issue}
          </span>
          <span className="confidence">{CONFIDENCE[finding.confidence]}</span>
          <span className="chevron" aria-hidden="true">
            ⌄
          </span>
        </button>
      </h3>

      <div id={bodyId} className="finding-body" hidden={!open}>
        <dl className="whyfix">
          <div>
            <dt>Why it matters</dt>
            <dd>{finding.why_it_matters}</dd>
          </div>
          <div>
            <dt>Fix</dt>
            <dd>{finding.fix}</dd>
          </div>
        </dl>

        {finding.change_prompt ? (
          <ChangePrompt text={finding.change_prompt} index={index} />
        ) : promptLocked ? (
          <p className="prompt-locked">
            <strong>Change prompt:</strong> sign up free below to copy a prompt for this fix.
          </p>
        ) : null}

        <details className="source">
          <summary>Source</summary>
          <p>
            <strong>
              {framework}, check {check.number}: {check.name}.
            </strong>{" "}
            {check.look_for}.
          </p>
          <p>
            Built on: {basis(check).join(" · ")}. Source: {check.source}.
          </p>
          <p>{entry ? `Draws on critique entry ${entry.id}: ${entry.issue}` : "No critique entry yet; this rests on the check alone."}</p>
        </details>

        <div className="feedback" role="group" aria-label={`Feedback on finding ${index}`}>
          <button type="button" aria-pressed={vote === "helpful"} onClick={() => setVote(vote === "helpful" ? null : "helpful")}>
            Helpful
          </button>
          <button
            type="button"
            aria-pressed={vote === "not_helpful"}
            onClick={() => setVote(vote === "not_helpful" ? null : "not_helpful")}
          >
            Not helpful
          </button>
          <button type="button" onClick={onDismiss}>
            Dismiss<span className="visually-hidden"> finding {index}</span>
          </button>
        </div>
        {vote ? (
          <p className="feedback-note" role="status">
            Thanks. Your feedback is noted.
          </p>
        ) : null}
      </div>
    </article>
  );
}

function basis(check: CheckInfo): string[] {
  const { wcag, heuristic, principle, load } = check;
  return [
    wcag && `WCAG ${wcag}`,
    heuristic && `Nielsen heuristic ${heuristic}`,
    principle && `design principle: ${principle.toLowerCase()}`,
    `${load.join(" and ")} load`,
  ].filter(Boolean) as string[];
}

function ChangePrompt({ text, index }: { text: string; index: number }) {
  const [copied, setCopied] = useState<"yes" | "no" | null>(null);
  const id = useId();
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied("yes");
    } catch {
      setCopied("no");
    }
  }
  return (
    <div className="change-prompt">
      <div className="change-prompt-head">
        <p id={id}>Change prompt</p>
        <button type="button" className="btn secondary" onClick={copy}>
          Copy<span className="visually-hidden"> change prompt for finding {index}</span>
        </button>
      </div>
      <pre aria-labelledby={id} tabIndex={0}>
        {text}
      </pre>
      <p className="copy-status" role="status">
        {copied === "yes" ? "Copied. Paste it into your AI tool." : copied === "no" ? "Couldn't copy. Select the text and copy it." : ""}
      </p>
    </div>
  );
}
