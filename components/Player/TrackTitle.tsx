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
    const container = containerRef.current
    const text = textRef.current

    if (!container || !text) return

    const checkOverflow = () => {
      setIsOverflowing(text.scrollWidth > container.clientWidth)
    }

    checkOverflow()

    const observer = new ResizeObserver(checkOverflow)

    observer.observe(container)
    observer.observe(text)

    return () => observer.disconnect()
  }, [title])

  return (
    <div
      ref={containerRef}
      className="relative mx-auto mt-3 w-full max-w-[calc(100vw-2rem)] overflow-hidden sm:mt-4 sm:max-w-lg"
    >
      <div
        ref={textRef}
        className={cn(
          "w-max font-heading leading-tight font-medium tracking-tight whitespace-nowrap text-foreground",
          "text-2xl sm:text-3xl md:text-4xl",
          isOverflowing && "animate-marquee"
        )}
      >
        {isOverflowing ? (
          <>
            <span className="mr-6 sm:mr-8">{title}</span>
            <span aria-hidden="true">{title}</span>
          </>
        ) : (
          title
        )}
      </div>
    </div>
  )
}
