#!/usr/bin/env python3
"""
Comprehensive test suite for AI Lead Enrichment API
Tests various scenarios and endpoints to identify issues and optimization opportunities
"""

import requests
import json
import time
from io import StringIO
import sys

# Colors for terminal output
class Colors:
    GREEN = '\033[92m'
    RED = '\033[91m'
    YELLOW = '\033[93m'
    BLUE = '\033[94m'
    MAGENTA = '\033[95m'
    CYAN = '\033[96m'
    BOLD = '\033[1m'
    END = '\033[0m'

def print_test(test_name, status, details=""):
    """Print formatted test results"""
    status_color = Colors.GREEN if status == "PASS" else Colors.RED if status == "FAIL" else Colors.YELLOW
    print(f"{Colors.BOLD}[{status_color}{status}{Colors.END}{Colors.BOLD}]{Colors.END} {test_name}")
    if details:
        print(f"    {details}")

def print_section(section_name):
    """Print section header"""
    print(f"\n{Colors.CYAN}{Colors.BOLD}{'='*60}{Colors.END}")
    print(f"{Colors.CYAN}{Colors.BOLD}{section_name.center(60)}{Colors.END}")
    print(f"{Colors.CYAN}{Colors.BOLD}{'='*60}{Colors.END}\n")

# Base URL for the API
BASE_URL = "http://localhost:8000"

def test_basic_connectivity():
    """Test basic server connectivity"""
    print_section("BASIC CONNECTIVITY TESTS")
    
    # Test 1: Root endpoint
    try:
        response = requests.get(f"{BASE_URL}/", timeout=5)
        if response.status_code == 200:
            print_test("Root endpoint (/)", "PASS", f"Status: {response.status_code}")
        else:
            print_test("Root endpoint (/)", "FAIL", f"Status: {response.status_code}")
    except Exception as e:
        print_test("Root endpoint (/)", "FAIL", f"Error: {e}")
    
    # Test 2: Health endpoint
    try:
        response = requests.get(f"{BASE_URL}/health", timeout=5)
        if response.status_code == 200:
            data = response.json()
            print_test("Health endpoint (/health)", "PASS", f"Status: {data.get('status', 'unknown')}")
        else:
            print_test("Health endpoint (/health)", "FAIL", f"Status: {response.status_code}")
    except Exception as e:
        print_test("Health endpoint (/health)", "FAIL", f"Error: {e}")
    
    # Test 3: Test endpoint
    try:
        response = requests.get(f"{BASE_URL}/test", timeout=5)
        if response.status_code == 200:
            data = response.json()
            print_test("Test endpoint (/test)", "PASS", f"Message: {data.get('message', 'N/A')}")
        else:
            print_test("Test endpoint (/test)", "FAIL", f"Status: {response.status_code}")
    except Exception as e:
        print_test("Test endpoint (/test)", "FAIL", f"Error: {e}")

def test_api_endpoints():
    """Test API v1 endpoints"""
    print_section("API V1 ENDPOINTS TESTS")
    
    # Test 4: Status endpoint
    try:
        response = requests.get(f"{BASE_URL}/api/v1/status", timeout=5)
        if response.status_code == 200:
            data = response.json()
            print_test("API Status endpoint (/api/v1/status)", "PASS", f"Step: {data.get('current_step', 'N/A')}")
        else:
            print_test("API Status endpoint (/api/v1/status)", "FAIL", f"Status: {response.status_code}")
    except Exception as e:
        print_test("API Status endpoint (/api/v1/status)", "FAIL", f"Error: {e}")
    
    # Test 5: Test modules endpoint
    try:
        response = requests.get(f"{BASE_URL}/api/v1/test-modules", timeout=10)
        if response.status_code == 200:
            data = response.json()
            print_test("Test modules endpoint (/api/v1/test-modules)", "PASS", f"Modules tested: {len(data.get('modules', []))}")
            for module in data.get('modules', []):
                status = "PASS" if "OK" in module else "FAIL"
                print_test(f"  Module: {module}", status, "")
        else:
            print_test("Test modules endpoint (/api/v1/test-modules)", "FAIL", f"Status: {response.status_code}")
    except Exception as e:
        print_test("Test modules endpoint (/api/v1/test-modules)", "FAIL", f"Error: {e}")

