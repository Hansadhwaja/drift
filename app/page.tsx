import { ExperienceGrid } from "@/components/Experiences/ExperienceGrid"
import { Hero } from "@/components/Hero"
import { Navbar } from "@/components/Navbar"

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Navbar />

      <Hero />

      <ExperienceGrid />
    </main>
  )
}
