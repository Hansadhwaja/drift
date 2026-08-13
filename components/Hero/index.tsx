import { ArrowDown } from "lucide-react"

export function Hero() {
  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/3 left-1/2 size-[500px] -translate-x-1/2 rounded-full bg-primary/8 blur-[140px]" />

        <div className="absolute top-20 right-0 size-[300px] rounded-full bg-[#6FA3AC]/5 blur-[120px]" />

        <div className="absolute bottom-0 left-0 size-[300px] rounded-full bg-[#8E9BE8]/5 blur-[120px]" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 pt-40 pb-24 lg:px-8">
        <div className="max-w-4xl">
          <p className="mb-6 text-xs font-medium tracking-[0.35em] text-primary uppercase">
            Your atmosphere
          </p>

          <h1 className="font-heading text-[clamp(4rem,10vw,9rem)] leading-[0.85] tracking-[-0.05em] text-foreground">
            Drift<span className="text-primary">.</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Music, ambience, and atmosphere for whatever you&apos;re doing.
          </p>

          <div className="mt-10 flex items-center gap-4">
            <a
              href="#experiences"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02]"
            >
              Find your atmosphere
              <ArrowDown className="size-4" />
            </a>
          </div>
        </div>

        <div className="mt-24 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="size-1.5 rounded-full bg-primary" />
          <span>Press play. Let go.</span>
        </div>
      </div>
    </section>
  )
}
