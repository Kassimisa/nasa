#!/bin/bash

echo "Démarrage du simulateur Python..."
echo "Assurez-vous que le backend est démarré (port 5000)"
echo ""

if ! command -v python3 &> /dev/null; then
    echo "Erreur: Python3 n'est pas installé"
    exit 1
fi

pip install -r requirements.txt
python3 sensor_simulator.py
