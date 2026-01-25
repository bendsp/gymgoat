'use client'

import { useWorkoutStore } from "@/store/useWorkoutStore"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronLeft, Calendar, Timer, Dumbbell, Trophy } from "lucide-react"
import { format, differenceInMinutes } from "date-fns"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"

export default function HistoryDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const history = useWorkoutStore((state) => state.history)
  const workout = history.find(w => w.id === params.id)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null
  if (!workout) return <div className="p-8 text-center">Workout not found</div>

  const duration = workout.endTime && workout.startTime 
    ? differenceInMinutes(new Date(workout.endTime), new Date(workout.startTime))
    : null

  const totalVolume = workout.exercises.reduce((acc, ex) => {
    return acc + ex.sets.reduce((sAcc, set) => {
      const w = parseFloat(set.weight as string) || 0
      const r = parseFloat(set.reps as string) || 0
      return sAcc + (w * r)
    }, 0)
  }, 0)

  return (
    <main className="container max-w-md mx-auto p-4 min-h-screen pb-24">
      <header className="mb-6">
        <Button variant="ghost" size="sm" onClick={() => router.back()} className="-ml-2 mb-2">
          <ChevronLeft className="h-4 w-4 mr-1" /> Back
        </Button>
        <h1 className="text-3xl font-bold">{workout.name}</h1>
        <div className="flex items-center text-muted-foreground gap-3 mt-2">
          <div className="flex items-center text-xs">
            <Calendar className="h-3.5 w-3.5 mr-1" />
            {format(new Date(workout.date), 'PPP')}
          </div>
          {duration && (
            <div className="flex items-center text-xs">
              <Timer className="h-3.5 w-3.5 mr-1" />
              {duration} min
            </div>
          )}
        </div>
      </header>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <Card className="bg-primary/5 border-none">
          <CardContent className="p-4 flex flex-col items-center justify-center text-center">
            <Trophy className="h-5 w-5 text-primary mb-1" />
            <div className="text-xl font-bold">{totalVolume.toLocaleString()}</div>
            <div className="text-[10px] uppercase font-bold text-muted-foreground">Total Volume (kg)</div>
          </CardContent>
        </Card>
        <Card className="bg-primary/5 border-none">
          <CardContent className="p-4 flex flex-col items-center justify-center text-center">
            <Dumbbell className="h-5 w-5 text-primary mb-1" />
            <div className="text-xl font-bold">{workout.exercises.length}</div>
            <div className="text-[10px] uppercase font-bold text-muted-foreground">Exercises</div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        {workout.exercises.map((item, idx) => (
          <div key={idx} className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="h-6 w-6 rounded-full p-0 flex items-center justify-center bg-muted text-muted-foreground">
                {idx + 1}
              </Badge>
              <h3 className="text-lg font-bold">{item.exercise.name}</h3>
            </div>
            
            <Card>
              <CardContent className="p-0">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50 text-muted-foreground text-[10px] uppercase tracking-wider font-bold">
                    <tr>
                      <th className="py-2 px-4 text-left w-12">Set</th>
                      <th className="py-2 px-4 text-center">Weight</th>
                      <th className="py-2 px-4 text-center">Reps</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {item.sets.map((set, sIdx) => (
                      <tr key={sIdx}>
                        <td className="py-3 px-4 text-muted-foreground font-medium">{sIdx + 1}</td>
                        <td className="py-3 px-4 text-center font-bold">{set.weight || 0} <span className="text-[10px] text-muted-foreground font-normal">kg</span></td>
                        <td className="py-3 px-4 text-center font-bold">{set.reps || 0} <span className="text-[10px] text-muted-foreground font-normal">reps</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Button variant="outline" className="text-destructive border-destructive/20 hover:bg-destructive/5" onClick={() => {
          // Delete logic could go here
          alert("Delete functionality can be added here")
        }}>
          Delete Workout Record
        </Button>
      </div>
    </main>
  )
}
