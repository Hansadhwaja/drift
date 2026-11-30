"use client"

import Image from "next/image"
import { Heart, Pause, Play, SkipBack, SkipForward } from "lucide-react"

import type { Experience } from "@/config/experiences"
import { usePlayerStore } from "@/stores/player-store"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"

import { ProgressBar } from "./ProgressBar"
import { VolumeControl } from "./VolumeControl"
import { YouTubePlayer } from "./YoutubePlayer"
import { TrackTitle } from "./TrackTitle"
import { PlaylistSettings } from "./PlaylistSettings"

interface PlayerProps {
  experience: Experience
}

export function Player({ experience }: PlayerProps) {
  const currentTrack = usePlayerStore((state) => state.currentTrack)
  const isPlaying = usePlayerStore((state) => state.isPlaying)

  const togglePlay = usePlayerStore((state) => state.togglePlay)
  const previous = usePlayerStore((state) => state.previous)
  const next = usePlayerStore((state) => state.next)

  const customPlaylistId = usePlayerStore(
    (state) => state.customPlaylistIds[experience.id]
  )

  const activePlaylistId = customPlaylistId ?? experience.playlistId

  return (
    <div className="relative mx-auto w-full max-w-xl">
      <YouTubePlayer playlistId={activePlaylistId} />

      {/* Track information */}
      <div className="text-center">
        <p
          className="text-[10px] font-medium tracking-[0.35em] uppercase"
          style={{ color: experience.color }}
        >
          {experience.name} FM
        </p>

        <TrackTitle title={currentTrack?.title ?? "Choose your atmosphere"} />

        <p className="mt-3 text-sm text-muted-foreground">
          {currentTrack?.artist ?? experience.description}
        </p>
      </div>

      {/* Artwork */}
      <div className="mt-10 flex justify-center">
        <div
          className={cn(
            "relative size-20 overflow-hidden rounded-full",
            "bg-muted shadow-lg",
            "transition-transform duration-700",
            isPlaying && "scale-105"
          )}
        >
          {currentTrack?.thumbnail ? (
            <Image
              src={currentTrack.thumbnail}
              alt={currentTrack.title}
              fill
              sizes="80px"
              className="object-cover"
            />
          ) : (
            <div
              className="flex size-full items-center justify-center"
              style={{
                background: `linear-gradient(135deg, ${experience.color}40, transparent)`,
              }}
            >
              <span className="text-xl opacity-50">{experience.icon}</span>
            </div>
          )}

          {/* Record center */}
          <div
            className={cn(
              "absolute top-1/2 left-1/2 z-10",
              "size-2 -translate-x-1/2 -translate-y-1/2",
              "rounded-full bg-background/80",
              "ring-1 ring-background/50"
            )}
          />
        </div>
      </div>

      {/* Progress */}
      <div className="mt-8">
        <ProgressBar color={experience.color} />
      </div>

      {/* Main controls */}
      <div className="mt-8 flex items-center justify-center gap-7">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={previous}
          aria-label="Previous track"
          className="size-10 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground active:scale-95"
        >
          <SkipBack className="size-4" />
        </Button>

        <Button
          type="button"
          variant="default"
          size="icon"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause" : "Play"}
          className="size-14 rounded-full text-background shadow-lg transition-transform hover:scale-105 active:scale-95"
          style={{ backgroundColor: experience.color }}
        >
          {isPlaying ? (
            <Pause className="size-5 fill-current" />
          ) : (
            <Play className="ml-0.5 size-5 fill-current" />
          )}
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={next}
          aria-label="Next track"
          className="size-10 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground active:scale-95"
        >
          <SkipForward className="size-4" />
        </Button>
      </div>

      {/* Secondary controls */}
      <div
        className={cn(
          "mt-8 flex items-center justify-between",
          "border-t border-border/50 pt-5"
        )}
      >
        <VolumeControl />
      </div>

      {/* Playlist customization */}
 
    </div>
  )
}
