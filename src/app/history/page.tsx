'use client'

import { useWorkoutStore } from "@/store/useWorkoutStore"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, ChevronRight } from "lucide-react"
import { useState, useEffect } from "react"
import { format } from "date-fns"

import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function HistoryPage() {
  const [mounted, setMounted] = useState(false)
  const history = useWorkoutStore((state) => state.history)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <main className="container max-w-md mx-auto p-4 min-h-screen pb-24">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">History</h1>
      </header>

      {history.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="p-8 text-center text-muted-foreground">
            No workouts completed yet.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {history.map((session) => (
            <Link key={session.id} href={`/history/${session.id}`} className="block">
              <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
                <CardHeader className="p-4 pb-2">
                   <div className="flex justify-between items-start">
                     <div>
                       <CardTitle className="text-lg">{session.name}</CardTitle>
                       <div className="flex items-center text-xs text-muted-foreground mt-1">
                         <Calendar className="h-3.5 w-3.5 mr-1" />
                         {format(new Date(session.date), 'PPP p')}
                       </div>
                     </div>
                     <ChevronRight className="h-5 w-5 text-muted-foreground" />
                   </div>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <div className="flex gap-2 mt-2">
                    <Badge variant="secondary" className="text-[10px] font-bold uppercase">
                      {session.exercises.length} Exercises
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </main>
  )
}
