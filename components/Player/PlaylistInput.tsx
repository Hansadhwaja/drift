
"use client"

import { useState, type FormEvent } from "react"
import { Link2 } from "lucide-react"

import type { Experience } from "@/config/experiences"
import { extractPlaylistId } from "@/lib/youtube/extract-playlist-id"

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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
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
        <div className="flex h-11 min-w-0 flex-1 items-center gap-2.5 rounded-xl border border-white/10 bg-black/20 px-3 transition-colors focus-within:border-white/25">
          <Link2 className="size-4 shrink-0 text-muted-foreground" />

          <input
            id={`playlist-${experience.id}`}
            value={value}
            onChange={(event) => {
              setValue(event.target.value)
              setError("")
            }}
            placeholder="Paste playlist URL or ID"
            className="h-full min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground/50"
          />
        </div>

        <button
          type="submit"
          disabled={!value.trim() || value.trim() === activePlaylistId}
          className="h-11 shrink-0 rounded-xl px-5 text-sm font-medium text-black transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          style={{ backgroundColor: experience.color }}
        >
          Apply playlist
        </button>
      </div>

      {error && <p className="text-xs text-red-400">{error}</p>}
    </form>
  )
}
