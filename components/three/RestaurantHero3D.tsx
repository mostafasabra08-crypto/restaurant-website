"use client"

import { Suspense } from "react"
import { RestaurantScene } from "@/components/three/RestaurantScene"

export function RestaurantHero3D() {
  return (
    <div className="relative w-full h-[320px] sm:h-[380px] md:h-[460px] lg:h-[520px]">
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-white/10 to-black/10 ring-1 ring-white/20" />

      <div className="absolute inset-0 overflow-hidden rounded-3xl">
        <Suspense
          fallback={
            <div className="h-full w-full animate-pulse bg-gradient-to-b from-orange-200/30 to-amber-200/30" />
          }
        >
          <RestaurantScene />
        </Suspense>
      </div>

      {/* gradient overlay to keep text readable if used as background */}
      <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-l from-orange-950/25 via-orange-950/10 to-transparent" />
    </div>
  )
}
