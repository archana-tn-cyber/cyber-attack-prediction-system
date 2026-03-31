import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier, VotingClassifier
from sklearn.neural_network import MLPClassifier
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.model_selection import train_test_split, cross_val_score
import joblib
import os
import logging

logger = logging.getLogger(__name__)

class EnsembleThreatDetector:
    """
    Enterprise-grade ensemble ML model combining multiple algorithms
    for maximum accuracy and robustness
    """
    
    def __init__(self):
        self.models = {}
        self.ensemble = None
        self.scaler = StandardScaler()
        self.label_encoder = LabelEncoder()
        self.feature_names = [
            'packet_size', 'duration', 'connection_count', 'byte_rate',
            'packet_rate', 'src_port', 'dst_port', 'protocol_encoded',
            'flag_encoded', 'ttl', 'window_size', 'payload_length'
        ]
        
    def build_ensemble(self):
        """Build voting classifier with multiple models"""
        
        # Model 1: Random Forest - Good for complex patterns
        rf = RandomForestClassifier(
            n_estimators=200,
            max_depth=25,
            min_samples_split=5,
            min_samples_leaf=2,
            random_state=42,
            n_jobs=-1
        )
        
        # Model 2: Gradient Boosting - Good for sequential patterns
        gb = GradientBoostingClassifier(
            n_estimators=150,
            learning_rate=0.1,
            max_depth=5,
            random_state=42
        )
        
        # Model 3: Neural Network - Good for non-linear patterns
        nn = MLPClassifier(
            hidden_layer_sizes=(128, 64, 32),
            activation='relu',
            solver='adam',
            max_iter=500,
            random_state=42,
            early_stopping=True
        )
        
        # Create voting classifier
        self.ensemble = VotingClassifier(
            estimators=[
                ('random_forest', rf),
                ('gradient_boosting', gb),
                ('neural_network', nn)
            ],
            voting='soft',  # Use probability averaging
            weights=[0.4, 0.3, 0.3]  # Weight models based on performance
        )
        
        logger.info("Ensemble model built successfully")
        
    def train(self, training_data, labels):
        """Train the ensemble model"""
        
        # Prepare features
        X = self._extract_features(training_data)
        y = self.label_encoder.fit_transform(labels)
        
        # Scale features
        X_scaled = self.scaler.fit_transform(X)
        
        # Split for validation
        X_train, X_val, y_train, y_val = train_test_split(
            X_scaled, y, test_size=0.2, random_state=42, stratify=y
        )
        
        # Train ensemble
        self.ensemble.fit(X_train, y_train)
        
        # Evaluate
        train_score = self.ensemble.score(X_train, y_train)
        val_score = self.ensemble.score(X_val, y_val)
        
        # Cross-validation score
        cv_scores = cross_val_score(self.ensemble, X_scaled, y, cv=5)
        
        logger.info(f"Ensemble training complete:")
        logger.info(f"  Train accuracy: {train_score:.2%}")
        logger.info(f"  Validation accuracy: {val_score:.2%}")
        logger.info(f"  Cross-validation: {cv_scores.mean():.2%} (+/- {cv_scores.std():.2%})")
        
        return {
            'train_accuracy': train_score,
            'val_accuracy': val_score,
            'cv_mean': cv_scores.mean(),
            'cv_std': cv_scores.std()
        }
    
    def predict(self, traffic_data):
        """Predict with confidence intervals"""
        
        features = self._extract_features([traffic_data])
        features_scaled = self.scaler.transform(features)
        
        # Get prediction and probabilities
        prediction = self.ensemble.predict(features_scaled)[0]
        probabilities = self.ensemble.predict_proba(features_scaled)[0]
        
        attack_type = self.label_encoder.inverse_transform([prediction])[0]
        confidence = float(max(probabilities))
        
        # Get individual model predictions for transparency
        model_predictions = {}
        for name, model in self.ensemble.named_estimators_.items():
            prob = model.predict_proba(features_scaled)[0]
            model_predictions[name] = {
                'prediction': self.label_encoder.inverse_transform([model.predict(features_scaled)[0]])[0],
                'confidence': float(max(prob))
            }
        
        # Calculate risk score with weighted average
        risk_score = confidence * 100
        
        return {
            'attack_type': attack_type,
            'confidence': confidence,
            'risk_score': risk_score,
            'model_predictions': model_predictions,
            'feature_importance': self._get_feature_importance()
        }
    
    def _extract_features(self, data):
        """Extract numerical features from raw data"""
        df = pd.DataFrame(data)
        
        # Encode categorical features
        df['protocol_encoded'] = pd.Categorical(df['protocol']).codes
        df['flag_encoded'] = pd.Categorical(df['flag_status']).codes
        
        features = df[self.feature_names].values
        return features
    
    def _get_feature_importance(self):
        """Get feature importance from random forest component"""
        rf = self.ensemble.named_estimators_['random_forest']
        importance = dict(zip(self.feature_names, rf.feature_importances_))
        return sorted(importance.items(), key=lambda x: x[1], reverse=True)
    
    def save_model(self, path='models/'):
        """Save trained model"""
        os.makedirs(path, exist_ok=True)
        joblib.dump(self.ensemble, os.path.join(path, 'ensemble_model.joblib'))
        joblib.dump(self.scaler, os.path.join(path, 'scaler.joblib'))
        joblib.dump(self.label_encoder, os.path.join(path, 'label_encoder.joblib'))
        logger.info(f"Model saved to {path}")
    
    def load_model(self, path='models/'):
        """Load trained model"""
        self.ensemble = joblib.load(os.path.join(path, 'ensemble_model.joblib'))
        self.scaler = joblib.load(os.path.join(path, 'scaler.joblib'))
        self.label_encoder = joblib.load(os.path.join(path, 'label_encoder.joblib'))
        logger.info(f"Model loaded from {path}")