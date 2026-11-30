"use client"

import Image from "next/image"
import { Pause, Play, SkipBack, SkipForward } from "lucide-react"

import type { Experience } from "@/config/experiences"
import { usePlayerStore } from "@/stores/player-store"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"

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

  const customPlaylistId = usePlayerStore(
    (state) => state.customPlaylistIds[experience.id]
  )

  const activePlaylistId = customPlaylistId ?? experience.playlistId

  return (
    <div className="relative mx-auto w-full max-w-xl px-4 sm:px-6">
      <YouTubePlayer playlistId={activePlaylistId} />

      {/* Track information */}
      <div className="text-center">
        <p
          className="text-[9px] font-medium tracking-[0.3em] uppercase sm:text-[10px] sm:tracking-[0.35em]"
          style={{ color: experience.color }}
        >
          {experience.name} FM
        </p>

        <div className="mt-2 min-w-0">
          <TrackTitle title={currentTrack?.title ?? "Choose your atmosphere"} />
        </div>

        <p className="mx-auto mt-2 max-w-sm text-xs text-muted-foreground sm:mt-3 sm:text-sm">
          {currentTrack?.artist ?? experience.description}
        </p>
      </div>

      {/* Artwork */}
      <div className="mt-7 flex justify-center sm:mt-10">
        <div
          className={cn(
            "relative size-20 overflow-hidden rounded-full",
            "bg-muted shadow-lg sm:size-24 md:size-28",
            "transition-transform duration-700",
            isPlaying && "scale-105"
          )}
        >
          {currentTrack?.thumbnail ? (
            <Image
              src={currentTrack.thumbnail}
              alt={currentTrack.title}
              fill
              sizes="(max-width: 640px) 80px, (max-width: 768px) 96px, 112px"
              className="object-cover"
            />
          ) : (
            <div
              className="flex size-full items-center justify-center"
              style={{
                background: `linear-gradient(135deg, ${experience.color}40, transparent)`,
              }}
            >
              <span className="text-xl opacity-50 sm:text-2xl">
                {experience.icon}
              </span>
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
      <div className="mt-7 sm:mt-8">
        <ProgressBar color={experience.color} />
      </div>

      {/* Main controls */}
      <div className="mt-6 flex items-center justify-center gap-6 sm:mt-8 sm:gap-7">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={previous}
          aria-label="Previous track"
          className="size-10 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground active:scale-95 sm:size-11"
        >
          <SkipBack className="size-4 sm:size-[18px]" />
        </Button>

        <Button
          type="button"
          variant="default"
          size="icon"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause" : "Play"}
          className="size-14 rounded-full text-background shadow-lg transition-transform hover:scale-105 active:scale-95 sm:size-16"
          style={{ backgroundColor: experience.color }}
        >
          {isPlaying ? (
            <Pause className="size-5 fill-current sm:size-6" />
          ) : (
            <Play className="ml-0.5 size-5 fill-current sm:size-6" />
          )}
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={next}
          aria-label="Next track"
          className="size-10 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground active:scale-95 sm:size-11"
        >
          <SkipForward className="size-4 sm:size-[18px]" />
        </Button>
      </div>

      {/* Secondary controls */}
      <div
        className={cn(
          "mt-6 flex items-center justify-center sm:mt-8",
          "border-t border-border/50 pt-4 sm:pt-5"
        )}
      >
        <VolumeControl />
      </div>
    </div>
  )
}
