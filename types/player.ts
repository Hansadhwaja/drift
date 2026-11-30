export type PlayerTrack = {
  id: string
  title: string
  artist?: string
  thumbnail?: string
}

export type PlayerState = {
  experienceId: string | null

  currentTrack: PlayerTrack | null
  currentIndex: number
  playlistLength: number

  isPlaying: boolean
  currentTime: number
  duration: number
  volume: number
  controller: PlayerController | null

  // Custom playlist preferences
  customPlaylistIds: Record<string, string>

  setPlayerController: (controller: PlayerController | null) => void
  setExperience: (experienceId: string) => void

  setCustomPlaylist: (experienceId: string, playlistId: string) => void
  resetCustomPlaylist: (experienceId: string) => void

  setCurrentTrack: (track: PlayerTrack | null) => void
  setCurrentIndex: (index: number) => void
  setPlaylistLength: (length: number) => void
  setIsPlaying: (v: boolean) => void

  play: () => void
  pause: () => void
  togglePlay: () => void

  next: () => void
  previous: () => void

  seek: (time: number) => void
  setCurrentTime: (time: number) => void
  setDuration: (duration: number) => void

  setVolume: (volume: number) => void
}

export interface PlayerController {
  play: () => void
  pause: () => void
  next: () => void
  previous: () => void
  seekTo: (time: number) => void
}
