"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

export function ModeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <Button
        variant="ghost"
        size="icon"
        className="h-9 w-9 rounded-lg text-muted-foreground"
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
        {theme === "dark" ? (
            <Sun className="h-4.5 w-4.5" />
        ) : (
            <Moon className="h-4.5 w-4.5" />
        )}
    </Button>
  )
}