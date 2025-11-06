#!/usr/bin/env python3
"""
Real-time Sensor Data Simulator for NASA CMAPS Predictive Maintenance System

This script simulates sensor data and sends it to the Next.js API endpoint.
The simulator generates realistic sensor readings that degrade over time,
simulating the approach to component failure.

IMPORTANT: 
1. Adjust the sensor values and degradation rates based on your actual model
2. Ensure the API endpoint URL matches your deployment
3. Install requirements: pip install requests numpy
"""

import requests
import numpy as np
import time
import json
from datetime import datetime

# Configuration
API_ENDPOINT = "http://localhost:3000/api/sensor-data"
SEND_INTERVAL = 1  # Send data every 1 second

# Sensor configuration (14 sensors like NASA CMAPS)
NUM_SENSORS = 14
SENSOR_NAMES = [
    "T2 (°C)", "T24 (°C)", "T30 (°C)", "T50 (°C)",
    "P2 (psi)", "P15 (psi)", "P30 (psi)", "Nf (RPM)",
    "Nc (RPM)", "epr", "ps30", "phi",
    "NRf (RPM)", "NRc (RPM)"
]

# Initial sensor values (adjust to your baseline)
INITIAL_VALUES = np.array([
    518.67, 643.02, 1589.70, 1779.39,
    2.388, 8.545, 0.847, 8070.09,
    12973.38, 1.3048, 2.0, 0.76,
    8181.56, 100.0
])

# Sensor noise levels (standard deviation)
NOISE_LEVELS = np.array([
    2.0, 1.5, 5.0, 5.0,
    0.1, 0.2, 0.05, 50.0,
    100.0, 0.02, 0.05, 0.02,
    50.0, 2.0
])

# Degradation rates (how much each sensor degrades per cycle)
DEGRADATION_RATES = np.array([
    0.05, 0.03, 0.08, 0.06,
    0.01, 0.02, 0.03, 0.1,
    0.05, 0.02, 0.04, 0.01,
    0.08, 0.02
])

class SensorSimulator:
    def __init__(self, total_cycles=500):
        """
        Initialize the sensor simulator
        
        Args:
            total_cycles: Total cycles before predicted failure
        """
        self.current_cycle = 0
        self.total_cycles = total_cycles
        self.current_values = INITIAL_VALUES.copy()
        self.cycle_count = 0
        
    def get_sensor_readings(self):
        """Get current sensor readings with degradation and noise"""
        # Add degradation based on cycle progress
        degradation_factor = 1.0 + (self.current_cycle / self.total_cycles) * 0.3
        
        # Add random noise
        noise = np.random.normal(0, NOISE_LEVELS)
        
        # Apply degradation trends
        degraded_values = self.current_values * degradation_factor + noise
        
        return degraded_values
    
    def predict_rul(self):
        """Calculate Remaining Useful Life"""
        # RUL decreases as we approach total_cycles
        remaining = max(0, self.total_cycles - self.current_cycle)
        # Add some randomness
        remaining += np.random.normal(0, 10)
        return max(0, remaining)
    
    def predict_failure_risk(self):
        """Calculate failure risk percentage"""
        # Risk increases exponentially as RUL decreases
        progress = self.current_cycle / self.total_cycles
        
        if progress < 0.5:
            risk = progress * 20  # Low risk initially
        elif progress < 0.8:
            risk = 20 + (progress - 0.5) * 100  # Risk increases
        else:
            risk = 50 + (progress - 0.8) * 250  # Critical risk zone
        
        # Add randomness
        risk += np.random.normal(0, 5)
        return np.clip(risk, 0, 100)
    
    def step(self):
        """Move to next cycle"""
        self.current_cycle += 1
        self.cycle_count += 1
        
        # Reset cycle after reaching end (continuous simulation)
        if self.current_cycle >= self.total_cycles:
            self.current_cycle = 0
            print("\n[SIMULATOR] Cycle complet - réinitialisation du simulateur\n")
    
    def send_data(self):
        """Send sensor data to the API"""
        readings = self.get_sensor_readings()
        rul = self.predict_rul()
        risk = self.predict_failure_risk()
        
        payload = {
            "sensors": readings.tolist(),
            "rul": float(rul),
            "failureRisk": float(risk),
            "cycle": self.current_cycle,
            "totalCycles": self.total_cycles
        }
        
        try:
            response = requests.post(API_ENDPOINT, json=payload, timeout=5)
            response.raise_for_status()
            
            status = "🟢" if risk < 40 else "🟡" if risk < 70 else "🔴"
            print(f"{status} Cycle {self.cycle_count:04d} | RUL: {rul:6.1f} | Risk: {risk:5.1f}% | "
                  f"T1: {readings[0]:7.2f}°C | Vibration: {readings[1]:7.2f}")
            
        except requests.exceptions.RequestException as e:
            print(f"❌ Erreur d'envoi: {e}")
            print(f"   Assurez-vous que le serveur est en cours d'exécution sur {API_ENDPOINT}")

def main():
    """Main simulation loop"""
    print("=" * 80)
    print("NASA CMAPS - Simulateur de Données Capteurs en Temps Réel")
    print("=" * 80)
    print(f"\nAPI Endpoint: {API_ENDPOINT}")
    print(f"Intervalle d'envoi: {SEND_INTERVAL}s")
    print(f"Nombre de capteurs: {NUM_SENSORS}")
    print(f"\nDémarrage du simulateur... (Ctrl+C pour arrêter)\n")
    
    simulator = SensorSimulator(total_cycles=500)
    
    try:
        while True:
            simulator.send_data()
            simulator.step()
            time.sleep(SEND_INTERVAL)
    except KeyboardInterrupt:
        print("\n\n✋ Simulateur arrêté")
        print(f"Total cycles simulés: {simulator.cycle_count}")

if __name__ == "__main__":
    main()
