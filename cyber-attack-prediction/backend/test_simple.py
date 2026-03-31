# test_simple.py
print("Testing imports...")

try:
    from services.abuseipdb import AbuseIPDB
    print("✓ AbuseIPDB imported")
except Exception as e:
    print(f"✗ Failed to import AbuseIPDB: {e}")

print("\nChecking environment...")
import os
from dotenv import load_dotenv
load_dotenv()

api_key = os.getenv('ABUSEIPDB_API_KEY')
if api_key:
    print(f"✓ API Key found: {api_key[:10]}...")
else:
    print("✗ No API key found in .env")

print("\nDone!")