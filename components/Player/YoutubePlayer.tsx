"use client"

import { useEffect, useRef } from "react"
import YouTube, { type YouTubeProps } from "react-youtube"

import { usePlayerStore } from "@/stores/player-store"

interface YouTubePlayerProps {
  playlistId: string
}

type YouTubePlayerInstance = Parameters<
  NonNullable<YouTubeProps["onReady"]>
>[0]["target"]

function getRandomIndex(max = 20) {
  return Math.floor(Math.random() * max)
}

export function YouTubePlayer({ playlistId }: YouTubePlayerProps) {
  const playerRef = useRef<YouTubePlayerInstance | null>(null)
  const loadedPlaylistIdRef = useRef<string | null>(null)

  const volume = usePlayerStore((state) => state.volume)

  const setCurrentTime = usePlayerStore((state) => state.setCurrentTime)
  const setDuration = usePlayerStore((state) => state.setDuration)
  const setCurrentTrack = usePlayerStore((state) => state.setCurrentTrack)
  const setCurrentIndex = usePlayerStore((state) => state.setCurrentIndex)
  const setPlaylistLength = usePlayerStore((state) => state.setPlaylistLength)
  const setPlayerController = usePlayerStore(
    (state) => state.setPlayerController
  )
  const setIsPlaying = usePlayerStore((state) => state.setIsPlaying)

  /*
   * Sync YouTube metadata → Zustand.
   */
  const syncMetadata = (player: YouTubePlayerInstance) => {
    const playlist = player.getPlaylist() ?? []

    if (!playlist.length) return

    const videoData = player.getVideoData()

    if (!videoData.video_id) return

    const index = player.getPlaylistIndex()

    setCurrentTrack({
      id: videoData.video_id,
      title: videoData.title,
      thumbnail: `https://i.ytimg.com/vi/${videoData.video_id}/hqdefault.jpg`,
    })

    if (typeof index === "number" && index >= 0) {
      setCurrentIndex(index)
    }

    setPlaylistLength(playlist.length)

    const duration = player.getDuration()

    if (duration > 0) {
      setDuration(duration)
    }
  }

  /*
   * Load playlist with a random starting index.
   */
  const loadRandomPlaylist = (player: YouTubePlayerInstance, id: string) => {
    player.loadPlaylist({
      list: id,
      listType: "playlist",
      index: getRandomIndex(),
    })
  }

  /*
   * Register YouTube as the player controller.
   */
  const registerController = (player: YouTubePlayerInstance) => {
    setPlayerController({
      play: () => player.playVideo(),
      pause: () => player.pauseVideo(),
      next: () => player.nextVideo(),
      previous: () => player.previousVideo(),
      seekTo: (time: number) => player.seekTo(time, true),
    })
  }

  /*
   * Load playlist when its ID changes.
   */
  useEffect(() => {
    const player = playerRef.current

    if (!player || loadedPlaylistIdRef.current === playlistId) {
      return
    }

    loadedPlaylistIdRef.current = playlistId

    loadRandomPlaylist(player, playlistId)

    setIsPlaying(false)
    setCurrentTime(0)
    setDuration(0)
    setCurrentTrack(null)
    setCurrentIndex(0)
    setPlaylistLength(0)
  }, [
    playlistId,
    setIsPlaying,
    setCurrentTime,
    setDuration,
    setCurrentTrack,
    setCurrentIndex,
    setPlaylistLength,
  ])

  /*
   * Cleanup controller when YouTube player
   * is removed.
   */
  useEffect(() => {
    return () => {
      setPlayerController(null)
    }
  }, [setPlayerController])

  /*
   * Volume synchronization.
   */
  useEffect(() => {
    const player = playerRef.current

    if (!player) return

    player.setVolume(volume)
  }, [volume])

  /*
   * Keep currentTime synchronized with YouTube.
   */
  useEffect(() => {
    const interval = setInterval(() => {
      const player = playerRef.current

      if (!player) return

      const time = player.getCurrentTime()

      if (Number.isFinite(time)) {
        setCurrentTime(time)
      }
    }, 500)

    return () => clearInterval(interval)
  }, [setCurrentTime])

  const options: YouTubeProps["opts"] = {
    height: "1",
    width: "1",
    playerVars: {
      autoplay: 0,
      controls: 0,
      disablekb: 1,
      fs: 0,
      modestbranding: 1,
      playsinline: 1,
      rel: 0,
      listType: "playlist",
      list: playlistId,
    },
  }

  return (
    <div className="pointer-events-none fixed right-0 bottom-0 z-[-1] h-px w-px overflow-hidden opacity-0">
      <YouTube
        opts={options}
        onReady={(event) => {
          const player = event.target

          playerRef.current = player
          loadedPlaylistIdRef.current = playlistId

          player.setVolume(volume)

          registerController(player)
          loadRandomPlaylist(player, playlistId)
        }}
        onStateChange={(event) => {
          const player = event.target

          switch (event.data) {
            case 1:
              // PLAYING
              syncMetadata(player)
              setIsPlaying(true)
              break

            case 2:
              // PAUSED
              setIsPlaying(false)
              break

            case 3:
              // BUFFERING
              break

            case 0:
              // ENDED
              syncMetadata(player)
              setIsPlaying(false)
              break
          }
        }}
        onError={(event) => {
          console.error("YouTube error:", event.data)
        }}
      />
    </div>
  )
}
