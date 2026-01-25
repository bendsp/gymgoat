'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useWorkoutStore, Exercise } from "@/store/useWorkoutStore"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { ExerciseSelector } from "@/components/exercise-selector"
import { GripVertical, X, Plus } from "lucide-react"

export default function NewTemplatePage() {
  const [name, setName] = useState("")
  const [selectedExercises, setSelectedExercises] = useState<Exercise[]>([])
  const addTemplate = useWorkoutStore((state) => state.addTemplate)
  const router = useRouter()

  const handleSave = () => {
    if (!name.trim()) return
    if (selectedExercises.length === 0) return
    
    addTemplate(name, selectedExercises)
    router.back()
  }

  const removeExercise = (index: number) => {
    const newEx = [...selectedExercises]
    newEx.splice(index, 1)
    setSelectedExercises(newEx)
  }

  return (
    <main className="container max-w-md mx-auto p-4 min-h-screen">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">New Routine</h1>
        <Button variant="ghost" onClick={() => router.back()}>Cancel</Button>
      </header>

      <div className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name">Routine Name</Label>
          <Input 
            id="name" 
            placeholder="e.g. Pull Day" 
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label>Exercises</Label>
          <div className="space-y-2">
            {selectedExercises.map((ex, idx) => (
              <Card key={`${ex.id}-${idx}`}>
                <CardContent className="p-3 flex items-center justify-between">
                  <span className="flex items-center gap-2">
                     <GripVertical className="h-4 w-4 text-muted-foreground" />
                     {ex.name}
                  </span>
                  <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => removeExercise(idx)}>
                    <X className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <ExerciseSelector 
            onSelect={(ex) => setSelectedExercises([...selectedExercises, ex])} 
            trigger={<Button variant="outline" className="w-full"><Plus className="mr-2 h-4 w-4"/> Add Exercise</Button>}
          />
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 border-t bg-background">
        <div className="container max-w-md mx-auto">
          <Button className="w-full" size="lg" onClick={handleSave} disabled={!name || selectedExercises.length === 0}>
            Save Routine
          </Button>
        </div>
      </div>
    </main>
  )
}
