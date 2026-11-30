"use client"

import { useState } from "react"
import { Link2 } from "lucide-react"

import type { Experience } from "@/config/experiences"
import { extractPlaylistId } from "@/lib/youtube/extract-playlist-id"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface PlaylistInputProps {
  experience: Experience
  activePlaylistId: string
  onApply: (playlistId: string) => void
}

export function PlaylistInput({
  experience,
  activePlaylistId,
  onApply,
}: PlaylistInputProps) {
  const [value, setValue] = useState(activePlaylistId)
  const [error, setError] = useState("")

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const playlistId = extractPlaylistId(value)

    if (!playlistId) {
      setError("Please enter a valid YouTube playlist URL or ID.")
      return
    }

    onApply(playlistId)
    setError("")
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2.5">
      <label
        htmlFor={`playlist-${experience.id}`}
        className="text-xs font-medium text-muted-foreground"
      >
        YouTube playlist URL or ID
      </label>

      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative min-w-0 flex-1">
          <Link2 className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            id={`playlist-${experience.id}`}
            value={value}
            onChange={(event) => {
              setValue(event.target.value)
              setError("")
            }}
            placeholder="Paste playlist URL or ID"
            className="h-11 rounded-xl border-white/10 bg-black/20 pl-9 text-sm focus-visible:border-white/25 focus-visible:ring-0"
          />
        </div>

        <Button
          type="submit"
          disabled={!value.trim() || value.trim() === activePlaylistId}
          className="h-11 w-full shrink-0 rounded-xl text-sm font-medium text-black hover:opacity-90 disabled:opacity-40 sm:w-auto"
          style={{ backgroundColor: experience.color }}
        >
          Apply playlist
        </Button>
      </div>

      {error && (
        <p role="alert" className="text-xs text-red-400">
          {error}
        </p>
      )}
    </form>
  )
}
