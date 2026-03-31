# ML Models configuration
from django.db import models

class TrafficLog(models.Model):
    ATTACK_TYPES = [
        ('normal', 'Normal Traffic'),
        ('ddos', 'DDoS Attack'),
        ('port_scan', 'Port Scan'),
        ('brute_force', 'Brute Force'),
        ('botnet', 'Botnet'),
        ('malware', 'Malware'),
    ]
    
    timestamp = models.DateTimeField(auto_now_add=True)
    src_ip = models.GenericIPAddressField()
    dst_ip = models.GenericIPAddressField()
    protocol = models.CharField(max_length=10)
    attack_type = models.CharField(max_length=20, choices=ATTACK_TYPES)
    risk_score = models.FloatField(default=0)
    packet_size = models.IntegerField(default=0)
    duration = models.FloatField(default=0)
    connection_count = models.IntegerField(default=0)
    
    class Meta:
        ordering = ['-timestamp']