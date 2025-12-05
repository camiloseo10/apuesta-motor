import type React from "react"
import { AlertTriangle } from "lucide-react"

interface StatsWarningProps {
  children: React.ReactNode
}

export default function StatsWarning({ children }: StatsWarningProps) {
  return (
    <div className="stats-warning">
      <AlertTriangle className="h-5 w-5 text-amber-600" />
      <p className="text-sm">{children}</p>
    </div>
  )
}
