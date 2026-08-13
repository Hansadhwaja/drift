"use client"

import { Pause, Play, SkipBack, SkipForward } from "lucide-react"

import { usePlayerStore } from "@/stores/player-store"

interface PlayerControlsProps {
  color: string
}

export function PlayerControls({ color }: PlayerControlsProps) {
  const isPlaying = usePlayerStore((state) => state.isPlaying)
  const togglePlay = usePlayerStore((state) => state.togglePlay)
  const next = usePlayerStore((state) => state.next)
  const previous = usePlayerStore((state) => state.previous)

  return (
    <div className="flex items-center justify-center gap-8">
      <button
        type="button"
        onClick={previous}
        className="text-muted-foreground transition-colors hover:text-foreground"
        aria-label="Previous track"
      >
        <SkipBack className="size-5 fill-current" />
      </button>

      <button
        type="button"
        onClick={togglePlay}
        className="flex size-16 items-center justify-center rounded-full text-black transition-transform hover:scale-105"
        style={{ backgroundColor: color }}
        aria-label={isPlaying ? "Pause" : "Play"}
      >
        {isPlaying ? (
          <Pause className="size-6 fill-current" />
        ) : (
          <Play className="ml-1 size-6 fill-current" />
        )}
      </button>

      <button
        type="button"
        onClick={next}
        className="text-muted-foreground transition-colors hover:text-foreground"
        aria-label="Next track"
      >
        <SkipForward className="size-5 fill-current" />
      </button>
    </div>
  )
}
