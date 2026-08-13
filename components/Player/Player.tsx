"use client"

import Image from "next/image"
import { Heart, Pause, Play, SkipBack, SkipForward } from "lucide-react"

import type { Experience } from "@/config/experiences"
import { usePlayerStore } from "@/stores/player-store"
import { cn } from "@/lib/utils"

import { ProgressBar } from "./ProgressBar"
import { VolumeControl } from "./VolumeControl"
import { YouTubePlayer } from "./YoutubePlayer"
import { TrackTitle } from "./TrackTitle"

interface PlayerProps {
  experience: Experience
}

export function Player({ experience }: PlayerProps) {
  const currentTrack = usePlayerStore((state) => state.currentTrack)

  const isPlaying = usePlayerStore((state) => state.isPlaying)

  const togglePlay = usePlayerStore((state) => state.togglePlay)

  const previous = usePlayerStore((state) => state.previous)

  const next = usePlayerStore((state) => state.next)

  return (
    <div className="w-full max-w-xl">
      {/* Invisible YouTube source */}
      <YouTubePlayer playlistId={experience.playlistId} />

      {/* Track information */}
      <div className="text-center">
        <p
          className="text-[10px] font-medium tracking-[0.35em] uppercase"
          style={{
            color: experience.color,
          }}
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
              className="object-fill"
            />
          ) : (
            <div
              className="flex size-full items-center justify-center"
              style={{
                background: `linear-gradient(
                  135deg,
                  ${experience.color}40,
                  transparent
                )`,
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
        {/* Previous */}
        <button
          type="button"
          onClick={previous}
          aria-label="Previous track"
          className={cn(
            "flex size-10 items-center justify-center",
            "rounded-full text-muted-foreground",
            "transition-all",
            "hover:bg-muted hover:text-foreground",
            "active:scale-95"
          )}
        >
          <SkipBack className="size-4" />
        </button>

        {/* Play / Pause */}
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause" : "Play"}
          className={cn(
            "flex size-14 items-center justify-center",
            "rounded-full text-background shadow-lg",
            "transition-all",
            "hover:scale-105",
            "active:scale-95"
          )}
          style={{
            backgroundColor: experience.color,
          }}
        >
          {isPlaying ? (
            <Pause className="size-5 fill-current" />
          ) : (
            <Play className="ml-0.5 size-5 fill-current" />
          )}
        </button>

        {/* Next */}
        <button
          type="button"
          onClick={next}
          aria-label="Next track"
          className={cn(
            "flex size-10 items-center justify-center",
            "rounded-full text-muted-foreground",
            "transition-all",
            "hover:bg-muted hover:text-foreground",
            "active:scale-95"
          )}
        >
          <SkipForward className="size-4" />
        </button>
      </div>

      {/* Secondary controls */}
      <div
        className={cn(
          "mt-8 flex items-center justify-between",
          "border-t border-border/50 pt-5"
        )}
      >
        <VolumeControl />

        <button
          type="button"
          aria-label="Save track"
          className={cn(
            "group flex items-center gap-2",
            "text-xs text-muted-foreground",
            "transition-colors hover:text-foreground"
          )}
        >
          <Heart
            className={cn(
              "size-4 transition-transform",
              "group-hover:scale-110"
            )}
          />

          <span>Save</span>
        </button>
      </div>
    </div>
  )
}
