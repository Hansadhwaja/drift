import Link from "next/link"

import { experiences } from "@/config/experiences"
import { ExperienceCard } from "./ExperienceCard"

export function ExperienceGrid() {
  return (
    <section id="experiences" className="mx-auto max-w-7xl px-6 pb-32 lg:px-8">
      <div className="mb-10">
        <p className="text-xs font-medium tracking-[0.25em] text-muted-foreground uppercase">
          Choose your atmosphere
        </p>

        <h2 className="mt-3 font-heading text-4xl tracking-tight sm:text-5xl">
          Where do you want to drift?
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {experiences.map((experience) => (
          <Link
            key={experience.id}
            href={`/experience/${experience.id}`}
            className="block"
          >
            <ExperienceCard experience={experience} />
          </Link>
        ))}
      </div>
    </section>
  )
}
