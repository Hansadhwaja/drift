import { WifiOff } from "lucide-react"

import { RetryButton } from "@/components/PWA/RetryButton"

export default function OfflinePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-6 text-center">
      <div className="flex size-16 items-center justify-center rounded-2xl border border-border bg-card">
        <WifiOff className="size-7 text-primary" />
      </div>

      <div className="space-y-2">
        <h1 className="font-heading text-3xl">You&apos;re offline</h1>

        <p className="max-w-sm text-sm text-muted-foreground">
          Drift Tune needs an internet connection to load your music. Please
          reconnect and try again.
        </p>
      </div>

      <RetryButton />
    </main>
  )
}
