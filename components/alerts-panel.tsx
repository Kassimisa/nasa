import { AlertTriangle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface AlertsPanelProps {
  alerts: string[]
}

export default function AlertsPanel({ alerts }: AlertsPanelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          Alertes Système
        </CardTitle>
        <CardDescription>{alerts.length === 0 ? "Aucune alerte" : `${alerts.length} alerte(s)`}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {alerts.length === 0 ? (
            <p className="text-sm text-muted-foreground">Système fonctionnant normalement</p>
          ) : (
            alerts.map((alert, idx) => (
              <div
                key={idx}
                className="bg-orange-50 dark:bg-orange-950 border border-orange-200 dark:border-orange-800 p-3 rounded-lg"
              >
                <p className="text-sm text-orange-900 dark:text-orange-100">{alert}</p>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
