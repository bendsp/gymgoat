'use client'

import { useState } from "react"
import { useWorkoutStore, Exercise } from "@/store/useWorkoutStore"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Plus, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"

interface ExerciseSelectorProps {
  onSelect: (exercise: Exercise) => void
  trigger?: React.ReactNode
}

export function ExerciseSelector({ onSelect, trigger }: ExerciseSelectorProps) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState("")
  const exercises = useWorkoutStore((state) => state.exercises)
  const addExercise = useWorkoutStore((state) => state.addExercise)

  const filtered = exercises.filter(e => 
    e.name.toLowerCase().includes(search.toLowerCase())
  )

  const handleSelect = (ex: Exercise) => {
    onSelect(ex)
    setOpen(false)
  }

  const handleCreate = () => {
    if (!search) return
    addExercise(search)
    // The store updates, but we need to select the new one. 
    // Since addExercise doesn't return the ID immediately in this simple implementation, 
    // we might just close and let them find it, or we can improve the store.
    // For now, let's just add it.
    setSearch("")
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || <Button variant="outline"><Plus className="mr-2 h-4 w-4"/> Add Exercise</Button>}
      </DialogTrigger>
      <DialogContent className="max-w-md h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Select Exercise</DialogTitle>
        </DialogHeader>
        <div className="flex gap-2 mb-2">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search or create..." 
              className="pl-8" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        
        <ScrollArea className="flex-1">
          <div className="space-y-1">
            {filtered.map(ex => (
              <Button 
                key={ex.id} 
                variant="ghost" 
                className="w-full justify-start font-normal"
                onClick={() => handleSelect(ex)}
              >
                {ex.name}
              </Button>
            ))}
            {filtered.length === 0 && search && (
              <Button variant="secondary" className="w-full" onClick={handleCreate}>
                Create "{search}"
              </Button>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
