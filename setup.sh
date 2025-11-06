#!/bin/bash

echo "Setup NASA Platform..."
echo ""

echo "1. Installation Backend..."
cd backend
npm install
cp .env.example .env
cd ..

echo ""
echo "2. Installation Frontend..."
cd frontend
npm install
cd ..

echo ""
echo "3. Installation Simulation..."
cd simulation
pip install -r requirements.txt
cd ..

echo ""
echo "✓ Installation terminée!"
echo ""
echo "Pour démarrer:"
echo "  Terminal 1: cd backend && npm start"
echo "  Terminal 2: cd frontend && npm start"
echo "  Terminal 3: cd simulation && python sensor_simulator.py"
