"use client";

import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

interface FocusTimerProps {
  color: string;
}

const PRESETS = [25, 45, 60, 90];

export function FocusTimer({ color }: FocusTimerProps) {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSeconds((currentSeconds) => {
        if (currentSeconds > 0) {
          return currentSeconds - 1;
        }

        if (minutes > 0) {
          setMinutes((currentMinutes) => currentMinutes - 1);
          return 59;
        }

        setIsRunning(false);
        return 0;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, minutes]);

  const selectPreset = (value: number) => {
    setIsRunning(false);
    setMinutes(value);
    setSeconds(0);
  };

  const reset = () => {
    setIsRunning(false);
    setMinutes(25);
    setSeconds(0);
  };

  return (
    <div className="rounded-3xl border border-white/8 bg-white/[0.03] p-6 backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Focus timer
          </p>

          <p className="mt-1 text-sm text-muted-foreground">
            Stay in the zone.
          </p>
        </div>

        <button
          type="button"
          onClick={reset}
          className="text-muted-foreground transition-colors hover:text-foreground"
          aria-label="Reset timer"
        >
          <RotateCcw className="size-4" />
        </button>
      </div>

      <div className="mt-8 text-center">
        <div
          className="font-heading text-5xl tracking-tight"
          style={{ color }}
        >
          {String(minutes).padStart(2, "0")}:
          {String(seconds).padStart(2, "0")}
        </div>
      </div>

      <div className="mt-6 flex justify-center gap-2">
        {PRESETS.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => selectPreset(preset)}
            className={`
              rounded-full px-3 py-1.5 text-xs
              transition-colors
              ${
                minutes === preset && !isRunning
                  ? "bg-white/10 text-foreground"
                  : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
              }
            `}
          >
            {preset}m
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setIsRunning((value) => !value)}
        className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-full text-sm font-medium text-black transition-transform hover:scale-[1.01]"
        style={{ backgroundColor: color }}
      >
        {isRunning ? (
          <>
            <Pause className="size-4 fill-current" />
            Pause
          </>
        ) : (
          <>
            <Play className="size-4 fill-current" />
            Start focus
          </>
        )}
      </button>
    </div>
  );
}