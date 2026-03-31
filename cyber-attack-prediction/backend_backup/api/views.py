from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
import random
from datetime import datetime

# Simulated data for demonstration
attack_types = ['Normal', 'DDoS', 'Port Scan', 'Brute Force', 'Botnet', 'Malware']
threat_levels = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']

@api_view(['GET'])
def system_status(request):
    return Response({
        'system': 'Cyber Attack Prediction & Prevention System',
        'version': '1.0.0',
        'status': 'active',
        'timestamp': datetime.now().isoformat()
    })

@api_view(['GET'])
def dashboard_data(request):
    return Response({
        'threat_level': random.choice(threat_levels),
        'risk_score': random.randint(0, 100),
        'packets_analyzed': random.randint(1000, 10000),
        'active_alerts': random.randint(0, 10),
        'attack_distribution': {
            'Normal': random.randint(10, 50),
            'DDoS': random.randint(0, 20),
            'Port Scan': random.randint(0, 15),
            'Brute Force': random.randint(0, 10),
            'Botnet': random.randint(0, 8),
            'Malware': random.randint(0, 12)
        }
    })

@api_view(['POST'])
def predict_attack(request):
    # Simulate ML prediction
    prediction = random.choice(attack_types)
    confidence = random.uniform(0.6, 0.99)
    risk_score = confidence * 100 if prediction != 'Normal' else random.uniform(0, 30)
    
    return Response({
        'prediction': {
            'attack_type': prediction,
            'confidence': confidence,
            'risk_score': risk_score,
            'timestamp': datetime.now().isoformat()
        },
        'visualization': {
            'threat_meter': risk_score,
            'attack_type': prediction,
            'requires_action': prediction != 'Normal'
        },
        'terminal_logs': [
            f"[{datetime.now().strftime('%H:%M:%S')}] [INFO] Analyzing network packet...",
            f"[{datetime.now().strftime('%H:%M:%S')}] [AI] Running anomaly detection...",
            f"[{datetime.now().strftime('%H:%M:%S')}] [ML] Confidence: {confidence:.2%}",
            f"[{datetime.now().strftime('%H:%M:%S')}] [ALERT] {prediction} detected!"
        ]
    })

@api_view(['GET'])
def traffic_history(request):
    history = []
    for i in range(20):
        history.append({
            'timestamp': datetime.now().isoformat(),
            'src_ip': f"192.168.1.{random.randint(1,255)}",
            'dst_ip': f"10.0.0.{random.randint(1,255)}",
            'protocol': random.choice(['TCP', 'UDP', 'ICMP']),
            'attack_type': random.choice(attack_types),
            'risk_score': random.randint(0, 100)
        })
    return Response({'history': history})

@api_view(['GET'])
def attack_statistics(request):
    total = random.randint(500, 2000)
    return Response({
        'total_analyzed': total,
        'normal_percentage': random.uniform(40, 70),
        'ddos_percentage': random.uniform(5, 20),
        'port_scan_percentage': random.uniform(3, 15),
        'brute_force_percentage': random.uniform(2, 10),
        'botnet_percentage': random.uniform(1, 8),
        'malware_percentage': random.uniform(1, 10)
    })