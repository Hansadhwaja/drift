import Link from "next/link"
import { ArrowLeft, Heart, MoreHorizontal } from "lucide-react"

import type { Experience } from "@/config/experiences"

interface ExperienceHeaderProps {
  experience: Experience
}

export function ExperienceHeader({ experience }: ExperienceHeaderProps) {
  return (
    <header className="flex items-center justify-between">
      <Link
        href="/"
        className="group flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
        <span>Back</span>
      </Link>

      <div className="font-heading text-xl tracking-tight">
        drift<span className="text-primary">.</span>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted-foreground backdrop-blur-sm transition-all hover:bg-white/10 hover:text-foreground"
          aria-label="Favorite"
        >
          <Heart className="size-4" />
        </button>

        <button
          type="button"
          className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted-foreground backdrop-blur-sm transition-all hover:bg-white/10 hover:text-foreground"
          aria-label="More options"
        >
          <MoreHorizontal className="size-4" />
        </button>
      </div>
    </header>
  )
}
