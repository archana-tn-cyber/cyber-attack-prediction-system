from rest_framework import serializers

class TrafficDataSerializer(serializers.Serializer):
    src_ip = serializers.IPAddressField(required=False)
    dst_ip = serializers.IPAddressField(required=False)
    protocol = serializers.CharField(required=False, max_length=10)
    packet_size = serializers.IntegerField(required=False, min_value=0)
    duration = serializers.FloatField(required=False, min_value=0)
    connection_count = serializers.IntegerField(required=False, min_value=0)
    byte_rate = serializers.IntegerField(required=False, min_value=0)
    packet_rate = serializers.IntegerField(required=False, min_value=0)
    src_port = serializers.IntegerField(required=False, min_value=0, max_value=65535)
    dst_port = serializers.IntegerField(required=False, min_value=0, max_value=65535)