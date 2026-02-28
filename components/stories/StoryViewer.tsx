'use client'

import React, { useState, useEffect, useCallback, useRef } from 'react'
import { Story, StorySlide } from '@/lib/stories-data'

interface StoryViewerProps {
  stories: Story[]
  initialStoryIndex: number
  onClose: () => void
}

export default function StoryViewer({ stories, initialStoryIndex, onClose }: StoryViewerProps) {
  const [currentStoryIndex, setCurrentStoryIndex] = useState(initialStoryIndex)
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [slideDirection, setSlideDirection] = useState<'left' | 'right' | null>(null)
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null)
  const [showSwipeUp, setShowSwipeUp] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const holdTimerRef = useRef<NodeJS.Timeout | null>(null)

  const currentStory = stories[currentStoryIndex]
  const currentSlide = currentStory?.slides[currentSlideIndex]

  const goToNextSlide = useCallback(() => {
    if (!currentStory) return

    if (currentSlideIndex < currentStory.slides.length - 1) {
      setSlideDirection('left')
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentSlideIndex(prev => prev + 1)
        setProgress(0)
        setIsTransitioning(false)
        setSlideDirection(null)
      }, 200)
    } else if (currentStoryIndex < stories.length - 1) {
      setSlideDirection('left')
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentStoryIndex(prev => prev + 1)
        setCurrentSlideIndex(0)
        setProgress(0)
        setIsTransitioning(false)
        setSlideDirection(null)
      }, 300)
    } else {
      onClose()
    }
  }, [currentStory, currentSlideIndex, currentStoryIndex, stories.length, onClose])

  const goToPrevSlide = useCallback(() => {
    if (currentSlideIndex > 0) {
      setSlideDirection('right')
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentSlideIndex(prev => prev - 1)
        setProgress(0)
        setIsTransitioning(false)
        setSlideDirection(null)
      }, 200)
    } else if (currentStoryIndex > 0) {
      setSlideDirection('right')
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentStoryIndex(prev => prev - 1)
        setCurrentSlideIndex(stories[currentStoryIndex - 1].slides.length - 1)
        setProgress(0)
        setIsTransitioning(false)
        setSlideDirection(null)
      }, 300)
    }
  }, [currentSlideIndex, currentStoryIndex, stories])

  // Auto-advance progress
  useEffect(() => {
    if (isPaused || !currentSlide || isTransitioning) return

    const duration = currentSlide.duration
    const interval = 30
    const increment = (interval / duration) * 100

    progressIntervalRef.current = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          return prev
        }
        return prev + increment
      })
    }, interval)

    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current)
      }
    }
  }, [isPaused, currentSlide, currentSlideIndex, currentStoryIndex, isTransitioning])

  // When progress reaches 100, go to next
  useEffect(() => {
    if (progress >= 100) {
      goToNextSlide()
    }
  }, [progress, goToNextSlide])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        // In RTL, arrows are reversed
        if (e.key === 'ArrowRight') goToPrevSlide()
        else goToNextSlide()
      } else if (e.key === 'Escape') {
        onClose()
      } else if (e.key === ' ') {
        e.preventDefault()
        setIsPaused(prev => !prev)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [goToNextSlide, goToPrevSlide, onClose])

  // Touch handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart({
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    })
    holdTimerRef.current = setTimeout(() => {
      setIsPaused(true)
    }, 200)
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current)
    }

    if (isPaused) {
      setIsPaused(false)
      return
    }

    if (!touchStart) return

    const touchEnd = {
      x: e.changedTouches[0].clientX,
      y: e.changedTouches[0].clientY,
    }

    const diffX = touchStart.x - touchEnd.x
    const diffY = touchStart.y - touchEnd.y

    // Swipe up detection
    if (diffY > 80 && Math.abs(diffX) < 50) {
      if (currentSlide?.cta) {
        handleCTA(currentSlide.cta)
      }
      return
    }

    // Tap navigation (left/right halves)
    if (Math.abs(diffX) < 10 && Math.abs(diffY) < 10) {
      const screenWidth = window.innerWidth
      if (touchEnd.x > screenWidth / 2) {
        // Tapped left side (RTL) = previous
        goToPrevSlide()
      } else {
        // Tapped right side (RTL) = next
        goToNextSlide()
      }
    }

    setTouchStart(null)
  }

  // Mouse handlers for desktop
  const handleMouseDown = () => {
    holdTimerRef.current = setTimeout(() => {
      setIsPaused(true)
    }, 200)
  }

  const handleMouseUp = (e: React.MouseEvent) => {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current)
    }

    if (isPaused) {
      setIsPaused(false)
      return
    }

    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return

    const clickX = e.clientX - rect.left
    const halfWidth = rect.width / 2

    if (clickX > halfWidth) {
      goToPrevSlide()
    } else {
      goToNextSlide()
    }
  }

  const handleCTA = (cta: NonNullable<StorySlide['cta']>) => {
    if (cta.action === 'whatsapp') {
      window.open(`https://wa.me/${cta.value.replace('+', '')}?text=مرحباً، أريد الطلب`, '_blank')
    } else if (cta.action === 'call') {
      window.open(`tel:${cta.value}`, '_blank')
    } else if (cta.action === 'link') {
      onClose()
    }
  }

  // Show swipe up hint periodically
  useEffect(() => {
    if (currentSlide?.cta) {
      const timer = setTimeout(() => {
        setShowSwipeUp(true)
        setTimeout(() => setShowSwipeUp(false), 2000)
      }, 1500)
      return () => clearTimeout(timer)
    } else {
      setShowSwipeUp(false)
    }
  }, [currentSlide, currentSlideIndex])

  if (!currentStory || !currentSlide) return null

  const getTextAnimationClass = (animation: string) => {
    switch (animation) {
      case 'slideUp':
        return 'animate-slideUp'
      case 'fadeIn':
        return 'animate-fadeIn'
      case 'scaleIn':
        return 'animate-scaleIn'
      case 'slideRight':
        return 'animate-slideRight'
      default:
        return 'animate-fadeIn'
    }
  }

  const getTextPositionClass = (position: string) => {
    switch (position) {
      case 'top':
        return 'justify-start pt-28'
      case 'center':
        return 'justify-center'
      case 'bottom':
        return 'justify-end pb-28'
      default:
        return 'justify-end pb-28'
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
      {/* Background blur for desktop */}
      <div
        className="absolute inset-0 opacity-30 blur-3xl scale-110"
        style={{
          backgroundImage: `url(${currentSlide.backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Story container - mobile aspect ratio */}
      <div
        ref={containerRef}
        className="relative w-full h-full max-w-[430px] max-h-[932px] mx-auto overflow-hidden select-none"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        style={{ cursor: 'pointer' }}
      >
        {/* Background image */}
        <div
          className={`absolute inset-0 transition-all duration-300 ${
            isTransitioning
              ? slideDirection === 'left'
                ? 'translate-x-[-100%] opacity-0'
                : 'translate-x-[100%] opacity-0'
              : 'translate-x-0 opacity-100'
          }`}
          style={{
            backgroundColor: currentSlide.backgroundColor,
          }}
        >
          <img
            src={currentSlide.backgroundImage}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
            draggable={false}
          />
          {/* Gradient overlay */}
          <div className={`absolute inset-0 bg-gradient-to-b ${currentSlide.gradientOverlay}`} />
          {/* Extra dark overlay for text readability */}
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* Progress bars */}
        <div className="absolute top-0 left-0 right-0 z-20 flex gap-1 px-3 pt-3">
          {currentStory.slides.map((slide, index) => (
            <div
              key={slide.id}
              className="flex-1 h-[3px] rounded-full bg-white/30 overflow-hidden"
            >
              <div
                className="h-full bg-white rounded-full transition-all duration-100 ease-linear"
                style={{
                  width:
                    index < currentSlideIndex
                      ? '100%'
                      : index === currentSlideIndex
                      ? `${progress}%`
                      : '0%',
                }}
              />
            </div>
          ))}
        </div>

        {/* Header - username and close */}
        <div className="absolute top-6 left-0 right-0 z-20 flex items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-white/50">
              <img
                src={currentStory.thumbnail}
                alt={currentStory.username}
                className="w-full h-full object-cover"
                draggable={false}
              />
            </div>
            <div>
              <p className="text-white text-sm font-bold leading-tight">{currentStory.username}</p>
              <p className="text-white/60 text-xs">{currentStory.timestamp}</p>
            </div>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onClose()
            }}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-black/30 backdrop-blur-sm text-white hover:bg-black/50 transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Pause indicator */}
        {isPaused && (
          <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none">
            <div className="bg-black/50 backdrop-blur-sm rounded-full p-5 animate-scaleIn">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
            </div>
          </div>
        )}

        {/* Content overlay */}
        <div
          className={`absolute inset-0 z-10 flex flex-col items-center px-6 ${getTextPositionClass(
            currentSlide.textPosition
          )} ${
            isTransitioning ? 'opacity-0' : 'opacity-100'
          } transition-opacity duration-200`}
          key={`${currentStoryIndex}-${currentSlideIndex}`}
        >
          <div className={`w-full text-center space-y-3 ${getTextAnimationClass(currentSlide.textAnimation)}`}>
            {/* Badge */}
            {currentSlide.badge && (
              <div className="flex justify-center">
                <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold border border-white/20">
                  {currentSlide.badge}
                </span>
              </div>
            )}

            {/* Title */}
            {currentSlide.title && (
              <h2 className="text-3xl md:text-4xl font-black text-white leading-tight drop-shadow-2xl">
                {currentSlide.title}
              </h2>
            )}

            {/* Subtitle */}
            {currentSlide.subtitle && (
              <p className="text-lg md:text-xl font-bold text-white/95 leading-relaxed drop-shadow-lg">
                {currentSlide.subtitle}
              </p>
            )}

            {/* Description */}
            {currentSlide.description && (
              <p className="text-sm md:text-base text-white/80 leading-relaxed drop-shadow-md">
                {currentSlide.description}
              </p>
            )}

            {/* Price */}
            {currentSlide.price && (
              <div className="flex justify-center">
                <span className="inline-block px-6 py-2 rounded-full bg-gradient-to-r from-yellow-500 to-amber-500 text-white text-lg font-black shadow-lg shadow-amber-500/30">
                  {currentSlide.price}
                </span>
              </div>
            )}

            {/* CTA Button */}
            {currentSlide.cta && (
              <div className="pt-3">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleCTA(currentSlide.cta!)
                  }}
                  className="group relative px-8 py-3.5 rounded-full bg-white text-gray-900 font-bold text-base shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200"
                >
                  <span className="relative z-10">{currentSlide.cta.text}</span>
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-yellow-400 to-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Swipe up indicator */}
        {currentSlide.cta && (
          <div
            className={`absolute bottom-6 left-0 right-0 z-20 flex flex-col items-center transition-all duration-500 ${
              showSwipeUp ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <div className="animate-bounce">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                <polyline points="18 15 12 9 6 15" />
              </svg>
            </div>
            <p className="text-white/70 text-xs mt-1">اسحب للأعلى</p>
          </div>
        )}

        {/* Story navigation indicators (side dots for multiple stories) */}
        {stories.length > 1 && (
          <div className="absolute left-1/2 -translate-x-1/2 bottom-3 z-20 flex gap-1.5">
            {stories.map((_, index) => (
              <div
                key={index}
                className={`rounded-full transition-all duration-300 ${
                  index === currentStoryIndex
                    ? 'w-6 h-1.5 bg-white'
                    : 'w-1.5 h-1.5 bg-white/40'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
