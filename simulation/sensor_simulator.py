# simulation/sensor_simulator.py
import pandas as pd
import numpy as np
import tensorflow as tf
import requests
import time
import random
from datetime import datetime

print("🚀 Initialisation du simulateur NASA...")

class SensorSimulator:
    def __init__(self):
        self.sequence_length = 30
        self.current_sequence = []
        self.sensor_columns = [f'sensor_{i:02d}' for i in range(1, 22)]
        
    def generate_sensor_data(self, cycle, unit_id=1):
        """Générer des données de capteurs réalistes"""
        base_values = {
            'unit': unit_id,
            'cycle': cycle,
            'setting_1': random.uniform(0, 1),
            'setting_2': random.uniform(0, 1),
            'setting_3': random.uniform(0, 1)
        }
        
        # Générer des valeurs de capteurs réalistes
        for i in range(1, 22):
            sensor_name = f'sensor_{i:02d}'
            # Simulation de dégradation progressive
            degradation = min(cycle * 0.001, 0.5)
            base_values[sensor_name] = random.uniform(100 + degradation * 50, 500 + degradation * 100)
            
        return base_values
    
    def predict_rul(self, sensor_data):
        """Simuler une prédiction RUL (remplacer par vrai modèle plus tard)"""
        try:
            # Simulation de prédiction - à remplacer par le vrai modèle
            base_rul = 125 - sensor_data['cycle'] * 0.5
            prediction = max(0, base_rul + random.uniform(-10, 10))
            
            return float(prediction)
                
        except Exception as e:
            print(f"❌ Erreur prédiction: {e}")
            return None
    
    def send_to_backend(self, data):
        """Envoyer les données au backend"""
        try:
            response = requests.post(
                'http://localhost:3001/api/sensor-data',
                json=data,
                headers={'Content-Type': 'application/json'},
                timeout=5
            )
            if response.status_code == 200:
                print(f"✅ Unité {data['unit']} - Cycle: {data['cycle']}, RUL: {data.get('rul_prediction', 'N/A')}")
            else:
                print(f"❌ Erreur envoi: {response.status_code}")
        except Exception as e:
            print(f"❌ Erreur connexion backend: {e}")
    
    def start_simulation(self, unit_count=3, interval=3):
        """Démarrer la simulation multi-unités"""
        cycles = {unit_id: 1 for unit_id in range(1, unit_count + 1)}
        
        print(f"🚀 Démarrage simulation {unit_count} unités (interval: {interval}s)...")
        
        try:
            while True:
                for unit_id in range(1, unit_count + 1):
                    # Générer données
                    sensor_data = self.generate_sensor_data(cycles[unit_id], unit_id)
                    
                    # Prédire RUL
                    rul_prediction = self.predict_rul(sensor_data)
                    if rul_prediction is not None:
                        sensor_data['rul_prediction'] = rul_prediction
                        if rul_prediction < 20:
                            sensor_data['health_status'] = 'CRITICAL'
                        elif rul_prediction < 50:
                            sensor_data['health_status'] = 'WARNING'
                        else:
                            sensor_data['health_status'] = 'NORMAL'
                    
                    sensor_data['timestamp'] = datetime.now().isoformat()
                    
                    # Envoyer au backend
                    self.send_to_backend(sensor_data)
                    
                    cycles[unit_id] += 1
                    
                    # Simuler panne aléatoire
                    if random.random() < 0.002:
                        print(f"🚨 PANNE SIMULÉE - Unité {unit_id}")
                        cycles[unit_id] = 1
                
                time.sleep(interval)
                
        except KeyboardInterrupt:
            print("\n⏹️ Simulation arrêtée par l'utilisateur")

def main():
    simulator = SensorSimulator()
    
    print("🎮 Contrôleur de Simulation NASA")
    print("1. Démarrer simulation")
    print("2. Quitter")
    
    while True:
        choice = input("\nChoix: ").strip()
        
        if choice == '1':
            units = int(input("Nombre d'unités à simuler (1-5): ") or "3")
            interval = float(input("Interval en secondes (2-10): ") or "3")
            
            try:
                simulator.start_simulation(units, interval)
            except KeyboardInterrupt:
                print("\n🔄 Retour au menu principal")
                
        elif choice == '2':
            print("👋 Au revoir!")
            break
        else:
            print("❌ Choix invalide")

if __name__ == "__main__":
    main()