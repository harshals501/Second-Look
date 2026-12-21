"use client";

import { useId, useState } from "react";
import { FRAMEWORK_NAME, getCheck, getEntry } from "@/lib/framework";
import type { Finding } from "@/lib/types";

const SEVERITY = {
  critical: { label: "Critical", icon: "!", note: "Blocks the task or risks safety" },
  major: { label: "Major", icon: "▲", note: "Slows or confuses" },
  minor: { label: "Minor", icon: "●", note: "Polish" },
} as const;

const CONFIDENCE = { high: "High confidence", medium: "Medium confidence", low: "Low confidence" } as const;

type Vote = "helpful" | "not_helpful" | null;

export default function FindingCard({ finding, index, onDismiss }: { finding: Finding; index: number; onDismiss: () => void }) {
  const [showSource, setShowSource] = useState(false);
  const [vote, setVote] = useState<Vote>(null);
  const sourceId = useId();
  const titleId = useId();
  const sev = SEVERITY[finding.severity];
  const check = getCheck(finding.check_id);
  const entry = finding.entry_id ? getEntry(finding.entry_id) : undefined;

  return (
    <article className={`card card-${finding.severity}`} aria-labelledby={titleId}>
      <div className="card-meta">
        <span className={`badge badge-${finding.severity}`} title={sev.note}>
          <span aria-hidden="true">{sev.icon}</span> {sev.label}
        </span>
        <span className="confidence">{CONFIDENCE[finding.confidence]}</span>
      </div>

      <h4 id={titleId}>
        <span className="visually-hidden">Finding {index}: </span>
        {finding.issue}
      </h4>

      <dl className="card-body">
        <dt>Why it matters</dt>
        <dd>{finding.why_it_matters}</dd>
        <dt>Fix</dt>
        <dd>{finding.fix}</dd>
      </dl>

      <button
        type="button"
        className="button button-link"
        aria-expanded={showSource}
        aria-controls={sourceId}
        onClick={() => setShowSource((s) => !s)}
      >
        {showSource ? "Hide source" : "Source"}
      </button>
      <div id={sourceId} className="source" hidden={!showSource}>
        {check ? (
          <>
            <p>
              <strong>
                {FRAMEWORK_NAME}, check {check.number}: {check.name}.
              </strong>{" "}
              {check.look_for}.
            </p>
            <p>Built on: {basis(check).join(" · ")}. Source: {check.source}.</p>
          </>
        ) : null}
        <p>{entry ? `Draws on critique entry ${entry.id}: ${entry.issue}` : "No critique entry yet; this rests on the check alone."}</p>
      </div>

      <div className="card-actions" role="group" aria-label={`Feedback on finding ${index}`}>
        <button
          type="button"
          className="button button-secondary"
          aria-pressed={vote === "helpful"}
          onClick={() => setVote(vote === "helpful" ? null : "helpful")}
        >
          Helpful
        </button>
        <button
          type="button"
          className="button button-secondary"
          aria-pressed={vote === "not_helpful"}
          onClick={() => setVote(vote === "not_helpful" ? null : "not_helpful")}
        >
          Not helpful
        </button>
        <button type="button" className="button button-quiet" onClick={onDismiss}>
          Dismiss<span className="visually-hidden"> finding {index}</span>
        </button>
      </div>
      {vote ? (
        <p className="help" role="status">
          Thanks. Your feedback is noted.
        </p>
      ) : null}
    </article>
  );
}

function basis(check: NonNullable<ReturnType<typeof getCheck>>): string[] {
  const { wcag, heuristic, principle, load } = check.layers;
  return [
    wcag && `WCAG ${wcag}`,
    heuristic && `Nielsen heuristic ${heuristic}`,
    principle && `design principle: ${principle.toLowerCase()}`,
    `${load} load`,
  ].filter(Boolean) as string[];
}
