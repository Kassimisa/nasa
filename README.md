# NASA Platform - Prédiction Pannes Moteurs

Plateforme complète de visualisation et prédiction de pannes moteurs utilisant l'apprentissage automatique sur les données NASA CMAPS.

## Architecture

\`\`\`
NASA-PLATFORM/
├── backend/              # API Node.js/Express
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/             # Application React
│   ├── src/
│   │   ├── components/
│   │   ├── App.tsx
│   │   └── index.tsx
│   └── package.json
├── models/              # Modèles ML
│   └── modele_prediction_pannes.h5
├── simulation/          # Simulateur Python
│   ├── sensor_simulator.py
│   ├── requirements.txt
│   └── run_simulator.sh
└── README.md
\`\`\`

## Installation

### 1. Backend (Node.js)

\`\`\`bash
cd backend
npm install
cp .env.example .env
npm start
\`\`\`

Le serveur démarre sur `http://localhost:5000`

### 2. Frontend (React)

\`\`\`bash
cd frontend
npm install
npm start
\`\`\`

L'application ouvre à `http://localhost:3000`

### 3. Simulateur Python

\`\`\`bash
cd simulation
pip install -r requirements.txt
python sensor_simulator.py
\`\`\`

## Utilisation

1. Assurez-vous que le **backend** est démarré (port 5000)
2. Lancez le **simulateur** Python dans un terminal séparé
3. Ouvrez le **frontend** dans votre navigateur
4. Observez les données capteurs en temps réel et les prédictions

## Configuration du Modèle

Pour adapter la plateforme à votre modèle:

### 1. Placer le modèle
\`\`\`
Copiez votre modèle H5 dans: models/modele_prediction_pannes.h5
\`\`\`

### 2. Ajuster les capteurs (backend/server.js)
\`\`\`javascript
const SENSOR_NAMES = [
  'T2', 'T24', 'T30', 'T50', 'P2', 'P15', 'P30',
  'Nf', 'Nc', 'epr', 'Ps30', 'phi', 'NRf', 'NRc'
];
\`\`\`

### 3. Ajuster le simulateur (simulation/sensor_simulator.py)
\`\`\`python
INITIAL_VALUES = {
    'T2': 518.67,
    'T24': 641.82,
    # ... adapter selon votre dataset
}
\`\`\`

## API Endpoints

### POST /api/sensor-data
Envoie les données capteurs
\`\`\`json
{
  "timestamp": "2024-01-15T10:30:00",
  "sensors": {
    "T2": 518.67,
    "T24": 641.82,
    ...
  }
}
\`\`\`

### POST /api/predict
Fait une prédiction RUL
\`\`\`json
{
  "sensorData": [518.67, 641.82, 1050.46, ...]
}
\`\`\`

### GET /api/sensors
Liste les capteurs disponibles

### GET /api/sensor-history/:sensorName
Récupère l'historique d'un capteur

## Dépannage

**Erreur de connexion au backend?**
- Vérifiez que le backend est démarré sur le port 5000
- Vérifiez les logs du serveur Node.js

**Simulateur ne trouve pas l'API?**
- Assurez-vous que le backend est démarré avant le simulateur
- Vérifiez l'URL dans `API_BASE_URL`

**Modèle non chargé?**
- Placez votre modèle H5 dans le dossier `models/`
- Mettez à jour le chemin dans `backend/server.js`

## Technologies

- **Backend**: Node.js, Express, TensorFlow.js
- **Frontend**: React, Tailwind CSS, Recharts
- **Simulation**: Python, Requests
- **ML**: TensorFlow/Keras
