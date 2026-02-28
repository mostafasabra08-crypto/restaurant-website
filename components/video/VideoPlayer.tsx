'use client'

import { useState, useRef } from 'react'
import { Play, Pause, Volume2, VolumeX } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface VideoPlayerProps {
  url: string
  thumbnail?: string
  title: string
}

export function VideoPlayer({ url, thumbnail, title }: VideoPlayerProps) {
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  const togglePlay = () => {
    if (videoRef.current) {
      if (playing) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setPlaying(!playing)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !muted
      setMuted(!muted)
    }
  }

  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Snapchat aspect ratio: 9:16 */}
      <div className="relative aspect-[9/16] bg-black rounded-2xl overflow-hidden shadow-2xl">
        <video
          ref={videoRef}
          src={url}
          poster={thumbnail}
          loop
          playsInline
          muted={muted}
          className="w-full h-full object-cover"
        />
        
        {/* Video Controls Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none">
          <div className="absolute top-4 left-4 right-4 pointer-events-auto">
            <h3 className="text-white font-bold text-lg drop-shadow-lg">{title}</h3>
          </div>
          
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-auto">
            <Button
              size="lg"
              variant="ghost"
              className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white rounded-full w-14 h-14"
              onClick={togglePlay}
            >
              {playing ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
            </Button>
            
            <Button
              size="lg"
              variant="ghost"
              className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white rounded-full w-14 h-14"
              onClick={toggleMute}
            >
              {muted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
