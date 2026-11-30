"use client"

import { useEffect } from "react"

import type { Experience } from "@/config/experiences"
import { usePlayerStore } from "@/stores/player-store"

import { ExperienceAtmosphere } from "./ExperienceAtmosphere"
import { ExperienceHeader } from "./ExperienceHeader"
import { FocusTimer } from "../Widget/FocusTimer"
import { Player } from "../Player/Player"
import { PlaylistSettings } from "../Player/PlaylistSettings"

interface ExperiencePageProps {
  experience: Experience
}

export function ExperiencePage({ experience }: ExperiencePageProps) {
  const showFocusTimer = experience.id === "focus" || experience.id === "study"

  const setExperience = usePlayerStore((state) => state.setExperience)

  useEffect(() => {
    setExperience(experience.id)
  }, [experience.id, setExperience])

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden">
      <ExperienceAtmosphere experience={experience} />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
        <ExperienceHeader experience={experience} />

        <div className="flex flex-1 items-center justify-center py-8 sm:py-10 lg:py-6">
          <div
            className={[
              "grid w-full items-center justify-items-center gap-10 sm:gap-12",
              showFocusTimer
                ? "max-w-5xl lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-12"
                : "max-w-xl",
            ].join(" ")}
          >
            {/* Player */}
            <div className="w-full min-w-0">
              <Player experience={experience} />
            </div>

            {/* Focus Timer */}
            {showFocusTimer && (
              <div className="flex w-full justify-center ite lg:justify-end">
                <FocusTimer color={experience.color} />
              </div>
            )}
          </div>
        </div>
        {/* Playlist customization */}
        <PlaylistSettings experience={experience} />
      </div>
    </main>
  )
}
