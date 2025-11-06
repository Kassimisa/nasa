import { Activity } from "lucide-react"

interface DashboardHeaderProps {
  isConnected: boolean
}

export default function DashboardHeader({ isConnected }: DashboardHeaderProps) {
  return (
    <header className="border-b bg-card">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Activity className="w-8 h-8 text-primary" />
          <div>
            <h1 className="text-2xl font-bold">Système de Prédiction des Pannes</h1>
            <p className="text-sm text-muted-foreground">Simulation temps réel des données capteurs</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${isConnected ? "bg-green-500 animate-pulse" : "bg-gray-500"}`} />
          <span className="text-sm text-muted-foreground">{isConnected ? "Connecté" : "Déconnecté"}</span>
        </div>
      </div>
    </header>
  )
}
