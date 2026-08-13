"use client";

import { ArrowUpRight } from "lucide-react";
import { Experience } from "@/config/experiences";

interface ExperienceCardProps {
  experience: Experience;
}

export function ExperienceCard({
  experience,
}: ExperienceCardProps) {
  return (
    <article
      className={`
        group relative min-h-[280px]
        overflow-hidden rounded-3xl
        border border-white/8
        bg-gradient-to-br ${experience.gradient}
        p-7
        transition-all duration-500
        hover:-translate-y-1
        hover:border-white/15
      `}
    >
      {/* Ambient glow */}
      <div
        className="absolute -right-16 -top-16 size-40 rounded-full opacity-10 blur-3xl transition-opacity duration-500 group-hover:opacity-25"
        style={{ backgroundColor: experience.color }}
      />

      {/* Icon */}
      <div
        className="relative flex size-12 items-center justify-center rounded-2xl border border-white/10 bg-black/20 text-2xl backdrop-blur-sm"
      >
        {experience.icon}
      </div>

      {/* Content */}
      <div className="relative mt-16">
        <p
          className="mb-2 text-sm font-medium"
          style={{ color: experience.color }}
        >
          {experience.tagline}
        </p>

        <h3 className="font-heading text-3xl tracking-tight text-foreground">
          {experience.name}
        </h3>

        <p className="mt-2 max-w-[220px] text-sm leading-relaxed text-muted-foreground">
          {experience.description}
        </p>
      </div>

      {/* Arrow */}
      <div
        className="absolute bottom-7 right-7 flex size-10 items-center justify-center rounded-full border border-white/10 bg-black/20 text-muted-foreground transition-all duration-300 group-hover:border-white/20 group-hover:text-foreground"
      >
        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
      </div>
    </article>
  );
}