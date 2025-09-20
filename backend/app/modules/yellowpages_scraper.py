"""
YellowPages scraper module using Playwright for dynamic content handling
"""
import logging
import asyncio
import re
from typing import List, Dict, Optional
from urllib.parse import quote_plus
from playwright.async_api import async_playwright, Page, Browser
from fake_useragent import UserAgent

from app.models.schemas import BusinessLead

logger = logging.getLogger(__name__)

class YellowPagesScraper:
    """Scraper for YellowPages business listings"""
    
    def __init__(self):
        self.ua = UserAgent()
        self.base_url = "https://www.yellowpages.com"
        self.browser: Optional[Browser] = None
        
    async def __aenter__(self):
        """Async context manager entry"""
        return self
    
    async def __aexit__(self, exc_type, exc_val, exc_tb):
        """Async context manager exit"""
        await self.close_browser()
    
    async def init_browser(self):
        """Initialize the Playwright browser"""
        try:
            self.playwright = await async_playwright().start()
            self.browser = await self.playwright.chromium.launch(
                headless=True,
                args=[
                    '--no-sandbox',
                    '--disable-setuid-sandbox',
                    '--disable-dev-shm-usage',
                    '--disable-accelerated-2d-canvas',
                    '--no-first-run',
                    '--no-zygote',
                    '--single-process',
                    '--disable-gpu'
                ]
            )
            logger.info("Browser initialized successfully")
        except Exception as e:
            logger.error(f"Failed to initialize browser: {str(e)}")
            raise
    
    async def close_browser(self):
        """Close the browser and cleanup"""
        try:
            if self.browser:
                await self.browser.close()
            if hasattr(self, 'playwright'):
                await self.playwright.stop()
            logger.info("Browser closed successfully")
        except Exception as e:
            logger.error(f"Error closing browser: {str(e)}")
    
    def build_search_url(self, industry: str, location: str) -> str:
        """Build YellowPages search URL"""
        # Clean and encode parameters
        industry_encoded = quote_plus(industry.strip())
        location_encoded = quote_plus(location.strip())
        
        # YellowPages URL format
        search_url = f"{self.base_url}/search?search_terms={industry_encoded}&geo_location_terms={location_encoded}"
        logger.info(f"Built search URL: {search_url}")
        return search_url
    
    async def scrape_businesses(self, industry: str, location: str, limit: int = 20) -> List[BusinessLead]:
        """
        Scrape business listings from YellowPages
        
        Args:
            industry: Business industry/category
            location: Location to search
            limit: Maximum number of businesses to scrape
            
        Returns:
            List of BusinessLead objects
        """
        businesses = []
        
        try:
            await self.init_browser()
            
            # Create new page
            page = await self.browser.new_page()
            
            # Set user agent
            await page.set_extra_http_headers({
                'User-Agent': self.ua.random
            })
            
            # Build search URL
            search_url = self.build_search_url(industry, location)
            
            # Navigate to search page
            logger.info(f"Navigating to: {search_url}")
            await page.goto(search_url, wait_until='domcontentloaded', timeout=30000)
            
            # Wait for results to load
            await page.wait_for_timeout(3000)
            
            # Check if we have results
            await page.wait_for_selector('.result', timeout=10000)
            
            collected_count = 0
            page_count = 1
            
            while collected_count < limit and page_count <= 5:  # Limit to 5 pages max
                logger.info(f"Scraping page {page_count}")
                
                # Get all business listing containers
                business_containers = await page.query_selector_all('.result')
                
                if not business_containers:
                    logger.warning("No business containers found")
                    break
                
                for container in business_containers:
                    if collected_count >= limit:
                        break
                    
                    try:
                        business = await self.extract_business_data(container)
                        if business and business.company_name:  # Only add if we have a company name
                            businesses.append(business)
                            collected_count += 1
                            logger.info(f"Extracted business: {business.company_name}")
                    
                    except Exception as e:
                        logger.error(f"Error extracting business data: {str(e)}")
                        continue
                
                # Try to go to next page if we need more results
                if collected_count < limit:
                    try:
                        next_button = await page.query_selector('a[class*="next"]')
                        if next_button:
                            await next_button.click()
                            await page.wait_for_timeout(3000)
                            page_count += 1
                        else:
                            logger.info("No more pages available")
                            break
                    except Exception as e:
                        logger.error(f"Error navigating to next page: {str(e)}")
                        break
                else:
                    break
            
            await page.close()
            
        except Exception as e:
            logger.error(f"Error scraping YellowPages: {str(e)}")
            raise
        finally:
            await self.close_browser()
        
        logger.info(f"Successfully scraped {len(businesses)} businesses")
        return businesses
    
    async def extract_business_data(self, container) -> Optional[BusinessLead]:
        """
        Extract business data from a container element
        
        Args:
            container: Playwright element containing business info
            
        Returns:
            BusinessLead object or None
        """
        try:
            business = BusinessLead()
            
            # Extract company name
            name_element = await container.query_selector('.business-name, .n, h3 a, .listing-name')
            if name_element:
                business.company_name = await name_element.inner_text()
                business.company_name = business.company_name.strip()
            
            # Extract phone number
            phone_element = await container.query_selector('.phones, .phone, [class*="phone"]')
            if phone_element:
                business.phone_yellowpages = await phone_element.inner_text()
                business.phone_yellowpages = self.clean_phone_number(business.phone_yellowpages)
            
            # Extract website URL
            website_element = await container.query_selector('a[class*="website"], .website-link, a[href*="http"]')
            if website_element:
                href = await website_element.get_attribute('href')
                if href and ('http' in href or 'www' in href):
                    business.website = href.strip()
            
            # Extract address
            address_element = await container.query_selector('.adr, .address, .street-address')
            if address_element:
                business.address = await address_element.inner_text()
                business.address = business.address.strip()
            
            return business if business.company_name else None
            
        except Exception as e:
            logger.error(f"Error extracting business data: {str(e)}")
            return None
    
    def clean_phone_number(self, phone: str) -> str:
        """Clean and format phone number"""
        if not phone:
            return ""
        
        # Remove common non-digit characters but keep formatting
        cleaned = re.sub(r'[^\d\-\(\)\s\+\.]', '', phone.strip())
        return cleaned
    
    async def test_scraping(self, industry: str = "restaurants", location: str = "New York, NY"):
        """Test method for debugging scraper"""
        logger.info(f"Testing scraper with {industry} in {location}")
        businesses = await self.scrape_businesses(industry, location, limit=3)
        
        for i, business in enumerate(businesses, 1):
            logger.info(f"Business {i}:")
            logger.info(f"  Name: {business.company_name}")
            logger.info(f"  Phone: {business.phone_yellowpages}")
            logger.info(f"  Website: {business.website}")
            logger.info(f"  Address: {business.address}")
            logger.info("  ---")
        
        return businesses

# Example usage
if __name__ == "__main__":
    import asyncio
    
    async def test():
        scraper = YellowPagesScraper()
        await scraper.test_scraping("plumbing", "Miami, FL")
    
    asyncio.run(test())