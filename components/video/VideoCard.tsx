'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Play, Eye, Heart } from 'lucide-react'

interface VideoCardProps {
  title: string
  thumbnail: string
  views: string
  likes: string
  category: string
  onClick: () => void
}

export function VideoCard({ title, thumbnail, views, likes, category, onClick }: VideoCardProps) {
  return (
    <Card 
      className="group cursor-pointer overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 border-orange-100 hover:border-orange-300"
      onClick={onClick}
    >
      <div className="relative aspect-[9/16] overflow-hidden bg-black">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Play Overlay */}
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
          <div className="bg-white/90 rounded-full p-4 group-hover:scale-110 transition-transform">
            <Play className="w-8 h-8 text-orange-600 ml-1" />
          </div>
        </div>
        
        {/* Category Badge */}
        <Badge className="absolute top-3 right-3 bg-orange-600 text-white">
          {category}
        </Badge>
        
        {/* Stats Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
          <h3 className="text-white font-bold text-sm mb-2 line-clamp-2">{title}</h3>
          <div className="flex items-center gap-4 text-white/90 text-xs">
            <div className="flex items-center gap-1">
              <Eye className="w-3 h-3" />
              <span>{views}</span>
            </div>
            <div className="flex items-center gap-1">
              <Heart className="w-3 h-3" />
              <span>{likes}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
