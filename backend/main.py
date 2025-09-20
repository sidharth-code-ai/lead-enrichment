"""
Main FastAPI application entry point for Lead Generation App
"""
import os
import logging
from datetime import datetime
from contextlib import asynccontextmanager
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
import uvicorn

# Import our modules
from app.api.lead_generation import router as lead_gen_router
from app.models.schemas import HealthResponse, ErrorResponse
from app.config.logging import setup_logging
from app.exceptions import LeadGenerationException

# Setup logging
logger = setup_logging()

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan manager"""
    # Startup
    logger.info("Starting AI Lead Generation API...")
    yield
    # Shutdown
    logger.info("Shutting down AI Lead Generation API...")

# Create FastAPI instance
app = FastAPI(
    title="AI Lead Generation API",
    description="API for scraping and enriching business leads from YellowPages",
    version="1.0.0",
    lifespan=lifespan
)

# Configure CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001", "https://*.vercel.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Add error handling middleware
@app.middleware("http")
async def error_handling_middleware(request: Request, call_next):
    """Global error handling middleware"""
    try:
        response = await call_next(request)
        return response
    except Exception as exc:
        logger.error(f"Unhandled error in request {request.url}: {str(exc)}", exc_info=True)
        return JSONResponse(
            status_code=500,
            content={
                "status": "error",
                "message": "An internal server error occurred",
                "error_code": "INTERNAL_SERVER_ERROR"
            }
        )

# Custom exception handlers
@app.exception_handler(LeadGenerationException)
async def lead_generation_exception_handler(request: Request, exc: LeadGenerationException):
    """Handle custom lead generation exceptions"""
    logger.error(f"Lead generation error: {exc.message}", exc_info=True)
    return JSONResponse(
        status_code=400,
        content={
            "status": "error",
            "message": exc.message,
            "error_code": exc.error_code
        }
    )

@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    """Handle request validation errors"""
    logger.warning(f"Validation error: {exc.errors()}")
    return JSONResponse(
        status_code=422,
        content={
            "status": "error",
            "message": "Validation error",
            "error_code": "VALIDATION_ERROR",
            "details": exc.errors()
        }
    )

@app.exception_handler(HTTPException)
async def http_exception_handler(request: Request, exc: HTTPException):
    """Handle HTTP exceptions"""
    logger.warning(f"HTTP error {exc.status_code}: {exc.detail}")
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "status": "error",
            "message": exc.detail,
            "error_code": f"HTTP_{exc.status_code}"
        }
    )

# Include routers
app.include_router(lead_gen_router, prefix="/api/v1")

@app.get("/", response_model=HealthResponse)
async def health_check():
    """Health check endpoint"""
    return HealthResponse(
        status="healthy",
        message="AI Lead Generation API is running",
        version="1.0.0"
    )

@app.get("/health", response_model=HealthResponse)
async def detailed_health_check():
    """Detailed health check endpoint with faster response"""
    return HealthResponse(
        status="healthy",
        message="All systems operational",
        version="1.0.0"
    )

@app.get("/test")
async def test_connection():
    """Simple test endpoint for frontend connectivity"""
    return {"message": "Backend connection successful!", "timestamp": "2025-09-20"}

@app.get("/test-enrich")
async def test_enrich_endpoint():
    """Test the enrichment endpoint path"""
    return {"message": "Enrichment endpoint is accessible!", "status": "ready"}

if __name__ == "__main__":
    # Create output directory if it doesn't exist
    os.makedirs("output", exist_ok=True)
    
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )