'use client'

import React, { useState, useRef } from 'react'
import { storiesData } from '@/lib/stories-data'
import StoryCircle from './StoryCircle'
import StoryViewer from './StoryViewer'

export default function StoriesBar() {
  const [viewerOpen, setViewerOpen] = useState(false)
  const [selectedStoryIndex, setSelectedStoryIndex] = useState(0)
  const [viewedStories, setViewedStories] = useState<Set<string>>(new Set())
  const scrollRef = useRef<HTMLDivElement>(null)

  const handleStoryClick = (index: number) => {
    setSelectedStoryIndex(index)
    setViewerOpen(true)
    setViewedStories(prev => new Set(prev).add(storiesData[index].id))
    // Prevent body scroll
    document.body.style.overflow = 'hidden'
  }

  const handleClose = () => {
    setViewerOpen(false)
    document.body.style.overflow = ''
  }

  return (
    <>
      {/* Stories horizontal scroll bar */}
      <div className="w-full">
        <div className="flex items-center justify-between px-4 mb-3">
          <h2 className="text-lg font-black text-gray-900 dark:text-white">
            📸 القصص
          </h2>
          <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
            {storiesData.length} قصص جديدة
          </span>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto px-4 pb-3 scrollbar-hide"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          {storiesData.map((story, index) => (
            <StoryCircle
              key={story.id}
              story={story}
              onClick={() => handleStoryClick(index)}
              isViewed={viewedStories.has(story.id)}
            />
          ))}
        </div>
      </div>

      {/* Full-screen story viewer */}
      {viewerOpen && (
        <StoryViewer
          stories={storiesData}
          initialStoryIndex={selectedStoryIndex}
          onClose={handleClose}
        />
      )}
    </>
  )
}
