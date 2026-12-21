"use client";

import { useEffect, useState } from "react";

// Illustrative findings for the product page: plain language, no check names.
const SAMPLES = [
  {
    severity: "critical",
    label: "Critical",
    title: "The Delete account button looks like a routine action.",
    fix: "Give it a distinct danger style, a clear label and a confirm step.",
  },
  {
    severity: "major",
    label: "Major",
    title: "The transfer fee sits far from the amount, so the real total is easy to miss.",
    fix: "Show the total, fee included, right above Send.",
  },
  {
    severity: "major",
    label: "Major",
    title: "Appointment times are pale grey and hard to read.",
    fix: "Darken the times and make the chosen slot unmistakable.",
  },
  {
    severity: "minor",
    label: "Minor",
    title: "The reminder switch doesn't say what it turns on.",
    fix: "Label it with what it does, like “Remind me at 8 pm”.",
  },
  {
    severity: "major",
    label: "Major",
    title: "Card number mistakes only show up after you press Pay.",
    fix: "Check the number as it's typed and say what's wrong.",
  },
] as const;

const VISIBLE = 3;
const EVERY_MS = 3000;

/** Three sample findings; every 3 seconds the oldest fades out and a new one arrives. */
export default function SampleFindings() {
  const [start, setStart] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);

  // Motion only for people who haven't asked for less of it.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing || held) return;
    const t = setInterval(() => setLeaving(true), EVERY_MS);
    return () => clearInterval(t);
  }, [playing, held]);

  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(() => {
      setStart((s) => (s + 1) % SAMPLES.length);
      setLeaving(false);
    }, 450);
    return () => clearTimeout(t);
  }, [leaving]);

  const shown = Array.from({ length: VISIBLE }, (_, i) => {
    const n = (start + i) % SAMPLES.length;
    return { ...SAMPLES[n], key: `${n}-${Math.floor((start + i) / SAMPLES.length)}` };
  });

  return (
    <div
      className="sample-stack"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <ol className="sample-cards" aria-label="Sample findings">
        {shown.map((f, i) => (
          <li key={f.key} className={`sample-card${i === 0 && leaving ? " leaving" : ""}`}>
            <span className={`severity ${f.severity}`}>{f.label}</span>
            <p className="sample-title">{f.title}</p>
            <p className="sample-fix">
              <b>Fix</b> {f.fix}
            </p>
          </li>
        ))}
      </ol>
      <button type="button" className="text-btn sample-toggle" onClick={() => setPlaying((p) => !p)} aria-pressed={!playing}>
        {playing ? "Pause" : "Play"}
      </button>
    </div>
  );
}
