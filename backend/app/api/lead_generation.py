"""
API routes for lead generation functionality
"""
import logging
import asyncio
from datetime import datetime
from fastapi import APIRouter, HTTPException, BackgroundTasks, UploadFile, File
from fastapi.responses import JSONResponse
from typing import Dict, Any, List
import pandas as pd
import io

from app.models.schemas import (
    LeadGenerationRequest,
    LeadGenerationResponse,
    ErrorResponse,
    ScrapingProgress,
    BusinessLead
)
try:
    from app.modules.yellowpages_scraper import YellowPagesScraper
except ImportError:
    YellowPagesScraper = None
    
from app.modules.yellowpages_fallback import YellowPagesFallbackScraper
from app.modules.website_enrichment import WebsiteEnricher
from app.modules.csv_exporter import CSVExporter

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

router = APIRouter(tags=["Lead Generation"])

# Global variable to track current scraping status
current_scraping_status: Dict[str, Any] = {
    "is_running": False,
    "progress": None
}

@router.post("/generate-leads", response_model=LeadGenerationResponse)
async def generate_leads(
    request: LeadGenerationRequest,
    background_tasks: BackgroundTasks
):
    """
    Generate leads based on industry and location
    """
    try:
        # Check if scraping is already in progress
        if current_scraping_status["is_running"]:
            raise HTTPException(
                status_code=429,
                detail="Lead generation is already in progress. Please wait."
            )

        # Validate input
        if not request.industry.strip():
            raise HTTPException(status_code=400, detail="Industry cannot be empty")
        if not request.location.strip():
            raise HTTPException(status_code=400, detail="Location cannot be empty")

        logger.info(f"Starting lead generation for {request.industry} in {request.location}")
        
        # Set scraping status
        current_scraping_status["is_running"] = True
        current_scraping_status["progress"] = ScrapingProgress(
            current_step="Initializing",
            leads_found=0,
            total_processed=0
        )

        # Initialize modules - use fallback scraper for Windows Store Python issues
        logger.info("Using fallback scraper (no browser automation) due to Windows Store Python limitations")
        yp_scraper = YellowPagesFallbackScraper()
        website_enricher = WebsiteEnricher()
        csv_exporter = CSVExporter()

        try:
            # Step 1: Scrape YellowPages
            current_scraping_status["progress"].current_step = "Scraping YellowPages"
            logger.info("Step 1: Scraping YellowPages")
            
            raw_leads = await yp_scraper.scrape_businesses(
                industry=request.industry.strip(),
                location=request.location.strip(),
                limit=request.search_limit
            )
            
            current_scraping_status["progress"].leads_found = len(raw_leads)
            logger.info(f"Found {len(raw_leads)} businesses from YellowPages")

            if not raw_leads:
                current_scraping_status["is_running"] = False
                return LeadGenerationResponse(
                    status="success",
                    message="No businesses found for the given criteria",
                    leads_generated=0,
                    csv_filename=None
                )

            # Step 2: Enrich with website data
            current_scraping_status["progress"].current_step = "Enriching with website data"
            logger.info("Step 2: Enriching with website data")
            
            enriched_leads = await website_enricher.enrich_leads(raw_leads)
            
            current_scraping_status["progress"].total_processed = len(enriched_leads)
            logger.info(f"Enriched {len(enriched_leads)} leads")

            # Step 3: Export to CSV
            current_scraping_status["progress"].current_step = "Exporting to CSV"
            logger.info("Step 3: Exporting to CSV")
            
            timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
            filename = f"leadgen_{request.industry.replace(' ', '_')}_{request.location.replace(' ', '_')}_{timestamp}.csv"
            
            csv_path = await csv_exporter.export_leads(enriched_leads, filename)
            
            logger.info(f"CSV exported successfully: {filename}")

            # Reset scraping status
            current_scraping_status["is_running"] = False
            current_scraping_status["progress"] = None

            return LeadGenerationResponse(
                status="success",
                message=f"Successfully generated {len(enriched_leads)} leads",
                leads_generated=len(enriched_leads),
                csv_filename=filename
            )

        except Exception as e:
            logger.error(f"Error during lead generation: {str(e)}")
            current_scraping_status["is_running"] = False
            current_scraping_status["progress"] = None
            raise HTTPException(status_code=500, detail=f"Lead generation failed: {str(e)}")

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Unexpected error: {str(e)}")
        current_scraping_status["is_running"] = False
        current_scraping_status["progress"] = None
        raise HTTPException(status_code=500, detail="An unexpected error occurred")

