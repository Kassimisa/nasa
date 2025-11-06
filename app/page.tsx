"use client"

import { useState, useEffect } from "react"
import DashboardHeader from "@/components/dashboard-header"
import SensorDisplay from "@/components/sensor-display"
import PredictionCard from "@/components/prediction-card"
import AlertsPanel from "@/components/alerts-panel"

interface SensorData {
  timestamp: string
  sensors: number[]
  rul?: number
  failureRisk?: number
}

export default function Home() {
  const [sensorData, setSensorData] = useState<SensorData | null>(null)
  const [history, setHistory] = useState<SensorData[]>([])
  const [isConnected, setIsConnected] = useState(false)
  const [alerts, setAlerts] = useState<string[]>([])

  useEffect(() => {
    const connectToSimulator = async () => {
      try {
        // Poll sensor data every second
        const interval = setInterval(async () => {
          const response = await fetch("/api/sensor-data")
          const data = await response.json()

          if (data) {
            setSensorData(data)
            setHistory((prev) => [...prev.slice(-99), data])
            setIsConnected(true)

            // Check for alerts
            if (data.rul && data.rul < 50) {
              const alert = `⚠️ RUL Warning: ${Math.round(data.rul)} cycles remaining`
              setAlerts((prev) => [alert, ...prev.slice(0, 4)])
            }
          }
        }, 1000)

        return () => clearInterval(interval)
      } catch (error) {
        console.error("Connection error:", error)
        setIsConnected(false)
      }
    }

    connectToSimulator()
  }, [])

  return (
    <main className="min-h-screen bg-background">
      <DashboardHeader isConnected={isConnected} />
      <div className="container mx-auto p-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <SensorDisplay currentData={sensorData} history={history} />
          </div>
          <div>
            <PredictionCard rul={sensorData?.rul} failureRisk={sensorData?.failureRisk} />
          </div>
        </div>

        <AlertsPanel alerts={alerts} />
      </div>
    </main>
  )
}
