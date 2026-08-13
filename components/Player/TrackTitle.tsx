"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

interface TrackTitleProps {
  title: string
}

export function TrackTitle({ title }: TrackTitleProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  const [isOverflowing, setIsOverflowing] = useState(false)

  useEffect(() => {
    const checkOverflow = () => {
      const container = containerRef.current
      const text = textRef.current

      if (!container || !text) return

      setIsOverflowing(text.scrollWidth > container.clientWidth)
    }

    checkOverflow()

    const observer = new ResizeObserver(checkOverflow)

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [title])

  return (
    <div
      ref={containerRef}
      className="relative mx-auto mt-4 w-full max-w-lg overflow-hidden"
    >
      <div
        ref={textRef}
        className={cn(
          "w-max font-heading text-3xl leading-tight tracking-tight whitespace-nowrap text-foreground sm:text-4xl",
          isOverflowing && "animate-marquee"
        )}
      >
        {isOverflowing ? (
          <>
            <span className="mr-16">{title}</span>
            <span aria-hidden="true">{title}</span>
          </>
        ) : (
          title
        )}
      </div>
    </div>
  )
}
