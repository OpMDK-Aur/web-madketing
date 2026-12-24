"use client"

import { useState } from "react"
import { Play } from "lucide-react"
import { pushDataLayer } from "@/components/validacion/tracking"
import type { ValidacionServicio } from "@/components/vsl/diagnostico-form-dialog"

export function VideoFacade({
  servicio,
  videoId,
  start,
  title,
  aspect = "video",
}: {
  servicio: ValidacionServicio
  videoId: string
  start?: number
  title: string
  aspect?: "video" | "short"
}) {
  const [playing, setPlaying] = useState(false)
  const src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1${start ? `&start=${start}` : ""}`

  const play = () => {
    pushDataLayer({ event: "mdk_video_play", servicio })
    setPlaying(true)
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-border bg-black ${
        aspect === "short" ? "aspect-[9/16] max-w-xs mx-auto" : "aspect-video"
      }`}
    >
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={src}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={play}
          className="absolute inset-0 w-full h-full group"
          aria-label={`Reproducir ${title}`}
        >
          <img
            src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
            alt=""
            className="h-full w-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
          />
          <span className="absolute inset-0 bg-black/35" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="w-14 h-14 rounded-full bg-gradient-mdk flex items-center justify-center shadow-lg shadow-primary/30 group-hover:scale-105 transition-transform">
              <Play className="h-6 w-6 text-white fill-white ml-0.5" />
            </span>
          </span>
        </button>
      )}
    </div>
  )
}
