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
    <main className="relative min-h-screen overflow-hidden">
      <ExperienceAtmosphere experience={experience} />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-5 lg:px-8">
        <ExperienceHeader experience={experience} />

        <div className="flex flex-1 items-center justify-center">
          <div
            className={[
              "grid w-full items-center gap-12",
              showFocusTimer
                ? "max-w-5xl lg:grid-cols-[1fr_280px]"
                : "max-w-xl",
            ].join(" ")}
          >
            {/* Player */}
            <div className="flex justify-center">
              <Player experience={experience} />
            </div>

            {/* Focus tool */}
            {showFocusTimer && (
              <div className="flex justify-center lg:justify-end">
                <FocusTimer color={experience.color} />
              </div>
            )}
          </div>
        </div>
      </div>
      <PlaylistSettings experience={experience} />
    </main>
  )
}
