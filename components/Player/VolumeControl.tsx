"use client";

import { Volume2, VolumeX } from "lucide-react";

import { usePlayerStore } from "@/stores/player-store";

export function VolumeControl() {
  const volume = usePlayerStore((state) => state.volume);
  const setVolume = usePlayerStore((state) => state.setVolume);

  const isMuted = volume === 0;

  const toggleMute = () => {
    setVolume(isMuted ? 80 : 0);
  };

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={toggleMute}
        className="text-muted-foreground transition-colors hover:text-foreground"
        aria-label={isMuted ? "Unmute" : "Mute"}
      >
        {isMuted ? (
          <VolumeX className="size-4" />
        ) : (
          <Volume2 className="size-4" />
        )}
      </button>

      <input
        type="range"
        min={0}
        max={100}
        value={volume}
        onChange={(event) =>
          setVolume(Number(event.target.value))
        }
        className="h-1 w-24 cursor-pointer accent-primary"
        aria-label="Volume"
      />
    </div>
  );
}