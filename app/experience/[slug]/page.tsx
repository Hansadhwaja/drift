import { notFound } from "next/navigation"

import { experiences } from "@/config/experiences"
import { ExperiencePage } from "@/components/Experiences/ExperiencePage"

interface Props {
  params: Promise<{
    slug: string
  }>
}

export default async function Page({ params }: Props) {
  const { slug } = await params

  const experience = experiences.find((experience) => experience.id === slug)

  if (!experience) {
    notFound()
  }

  return <ExperiencePage experience={experience} />
}