@router.get("/status", response_model=ScrapingProgress)
async def get_scraping_status():
    """
    Get current scraping status
    """
    if not current_scraping_status["is_running"]:
        return ScrapingProgress(
            current_step="Idle",
            leads_found=0,
            total_processed=0
        )
    
    return current_scraping_status["progress"]

@router.get("/download/{filename}")
async def download_csv(filename: str):
    """
    Download generated CSV file
    """
    import os
    from fastapi.responses import FileResponse
    
    file_path = os.path.join("output", filename)
    
    if not os.path.exists(file_path):
        raise HTTPException(status_code=404, detail="File not found")
    
    return FileResponse(
        path=file_path,
        filename=filename,
        media_type="text/csv"
    )

@router.get("/test-modules")
async def test_modules():
    """
    Test if all modules can be imported
    """
    modules_status = []
    
    # Test YellowPages scraper
    try:
        from app.modules.yellowpages_scraper import YellowPagesScraper
        modules_status.append("YellowPagesScraper: OK")
    except Exception as e:
        modules_status.append(f"YellowPagesScraper: FAILED - {str(e)}")
    
    # Test fallback scraper
    try:
        from app.modules.yellowpages_fallback import YellowPagesFallbackScraper
        modules_status.append("YellowPagesFallbackScraper: OK")
    except Exception as e:
        modules_status.append(f"YellowPagesFallbackScraper: FAILED - {str(e)}")
    
    # Test other modules
    try:
        from app.modules.website_enrichment import WebsiteEnricher
        modules_status.append("WebsiteEnricher: OK")
    except Exception as e:
        modules_status.append(f"WebsiteEnricher: FAILED - {str(e)}")
        
    try:
        from app.modules.csv_exporter import CSVExporter
        modules_status.append("CSVExporter: OK")
    except Exception as e:
        modules_status.append(f"CSVExporter: FAILED - {str(e)}")
    
    return {
        "status": "success",
        "message": "Module test completed",
        "modules": modules_status
    }

