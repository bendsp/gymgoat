'use client'

import { useWorkoutStore } from "@/store/useWorkoutStore"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Plus, Search, Dumbbell } from "lucide-react"
import { useState, useEffect } from "react"

export default function ExercisesPage() {
  const [mounted, setMounted] = useState(false)
  const [search, setSearch] = useState("")
  const [newName, setNewName] = useState("")
  const { exercises, addExercise } = useWorkoutStore()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const filtered = exercises.filter(e => 
    e.name.toLowerCase().includes(search.toLowerCase())
  )

  const handleAdd = () => {
    if (!newName.trim()) return
    addExercise(newName)
    setNewName("")
  }

  return (
    <main className="container max-w-md mx-auto p-4 min-h-screen pb-24">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">Exercises</h1>
      </header>

      <div className="space-y-4">
        <div className="flex gap-2">
          <Input 
            placeholder="Exercise name..." 
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <Button onClick={handleAdd}>
            <Plus className="h-4 w-4 mr-1" /> Add
          </Button>
        </div>

        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search exercises..." 
            className="pl-8" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          {filtered.map((ex) => (
            <Card key={ex.id}>
              <CardContent className="p-4 flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-full text-primary">
                  <Dumbbell className="h-4 w-4" />
                </div>
                <span className="font-medium">{ex.name}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </main>
  )
}
