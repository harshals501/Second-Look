"use client";

import { useRef } from "react";
import type { Shot } from "../../lib/tries";

/**
 * A screenshot in a device frame. Pressing it opens the full screenshot in a
 * native dialog (Esc or the Close button shuts it, and focus returns to the
 * button that opened it).
 */
export default function ShotZoom({ shot, crop = true }: { shot: Shot; crop?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <figure className={`shot shot-${shot.device}${crop ? " shot-crop" : ""}`}>
      <button
        type="button"
        className="shot-frame"
        onClick={() => ref.current?.showModal()}
        aria-label={`Enlarge screenshot: ${shot.caption}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={shot.src} width={shot.w} height={shot.h} alt="" loading="lazy" decoding="async" />
        <span className="shot-zoom" aria-hidden="true">
          ⤢
        </span>
      </button>
      <figcaption>{shot.caption}</figcaption>
      <dialog
        ref={ref}
        className="shot-dialog"
        aria-label={shot.caption}
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
      >
        <div className="shot-dialog-bar">
          <p>{shot.caption}</p>
          <button type="button" className="btn secondary" onClick={() => ref.current?.close()}>
            Close
          </button>
        </div>
        <div className="shot-dialog-body">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shot.src} width={shot.w} height={shot.h} alt={shot.caption} loading="lazy" />
        </div>
      </dialog>
    </figure>
  );
}
