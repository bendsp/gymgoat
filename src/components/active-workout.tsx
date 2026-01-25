'use client'

import { useWorkoutStore, SetData } from "@/store/useWorkoutStore"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Plus, Trash2, Check, MoreVertical, Timer as TimerIcon } from "lucide-react"
import { ExerciseSelector } from "@/components/exercise-selector"
import { useRouter } from "next/navigation"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { WorkoutTimer } from "./workout-timer"
import { useEffect, useState } from "react"

export function ActiveWorkout() {
  const router = useRouter()
  const { 
    activeWorkout, 
    updateSet, 
    addSet, 
    removeSet, 
    toggleSetComplete, 
    completeWorkout, 
    cancelWorkout,
    addExerciseToActiveWorkout,
    removeExerciseFromActiveWorkout,
    getPreviousExerciseData
  } = useWorkoutStore()
  
  if (!activeWorkout) return <div className="p-8 text-center text-muted-foreground italic">No workout in progress</div>

  const handleFinish = () => {
    completeWorkout()
    router.push('/history')
  }

  const handleCancel = () => {
    if (confirm("Are you sure you want to cancel? Progress will be lost.")) {
      cancelWorkout()
      router.push('/')
    }
  }

  return (
    <div className="space-y-6 pb-48"> {/* Increased padding-bottom to avoid overlap */}
       {/* Header */}
       <div className="flex justify-between items-center mb-6 sticky top-0 bg-background/80 backdrop-blur py-2 z-10">
         <div>
           <h1 className="text-2xl font-bold">{activeWorkout.name}</h1>
           <div className="flex items-center gap-2 text-primary">
             <TimerIcon className="h-4 w-4" />
             <WorkoutTimer startTime={activeWorkout.startTime!} />
           </div>
         </div>
         <Button variant="ghost" size="sm" className="text-destructive font-semibold" onClick={handleCancel}>Cancel</Button>
       </div>

       {/* Exercises List */}
       <div className="space-y-6">
         {activeWorkout.exercises.map((item, exIdx) => (
           <ExerciseCard 
             key={`${item.exercise.id}-${exIdx}`}
             item={item}
             exIdx={exIdx}
             updateSet={updateSet}
             addSet={addSet}
             removeSet={removeSet}
             toggleSetComplete={toggleSetComplete}
             removeExercise={removeExerciseFromActiveWorkout}
             previousData={getPreviousExerciseData(item.exercise.id)}
           />
         ))}

         {/* Add Exercise Button */}
         <div className="flex justify-center pt-4">
           <ExerciseSelector 
             onSelect={addExerciseToActiveWorkout} 
             trigger={
               <Button variant="outline" className="w-full border-dashed py-8 bg-muted/20 hover:bg-muted/40 transition-colors">
                 <Plus className="mr-2 h-4 w-4"/> Add Exercise
               </Button>
             } 
           />
         </div>
       </div>

       {/* Floating Bottom Bar */}
       <div className="fixed bottom-[65px] left-0 right-0 p-4 border-t bg-background/95 backdrop-blur z-40 lg:bottom-0">
         <div className="container max-w-md mx-auto">
           <Button className="w-full h-12 text-lg font-bold shadow-lg" onClick={handleFinish}>
             Finish Workout
           </Button>
         </div>
       </div>
    </div>
  )
}

function ExerciseCard({ 
  item, 
  exIdx, 
  updateSet, 
  addSet, 
  removeSet, 
  toggleSetComplete, 
  removeExercise,
  previousData 
}: any) {
  return (
    <Card className="overflow-hidden shadow-sm border-2">
      <CardHeader className="py-4 flex flex-row justify-between items-center space-y-0 bg-muted/10">
        <div>
          <CardTitle className="text-xl text-primary">{item.exercise.name}</CardTitle>
          {previousData && (
            <div className="text-[10px] uppercase font-bold text-muted-foreground mt-1 tracking-wider">
              Last: {previousData.map((s: SetData, i: number) => `${s.weight}kg x ${s.reps}`).join(' | ')}
            </div>
          )}
        </div>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4"/></Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem className="text-destructive" onClick={() => removeExercise(exIdx)}>
              Remove Exercise
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent className="p-0">
        {/* Table Header */}
        <div className="grid grid-cols-[40px_30px_1fr_1fr_40px] gap-2 px-4 py-2 bg-muted/30 text-[10px] uppercase font-bold text-muted-foreground tracking-widest">
          <div></div>
          <div className="text-center">Set</div>
          <div className="text-center">kg</div>
          <div className="text-center">Reps</div>
          <div className="text-center"><Check className="h-3 w-3 inline"/></div>
        </div>

        {/* Sets */}
        <div className="divide-y">
          {item.sets.map((set: any, setIdx: number) => (
            <div 
              key={set.id} 
              className={`grid grid-cols-[40px_30px_1fr_1fr_40px] gap-2 px-4 py-3 items-center transition-colors ${set.completed ? 'bg-green-500/10' : ''}`}
            >
              <Button 
                 variant="ghost" 
                 size="icon" 
                 className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                 onClick={() => removeSet(exIdx, setIdx)}
               >
                <Trash2 className="h-4 w-4" />
              </Button>
              <div className="text-center text-sm font-black text-muted-foreground/50">
                {setIdx + 1}
              </div>
              <Input 
                type="number" 
                placeholder={previousData?.[setIdx]?.weight || "-"} 
                className="h-9 text-center font-bold" 
                value={set.weight}
                onChange={(e) => updateSet(exIdx, setIdx, 'weight', e.target.value)}
              />
              <Input 
                type="number" 
                placeholder={previousData?.[setIdx]?.reps || "-"} 
                className="h-9 text-center font-bold" 
                value={set.reps}
                onChange={(e) => updateSet(exIdx, setIdx, 'reps', e.target.value)}
              />
              <div className="flex justify-center">
                 <Checkbox 
                   checked={set.completed} 
                   onCheckedChange={() => toggleSetComplete(exIdx, setIdx)}
                   className="h-6 w-6 border-2"
                 />
              </div>
            </div>
          ))}
        </div>
        
        {/* Add Set Button */}
        <div className="p-2 bg-muted/5">
          <Button variant="ghost" size="sm" className="w-full text-xs uppercase tracking-widest font-bold text-primary/70 hover:text-primary hover:bg-primary/5" onClick={() => addSet(exIdx)}>
            <Plus className="h-3 w-3 mr-1" /> Add Set
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
