# Start AI Lead Enrichment Backend
# This script activates the virtual environment and starts the FastAPI server

Write-Host "Starting AI Lead Enrichment Backend..." -ForegroundColor Green

# Activate virtual environment
Write-Host "Activating virtual environment..." -ForegroundColor Yellow
.\venv\Scripts\Activate.ps1

# Set PYTHONPATH to current directory
$env:PYTHONPATH = "."

Write-Host "Starting FastAPI server..." -ForegroundColor Green

# Start the server
python main.py
