"""
Website enrichment module for extracting additional business data from websites
"""
import logging
import asyncio
import re
import aiohttp
from typing import List, Optional, Dict, Set
from urllib.parse import urljoin, urlparse
from bs4 import BeautifulSoup
from fake_useragent import UserAgent

from app.models.schemas import BusinessLead

logger = logging.getLogger(__name__)

class WebsiteEnricher:
    """Enriches business data by crawling their websites"""
    
    def __init__(self):
        self.ua = UserAgent()
        self.timeout = aiohttp.ClientTimeout(total=15)
        self.session = None
        
        # Regex patterns for data extraction
        self.email_pattern = re.compile(r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b')
        self.phone_patterns = [
            re.compile(r'\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}'),  # US format
            re.compile(r'\+1[-.\s]?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}'),  # US with +1
            re.compile(r'\d{3}[-.\s]?\d{3}[-.\s]?\d{4}'),  # Simple US format
            re.compile(r'\+\d{1,3}[-.\s]?\d{3,4}[-.\s]?\d{3,4}[-.\s]?\d{3,4}')  # International
        ]
        
        # Social media patterns
        self.social_patterns = {
            'instagram': re.compile(r'https?://(?:www\.)?instagram\.com/[A-Za-z0-9_.]+/?', re.IGNORECASE),
            'facebook': re.compile(r'https?://(?:www\.)?facebook\.com/[A-Za-z0-9_.]+/?', re.IGNORECASE),
            'linkedin': re.compile(r'https?://(?:www\.)?linkedin\.com/(?:company|in)/[A-Za-z0-9_.-]+/?', re.IGNORECASE)
        }
        
        # Keywords for finding founder/owner information
        self.founder_keywords = [
            'founder', 'ceo', 'owner', 'president', 'director', 'principal',
            'managing director', 'executive director', 'co-founder'
        ]
    
    async def __aenter__(self):
        """Async context manager entry"""
        self.session = aiohttp.ClientSession(
            timeout=self.timeout,
            headers={'User-Agent': self.ua.random}
        )
        return self
    
    async def __aexit__(self, exc_type, exc_val, exc_tb):
        """Async context manager exit"""
        if self.session:
            await self.session.close()
    
    async def enrich_leads(self, leads: List[BusinessLead]) -> List[BusinessLead]:
        """
        Enrich a list of business leads with website data
        
        Args:
            leads: List of BusinessLead objects from YellowPages
            
        Returns:
            List of enriched BusinessLead objects
        """
        async with self:
            enriched_leads = []
            
            for i, lead in enumerate(leads, 1):
                logger.info(f"Enriching lead {i}/{len(leads)}: {lead.company_name}")
                
                try:
                    if lead.website:
                        enriched_lead = await self.enrich_single_lead(lead)
                        enriched_leads.append(enriched_lead)
                    else:
                        logger.warning(f"No website found for {lead.company_name}")
                        enriched_leads.append(lead)
                
                    # Add delay to be respectful to websites
                    if i < len(leads):  # Don't delay after the last item
                        await asyncio.sleep(1)
                
                except Exception as e:
                    logger.error(f"Error enriching {lead.company_name}: {str(e)}")
                    enriched_leads.append(lead)  # Return original lead if enrichment fails
            
            return enriched_leads
    
    async def enrich_single_lead(self, lead: BusinessLead) -> BusinessLead:
        """
        Enrich a single business lead with website data
        
        Args:
            lead: BusinessLead object to enrich
            
        Returns:
            Enriched BusinessLead object
        """
        if not lead.website:
            return lead
        
        try:
            # Normalize the website URL
            website_url = self.normalize_url(lead.website)
            
            # Pages to crawl for additional information
            pages_to_crawl = [
                website_url,  # Homepage
                urljoin(website_url, '/about'),
                urljoin(website_url, '/about-us'),
                urljoin(website_url, '/contact'),
                urljoin(website_url, '/contact-us'),
                urljoin(website_url, '/team')
            ]
            
            all_page_content = []
            
            # Crawl each page
            for page_url in pages_to_crawl:
                try:
                    content = await self.fetch_page_content(page_url)
                    if content:
                        all_page_content.append(content)
                        logger.debug(f"Successfully crawled: {page_url}")
                    
                    # Small delay between requests to the same domain
                    await asyncio.sleep(0.5)
                    
                except Exception as e:
                    logger.debug(f"Failed to crawl {page_url}: {str(e)}")
                    continue
            
            # Extract data from all crawled content
            if all_page_content:
                combined_content = ' '.join(all_page_content)
                lead = self.extract_data_from_content(lead, combined_content)
            
        except Exception as e:
            logger.error(f"Error enriching lead for {lead.company_name}: {str(e)}")
        
        return lead
    
    async def fetch_page_content(self, url: str) -> Optional[str]:
        """
        Fetch and parse content from a webpage
        
        Args:
            url: URL to fetch
            
        Returns:
            Cleaned text content or None
        """
        try:
            async with self.session.get(url) as response:
                if response.status == 200:
                    html_content = await response.text()
                    
                    # Parse HTML with BeautifulSoup
                    soup = BeautifulSoup(html_content, 'html.parser')
                    
                    # Remove script and style elements
                    for script in soup(['script', 'style']):
                        script.decompose()
                    
                    # Get text content
                    text = soup.get_text()
                    
                    # Clean up text
                    lines = (line.strip() for line in text.splitlines())
                    chunks = (phrase.strip() for line in lines for phrase in line.split("  "))
                    text = ' '.join(chunk for chunk in chunks if chunk)
                    
                    return text
                else:
                    logger.debug(f"HTTP {response.status} for {url}")
                    return None
                    
        except asyncio.TimeoutError:
            logger.debug(f"Timeout fetching {url}")
            return None
        except Exception as e:
            logger.debug(f"Error fetching {url}: {str(e)}")
            return None
    
    def normalize_url(self, url: str) -> str:
        """Normalize URL by adding http:// if missing"""
        if not url.startswith(('http://', 'https://')):
            return f"https://{url}"
        return url
    
    def extract_data_from_content(self, lead: BusinessLead, content: str) -> BusinessLead:
        """
        Extract emails, phones, social media, and founder info from content
        
        Args:
            lead: BusinessLead to enrich
            content: Text content to extract from
            
        Returns:
            Enriched BusinessLead
        """
        # Extract emails
        emails = self.extract_emails(content)
        if emails:
            lead.email = emails[0]  # Take the first email found
        
        # Extract phone numbers (different from YellowPages phone)
        phones = self.extract_phone_numbers(content)
        if phones:
            # Use the first phone that's different from YellowPages phone
            for phone in phones:
                if phone != lead.phone_yellowpages:
                    lead.phone_website = phone
                    break
        
        # Extract social media links
        social_links = self.extract_social_media(content)
        lead.instagram = social_links.get('instagram', '')
        lead.facebook = social_links.get('facebook', '')
        lead.linkedin = social_links.get('linkedin', '')
        
        # Extract founder/owner information
        founder = self.extract_founder_info(content)
        if founder:
            lead.founder = founder
        
        return lead
    
    def extract_emails(self, content: str) -> List[str]:
        """Extract email addresses from content"""
        emails = self.email_pattern.findall(content)
        
        # Filter out common non-personal emails
        filtered_emails = []
        exclude_keywords = ['noreply', 'no-reply', 'support', 'admin', 'info@example']
        
        for email in emails:
            email_lower = email.lower()
            if not any(keyword in email_lower for keyword in exclude_keywords):
                if email not in filtered_emails:  # Avoid duplicates
                    filtered_emails.append(email)
        
        return filtered_emails[:3]  # Return up to 3 emails
    
    def extract_phone_numbers(self, content: str) -> List[str]:
        """Extract phone numbers from content"""
        phones = []
        
        for pattern in self.phone_patterns:
            matches = pattern.findall(content)
            for match in matches:
                cleaned_phone = self.clean_phone_number(match)
                if cleaned_phone and cleaned_phone not in phones:
                    phones.append(cleaned_phone)
        
        return phones[:3]  # Return up to 3 phone numbers
    
    def extract_social_media(self, content: str) -> Dict[str, str]:
        """Extract social media links from content"""
        social_links = {}
        
        for platform, pattern in self.social_patterns.items():
            matches = pattern.findall(content)
            if matches:
                # Take the first match for each platform
                social_links[platform] = matches[0]
        
        return social_links
    
    def extract_founder_info(self, content: str) -> str:
        """Extract founder/owner information from content"""
        content_lower = content.lower()
        
        for keyword in self.founder_keywords:
            # Look for patterns like "Founder: John Doe" or "CEO John Doe"
            patterns = [
                rf'{keyword}:?\s+([A-Z][a-z]+\s+[A-Z][a-z]+)',  # "Founder: John Doe"
                rf'([A-Z][a-z]+\s+[A-Z][a-z]+),?\s+{keyword}',  # "John Doe, Founder"
                rf'{keyword}\s+([A-Z][a-z]+\s+[A-Z][a-z]+)',    # "Founder John Doe"
            ]
            
            for pattern in patterns:
                matches = re.findall(pattern, content, re.IGNORECASE)
                if matches:
                    # Return the first match that looks like a name
                    for match in matches:
                        if len(match.split()) == 2:  # First name + Last name
                            return match.strip()
        
        return ""
    
    def clean_phone_number(self, phone: str) -> str:
        """Clean and format phone number"""
        if not phone:
            return ""
        
        # Remove extra whitespace and common separators
        cleaned = re.sub(r'[^\d\-\(\)\s\+]', '', phone.strip())
        return cleaned if len(re.sub(r'[^\d]', '', cleaned)) >= 10 else ""

# Example usage and testing
if __name__ == "__main__":
    import asyncio
    
    async def test():
        # Create a test lead
        test_lead = BusinessLead(
            company_name="Test Company",
            website="https://example.com"
        )
        
        enricher = WebsiteEnricher()
        enriched = await enricher.enrich_single_lead(test_lead)
        
        print(f"Original: {test_lead}")
        print(f"Enriched: {enriched}")
    
    # asyncio.run(test())