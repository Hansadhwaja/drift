"use client";

import { usePlayerStore } from "@/stores/player-store";

interface ProgressBarProps {
  color: string;
}

export function ProgressBar({
  color,
}: ProgressBarProps) {
  const currentTime = usePlayerStore(
    (state) => state.currentTime
  );

  const duration = usePlayerStore(
    (state) => state.duration
  );

  const seek = usePlayerStore((state) => state.seek);

  const progress =
    duration > 0
      ? Math.min((currentTime / duration) * 100, 100)
      : 0;

  const formatTime = (seconds: number) => {
    if (!Number.isFinite(seconds)) {
      return "0:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${minutes}:${remainingSeconds
      .toString()
      .padStart(2, "0")}`;
  };

  const handleSeek = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!duration) return;

    const value = Number(event.target.value);

    seek((value / 100) * duration);
  };

  return (
    <div>
      <div className="relative">
        <input
          type="range"
          min={0}
          max={100}
          step={0.1}
          value={progress}
          onChange={handleSeek}
          className="absolute inset-0 z-10 h-1 w-full cursor-pointer opacity-0"
          aria-label="Track progress"
        />

        <div className="relative h-1 overflow-hidden rounded-full bg-white/10">
          <div
            className="absolute inset-y-0 left-0 rounded-full transition-[width]"
            style={{
              width: `${progress}%`,
              backgroundColor: color,
            }}
          />
        </div>
      </div>

      <div className="mt-2 flex justify-between text-[11px] text-muted-foreground">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>
    </div>
  );
}