def test_enrich_endpoint():
    """Test the enrich-leads endpoint with various scenarios"""
    print_section("ENRICH-LEADS ENDPOINT TESTS")
    
    # Test 6: Check if endpoint exists (GET request should return 405 Method Not Allowed)
    try:
        response = requests.get(f"{BASE_URL}/api/v1/enrich-leads", timeout=5)
        if response.status_code == 405:  # Method Not Allowed is expected for GET on POST endpoint
            print_test("Enrich endpoint exists (GET test)", "PASS", "Endpoint exists (405 Method Not Allowed expected)")
        elif response.status_code == 404:
            print_test("Enrich endpoint exists (GET test)", "FAIL", "Endpoint not found (404)")
        else:
            print_test("Enrich endpoint exists (GET test)", "WARN", f"Unexpected status: {response.status_code}")
    except Exception as e:
        print_test("Enrich endpoint exists (GET test)", "FAIL", f"Error: {e}")
    
    # Test 7: Valid CSV upload
    csv_content_valid = """business_name,website
ABC Company,https://www.example.com
XYZ Corp,https://www.google.com
Test Business,https://www.github.com"""
    
    try:
        files = {'csv_file': ('test_valid.csv', csv_content_valid, 'text/csv')}
        response = requests.post(f"{BASE_URL}/api/v1/enrich-leads", files=files, timeout=30)
        
        if response.status_code == 200:
            data = response.json()
            print_test("Valid CSV upload", "PASS", f"Generated {data.get('leads_generated', 0)} leads")
        elif response.status_code == 404:
            print_test("Valid CSV upload", "FAIL", "Endpoint not found - routing issue")
        elif response.status_code == 500:
            print_test("Valid CSV upload", "FAIL", f"Server error: {response.text}")
        else:
            print_test("Valid CSV upload", "FAIL", f"Status {response.status_code}: {response.text}")
    except requests.exceptions.Timeout:
        print_test("Valid CSV upload", "WARN", "Request timed out (processing may be slow)")
    except Exception as e:
        print_test("Valid CSV upload", "FAIL", f"Error: {e}")
    
    # Test 8: Invalid file type
    try:
        files = {'csv_file': ('test.txt', 'invalid content', 'text/plain')}
        response = requests.post(f"{BASE_URL}/api/v1/enrich-leads", files=files, timeout=10)
        
        if response.status_code == 400:
            print_test("Invalid file type rejection", "PASS", "Correctly rejected non-CSV file")
        else:
            print_test("Invalid file type rejection", "FAIL", f"Status: {response.status_code}")
    except Exception as e:
        print_test("Invalid file type rejection", "FAIL", f"Error: {e}")
    
    # Test 9: Empty CSV
    try:
        files = {'csv_file': ('empty.csv', '', 'text/csv')}
        response = requests.post(f"{BASE_URL}/api/v1/enrich-leads", files=files, timeout=10)
        
        if response.status_code == 400:
            print_test("Empty CSV rejection", "PASS", "Correctly rejected empty CSV")
        else:
            print_test("Empty CSV rejection", "FAIL", f"Status: {response.status_code}")
    except Exception as e:
        print_test("Empty CSV rejection", "FAIL", f"Error: {e}")
    
    # Test 10: Missing required columns
    csv_missing_cols = """name,contact
Company 1,email@test.com"""
    
    try:
        files = {'csv_file': ('missing_cols.csv', csv_missing_cols, 'text/csv')}
        response = requests.post(f"{BASE_URL}/api/v1/enrich-leads", files=files, timeout=10)
        
        if response.status_code == 400:
            print_test("Missing columns rejection", "PASS", "Correctly rejected CSV with missing required columns")
        else:
            print_test("Missing columns rejection", "FAIL", f"Status: {response.status_code}")
    except Exception as e:
        print_test("Missing columns rejection", "FAIL", f"Error: {e}")

