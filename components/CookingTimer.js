"use client";

import { useEffect, useState } from "react";

// A countdown timer. startMinutes comes from the recipe (e.g. 45).
export default function CookingTimer({ startMinutes = 45 }) {
  const startSeconds = startMinutes * 60;
  const [secondsLeft, setSecondsLeft] = useState(startSeconds);
  const [running, setRunning] = useState(false);

  // While running, take 1 second off every 1000 ms.
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setRunning(false);
          beep();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id); // stop the old interval when paused or leaving the page
  }, [running]);

  const hours = Math.floor(secondsLeft / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  // Let the user change the time while the timer is stopped
  function adjust(part, value) {
    const n = Math.max(0, parseInt(value || "0", 10));
    const h = part === "h" ? n : hours;
    const m = part === "m" ? Math.min(n, 59) : minutes;
    const s = part === "s" ? Math.min(n, 59) : seconds;
    setSecondsLeft(h * 3600 + m * 60 + s);
  }

  const numberClass = "w-9 bg-transparent text-center outline-none disabled:opacity-100";

  return (
    <div className="flex flex-col items-center pt-28">
      <div className="flex w-full items-center justify-center gap-1 rounded bg-ink px-3 py-2 text-lg text-white">
        <input className={numberClass} value={hours} disabled={running} onChange={(e) => adjust("h", e.target.value)} />
        <span>hours :</span>
        <input className={numberClass} value={minutes} disabled={running} onChange={(e) => adjust("m", e.target.value)} />
        <span>min :</span>
        <input className={numberClass} value={seconds} disabled={running} onChange={(e) => adjust("s", e.target.value)} />
        <span>sec</span>
      </div>

      {secondsLeft === 0 && <p className="mt-4 text-sm font-semibold text-sage">Time&apos;s up! Your food is ready.</p>}

      <div className="mt-14 flex w-full justify-between">
        <button
          onClick={() => secondsLeft > 0 && setRunning(true)}
          className="rounded bg-ink px-4 py-2 text-xs text-white hover:bg-neutral-700"
        >
          Start
        </button>
        <button
          onClick={() => {
            setRunning(false);
            setSecondsLeft(startSeconds);
          }}
          className="rounded bg-ink px-4 py-2 text-xs text-white hover:bg-neutral-700"
        >
          Reset
        </button>
        <button onClick={() => setRunning(false)} className="rounded bg-ink px-4 py-2 text-xs text-white hover:bg-neutral-700">
          Stop
        </button>
      </div>
    </div>
  );
}

// Short beep using the browser's built-in sound generator (no audio file needed)
function beep() {
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    osc.frequency.value = 880;
    osc.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.6);
  } catch {
    // some browsers block sound; the "Time's up" message still shows
  }
}
