"""
Pydantic models for API request and response schemas
"""
from pydantic import BaseModel, Field, HttpUrl
from typing import Optional, List
from datetime import datetime

class LeadGenerationRequest(BaseModel):
    """Request model for lead generation"""
    industry: str = Field(..., min_length=1, max_length=100, description="Industry to search for")
    location: str = Field(..., min_length=1, max_length=100, description="Location to search in")
    search_limit: int = Field(default=20, ge=1, le=200, description="Maximum number of leads to generate")

class BusinessLead(BaseModel):
    """Model for a single business lead"""
    company_name: str = Field("", description="Name of the company")
    website: str = Field("", description="Company website URL")
    phone_yellowpages: str = Field("", description="Phone number from YellowPages")
    email: str = Field("", description="Email address from website")
    phone_website: str = Field("", description="Phone number from website")
    instagram: str = Field("", description="Instagram profile URL")
    facebook: str = Field("", description="Facebook profile URL")
    linkedin: str = Field("", description="LinkedIn profile URL")
    founder: str = Field("", description="Founder/Owner name")
    address: str = Field("", description="Business address")

class LeadGenerationResponse(BaseModel):
    """Response model for lead generation"""
    status: str = Field(..., description="Status of the operation")
    message: str = Field(..., description="Response message")
    leads_generated: int = Field(0, description="Number of leads generated")
    csv_filename: Optional[str] = Field(None, description="Generated CSV filename")
    timestamp: datetime = Field(default_factory=datetime.now, description="Response timestamp")

class HealthResponse(BaseModel):
    """Health check response model"""
    status: str = Field(..., description="Service status")
    message: str = Field(..., description="Status message")
    version: str = Field(..., description="API version")

class ErrorResponse(BaseModel):
    """Error response model"""
    status: str = Field("error", description="Error status")
    message: str = Field(..., description="Error message")
    error_code: Optional[str] = Field(None, description="Error code")
    timestamp: datetime = Field(default_factory=datetime.now, description="Error timestamp")

class ScrapingProgress(BaseModel):
    """Model for tracking scraping progress"""
    current_step: str = Field(..., description="Current step in the process")
    leads_found: int = Field(0, description="Number of leads found so far")
    total_processed: int = Field(0, description="Total items processed")
    estimated_time_remaining: Optional[str] = Field(None, description="Estimated time remaining")