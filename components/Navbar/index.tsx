import Link from "next/link"
import { Heart, Menu } from "lucide-react"

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link
          href="/"
          className="font-heading text-2xl tracking-tight text-foreground"
        >
          drift<span className="text-primary">.</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Experiences
          </Link>

          <Link
            href="/favorites"
            className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <Heart className="size-4" />
            Favorites
          </Link>
        </nav>

        <button
          type="button"
          className="flex size-10 items-center justify-center rounded-full border border-border bg-card/50 text-muted-foreground backdrop-blur-sm transition-colors hover:text-foreground md:hidden"
          aria-label="Open menu"
        >
          <Menu className="size-5" />
        </button>
      </div>
    </header>
  )
}
