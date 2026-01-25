'use client'

import { useWorkoutStore, Template } from "@/store/useWorkoutStore"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play, Trash2 } from "lucide-react"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export function TemplatesList() {
  const [mounted, setMounted] = useState(false)
  const { templates, startWorkout, deleteTemplate } = useWorkoutStore()
  const router = useRouter()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return <div className="text-muted-foreground text-sm">Loading templates...</div>

  if (templates.length === 0) {
    return (
      <Card className="border-dashed">
        <CardContent className="p-6 text-center text-muted-foreground text-sm">
          No routines yet. Create one to get started!
        </CardContent>
      </Card>
    )
  }

  const handleStart = (template: Template) => {
    startWorkout(template)
    router.push('/workout/active')
  }

  return (
    <div className="space-y-3">
      {templates.map((template) => (
        <Card key={template.id} className="overflow-hidden">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex-1 min-w-0 mr-4">
              <h3 className="font-semibold truncate">{template.name}</h3>
              <p className="text-xs text-muted-foreground truncate">
                {template.exercises.map(e => e.name).join(", ")}
              </p>
            </div>
            <div className="flex gap-2">
               <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground" onClick={() => deleteTemplate(template.id)}>
                 <Trash2 className="h-4 w-4" />
               </Button>
               <Button size="icon" onClick={() => handleStart(template)}>
                 <Play className="h-4 w-4" />
               </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
