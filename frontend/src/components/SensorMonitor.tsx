interface SensorMonitorProps {
  sensors: string[]
  sensorData: { [key: string]: number }
}

export default function SensorMonitor({ sensors, sensorData }: SensorMonitorProps) {
  const chartData = sensors.map((sensor) => ({
    name: sensor,
    value: sensorData[sensor] || 0,
  }))

  return (
    <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
      <h2 className="text-xl font-bold mb-4">Données Capteurs en Temps Réel</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        {sensors.map((sensor) => (
          <div key={sensor} className="bg-slate-700 rounded p-3">
            <p className="text-sm text-slate-400">{sensor}</p>
            <p className="text-2xl font-bold text-blue-400">{(sensorData[sensor] || 0).toFixed(2)}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
