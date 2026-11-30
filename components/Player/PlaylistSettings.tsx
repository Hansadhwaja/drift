"use client"

import { Check, Music2, RotateCcw } from "lucide-react"

import type { Experience } from "@/config/experiences"
import { usePlayerStore } from "@/stores/player-store"

import { PlaylistInput } from "./PlaylistInput"

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface PlaylistSettingsProps {
  experience: Experience
}

export function PlaylistSettings({ experience }: PlaylistSettingsProps) {
  const customPlaylistId = usePlayerStore(
    (state) => state.customPlaylistIds[experience.id]
  )

  const setCustomPlaylist = usePlayerStore((state) => state.setCustomPlaylist)

  const resetCustomPlaylist = usePlayerStore(
    (state) => state.resetCustomPlaylist
  )

  const activePlaylistId = customPlaylistId ?? experience.playlistId
  const hasCustomPlaylist = Boolean(customPlaylistId)

  const handleApply = (playlistId: string) => {
    if (playlistId === experience.playlistId) {
      resetCustomPlaylist(experience.id)
      return
    }

    setCustomPlaylist(experience.id, playlistId)
  }

  const handleReset = () => {
    resetCustomPlaylist(experience.id)
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          size="icon"
          variant="outline"
          aria-label="Playlist settings"
          className="absolute right-2 bottom-2 z-30 size-10 rounded-full border-white/10 bg-background/80 shadow-xl backdrop-blur-xl transition-transform hover:scale-105 hover:bg-white/10 active:scale-95 sm:right-4 sm:bottom-4 sm:size-11"
        >
          <Music2 className="size-4" />

          {hasCustomPlaylist && (
            <span
              className="absolute top-1 right-1 size-2 rounded-full ring-2 ring-background"
              style={{ backgroundColor: experience.color }}
            />
          )}
        </Button>
      </PopoverTrigger>

      <PopoverContent
        align="end"
        side="top"
        sideOffset={10}
        className="w-[calc(100vw-2rem)] max-w-sm border-white/10 bg-[#111318]/95 p-4 shadow-2xl backdrop-blur-2xl sm:p-5"
      >
        {/* Header */}
        <div className="mb-5 flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/5">
              <Music2 className="size-4 text-muted-foreground" />
            </div>

            <div className="min-w-0">
              <h3 className="text-sm font-medium">Playlist settings</h3>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Customize {experience.name} FM
              </p>
            </div>
          </div>

          <Badge
            variant="outline"
            className="shrink-0 border-0 text-[10px]"
            style={{
              color: experience.color,
              backgroundColor: `${experience.color}15`,
            }}
          >
            {hasCustomPlaylist ? "Custom" : "Default"}
          </Badge>
        </div>

        {/* Playlist input */}
        <PlaylistInput
          key={`${experience.id}-${activePlaylistId}`}
          experience={experience}
          activePlaylistId={activePlaylistId}
          onApply={handleApply}
        />

        {/* Footer */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Check className="size-3.5 shrink-0 text-emerald-400" />
            <span>
              {hasCustomPlaylist
                ? "Custom playlist active"
                : "Default playlist active"}
            </span>
          </div>

          {hasCustomPlaylist && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleReset}
              className="h-8 gap-1.5 px-2 text-xs text-muted-foreground"
            >
              <RotateCcw className="size-3" />
              Reset
            </Button>
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}
