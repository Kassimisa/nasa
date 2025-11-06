// NOTE: This is a placeholder. You need to integrate your Keras model here.
// Install: npm install @tensorflow/tfjs @tensorflow/tfjs-node

import * as tf from "@tensorflow/tfjs"

const model: tf.LayersModel | null = null

// Load model on startup (adjust path to your model location)
async function loadModel() {
  if (model) return model
  try {
    // Replace with your actual model path
    // model = await tf.loadLayersModel('file://./public/models/modele_prediction_pannes.h5')
    console.log("Model loaded")
  } catch (error) {
    console.error("Failed to load model:", error)
  }
  return model
}

export async function POST(request: Request) {
  try {
    const { sensors } = await request.json()

    await loadModel()

    if (!model) {
      return Response.json({ error: "Model not loaded" }, { status: 500 })
    }

    // Prepare input - normalize sensor values (adjust based on your model)
    const input = tf.tensor2d([sensors])

    // Make prediction
    const prediction = model.predict(input) as tf.Tensor
    const result = await prediction.data()

    const rul = result[0] || 100
    const failureRisk = result[1] ? result[1] * 100 : 0

    // Cleanup
    input.dispose()
    prediction.dispose()

    return Response.json({ rul, failureRisk })
  } catch (error) {
    console.error("Prediction error:", error)
    return Response.json({ error: "Prediction failed" }, { status: 500 })
  }
}
