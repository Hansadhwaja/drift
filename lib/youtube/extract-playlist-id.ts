export function extractPlaylistId(value: string): string | null {
  const input = value.trim()

  if (!input) return null

  // Allow users to paste the playlist ID directly.
  if (/^[a-zA-Z0-9_-]+$/.test(input)) {
    return input
  }

  try {
    const url = new URL(input)

    const hostname = url.hostname.toLowerCase()

    const isYouTube =
      hostname === "youtube.com" ||
      hostname.endsWith(".youtube.com") ||
      hostname === "youtu.be"

    if (!isYouTube) return null

    const playlistId = url.searchParams.get("list")

    if (!playlistId || !/^[a-zA-Z0-9_-]+$/.test(playlistId)) {
      return null
    }

    return playlistId
  } catch {
    return null
  }
}
