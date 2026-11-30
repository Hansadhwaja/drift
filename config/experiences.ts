export type Experience = {
  id: string
  name: string
  tagline: string
  description: string
  icon: string
  color: string
  gradient: string
  playlistId: string
}

export const experiences: Experience[] = [
  {
    id: "focus",
    name: "Focus",
    tagline: "Get in the zone.",
    description: "Deep work without the distractions.",
    icon: "💻",
    color: "#E8A34D",
    gradient: "from-[#E8A34D]/20 via-[#0B0D10] to-[#0B0D10]",
    playlistId: "RDBPZkZpGMpXA",
  },
  {
    id: "study",
    name: "Study",
    tagline: "Stay curious.",
    description: "Calm sounds for learning and reading.",
    icon: "📚",
    color: "#D9A85C",
    gradient: "from-[#D9A85C]/20 via-[#0B0D10] to-[#0B0D10]",
    playlistId: "RDwTZ5wbWCSsg",
  },
  {
    id: "chill",
    name: "Chill",
    tagline: "Take it easy.",
    description: "Slow down and enjoy the moment.",
    icon: "☕",
    color: "#C97B63",
    gradient: "from-[#C97B63]/20 via-[#0B0D10] to-[#0B0D10]",
    playlistId: "RDZIvNNe2FwHo",
  },
  {
    id: "drive",
    name: "Drive",
    tagline: "Hit the road.",
    description: "Good music for the journey ahead.",
    icon: "🚗",
    color: "#FF7A45",
    gradient: "from-[#FF7A45]/20 via-[#0B0D10] to-[#0B0D10]",
    playlistId: "RDSKBIWO5NLgI",
  },
  {
    id: "rain",
    name: "Rain",
    tagline: "Let the world slow down.",
    description: "Rain, ambience, and peaceful sounds.",
    icon: "🌧️",
    color: "#6FA3AC",
    gradient: "from-[#6FA3AC]/20 via-[#0B0D10] to-[#0B0D10]",
    playlistId: "RDrS4G5az-MKA",
  },
  {
    id: "night",
    name: "Night",
    tagline: "Stay awhile.",
    description: "Atmospheric sounds for late nights.",
    icon: "🌙",
    color: "#8E9BE8",
    gradient: "from-[#8E9BE8]/20 via-[#0B0D10] to-[#0B0D10]",
    playlistId: "RDbP8ATWCvqzw",
  },
]
