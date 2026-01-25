import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Play, History, Dumbbell } from "lucide-react";
import { TemplatesList } from "@/components/templates-list";
import { ActiveWorkoutWrapper } from "@/components/active-workout-wrapper";

export default function Home() {
  return (
    <main className="container max-w-md mx-auto p-4 min-h-screen pb-24">
      <header className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">FitTrack</h1>
          <p className="text-muted-foreground text-sm">Welcome back</p>
        </div>
        <Button size="icon" variant="ghost">
           <History className="h-5 w-5" />
        </Button>
      </header>

      {/* If there is an active workout, show it */}
      <ActiveWorkoutWrapper />

      <section className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Quick Start</h2>
          <Button variant="outline" size="sm" asChild>
            <Link href="/templates/new">
              <Plus className="h-4 w-4 mr-1" /> New Routine
            </Link>
          </Button>
        </div>
        
        <TemplatesList />
        
        <div className="mt-4">
          <Button className="w-full" variant="secondary" asChild>
             <Link href="/workout/custom">
               <Play className="h-4 w-4 mr-2" /> Start Empty Workout
             </Link>
          </Button>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Stats</h2>
        <Card>
          <CardHeader>
             <CardTitle className="text-base">This Week</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">3 <span className="text-sm font-normal text-muted-foreground">workouts</span></div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
