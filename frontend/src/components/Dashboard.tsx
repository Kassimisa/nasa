interface DashboardProps {
  isConnected: boolean
}

export default function Dashboard({ isConnected }: DashboardProps) {
  return (
    <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold mb-2">NASA Platform - Prédiction Pannes</h1>
          <p className="text-slate-400">Monitoring temps réel des données capteurs</p>
        </div>
        <div
          className={`px-4 py-2 rounded-lg font-semibold ${isConnected ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}
        >
          {isConnected ? "🟢 Connecté" : "🔴 Déconnecté"}
        </div>
      </div>
    </div>
  )
}
