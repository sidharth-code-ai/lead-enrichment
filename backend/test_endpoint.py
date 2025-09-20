import requests

# Test the enrich-leads endpoint
url = "http://localhost:8000/api/v1/enrich-leads"

# Create a simple CSV content
csv_content = """business_name,website
ABC Company,https://www.example.com
XYZ Corp,https://www.google.com
Test Business,https://www.github.com"""

files = {'csv_file': ('test.csv', csv_content, 'text/csv')}

try:
    response = requests.post(url, files=files)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
    print(f"Headers: {response.headers}")
except Exception as e:
    print(f"Error: {e}")