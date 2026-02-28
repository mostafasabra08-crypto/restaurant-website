'use client'

import React, { useState } from 'react'
import { storiesData } from '@/lib/stories-data'
import StoryViewer from '@/components/stories/StoryViewer'

export default function StoriesPage() {
  const [viewerOpen, setViewerOpen] = useState(false)
  const [selectedStoryIndex, setSelectedStoryIndex] = useState(0)
  const [viewedStories, setViewedStories] = useState<Set<string>>(new Set())

  const handleStoryClick = (index: number) => {
    setSelectedStoryIndex(index)
    setViewerOpen(true)
    setViewedStories(prev => new Set(prev).add(storiesData[index].id))
    document.body.style.overflow = 'hidden'
  }

  const handleClose = () => {
    setViewerOpen(false)
    document.body.style.overflow = ''
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
          <a
            href="/"
            className="text-sm font-bold text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            ← الرئيسية
          </a>
          <h1 className="text-lg font-black text-gray-900 dark:text-white">
            📸 القصص
          </h1>
          <div className="w-16" />
        </div>
      </header>

      {/* Stories Grid */}
      <main className="max-w-lg mx-auto px-4 py-6">
        {/* Featured Story - Large Card */}
        <div className="mb-6">
          <button
            onClick={() => handleStoryClick(0)}
            className="w-full relative rounded-2xl overflow-hidden aspect-[9/16] max-h-[500px] group shadow-2xl"
          >
            <img
              src={storiesData[0].thumbnail}
              alt={storiesData[0].title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              draggable={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:scale-110 group-hover:bg-white/30 transition-all duration-300 border border-white/30">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                  <polygon points="5,3 19,12 5,21" />
                </svg>
              </div>
            </div>

            {/* Info overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-10 h-10 rounded-full overflow-hidden ring-2 ring-white/50 bg-gradient-to-tr ${storiesData[0].ringColor} p-[2px]`}>
                  <div className="w-full h-full rounded-full overflow-hidden">
                    <img
                      src={storiesData[0].thumbnail}
                      alt=""
                      className="w-full h-full object-cover"
                      draggable={false}
                    />
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white font-bold text-sm">{storiesData[0].username}</p>
                  <p className="text-white/60 text-xs">{storiesData[0].timestamp}</p>
                </div>
              </div>
              <h2 className="text-white text-xl font-black">{storiesData[0].title}</h2>
              <p className="text-white/70 text-sm mt-1">{storiesData[0].slides.length} شرائح</p>
            </div>

            {/* Badge */}
            {!viewedStories.has(storiesData[0].id) && (
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 rounded-full bg-red-500 text-white text-xs font-bold animate-pulse">
                  جديد
                </span>
              </div>
            )}
          </button>
        </div>

        {/* Other Stories Grid */}
        <div className="grid grid-cols-2 gap-3">
          {storiesData.slice(1).map((story, index) => (
            <button
              key={story.id}
              onClick={() => handleStoryClick(index + 1)}
              className="relative rounded-xl overflow-hidden aspect-[9/14] group shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <img
                src={story.thumbnail}
                alt={story.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                draggable={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

              {/* Play icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                    <polygon points="5,3 19,12 5,21" />
                  </svg>
                </div>
              </div>

              {/* Info */}
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <div className="flex items-center gap-2 mb-1.5">
                  <div className={`w-7 h-7 rounded-full overflow-hidden ring-2 ring-white/40 bg-gradient-to-tr ${story.ringColor} p-[1.5px]`}>
                    <div className="w-full h-full rounded-full overflow-hidden">
                      <img
                        src={story.thumbnail}
                        alt=""
                        className="w-full h-full object-cover"
                        draggable={false}
                      />
                    </div>
                  </div>
                  <span className="text-white/70 text-[10px]">{story.timestamp}</span>
                </div>
                <h3 className="text-white text-sm font-bold leading-tight">{story.title}</h3>
                <p className="text-white/60 text-[10px] mt-0.5">{story.slides.length} شرائح</p>
              </div>

              {/* New badge */}
              {!viewedStories.has(story.id) && (
                <div className="absolute top-2 right-2">
                  <span className="px-2 py-0.5 rounded-full bg-red-500 text-white text-[10px] font-bold">
                    جديد
                  </span>
                </div>
              )}

              {/* Viewed overlay */}
              {viewedStories.has(story.id) && (
                <div className="absolute inset-0 bg-black/20" />
              )}
            </button>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 text-center pb-8">
          <div className="bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 rounded-2xl p-6 border border-yellow-200/50 dark:border-yellow-800/30">
            <p className="text-2xl mb-2">🍽️</p>
            <h3 className="text-lg font-black text-gray-900 dark:text-white mb-1">
              جوعان؟
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              اطلب الآن واستمتع بأشهى الأطباق
            </p>
            <a
              href="https://wa.me/966501234567?text=مرحباً، أريد الطلب"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold text-sm shadow-lg shadow-green-500/30 hover:shadow-green-500/50 hover:scale-105 active:scale-95 transition-all duration-200"
            >
              اطلب عبر واتساب
            </a>
          </div>
        </div>
      </main>

      {/* Story Viewer */}
      {viewerOpen && (
        <StoryViewer
          stories={storiesData}
          initialStoryIndex={selectedStoryIndex}
          onClose={handleClose}
        />
      )}
    </div>
  )
}
