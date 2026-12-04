"use client"

export function RetryButton() {
  return (
    <button
      onClick={() => window.location.reload()}
      className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
    >
      Try again
    </button>
  )
}
