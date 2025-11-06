// This endpoint stores the latest sensor reading and returns it to the frontend

let latestSensorData: {
  timestamp: string
  sensors: number[]
  rul?: number
  failureRisk?: number
} | null = null

export async function GET() {
  // If no data yet, return empty
  if (!latestSensorData) {
    return Response.json(null)
  }

  return Response.json(latestSensorData)
}

export async function POST(request: Request) {
  try {
    const data = await request.json()
    latestSensorData = {
      timestamp: new Date().toISOString(),
      sensors: data.sensors,
      rul: data.rul,
      failureRisk: data.failureRisk,
    }
    return Response.json({ success: true })
  } catch (error) {
    return Response.json({ error: "Invalid data" }, { status: 400 })
  }
}
