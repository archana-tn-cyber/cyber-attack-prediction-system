import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler, LabelEncoder
import joblib
import os

class ThreatDetectionModel:
    def __init__(self):
        self.model = RandomForestClassifier(
            n_estimators=50,
            max_depth=10,
            random_state=42
        )
        self.scaler = StandardScaler()
        self.label_encoder = LabelEncoder()
        
    def train(self, training_data):
        # Prepare features
        X = []
        y = []
        
        for data in training_data:
            features = [
                data.get('packet_size', 0),
                data.get('duration', 0),
                data.get('connection_count', 0),
                data.get('byte_rate', 0),
                data.get('packet_rate', 0)
            ]
            X.append(features)
            y.append(data['attack_type'])
        
        X = np.array(X)
        y = self.label_encoder.fit_transform(y)
        
        # Scale features
        X = self.scaler.fit_transform(X)
        
        # Train model
        self.model.fit(X, y)
        
        return self.model.score(X, y)
    
    def predict(self, features):
        X = np.array([[
            features.get('packet_size', 0),
            features.get('duration', 0),
            features.get('connection_count', 0),
            features.get('byte_rate', 0),
            features.get('packet_rate', 0)
        ]])
        
        X = self.scaler.transform(X)
        prediction = self.model.predict(X)[0]
        probabilities = self.model.predict_proba(X)[0]
        
        return {
            'attack_type': self.label_encoder.inverse_transform([prediction])[0],
            'confidence': float(max(probabilities))
        }