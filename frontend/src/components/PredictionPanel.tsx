interface Prediction {
  rul: number
  isCritical: boolean
  timestamp: string
}

interface PredictionPanelProps {
  prediction: Prediction | null
}

export default function PredictionPanel({ prediction }: PredictionPanelProps) {
  const getRULColor = (rul: number) => {
    if (rul < 30) return "text-red-400"
    if (rul < 100) return "text-yellow-400"
    return "text-green-400"
  }

  return (
    <div
      className={`rounded-lg p-6 border ${prediction?.isCritical ? "bg-red-500/10 border-red-500" : "bg-slate-800 border-slate-700"}`}
    >
      <h2 className="text-xl font-bold mb-4">Prédiction RUL</h2>

      {prediction ? (
        <div>
          <p className={`text-4xl font-bold ${getRULColor(prediction.rul)}`}>{prediction.rul.toFixed(1)} cycles</p>
          <p className="text-sm text-slate-400 mt-2">{new Date(prediction.timestamp).toLocaleTimeString()}</p>
          {prediction.isCritical && (
            <div className="mt-4 p-3 bg-red-500/20 border border-red-500 rounded text-red-400 text-sm">
              ⚠️ ALERTE: RUL critique - Maintenance requise!
            </div>
          )}
        </div>
      ) : (
        <p className="text-slate-400">Chargement...</p>
      )}
    </div>
  )
}
