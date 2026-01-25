'use client'

import { ActiveWorkout } from "@/components/active-workout"
import { useWorkoutStore } from "@/store/useWorkoutStore"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export default function ActiveWorkoutPage() {
  const [mounted, setMounted] = useState(false)
  const activeWorkout = useWorkoutStore((state) => state.activeWorkout)
  const router = useRouter()

  useEffect(() => {
    setMounted(true)
    if (mounted && !activeWorkout) {
       router.replace('/')
    }
  }, [mounted, activeWorkout, router])

  if (!mounted || !activeWorkout) return null

  return (
    <main className="container max-w-md mx-auto p-4 min-h-screen">
      <ActiveWorkout />
    </main>
  )
}
