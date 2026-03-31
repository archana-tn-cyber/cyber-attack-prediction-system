from .data_generator import NetworkTrafficGenerator
import random
from datetime import datetime

class RealTimeDetector:
    def __init__(self):
        self.generator = NetworkTrafficGenerator()
        self.is_running = False
        self.detection_history = []
        
    def start_monitoring(self):
        self.is_running = True
        print("[SOC] Real-time monitoring activated")
        
    def predict_attack(self, traffic_data=None):
        if traffic_data is None:
            traffic_data = self.generator.generate_sample()
        
        # Simulate ML prediction
        confidence = random.uniform(0.7, 0.99)
        
        return {
            'attack_type': traffic_data['attack_type'],
            'confidence': confidence,
            'risk_score': confidence * 100 if traffic_data['attack_type'] != 'Normal' else random.uniform(0, 30),
            'timestamp': traffic_data['timestamp']
        }