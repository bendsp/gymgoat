'use client'

import { Play, History, Dumbbell, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function BottomNav() {
  const pathname = usePathname()

  const navItems = [
    { label: "Home", icon: Home, href: "/" },
    { label: "Exercises", icon: Dumbbell, href: "/exercises" },
    { label: "History", icon: History, href: "/history" },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 p-2 z-50">
      <div className="container max-w-md mx-auto flex justify-around">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Button
              key={item.href}
              variant="ghost"
              size="sm"
              className={`flex flex-col h-auto py-2 gap-1 ${isActive ? "text-primary" : "text-muted-foreground"}`}
              asChild
            >
              <Link href={item.href}>
                <item.icon className="h-5 w-5" />
                <span className="text-[10px] uppercase font-bold tracking-tight">{item.label}</span>
              </Link>
            </Button>
          )
        })}
      </div>
    </nav>
  )
}
