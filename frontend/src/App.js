// frontend/src/App.js
import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import './App.css';

const SOCKET_URL = 'http://localhost:3001';

function App() {
  const [sensorData, setSensorData] = useState([]);
  const [unitsStatus, setUnitsStatus] = useState({});
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const socket = io(SOCKET_URL);

    socket.on('connect', () => {
      console.log('🔌 Connecté au backend');
      setIsConnected(true);
    });

    socket.on('disconnect', () => {
      console.log('🔌 Déconnecté du backend');
      setIsConnected(false);
    });

    socket.on('sensorData', (newData) => {
      setSensorData(prev => [newData, ...prev].slice(0, 200));
    });

    socket.on('unitStatusUpdate', (unitStatus) => {
      setUnitsStatus(prev => ({
        ...prev,
        [unitStatus.unitId]: unitStatus
      }));
    });

    return () => socket.disconnect();
  }, []);

  const stats = {
    totalUnits: Object.keys(unitsStatus).length,
    criticalUnits: Object.values(unitsStatus).filter(u => u.healthStatus === 'CRITICAL').length,
    warningUnits: Object.values(unitsStatus).filter(u => u.healthStatus === 'WARNING').length,
    normalUnits: Object.values(unitsStatus).filter(u => u.healthStatus === 'NORMAL').length,
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🚀 NASA Predictive Maintenance</h1>
        <div className="connection-status">
          Status: 
          <span className={isConnected ? 'status-connected' : 'status-disconnected'}>
            {isConnected ? ' 🔗 Connecté' : ' 🔌 Déconnecté'}
          </span>
        </div>
      </header>

      <div className="app-container">
        <div className="sidebar">
          <div className="unit-status">
            <h2>🏭 Unités Actives: {stats.totalUnits}</h2>
            {Object.values(unitsStatus).map(unit => (
              <div key={unit.unitId} className={`unit-card ${unit.healthStatus?.toLowerCase()}`}>
                <h3>Unité {unit.unitId}</h3>
                <p>RUL: {unit.rulPrediction ? `${unit.rulPrediction.toFixed(1)} cycles` : 'N/A'}</p>
                <p>Status: {unit.healthStatus}</p>
                <p>Cycle: {unit.lastCycle}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="main-content">
          <div className="stats-grid">
            <div className="stat-card total">
              <h3>Unités Totales</h3>
              <div className="stat-value">{stats.totalUnits}</div>
            </div>
            <div className="stat-card normal">
              <h3>Normal</h3>
              <div className="stat-value">{stats.normalUnits}</div>
            </div>
            <div className="stat-card warning">
              <h3>Alerte</h3>
              <div className="stat-value">{stats.warningUnits}</div>
            </div>
            <div className="stat-card critical">
              <h3>Critique</h3>
              <div className="stat-value">{stats.criticalUnits}</div>
            </div>
          </div>

          <div className="latest-data">
            <h3>📈 Dernières Données</h3>
            <div className="data-table">
              <table>
                <thead>
                  <tr>
                    <th>Unité</th>
                    <th>Cycle</th>
                    <th>RUL Prédit</th>
                    <th>Status</th>
                    <th>Timestamp</th>
                  </tr>
                </thead>
                <tbody>
                  {sensorData.slice(0, 5).map((data, index) => (
                    <tr key={index}>
                      <td>Unité {data.unit}</td>
                      <td>{data.cycle}</td>
                      <td>{data.rul_prediction ? `${data.rul_prediction.toFixed(1)} cycles` : 'N/A'}</td>
                      <td className={`status-${data.health_status?.toLowerCase() || 'unknown'}`}>
                        {data.health_status || 'UNKNOWN'}
                      </td>
                      <td>{new Date(data.timestamp).toLocaleTimeString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;