"use client";

import { useId, useRef } from "react";
import type { ErrorKey } from "@/lib/validation";
import { Button } from "./Button";
import { useLanguage } from "./LanguageProvider";

const WIDTH = 600;
const HEIGHT = 180;
const INK = "#31373a";
/** Shorter marks are treated as an accidental tap, not a signature. */
const MIN_LENGTH = 60;

type Props = {
  label: string;
  value: string;
  /** Lets people who cannot draw sign with the name they typed. */
  typedName: string;
  error?: ErrorKey;
  onValue: (dataUrl: string) => void;
};

export function SignaturePad({ label, value, typedName, error, onValue }: Props) {
  const { t } = useLanguage();
  const id = useId();
  const canvas = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const length = useRef(0);

  function point(e: React.PointerEvent<HTMLCanvasElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    return { x: ((e.clientX - box.left) / box.width) * WIDTH, y: ((e.clientY - box.top) / box.height) * HEIGHT };
  }

  function start(e: React.PointerEvent<HTMLCanvasElement>) {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    last.current = point(e);
  }

  function move(e: React.PointerEvent<HTMLCanvasElement>) {
    const ctx = e.currentTarget.getContext("2d");
    if (!last.current || !ctx) return;
    const next = point(e);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.lineTo(next.x, next.y);
    ctx.stroke();
    length.current += Math.hypot(next.x - last.current.x, next.y - last.current.y);
    last.current = next;
  }

  function finish(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!last.current) return;
    last.current = null;
    if (length.current >= MIN_LENGTH) onValue(e.currentTarget.toDataURL("image/png"));
  }

  function wipe() {
    canvas.current?.getContext("2d")?.clearRect(0, 0, WIDTH, HEIGHT);
    length.current = 0;
  }

  function clear() {
    wipe();
    onValue("");
  }

  function signWithName() {
    const ctx = canvas.current?.getContext("2d");
    if (!canvas.current || !ctx) return;
    wipe();
    length.current = MIN_LENGTH;
    ctx.fillStyle = INK;
    ctx.font = `italic 500 52px ${getComputedStyle(canvas.current).fontFamily}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(typedName.trim(), WIDTH / 2, HEIGHT / 2, WIDTH - 60);
    onValue(canvas.current.toDataURL("image/png"));
  }

  return (
    <div className="signature" role="group" aria-labelledby={`${id}-label`} aria-describedby={`${id}-note`}>
      <span id={`${id}-label`} className="signature-label">{label}</span>
      <div className="signature-box" data-invalid={Boolean(error)} tabIndex={-1}>
        <canvas
          ref={canvas}
          width={WIDTH}
          height={HEIGHT}
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={finish}
          onPointerCancel={finish}
        />
      </div>
      <p id={`${id}-note`} className={error ? "field-error" : "field-hint"} aria-live="polite">
        {error ? t.errors[error] : value ? t.signature.signed : t.signature.hint}
      </p>
      <div className="button-row">
        <Button variant="quiet" disabled={!typedName.trim()} onClick={signWithName}>{t.signature.typed}</Button>
        <Button variant="quiet" onClick={clear}>{t.signature.clear}</Button>
      </div>
    </div>
  );
}
