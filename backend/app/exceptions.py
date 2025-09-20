"""
Custom exception classes for the Lead Generation application
"""

class LeadGenerationException(Exception):
    """Base exception class for lead generation errors"""
    
    def __init__(self, message: str, error_code: str = None):
        self.message = message
        self.error_code = error_code
        super().__init__(self.message)

class ScrapingException(LeadGenerationException):
    """Exception raised when scraping operations fail"""
    
    def __init__(self, message: str, source: str = None, error_code: str = "SCRAPING_ERROR"):
        self.source = source
        super().__init__(message, error_code)

class YellowPagesException(ScrapingException):
    """Exception raised when YellowPages scraping fails"""
    
    def __init__(self, message: str, url: str = None, error_code: str = "YELLOWPAGES_ERROR"):
        self.url = url
        super().__init__(message, "YellowPages", error_code)

class WebsiteEnrichmentException(ScrapingException):
    """Exception raised when website enrichment fails"""
    
    def __init__(self, message: str, website: str = None, error_code: str = "ENRICHMENT_ERROR"):
        self.website = website
        super().__init__(message, "Website Enrichment", error_code)

class CSVExportException(LeadGenerationException):
    """Exception raised when CSV export fails"""
    
    def __init__(self, message: str, filename: str = None, error_code: str = "CSV_EXPORT_ERROR"):
        self.filename = filename
        super().__init__(message, error_code)

class ValidationException(LeadGenerationException):
    """Exception raised when input validation fails"""
    
    def __init__(self, message: str, field: str = None, error_code: str = "VALIDATION_ERROR"):
        self.field = field
        super().__init__(message, error_code)

class RateLimitException(LeadGenerationException):
    """Exception raised when rate limits are exceeded"""
    
    def __init__(self, message: str, retry_after: int = None, error_code: str = "RATE_LIMIT_ERROR"):
        self.retry_after = retry_after
        super().__init__(message, error_code)

class BrowserException(LeadGenerationException):
    """Exception raised when browser operations fail"""
    
    def __init__(self, message: str, browser_error: str = None, error_code: str = "BROWSER_ERROR"):
        self.browser_error = browser_error
        super().__init__(message, error_code)