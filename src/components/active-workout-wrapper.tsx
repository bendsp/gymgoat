'use client'

import { useWorkoutStore } from "@/store/useWorkoutStore"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronRight, Timer } from "lucide-react"
import Link from "next/link"

export function ActiveWorkoutWrapper() {
  const [mounted, setMounted] = useState(false)
  const activeWorkout = useWorkoutStore((state) => state.activeWorkout)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted || !activeWorkout) return null

  return (
    <div className="mb-8">
      <Card className="bg-primary text-primary-foreground border-none">
        <CardContent className="p-4 flex justify-between items-center">
          <div>
            <div className="text-xs opacity-90 uppercase font-semibold tracking-wider flex items-center gap-1">
              <Timer className="h-3 w-3" /> In Progress
            </div>
            <div className="font-bold text-lg">{activeWorkout.name}</div>
            <div className="text-sm opacity-90">
              {activeWorkout.exercises.length} exercises
            </div>
          </div>
          <Button variant="secondary" size="icon" asChild>
            <Link href="/workout/active">
              <ChevronRight className="h-5 w-5" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
