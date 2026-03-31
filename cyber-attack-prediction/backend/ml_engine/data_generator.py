import random
import numpy as np
from datetime import datetime

class NetworkTrafficGenerator:
    def __init__(self):
        self.protocols = ['TCP', 'UDP', 'ICMP', 'HTTP', 'HTTPS', 'DNS']
        self.attack_types = ['Normal', 'DDoS', 'Port_Scan', 'Brute_Force', 'Botnet', 'Malware']
        
    def generate_sample(self):
        attack_type = random.choice(self.attack_types)
        
        # Generate features based on attack type
        if attack_type == 'Normal':
            features = {
                'packet_size': random.randint(64, 1500),
                'duration': random.uniform(0.1, 10),
                'connection_count': random.randint(1, 50),
                'byte_rate': random.randint(1000, 10000),
                'packet_rate': random.randint(10, 100)
            }
        elif attack_type == 'DDoS':
            features = {
                'packet_size': random.randint(40, 100),
                'duration': random.uniform(0.01, 1),
                'connection_count': random.randint(1000, 10000),
                'byte_rate': random.randint(50000, 200000),
                'packet_rate': random.randint(1000, 10000)
            }
        else:
            features = {
                'packet_size': random.randint(40, 800),
                'duration': random.uniform(0.1, 5),
                'connection_count': random.randint(50, 1000),
                'byte_rate': random.randint(5000, 50000),
                'packet_rate': random.randint(50, 1000)
            }
        
        return {
            'timestamp': datetime.now().isoformat(),
            'src_ip': f"192.168.{random.randint(1,254)}.{random.randint(1,254)}",
            'dst_ip': f"10.0.{random.randint(1,254)}.{random.randint(1,254)}",
            'protocol': random.choice(self.protocols),
            'attack_type': attack_type,
            'flag_status': random.choice(['SYN', 'ACK', 'PSH', 'URG']),
            'src_port': random.randint(1024, 65535),
            'dst_port': random.randint(1, 1024),
            **features
        }