import { AlertCircle, TrendingDown } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface PredictionCardProps {
  rul?: number
  failureRisk?: number
}

export default function PredictionCard({ rul, failureRisk }: PredictionCardProps) {
  const riskLevel = failureRisk ? (failureRisk > 70 ? "critical" : failureRisk > 40 ? "warning" : "normal") : "unknown"

  const getRiskColor = () => {
    switch (riskLevel) {
      case "critical":
        return "text-red-600 bg-red-50 dark:bg-red-950"
      case "warning":
        return "text-orange-600 bg-orange-50 dark:bg-orange-950"
      default:
        return "text-green-600 bg-green-50 dark:bg-green-950"
    }
  }

  const getRiskLabel = () => {
    switch (riskLevel) {
      case "critical":
        return "CRITIQUE"
      case "warning":
        return "ALERTE"
      default:
        return "NORMAL"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Prédiction</CardTitle>
        <CardDescription>État du système</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* RUL Card */}
        <div className="bg-muted/50 p-4 rounded-lg border">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="w-4 h-4" />
            <span className="text-sm text-muted-foreground">Durée Utile Restante (RUL)</span>
          </div>
          <div className="text-3xl font-bold">{rul !== undefined ? Math.round(rul) : "--"} cycles</div>
        </div>

        {/* Risk Level */}
        <div className={`p-4 rounded-lg border flex items-center gap-3 ${getRiskColor()}`}>
          <AlertCircle className="w-5 h-5" />
          <div>
            <div className="font-semibold text-sm">{getRiskLabel()}</div>
            <div className="text-xs opacity-75">
              {failureRisk !== undefined ? `${Math.round(failureRisk)}% de risque` : "--"}
            </div>
          </div>
        </div>

        {/* Recommendation */}
        <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 p-3 rounded-lg">
          <p className="text-sm text-blue-900 dark:text-blue-100">
            {riskLevel === "critical"
              ? "Intervention urgente requise! Arrêter l'équipement immédiatement."
              : riskLevel === "warning"
                ? "Planifier une maintenance préventive dans les prochains jours."
                : "État nominal. Continuer la surveillance."}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
