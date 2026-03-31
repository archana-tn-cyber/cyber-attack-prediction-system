"""
AbuseIPDB API Integration
Free tier: 1000 requests per day, 5 requests per minute
"""

import requests
import os
import time
from dotenv import load_dotenv
from datetime import datetime

load_dotenv()

class AbuseIPDB:
    """
    AbuseIPDB API client for checking IP reputation
    """
    
    def __init__(self):
        self.api_key = os.getenv('ABUSEIPDB_API_KEY')
        self.base_url = "https://api.abuseipdb.com/api/v2"
        self.last_request_time = 0
        self.rate_limit = 5  # 5 requests per minute
        
        print(f"[AbuseIPDB] Initialized")
        if not self.api_key or self.api_key == "your_abuseipdb_key_here":
            print("[WARNING] AbuseIPDB API key not configured properly!")
            print(f"[DEBUG] Current API key: {self.api_key[:10]}..." if self.api_key else "[DEBUG] No API key found")
        else:
            print(f"[AbuseIPDB] API key configured: {self.api_key[:10]}...")
    
    def _rate_limit(self):
        """Ensure we don't exceed rate limits"""
        current_time = time.time()
        time_since_last = current_time - self.last_request_time
        min_interval = 60 / self.rate_limit
        
        if time_since_last < min_interval:
            sleep_time = min_interval - time_since_last
            print(f"[AbuseIPDB] Rate limiting: sleeping for {sleep_time:.2f}s")
            time.sleep(sleep_time)
        
        self.last_request_time = time.time()
    
    def check_ip(self, ip_address, max_age_in_days=90):
        """
        Check IP reputation on AbuseIPDB
        
        Args:
            ip_address: IP to check
            max_age_in_days: How far back to check reports (1-365)
        
        Returns:
            Dictionary with threat intelligence data
        """
        self._rate_limit()
        
        url = f"{self.base_url}/check"
        headers = {
            'Key': self.api_key,
            'Accept': 'application/json'
        }
        params = {
            'ipAddress': ip_address,
            'maxAgeInDays': max_age_in_days,
            'verbose': True
        }
        
        try:
            print(f"[AbuseIPDB] Checking IP: {ip_address}")
            response = requests.get(url, headers=headers, params=params, timeout=10)
            
            if response.status_code == 200:
                data = response.json()['data']
                
                # Calculate risk level based on abuse confidence score
                abuse_score = data['abuseConfidenceScore']
                
                if abuse_score >= 75:
                    risk_level = "CRITICAL"
                    severity = "🔴 CRITICAL"
                elif abuse_score >= 50:
                    risk_level = "HIGH"
                    severity = "🟠 HIGH"
                elif abuse_score >= 25:
                    risk_level = "MEDIUM"
                    severity = "🟡 MEDIUM"
                elif abuse_score > 0:
                    risk_level = "LOW"
                    severity = "🟢 LOW"
                else:
                    risk_level = "NONE"
                    severity = "⚪ CLEAN"
                
                result = {
                    'ip': ip_address,
                    'source': 'AbuseIPDB',
                    'abuse_confidence_score': abuse_score,
                    'risk_level': risk_level,
                    'severity': severity,
                    'country_code': data.get('countryCode', 'Unknown'),
                    'country_name': data.get('countryName', 'Unknown'),
                    'isp': data.get('isp', 'Unknown'),
                    'domain': data.get('domain', 'Unknown'),
                    'total_reports': data['totalReports'],
                    'last_reported': data.get('lastReportedAt', 'Never'),
                    'reports': [],
                    'malicious': abuse_score > 50,
                    'timestamp': datetime.now().isoformat()
                }
                
                # Add recent reports (up to 5)
                if 'reports' in data:
                    for report in data['reports'][:5]:
                        result['reports'].append({
                            'reported_at': report.get('reportedAt', ''),
                            'comment': report.get('comment', '')[:100],
                            'categories': report.get('categories', []),
                            'reporter_id': report.get('reporterId', '')
                        })
                
                print(f"[AbuseIPDB] ✅ Abuse confidence for {ip_address}: {abuse_score}% ({severity})")
                return result
                
            elif response.status_code == 429:
                print(f"[AbuseIPDB] ❌ Rate limit exceeded")
                time.sleep(60)
                return None
            elif response.status_code == 401:
                print(f"[AbuseIPDB] ❌ Unauthorized - Check your API key")
                return None
            elif response.status_code == 404:
                print(f"[AbuseIPDB] IP not found in database")
                return {
                    'ip': ip_address,
                    'source': 'AbuseIPDB',
                    'abuse_confidence_score': 0,
                    'risk_level': 'UNKNOWN',
                    'severity': '⚪ NO DATA',
                    'total_reports': 0,
                    'malicious': False,
                    'message': 'No reports found for this IP'
                }
            else:
                print(f"[AbuseIPDB] ❌ Error {response.status_code}: {response.text[:100]}")
                return None
                
        except requests.exceptions.Timeout:
            print(f"[AbuseIPDB] ❌ Timeout for {ip_address}")
            return None
        except Exception as e:
            print(f"[AbuseIPDB] ❌ Exception: {e}")
            return None
    
    def get_blacklist(self, confidence_minimum=90, limit=100):
        """
        Get list of most reported IPs
        
        Args:
            confidence_minimum: Minimum abuse confidence (25-100)
            limit: Number of IPs to return (max 10000)
        """
        url = f"{self.base_url}/blacklist"
        headers = {
            'Key': self.api_key,
            'Accept': 'application/json'
        }
        params = {
            'confidenceMinimum': confidence_minimum,
            'limit': min(limit, 10000)
        }
        
        try:
            print(f"[AbuseIPDB] Fetching blacklist (confidence > {confidence_minimum}%)")
            response = requests.get(url, headers=headers, params=params, timeout=15)
            
            if response.status_code == 200:
                data = response.json()
                print(f"[AbuseIPDB] ✅ Retrieved {len(data.get('data', []))} blacklisted IPs")
                return data
            else:
                print(f"[AbuseIPDB] ❌ Error fetching blacklist: {response.status_code}")
                return None
        except Exception as e:
            print(f"[AbuseIPDB] ❌ Blacklist error: {e}")
            return None

# For testing
if __name__ == "__main__":
    abuse = AbuseIPDB()
    
    # Test with Google DNS
    print("\n" + "="*60)
    print("Testing AbuseIPDB with 8.8.8.8")
    print("="*60)
    result = abuse.check_ip("8.8.8.8")
    if result:
        print(f"\nIP: {result['ip']}")
        print(f"Abuse Confidence: {result['abuse_confidence_score']}%")
        print(f"Risk Level: {result['risk_level']}")
        print(f"Country: {result['country_name']}")
        print(f"ISP: {result['isp']}")
        print(f"Total Reports: {result['total_reports']}")