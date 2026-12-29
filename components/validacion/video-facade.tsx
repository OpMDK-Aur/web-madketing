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
      id="mdk-landing-video"
      className={`mdk-spotlight relative overflow-hidden rounded-2xl border border-primary/30 bg-black shadow-[0_0_0_1px_rgba(255,127,0,0.15),0_20px_50px_rgba(0,0,0,0.35)] ${
        aspect === "short" ? "aspect-[9/16] w-full max-w-[280px] mx-auto" : "aspect-video w-full"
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
            <span className="w-16 h-16 rounded-full bg-gradient-mdk flex items-center justify-center shadow-lg shadow-primary/40 group-hover:scale-105 transition-transform">
              <Play className="h-7 w-7 text-[#141414] fill-[#141414] ml-0.5" />
            </span>
          </span>
        </button>
      )}
    </div>
  )
}
