import requests
import sys
from datetime import datetime

class SolarWebsiteAPITester:
    def __init__(self, base_url="https://solar-chandrapur.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=30)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=30)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                if response.text:
                    try:
                        resp_data = response.json()
                        if isinstance(resp_data, list):
                            print(f"📊 Response: List with {len(resp_data)} items")
                        elif isinstance(resp_data, dict):
                            print(f"📊 Response: Dict with keys: {list(resp_data.keys())}")
                    except:
                        print(f"📊 Response: {response.text[:100]}...")
            else:
                self.failed_tests.append(f"{name}: Expected {expected_status}, got {response.status_code}")
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"Response: {response.text}")

            return success, response.json() if success and response.text else {}

        except requests.exceptions.RequestException as e:
            self.failed_tests.append(f"{name}: Network error - {str(e)}")
            print(f"❌ Failed - Network Error: {str(e)}")
            return False, {}
        except Exception as e:
            self.failed_tests.append(f"{name}: {str(e)}")
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test API root endpoint"""
        success, response = self.run_test(
            "API Root",
            "GET",
            "",
            200
        )
        return success

    def test_testimonials(self):
        """Test testimonials endpoint"""
        success, response = self.run_test(
            "Get Testimonials",
            "GET", 
            "testimonials",
            200
        )
        if success and isinstance(response, list):
            print(f"  Found {len(response)} testimonials")
            if len(response) > 0:
                print(f"  Sample testimonial: {response[0].get('name', 'N/A')} from {response[0].get('location', 'N/A')}")
        return success

    def test_projects(self):
        """Test projects endpoint"""
        success, response = self.run_test(
            "Get Projects",
            "GET",
            "projects", 
            200
        )
        if success and isinstance(response, list):
            print(f"  Found {len(response)} projects")
            if len(response) > 0:
                print(f"  Sample project: {response[0].get('title', 'N/A')} - {response[0].get('capacity', 'N/A')}")
        return success

    def test_blog_posts(self):
        """Test blog posts endpoint"""
        success, response = self.run_test(
            "Get Blog Posts",
            "GET",
            "blog",
            200
        )
        if success and isinstance(response, list):
            print(f"  Found {len(response)} blog posts")
            if len(response) > 0:
                print(f"  Sample post: {response[0].get('title', 'N/A')}")
        return success

    def test_blog_post_detail(self):
        """Test individual blog post endpoint"""
        success, response = self.run_test(
            "Get Blog Post Detail",
            "GET",
            "blog/pm-surya-ghar-muft-bijli-yojana-guide",
            200
        )
        if success:
            print(f"  Blog post title: {response.get('title', 'N/A')}")
            print(f"  Author: {response.get('author', 'N/A')}")
        return success

    def test_faqs(self):
        """Test FAQs endpoint"""
        success, response = self.run_test(
            "Get FAQs",
            "GET",
            "faqs",
            200
        )
        if success and isinstance(response, list):
            print(f"  Found {len(response)} FAQs")
            if len(response) > 0:
                print(f"  Sample FAQ: {response[0].get('question', 'N/A')[:50]}...")
        return success

    def test_services(self):
        """Test services endpoint"""
        success, response = self.run_test(
            "Get Services",
            "GET",
            "services",
            200
        )
        if success and 'services' in response:
            services = response['services']
            print(f"  Found {len(services)} services")
            if len(services) > 0:
                print(f"  Sample service: {services[0].get('title', 'N/A')}")
        return success

    def test_inquiry_submission(self):
        """Test inquiry submission"""
        test_inquiry = {
            "name": f"Test User {datetime.now().strftime('%H%M%S')}",
            "phone": "8055549339",
            "email": "test@example.com", 
            "city": "Chandrapur",
            "message": "Test inquiry from automated testing"
        }
        
        success, response = self.run_test(
            "Submit Inquiry",
            "POST",
            "inquiries",
            200,
            data=test_inquiry
        )
        
        if success:
            print(f"  Inquiry ID: {response.get('id', 'N/A')}")
            print(f"  Status: {response.get('status', 'N/A')}")
        return success

    def test_get_inquiries(self):
        """Test getting inquiries (should work even if empty)"""
        success, response = self.run_test(
            "Get Inquiries",
            "GET",
            "inquiries",
            200
        )
        if success and isinstance(response, list):
            print(f"  Found {len(response)} inquiries")
        return success

def main():
    print("🚀 Starting Solar Website API Testing...")
    print("="*50)
    
    tester = SolarWebsiteAPITester()
    
    # Test all endpoints
    tests = [
        tester.test_root_endpoint,
        tester.test_testimonials,
        tester.test_projects,
        tester.test_blog_posts,
        tester.test_blog_post_detail,
        tester.test_faqs,
        tester.test_services,
        tester.test_inquiry_submission,
        tester.test_get_inquiries,
    ]
    
    for test in tests:
        test()
    
    # Print summary
    print("\n" + "="*50)
    print(f"📊 Tests Summary:")
    print(f"✅ Passed: {tester.tests_passed}/{tester.tests_run}")
    print(f"❌ Failed: {len(tester.failed_tests)}/{tester.tests_run}")
    
    if tester.failed_tests:
        print("\n🔍 Failed Tests:")
        for failed in tester.failed_tests:
            print(f"  - {failed}")
    
    success_rate = (tester.tests_passed / tester.tests_run * 100) if tester.tests_run > 0 else 0
    print(f"\n📈 Success Rate: {success_rate:.1f}%")
    
    return 0 if success_rate >= 80 else 1

if __name__ == "__main__":
    sys.exit(main())