import { create } from "zustand"

import type { PlayerController, PlayerState } from "@/types/player"

export const usePlayerStore = create<PlayerState>((set, get) => ({
  experienceId: null,

  currentTrack: null,
  currentIndex: 0,
  playlistLength: 0,

  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 80,

  controller: null,

  setExperience: (experienceId) =>
    set({
      experienceId,
      currentTrack: null,
      currentIndex: 0,
      playlistLength: 0,
      currentTime: 0,
      duration: 0,
      isPlaying: false,
    }),

  setPlayerController: (controller: PlayerController | null) =>
    set({
      controller,
    }),

  setCurrentTrack: (currentTrack) =>
    set({
      currentTrack,
    }),

  setCurrentIndex: (currentIndex) =>
    set({
      currentIndex,
    }),

  setPlaylistLength: (playlistLength) =>
    set({
      playlistLength,
    }),
  setIsPlaying: (isPlaying) =>
    set({
      isPlaying,
    }),

  /*
   * YouTube controls
   */

  play: () => {
    get().controller?.play()
  },

  pause: () => {
    get().controller?.pause()
  },

  togglePlay: () => {
    const { controller, isPlaying } = get()

    if (!controller) return

    if (isPlaying) {
      controller.pause()
    } else {
      controller.play()
    }
  },

  next: () => {
    get().controller?.next()
  },

  previous: () => {
    get().controller?.previous()
  },

  seek: (time) => {
    get().controller?.seekTo(Math.max(0, time))
  },

  /*
   * State synchronization
   */

  setCurrentTime: (currentTime) =>
    set({
      currentTime,
    }),

  setDuration: (duration) =>
    set({
      duration,
    }),

  setVolume: (volume) =>
    set({
      volume: Math.min(100, Math.max(0, volume)),
    }),
}))
