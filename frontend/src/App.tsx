"use client"

import { useState, useEffect } from "react"
import Dashboard from "./components/Dashboard"
import SensorMonitor from "./components/SensorMonitor"
import PredictionPanel from "./components/PredictionPanel"
import AlertsPanel from "./components/AlertsPanel"
import axios from "axios"

const API_BASE_URL = "http://localhost:5000/api"

interface SensorData {
  [key: string]: number
}

interface Prediction {
  rul: number
  isCritical: boolean
  timestamp: string
}

export default function App() {
  const [sensors, setSensors] = useState<string[]>([])
  const [sensorData, setSensorData] = useState<SensorData>({})
  const [prediction, setPrediction] = useState<Prediction | null>(null)
  const [alerts, setAlerts] = useState<string[]>([])
  const [isConnected, setIsConnected] = useState(false)

  // Charger la liste des capteurs
  useEffect(() => {
    const fetchSensors = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/sensors`)
        setSensors(response.data.sensors)
        setIsConnected(true)
      } catch (error) {
        console.error("Erreur de connexion au backend:", error)
        setIsConnected(false)
      }
    }

    fetchSensors()
  }, [])

  // Écouter les données capteurs en temps réel
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        // Récupérer les dernières données de tous les capteurs
        const latestData: SensorData = {}

        for (const sensor of sensors) {
          const response = await axios.get(`${API_BASE_URL}/sensor-history/${sensor}`)
          const history = response.data
          if (history.length > 0) {
            latestData[sensor] = history[history.length - 1].value
          }
        }

        setSensorData(latestData)

        // Faire une prédiction si on a les données
        if (Object.keys(latestData).length === sensors.length) {
          const sensorValues = sensors.map((s) => latestData[s])
          const predictionResponse = await axios.post(`${API_BASE_URL}/predict`, {
            sensorData: sensorValues,
          })

          setPrediction(predictionResponse.data)

          // Gérer les alertes
          if (predictionResponse.data.isCritical) {
            const newAlert = `ALERTE: RUL critique (${predictionResponse.data.rul.toFixed(1)}) à ${new Date().toLocaleTimeString()}`
            setAlerts((prev) => [newAlert, ...prev].slice(0, 10))
          }
        }
      } catch (error) {
        console.error("Erreur lors de la récupération des données:", error)
      }
    }, 2000) // Mise à jour toutes les 2 secondes

    return () => clearInterval(interval)
  }, [sensors])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8">
      <Dashboard isConnected={isConnected} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <div className="lg:col-span-2">
          <SensorMonitor sensors={sensors} sensorData={sensorData} />
        </div>
        <div className="space-y-6">
          <PredictionPanel prediction={prediction} />
          <AlertsPanel alerts={alerts} />
        </div>
      </div>
    </div>
  )
}
