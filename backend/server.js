// backend/server.js
const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

let sensorData = [];
let unitsStatus = {};

app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'NASA Backend Running',
    timestamp: new Date().toISOString()
  });
});

app.post('/api/sensor-data', (req, res) => {
  try {
    const data = req.body;
    
    if (!data.timestamp) {
      data.timestamp = new Date().toISOString();
    }
    
    sensorData.unshift(data);
    
    if (sensorData.length > 1000) {
      sensorData = sensorData.slice(0, 1000);
    }
    
    const unitId = data.unit;
    unitsStatus[unitId] = {
      unitId,
      lastCycle: data.cycle,
      rulPrediction: data.rul_prediction || null,
      healthStatus: data.health_status || 'UNKNOWN',
      lastUpdate: data.timestamp,
      sensorReadings: data
    };
    
    io.emit('sensorData', data);
    io.emit('unitStatusUpdate', unitsStatus[unitId]);
    
    res.json({ status: 'success', message: 'Data received' });
    
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/sensor-history', (req, res) => {
  const limit = parseInt(req.query.limit) || 100;
  const unitId = req.query.unit;
  
  let filteredData = sensorData;
  if (unitId) {
    filteredData = sensorData.filter(data => data.unit == unitId);
  }
  
  res.json({
    data: filteredData.slice(0, limit),
    total: filteredData.length
  });
});

app.get('/api/units-status', (req, res) => {
  res.json({
    units: Object.values(unitsStatus),
    totalUnits: Object.keys(unitsStatus).length,
    timestamp: new Date().toISOString()
  });
});

io.on('connection', (socket) => {
  console.log('🔌 Client connecté:', socket.id);
  
  socket.emit('initialData', {
    sensorData: sensorData.slice(0, 50),
    unitsStatus: unitsStatus
  });
  
  socket.on('disconnect', () => {
    console.log('🔌 Client déconnecté:', socket.id);
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`🚀 NASA Backend running on port ${PORT}`);
});