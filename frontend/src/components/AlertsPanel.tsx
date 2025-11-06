interface AlertsPanelProps {
  alerts: string[]
}

export default function AlertsPanel({ alerts }: AlertsPanelProps) {
  return (
    <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
      <h2 className="text-xl font-bold mb-4">Alertes</h2>

      <div className="space-y-2 max-h-64 overflow-y-auto">
        {alerts.length === 0 ? (
          <p className="text-slate-400 text-sm">Aucune alerte pour le moment</p>
        ) : (
          alerts.map((alert, idx) => (
            <div key={idx} className="p-3 bg-red-500/10 border border-red-500/30 rounded text-sm text-red-400">
              {alert}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