def test_openapi_docs():
    """Test OpenAPI documentation endpoints"""
    print_section("OPENAPI DOCUMENTATION TESTS")
    
    # Test 11: OpenAPI JSON
    try:
        response = requests.get(f"{BASE_URL}/openapi.json", timeout=5)
        if response.status_code == 200:
            openapi_spec = response.json()
            paths = openapi_spec.get('paths', {})
            
            print_test("OpenAPI spec available", "PASS", f"Found {len(paths)} endpoints")
            
            # Check if enrich-leads is in the spec
            if '/api/v1/enrich-leads' in paths:
                print_test("Enrich-leads in OpenAPI spec", "PASS", "Endpoint documented")
            else:
                print_test("Enrich-leads in OpenAPI spec", "FAIL", "Endpoint missing from docs")
                print(f"    Available endpoints: {list(paths.keys())}")
        else:
            print_test("OpenAPI spec available", "FAIL", f"Status: {response.status_code}")
    except Exception as e:
        print_test("OpenAPI spec available", "FAIL", f"Error: {e}")
    
    # Test 12: Swagger UI
    try:
        response = requests.get(f"{BASE_URL}/docs", timeout=5)
        if response.status_code == 200:
            print_test("Swagger UI available", "PASS", "Documentation UI accessible")
        else:
            print_test("Swagger UI available", "FAIL", f"Status: {response.status_code}")
    except Exception as e:
        print_test("Swagger UI available", "FAIL", f"Error: {e}")

def test_performance_and_load():
    """Test basic performance characteristics"""
    print_section("PERFORMANCE TESTS")
    
    # Test 13: Response time for health check
    try:
        start_time = time.time()
        response = requests.get(f"{BASE_URL}/health", timeout=5)
        end_time = time.time()
        response_time = (end_time - start_time) * 1000  # Convert to milliseconds
        
        if response.status_code == 200 and response_time < 1000:
            print_test("Health check response time", "PASS", f"{response_time:.2f}ms")
        elif response.status_code == 200:
            print_test("Health check response time", "WARN", f"{response_time:.2f}ms (slow)")
        else:
            print_test("Health check response time", "FAIL", f"Status: {response.status_code}")
    except Exception as e:
        print_test("Health check response time", "FAIL", f"Error: {e}")

def generate_recommendations(results):
    """Generate optimization recommendations based on test results"""
    print_section("OPTIMIZATION RECOMMENDATIONS")
    
    print(f"{Colors.YELLOW}Based on the test results, here are recommendations:{Colors.END}\n")
    
    recommendations = [
        "🔧 If enrich-leads endpoint returns 404: Check router registration in main.py",
        "🚀 If response times are slow: Consider adding caching for website enrichment",
        "📊 If module tests fail: Install missing dependencies or fix import issues",
        "🔒 Consider adding rate limiting to prevent API abuse",
        "📝 Add request/response logging for better debugging",
        "🎯 Implement async processing for large CSV files",
        "💾 Add database support for storing enrichment results",
        "🔍 Add input validation for website URLs",
        "📈 Monitor memory usage during CSV processing",
        "🛡️ Add authentication/authorization if needed"
    ]
    
    for rec in recommendations:
        print(f"  {rec}")

def main():
    """Run all tests and generate recommendations"""
    print(f"{Colors.BOLD}{Colors.MAGENTA}")
    print("╔" + "="*78 + "╗")
    print("║" + "AI LEAD ENRICHMENT API - COMPREHENSIVE TEST SUITE".center(78) + "║")
    print("║" + f"Version 1.0 - {time.strftime('%Y-%m-%d %H:%M:%S')}".center(78) + "║")
    print("╚" + "="*78 + "╝")
    print(f"{Colors.END}")
    
    try:
        # Run all test suites
        test_basic_connectivity()
        test_api_endpoints()
        test_enrich_endpoint()
        test_openapi_docs()
        test_performance_and_load()
        
        # Generate recommendations
        generate_recommendations({})
        
    except KeyboardInterrupt:
        print(f"\n{Colors.YELLOW}Tests interrupted by user{Colors.END}")
    except Exception as e:
        print(f"\n{Colors.RED}Unexpected error during testing: {e}{Colors.END}")
    
    print(f"\n{Colors.BOLD}{Colors.GREEN}Test suite completed!{Colors.END}")
    print(f"{Colors.BLUE}Next steps:{Colors.END}")
    print("  1. Fix any FAIL issues identified above")
    print("  2. Consider implementing WARN recommendations")
    print("  3. Re-run tests after making changes")
    print("  4. Monitor performance in production")

if __name__ == "__main__":
    main()