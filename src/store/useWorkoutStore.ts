import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export type SetData = {
  id: string
  weight: number | string // Allow string for empty input, parse later
  reps: number | string
  completed: boolean
}

export type Exercise = {
  id: string
  name: string
  category?: string
}

export type Template = {
  id: string
  name: string
  exercises: Exercise[] // Store full objects or just IDs? Objects are easier for now.
}

export type WorkoutSession = {
  id: string
  templateId?: string
  name: string
  date: string // ISO string
  startTime?: string // ISO string
  endTime?: string // ISO string
  exercises: {
    exercise: Exercise
    sets: SetData[]
  }[]
  completed: boolean
}

interface WorkoutState {
  exercises: Exercise[]
  templates: Template[]
  history: WorkoutSession[]
  activeWorkout: WorkoutSession | null
  
  // Actions
  addExercise: (name: string, category?: string) => void
  addTemplate: (name: string, exercises: Exercise[]) => void
  deleteTemplate: (id: string) => void
  startWorkout: (template?: Template) => void
  cancelWorkout: () => void
  completeWorkout: () => void
  updateSet: (exerciseIndex: number, setIndex: number, field: keyof SetData, value: any) => void
  addSet: (exerciseIndex: number) => void
  removeSet: (exerciseIndex: number, setIndex: number) => void
  toggleSetComplete: (exerciseIndex: number, setIndex: number) => void
  addExerciseToActiveWorkout: (exercise: Exercise) => void
  removeExerciseFromActiveWorkout: (exerciseIndex: number) => void
  getPreviousExerciseData: (exerciseId: string) => SetData[] | null
}

export const useWorkoutStore = create<WorkoutState>()(
  persist(
    (set, get) => ({
      // ... existing state ...
      exercises: [
        { id: '1', name: 'Squat', category: 'Legs' },
        { id: '2', name: 'Bench Press', category: 'Push' },
        { id: '3', name: 'Deadlift', category: 'Pull' },
        { id: '4', name: 'Overhead Press', category: 'Push' },
        { id: '5', name: 'Pull Up', category: 'Pull' },
        { id: '6', name: 'Dumbbell Row', category: 'Pull' },
      ],
      templates: [],
      history: [],
      activeWorkout: null,

      addExercise: (name, category) => set((state) => ({
        exercises: [...state.exercises, { id: crypto.randomUUID(), name, category }]
      })),

      addTemplate: (name, exercises) => set((state) => ({
        templates: [...state.templates, { id: crypto.randomUUID(), name, exercises }]
      })),

      deleteTemplate: (id) => set((state) => ({
        templates: state.templates.filter(t => t.id !== id)
      })),

      startWorkout: (template) => {
        const now = new Date().toISOString()
        const session: WorkoutSession = {
          id: crypto.randomUUID(),
          templateId: template?.id,
          name: template?.name || 'Custom Workout',
          date: now,
          startTime: now,
          completed: false,
          exercises: template 
            ? template.exercises.map(ex => ({
                exercise: ex,
                sets: [{ id: crypto.randomUUID(), weight: '', reps: '', completed: false }]
              }))
            : []
        }
        set({ activeWorkout: session })
      },

      cancelWorkout: () => set({ activeWorkout: null }),

      completeWorkout: () => {
        const { activeWorkout, history } = get()
        if (activeWorkout) {
          const completedWorkout = {
            ...activeWorkout,
            completed: true,
            endTime: new Date().toISOString()
          }
          set({
            history: [completedWorkout, ...history], // Newest first
            activeWorkout: null
          })
        }
      },

      updateSet: (exerciseIndex, setIndex, field, value) => set((state) => {
        if (!state.activeWorkout) return state
        const newWorkout = JSON.parse(JSON.stringify(state.activeWorkout)) // Deep clone for safety
        const ex = newWorkout.exercises[exerciseIndex]
        if (ex && ex.sets[setIndex]) {
          ex.sets[setIndex][field] = value
        }
        return { activeWorkout: newWorkout }
      }),

      addSet: (exerciseIndex) => set((state) => {
         if (!state.activeWorkout) return state
         const newWorkout = JSON.parse(JSON.stringify(state.activeWorkout))
         const ex = newWorkout.exercises[exerciseIndex]
         
         const newSet: SetData = { 
           id: crypto.randomUUID(), 
           weight: '', 
           reps: '', 
           completed: false 
         }
         
         ex.sets.push(newSet)
         return { activeWorkout: newWorkout }
      }),

      removeSet: (exerciseIndex, setIndex) => set((state) => {
        if (!state.activeWorkout) return state
        const newWorkout = JSON.parse(JSON.stringify(state.activeWorkout))
        const ex = newWorkout.exercises[exerciseIndex]
        if (ex) {
          ex.sets.splice(setIndex, 1)
        }
        return { activeWorkout: newWorkout }
      }),

      toggleSetComplete: (exerciseIndex, setIndex) => set((state) => {
        if (!state.activeWorkout) return state
        const newWorkout = JSON.parse(JSON.stringify(state.activeWorkout))
        const ex = newWorkout.exercises[exerciseIndex]
        if (ex && ex.sets[setIndex]) {
          ex.sets[setIndex].completed = !ex.sets[setIndex].completed
        }
        return { activeWorkout: newWorkout }
      }),

      addExerciseToActiveWorkout: (exercise) => set((state) => {
        if (!state.activeWorkout) return state
        return {
          activeWorkout: {
            ...state.activeWorkout,
            exercises: [
              ...state.activeWorkout.exercises,
              {
                exercise,
                sets: [{ id: crypto.randomUUID(), weight: '', reps: '', completed: false }]
              }
            ]
          }
        }
      }),

      removeExerciseFromActiveWorkout: (exerciseIndex) => set((state) => {
        if (!state.activeWorkout) return state
        const newExercises = [...state.activeWorkout.exercises]
        newExercises.splice(exerciseIndex, 1)
        return {
          activeWorkout: {
            ...state.activeWorkout,
            exercises: newExercises
          }
        }
      }),

      getPreviousExerciseData: (exerciseId) => {
        const { history } = get()
        for (const session of history) {
          const found = session.exercises.find(e => e.exercise.id === exerciseId)
          if (found && found.sets.length > 0) {
            return found.sets
          }
        }
        return null
      }

    }),
    {
      name: 'workout-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)
