'use client'

import React from 'react'
import { Story } from '@/lib/stories-data'

interface StoryCircleProps {
  story: Story
  onClick: () => void
  isViewed?: boolean
}

export default function StoryCircle({ story, onClick, isViewed = false }: StoryCircleProps) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-2 group flex-shrink-0 w-[80px]"
    >
      {/* Ring + Thumbnail */}
      <div className="relative">
        {/* Animated gradient ring */}
        <div
          className={`w-[72px] h-[72px] rounded-full p-[3px] bg-gradient-to-tr ${
            isViewed ? 'from-gray-300 to-gray-400' : story.ringColor
          } group-hover:scale-110 transition-transform duration-300 ${
            !isViewed ? 'animate-pulse-ring' : ''
          }`}
        >
          <div className="w-full h-full rounded-full p-[2px] bg-white dark:bg-gray-900">
            <div className="w-full h-full rounded-full overflow-hidden">
              <img
                src={story.thumbnail}
                alt={story.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                draggable={false}
              />
            </div>
          </div>
        </div>

        {/* Slide count badge */}
        <div className="absolute -bottom-0.5 -left-0.5 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white dark:border-gray-900 shadow-sm">
          {story.slides.length}
        </div>
      </div>

      {/* Title */}
      <span className="text-xs font-bold text-gray-700 dark:text-gray-300 text-center leading-tight line-clamp-2 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
        {story.title}
      </span>
    </button>
  )
}
