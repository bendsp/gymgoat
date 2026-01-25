'use client'

import { useWorkoutStore } from "@/store/useWorkoutStore"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function CustomWorkoutPage() {
  const startWorkout = useWorkoutStore((state) => state.startWorkout)
  const router = useRouter()

  useEffect(() => {
    // Start empty workout
    startWorkout()
    router.replace('/workout/active')
  }, [startWorkout, router])

  return (
    <div className="flex items-center justify-center min-h-screen">
      Starting workout...
    </div>
  )
}
