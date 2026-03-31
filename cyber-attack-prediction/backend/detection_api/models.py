from django.db import models
from django.contrib.auth.models import User
from django.utils import timezone
import uuid

class ThreatEvent(models.Model):
    """Complete threat event tracking"""
    
    SEVERITY_CHOICES = [
        ('CRITICAL', 'Critical'),
        ('HIGH', 'High'),
        ('MEDIUM', 'Medium'),
        ('LOW', 'Low'),
        ('INFO', 'Informational'),
    ]
    
    STATUS_CHOICES = [
        ('NEW', 'New'),
        ('INVESTIGATING', 'Investigating'),
        ('CONTAINED', 'Contained'),
        ('RESOLVED', 'Resolved'),
        ('FALSE_POSITIVE', 'False Positive'),
    ]
    
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    timestamp = models.DateTimeField(default=timezone.now)
    source_ip = models.GenericIPAddressField()
    destination_ip = models.GenericIPAddressField()
    attack_type = models.CharField(max_length=50)
    severity = models.CharField(max_length=20, choices=SEVERITY_CHOICES)
    confidence_score = models.FloatField()
    risk_score = models.FloatField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='NEW')
    
    # Threat intelligence data
    threat_intel_sources = models.JSONField(default=dict)
    vt_malicious = models.IntegerField(default=0)
    vt_suspicious = models.IntegerField(default=0)
    abuse_confidence = models.IntegerField(default=0)
    otx_pulse_count = models.IntegerField(default=0)
    
    # Network details
    protocol = models.CharField(max_length=10)
    packet_size = models.IntegerField()
    duration = models.FloatField()
    connection_count = models.IntegerField()
    
    # Response actions
    auto_blocked = models.BooleanField(default=False)
    notified = models.BooleanField(default=False)
    investigation_notes = models.TextField(blank=True)
    
    # Assignment
    assigned_to = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    
    class Meta:
        ordering = ['-timestamp']
        indexes = [
            models.Index(fields=['timestamp']),
            models.Index(fields=['severity']),
            models.Index(fields=['status']),
        ]

class AttackPattern(models.Model):
    """Learned attack patterns from ML model"""
    pattern_id = models.CharField(max_length=100, unique=True)
    name = models.CharField(max_length=200)
    description = models.TextField()
    features = models.JSONField()
    detection_count = models.IntegerField(default=0)
    last_seen = models.DateTimeField(auto_now=True)
    created_at = models.DateTimeField(auto_now_add=True)

class SystemAlert(models.Model):
    """System alerts for SOC team"""
    ALERT_TYPES = [
        ('THREAT', 'Threat Detected'),
        ('SYSTEM', 'System Issue'),
        ('PERFORMANCE', 'Performance Alert'),
        ('INTEL', 'Intelligence Update'),
    ]
    
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    timestamp = models.DateTimeField(auto_now_add=True)
    alert_type = models.CharField(max_length=20, choices=ALERT_TYPES)
    title = models.CharField(max_length=200)
    message = models.TextField()
    severity = models.CharField(max_length=20, choices=ThreatEvent.SEVERITY_CHOICES)
    read = models.BooleanField(default=False)
    dismissed = models.BooleanField(default=False)

class AuditLog(models.Model):
    """Complete audit trail"""
    user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True)
    action = models.CharField(max_length=100)
    details = models.JSONField()
    ip_address = models.GenericIPAddressField()
    timestamp = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-timestamp']