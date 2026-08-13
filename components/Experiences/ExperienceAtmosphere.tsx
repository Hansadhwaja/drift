"use client"

import { useEffect, useState } from "react"

import type { Experience } from "@/config/experiences"

interface ExperienceAtmosphereProps {
  experience: Experience
}

export function ExperienceAtmosphere({
  experience,
}: ExperienceAtmosphereProps) {
  const [particles, setParticles] = useState<
    Array<{
      left: number
      top: number
      size: number
      delay: number
      duration: number
    }>
  >([])

  useEffect(() => {
    setParticles(
      Array.from({ length: 18 }, (_, index) => ({
        left: (index * 37) % 100,
        top: (index * 61) % 100,
        size: 2 + ((index * 3) % 4),
        delay: (index * 0.7) % 5,
        duration: 5 + ((index * 2) % 5),
      }))
    )
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base gradient */}
      <div
        className="absolute inset-0 transition-colors duration-1000"
        style={{
          background: `
            radial-gradient(
              circle at 50% 40%,
              ${experience.color}14 0%,
              transparent 45%
            ),
            #0B0D10
          `,
        }}
      />

      {/* Large ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 size-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.08] blur-[150px]"
        style={{
          backgroundColor: experience.color,
        }}
      />

      {/* Moving glow */}
      <div
        className="absolute top-20 -left-40 size-[350px] animate-pulse rounded-full opacity-[0.06] blur-[120px]"
        style={{
          backgroundColor: experience.color,
        }}
      />

      {/* Particles */}
      {particles.map((particle, index) => (
        <span
          key={index}
          className="animate-drift-particle absolute rounded-full opacity-20"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            width: particle.size,
            height: particle.size,
            backgroundColor: experience.color,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
          }}
        />
      ))}

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(11,13,16,0.75)_100%)]" />
    </div>
  )
}
