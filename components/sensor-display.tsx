"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface SensorData {
  timestamp: string
  sensors: number[]
}

interface SensorDisplayProps {
  currentData: SensorData | null
  history: SensorData[]
}

export default function SensorDisplay({ currentData, history }: SensorDisplayProps) {
  // Prepare chart data - show last 30 readings
  const chartData = history.slice(-30).map((data, idx) => ({
    time: idx,
    sensor1: data.sensors[0],
    sensor2: data.sensors[1],
    sensor3: data.sensors[2],
    sensor4: data.sensors[3],
  }))

  // Current sensor values
  const sensorNames = ["Température (°C)", "Vibration (mm/s)", "Pression (bar)", "Humidité (%)"]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Données des Capteurs en Temps Réel</CardTitle>
        <CardDescription>Évolution des 4 principaux capteurs</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Current Values Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {currentData?.sensors.slice(0, 4).map((value, idx) => (
            <div key={idx} className="bg-muted/50 p-4 rounded-lg border">
              <div className="text-sm text-muted-foreground">{sensorNames[idx]}</div>
              <div className="text-2xl font-bold mt-1">{value.toFixed(2)}</div>
            </div>
          ))}
        </div>

        {/* Chart */}
        {chartData.length > 0 && (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="sensor1" stroke="hsl(var(--chart-1))" isAnimationActive={false} />
              <Line type="monotone" dataKey="sensor2" stroke="hsl(var(--chart-2))" isAnimationActive={false} />
              <Line type="monotone" dataKey="sensor3" stroke="hsl(var(--chart-3))" isAnimationActive={false} />
              <Line type="monotone" dataKey="sensor4" stroke="hsl(var(--chart-4))" isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  )
}