@router.post("/enrich-leads", response_model=LeadGenerationResponse)
async def enrich_leads_from_csv(
    csv_file: UploadFile = File(..., description="CSV file with business names and websites")
):
    """
    Enrich leads from uploaded CSV file
    """
    try:
        # Check if enrichment is already in progress
        if current_scraping_status["is_running"]:
            raise HTTPException(
                status_code=429,
                detail="Lead enrichment is already in progress. Please wait."
            )

        # Validate file type
        if not csv_file.filename.lower().endswith('.csv'):
            raise HTTPException(status_code=400, detail="File must be a CSV file")

        # Read CSV content
        content = await csv_file.read()
        csv_string = content.decode('utf-8')
        
        # Parse CSV
        try:
            df = pd.read_csv(io.StringIO(csv_string))
        except Exception as e:
            raise HTTPException(status_code=400, detail=f"Error parsing CSV: {str(e)}")
        
        if df.empty:
            raise HTTPException(status_code=400, detail="CSV file is empty")
        
        # Validate required columns
        columns = [col.lower().strip() for col in df.columns]
        
        # Find business name column
        business_col = None
        for col in df.columns:
            col_lower = col.lower().strip()
            if any(keyword in col_lower for keyword in ['business', 'company', 'name']):
                business_col = col
                break
        
        # Find website column
        website_col = None
        for col in df.columns:
            col_lower = col.lower().strip()
            if any(keyword in col_lower for keyword in ['website', 'url', 'domain']):
                website_col = col
                break
        
        if not business_col:
            raise HTTPException(
                status_code=400, 
                detail="CSV must contain a business/company name column (e.g., 'business_name', 'company', 'name')"
            )
        
        if not website_col:
            raise HTTPException(
                status_code=400, 
                detail="CSV must contain a website column (e.g., 'website', 'url', 'domain')"
            )
        
        logger.info(f"Processing CSV with {len(df)} rows")
        
        # Set enrichment status
        current_scraping_status["is_running"] = True
        current_scraping_status["progress"] = ScrapingProgress(
            current_step="Processing CSV",
            leads_found=0,
            total_processed=0
        )

        # Initialize modules
        logger.info("Initializing enrichment modules")
        website_enricher = WebsiteEnricher()
        csv_exporter = CSVExporter()

        try:
            # Convert CSV data to BusinessLead objects
            current_scraping_status["progress"].current_step = "Converting CSV data"
            leads = []
            
            for index, row in df.iterrows():
                try:
                    business_name = str(row[business_col]).strip()
                    website = str(row[website_col]).strip()
                    
                    if not business_name or business_name.lower() in ['nan', 'null', '']:
                        continue
                        
                    if not website or website.lower() in ['nan', 'null', '']:
                        continue
                    
                    # Create BusinessLead object
                    lead = BusinessLead(
                        company_name=business_name,
                        website=website,
                        phone_yellowpages="",  # Will be enriched
                        email="",  # Will be enriched
                        phone_website="",  # Will be enriched
                        instagram="",  # Will be enriched
                        facebook="",  # Will be enriched
                        linkedin="",  # Will be enriched
                        founder="",  # Will be enriched
                        address=""  # Will be enriched
                    )
                    leads.append(lead)
                    
                except Exception as e:
                    logger.warning(f"Error processing row {index}: {str(e)}")
                    continue
            
            if not leads:
                current_scraping_status["is_running"] = False
                raise HTTPException(
                    status_code=400, 
                    detail="No valid business data found in CSV. Please check your data format."
                )
            
            current_scraping_status["progress"].leads_found = len(leads)
            logger.info(f"Found {len(leads)} valid businesses to enrich")

            # Step 2: Enrich with website data
            current_scraping_status["progress"].current_step = "Enriching website data"
            logger.info("Starting website enrichment process")
            
            enriched_leads = await website_enricher.enrich_leads(leads)
            
            current_scraping_status["progress"].total_processed = len(enriched_leads)
            logger.info(f"Enriched {len(enriched_leads)} leads")

            # Step 3: Export to CSV
            current_scraping_status["progress"].current_step = "Exporting enriched data"
            logger.info("Exporting enriched data to CSV")
            
            timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
            filename = f"enriched_leads_{timestamp}.csv"
            
            csv_path = await csv_exporter.export_leads(enriched_leads, filename)
            
            logger.info(f"CSV exported successfully: {filename}")

            # Reset status
            current_scraping_status["is_running"] = False
            current_scraping_status["progress"] = None

            return LeadGenerationResponse(
                status="success",
                message=f"Successfully enriched {len(enriched_leads)} leads",
                leads_generated=len(enriched_leads),
                csv_filename=filename
            )

        except Exception as e:
            logger.error(f"Error during lead enrichment: {str(e)}")
            current_scraping_status["is_running"] = False
            current_scraping_status["progress"] = None
            raise HTTPException(status_code=500, detail=f"Lead enrichment failed: {str(e)}")

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Unexpected error: {str(e)}")
        current_scraping_status["is_running"] = False
        current_scraping_status["progress"] = None
        raise HTTPException(status_code=500, detail="An unexpected error occurred")
