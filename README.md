# 🚀 AI Lead Generation Machine

A comprehensive, AI-powered lead generation and enrichment platform that automatically scrapes business data from YellowPages and enriches it with additional contact information from company websites. Built with modern technologies for scalability and reliability.

[![Python](https://img.shields.io/badge/Python-3.11+-blue.svg)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104+-green.svg)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-18+-blue.svg)](https://reactjs.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## 🌟 Features

### 🎯 Core Functionality
- **🔍 Automated Lead Scraping**: Scrape business data from YellowPages by industry and location
- **📧 Contact Enrichment**: Extract emails, phone numbers, and social media links from business websites
- **📊 CSV Processing**: Upload existing CSV files to enrich with additional contact data
- **📈 Real-time Progress**: Track scraping and enrichment progress in real-time
- **📁 Export Capabilities**: Download enriched data as CSV files

### 🛠️ Technical Features
- **🌐 RESTful API**: Clean, documented API built with FastAPI
- **⚡ Async Processing**: Non-blocking operations for better performance
- **🔒 Error Handling**: Comprehensive error handling and logging
- **📚 API Documentation**: Auto-generated Swagger/OpenAPI documentation
- **🧪 Test Suite**: Comprehensive test coverage with automated testing
- **🔄 Fallback Mechanisms**: Multiple scraping strategies for reliability

## 📋 Table of Contents

- [🚀 Quick Start](#-quick-start)
- [🏗️ Architecture](#️-architecture)
- [📦 Installation](#-installation)
- [💻 Usage](#-usage)
- [🔌 API Documentation](#-api-documentation)
- [🧪 Testing](#-testing)
- [🔧 Configuration](#-configuration)
- [📁 Project Structure](#-project-structure)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

## 🚀 Quick Start

### Prerequisites
- **Python 3.11+**
- **Node.js 18+**
- **Git**

### 1-Minute Setup

```bash
# Clone the repository
git clone https://github.com/sidharth-code-ai/lead-enrichment.git
cd lead-enrichment

# Backend setup
cd backend
python -m venv venv
venv\Scripts\activate  # On Windows
# source venv/bin/activate  # On Unix/macOS
pip install -r requirements.txt

# Start the backend server
python main.py

# In a new terminal - Frontend setup
cd frontend
npm install
npm start
```

🎉 **That's it!** Your application should now be running at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

## 🏗️ Project Architecture

```
AI Lead Generation Machine/
├── backend/                     # FastAPI backend service
│   ├── app/
│   │   ├── api/                # API route handlers
│   │   │   └── lead_generation.py
│   │   ├── models/             # Pydantic data models
│   │   │   └── schemas.py
│   │   └── modules/            # Core business logic
│   │       ├── yellowpages_scraper.py    # Web scraping engine
│   │       ├── website_enrichment.py     # Data enrichment
│   │       └── csv_exporter.py          # File export functionality
│   ├── main.py                 # FastAPI application entry point
│   ├── requirements.txt        # Python dependencies
│   └── output/                 # Generated CSV files directory
├── frontend/                   # Next.js frontend application
│   ├── src/
│   │   ├── app/               # Next.js app router
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   └── components/        # React components
│   │       ├── LeadGenerationForm.tsx
│   │       └── ResultsDisplay.tsx
│   ├── package.json           # Node.js dependencies
│   └── tailwind.config.js     # Tailwind CSS configuration
└── README.md                  # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- **Python 3.8+** installed on your system
- **Node.js 18+** and **npm** for the frontend
- **Git** for version control

### Backend Setup (FastAPI)

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Create a virtual environment:**
   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment:**
   - On Windows:
     ```bash
     venv\Scripts\activate
     ```
   - On macOS/Linux:
     ```bash
     source venv/bin/activate
     ```

4. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

5. **Install Playwright browsers:**
   ```bash
   playwright install
   ```

6. **Start the FastAPI server:**
   ```bash
   python main.py
   ```

The backend will be running at `http://localhost:8000`

### Frontend Setup (Next.js)

1. **Open a new terminal and navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install Node.js dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

The frontend will be running at `http://localhost:3000`

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the frontend directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Backend Configuration

The backend automatically configures:
- **CORS** for frontend communication
- **Output directory** for CSV files
- **Logging** for debugging and monitoring

## 📊 Features & Functionality

### 🎯 Lead Generation Process

1. **Input Parameters:**
   - Industry/Business Type (e.g., "restaurants", "plumbing", "dental")
   - Location (e.g., "New York, NY", "Miami, FL")
   - Search Limit (1-200 leads)

2. **YellowPages Scraping:**
   - Uses Playwright for JavaScript-heavy content
   - Handles pagination automatically
   - Extracts basic business information
   - Implements rate limiting and retry logic

3. **Website Enrichment:**
   - Crawls multiple pages per business (homepage, about, contact)
   - Extracts email addresses using regex patterns
   - Finds additional phone numbers
   - Identifies social media profiles
   - Discovers founder/key personnel information

4. **Data Export:**
   - Generates clean CSV files with structured data
   - Creates summary reports with statistics
   - Implements automatic file management

### 📋 Data Fields Extracted

Each lead contains the following information:

| Field | Description | Source |
|-------|-------------|--------|
| **Company Name** | Business name | YellowPages |
| **Website** | Company website URL | YellowPages |
| **Phone (YellowPages)** | Primary phone number | YellowPages |
| **Email** | Contact email address | Website crawling |
| **Phone (Website)** | Additional phone number | Website crawling |
| **Instagram** | Instagram profile URL | Website crawling |
| **Facebook** | Facebook profile URL | Website crawling |
| **LinkedIn** | LinkedIn profile URL | Website crawling |
| **Founder** | Founder/Owner name | Website crawling |
| **Address** | Business address | YellowPages |

### 🔄 API Endpoints

#### Generate Leads
```http
POST /api/v1/generate-leads
Content-Type: application/json

{
    "industry": "restaurants",
    "location": "New York, NY",
    "search_limit": 50
}
```

#### Check Status
```http
GET /api/v1/status
```

#### Download CSV
```http
GET /api/v1/download/{filename}
```

#### Health Check
```http
GET /health
```

## 💻 Technology Stack

### Backend Technologies
- **FastAPI**: Modern, fast web framework for building APIs
- **Playwright**: Browser automation for dynamic content scraping
- **BeautifulSoup**: HTML parsing and data extraction
- **Pydantic**: Data validation and serialization
- **aiohttp**: Asynchronous HTTP client/server
- **Pandas**: Data manipulation and CSV export
- **Uvicorn**: ASGI server implementation

### Frontend Technologies
- **Next.js 15**: React framework with app router
- **React 19**: Latest React with modern features
- **TypeScript**: Type-safe JavaScript development
- **Tailwind CSS**: Utility-first CSS framework
- **Responsive Design**: Mobile-first approach

### Key Features
- **Asynchronous Processing**: Non-blocking lead generation
- **Real-time Status Updates**: Progress tracking during scraping
- **Error Handling**: Comprehensive error management
- **Rate Limiting**: Respectful web scraping practices
- **Data Validation**: Input sanitization and validation
- **File Management**: Automatic CSV organization

## 🛠️ Development Guide

### Project Structure Explained

#### Backend (`/backend`)
- **`main.py`**: FastAPI application setup and configuration
- **`app/api/lead_generation.py`**: Core API endpoints for lead generation
- **`app/models/schemas.py`**: Pydantic models for request/response validation
- **`app/modules/yellowpages_scraper.py`**: Web scraping logic using Playwright
- **`app/modules/website_enrichment.py`**: Website crawling and data extraction
- **`app/modules/csv_exporter.py`**: CSV file generation and statistics

#### Frontend (`/frontend`)
- **`src/app/page.tsx`**: Main application page with state management
- **`src/components/LeadGenerationForm.tsx`**: Form component for user input
- **`src/components/ResultsDisplay.tsx`**: Results and download interface

### Adding New Features

#### Adding a New Data Field
1. Update `BusinessLead` model in `schemas.py`
2. Modify extraction logic in `website_enrichment.py`
3. Update CSV export in `csv_exporter.py`
4. Update frontend display components

#### Adding New Data Sources
1. Create new scraper module in `app/modules/`
2. Integrate with main lead generation flow
3. Update API endpoints if needed

## 🚨 Important Usage Guidelines

### Legal and Ethical Considerations
- **Respect robots.txt**: Always check site policies before scraping
- **Rate Limiting**: Built-in delays to avoid overwhelming servers
- **Personal Use**: Ensure compliance with website terms of service
- **Data Privacy**: Handle extracted data responsibly

### Best Practices
- **Start Small**: Test with low search limits initially
- **Monitor Resources**: Web scraping is resource-intensive
- **Handle Errors**: The system includes comprehensive error handling
- **Regular Updates**: Keep dependencies updated for security

## 📈 Performance & Scalability

### Current Limitations
- **Sequential Processing**: Processes leads one at a time for stability
- **Memory Usage**: Stores all data in memory during processing
- **Rate Limiting**: Built-in delays may slow large jobs

### Optimization Opportunities
- **Concurrent Processing**: Implement worker pools for parallel processing
- **Database Integration**: Store data in database for large datasets
- **Caching**: Cache common website data to avoid re-crawling
- **Queue System**: Implement job queue for background processing

## 🔍 Troubleshooting

### Common Issues

#### Backend Issues
```bash
# If Playwright browsers are missing
playwright install

# If dependencies are outdated
pip install --upgrade -r requirements.txt

# Check if output directory exists
ls -la backend/output
```

#### Frontend Issues
```bash
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Check environment variables
echo $NEXT_PUBLIC_API_URL
```

### Error Handling
The application includes comprehensive error handling for:
- **Network timeouts**: Automatic retry with exponential backoff
- **Invalid responses**: Graceful degradation and error reporting
- **Missing data**: Safe handling of incomplete information
- **File system errors**: Proper error messages and recovery

## 📦 Deployment

### Local Development
Follow the setup instructions above for local development.

### Production Deployment

#### Backend (FastAPI)
```bash
# Install production server
pip install gunicorn

# Run with Gunicorn
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker
```

#### Frontend (Next.js)
```bash
# Build for production
npm run build

# Start production server
npm start
```

### Docker Deployment (Optional)
Consider containerizing the application for easier deployment and scaling.

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

## 📄 License

This project is created for educational and business development purposes. Please ensure compliance with all applicable laws and website terms of service when using this tool.

## 🆘 Support

If you encounter any issues or need assistance:

1. **Check the troubleshooting section** above
2. **Review the logs** for detailed error information
3. **Ensure all dependencies** are properly installed
4. **Verify network connectivity** and permissions

## 🎓 Learning Resources

This project demonstrates several advanced concepts:
- **Web Scraping**: Browser automation with Playwright
- **API Development**: RESTful API design with FastAPI
- **Async Programming**: Asynchronous operations in Python
- **React Development**: Modern React with TypeScript
- **Data Processing**: ETL pipeline implementation
- **Error Handling**: Robust error management patterns

---

**Built with ❤️ for agencies and businesses looking to supercharge their lead generation process.**

*Last updated: January 2024*

## 🏗️ Architecture

```mermaid
graph TD
    A[Frontend React App] -->|HTTP Requests| B[FastAPI Backend]
    B --> C[YellowPages Scraper]
    B --> D[Website Enricher]
    B --> E[CSV Processor]
    C --> F[Business Data]
    D --> G[Contact Info]
    E --> H[Enriched CSV]
    B --> I[File Export]
```

### Technology Stack

#### Backend
- **🐍 FastAPI**: Modern, fast Python web framework
- **🔍 Beautiful Soup 4**: HTML parsing and web scraping
- **🎭 Playwright**: Browser automation (fallback to requests for reliability)
- **📊 Pandas**: Data manipulation and analysis
- **📝 Pydantic**: Data validation and serialization
- **📋 Uvicorn**: ASGI server for production

#### Frontend
- **⚛️ React 18**: Modern UI framework
- **🎨 Tailwind CSS**: Utility-first CSS framework
- **📡 Axios**: HTTP client for API communication
- **📊 Chart.js**: Data visualization

#### DevOps & Tools
- **🧪 Pytest**: Testing framework
- **📝 Black**: Code formatting
- **🔍 Flake8**: Code linting
- **📚 Swagger/OpenAPI**: API documentation

## 💻 Usage

### 1. Lead Generation from YellowPages

```python
# Example API call
import requests

response = requests.post("http://localhost:8000/api/v1/generate-leads", json={
    "industry": "restaurants",
    "location": "New York, NY",
    "search_limit": 50
})

print(response.json())
```

### 2. CSV Enrichment

```bash
# Upload and enrich existing CSV file
curl -X POST "http://localhost:8000/api/v1/enrich-leads" \
  -H "Content-Type: multipart/form-data" \
  -F "csv_file=@your_leads.csv"
```

### 3. Frontend Interface

1. **Navigate to http://localhost:3000**
2. **Choose your operation**:
   - Generate new leads from YellowPages
   - Upload CSV for enrichment
3. **Enter search criteria** or upload file
4. **Monitor progress** in real-time
5. **Download results** when complete

### CSV Format Requirements

For CSV enrichment, your file should contain:

```csv
business_name,website
Example Company,https://example.com
Another Business,https://anotherbusiness.com
```

**Required columns**:
- Business name column (e.g., `business_name`, `company`, `name`)
- Website column (e.g., `website`, `url`, `domain`)

## 🔌 API Documentation

### Core Endpoints

#### Lead Generation
```http
POST /api/v1/generate-leads
Content-Type: application/json

{
  "industry": "restaurants",
  "location": "San Francisco, CA",
  "search_limit": 100
}
```

#### CSV Enrichment
```http
POST /api/v1/enrich-leads
Content-Type: multipart/form-data

csv_file: [file]
```

#### Status Monitoring
```http
GET /api/v1/status
```

#### File Download
```http
GET /api/v1/download/{filename}
```

#### Module Testing
```http
GET /api/v1/test-modules
```

### Response Format

All API responses follow this structure:

```json
{
  "status": "success|error",
  "message": "Human readable message",
  "data": {}, // Response data
  "error_code": "ERROR_CODE", // Only for errors
  "timestamp": "2025-01-20T15:30:00Z"
}
```

### Interactive Documentation

Visit http://localhost:8000/docs for the complete interactive API documentation powered by Swagger UI.

## 🧪 Testing

### Running Tests

```bash
# Backend tests
cd backend
python -m pytest tests/ -v

# Run with coverage
python -m pytest tests/ --cov=app --cov-report=html

# Run specific test file
python -m pytest tests/test_api.py -v

# Run comprehensive system test
python comprehensive_test.py
```

### Test Coverage

Our test suite includes:
- ✅ **Unit Tests**: Individual component testing
- ✅ **Integration Tests**: API endpoint testing
- ✅ **System Tests**: End-to-end workflow testing
- ✅ **Performance Tests**: Response time and load testing
- ✅ **Error Handling Tests**: Exception and edge case testing

### Test Results Example

```
============================================================
                AI LEAD ENRICHMENT API - COMPREHENSIVE TEST SUITE                
============================================================

[PASS] Root endpoint (/)
[PASS] Health endpoint (/health)
[PASS] API Status endpoint (/api/v1/status)
[PASS] Valid CSV upload
[PASS] OpenAPI documentation
[WARN] Health check response time: 2033.30ms (acceptable)

✅ All core functionality tests passed!
```

## 🔧 Configuration

### Backend Configuration

#### Logging
```python
# app/config/logging.py
LOGGING_CONFIG = {
    "level": "INFO",
    "format": "%(asctime)s - %(name)s - %(levelname)s - %(message)s",
    "handlers": ["console", "file"]
}
```

#### Rate Limiting
```python
# Configure in main.py
app.add_middleware(SlowAPIMiddleware, 
    key_func=get_remote_address,
    rate_limit="100/minute"
)
```

### Frontend Configuration

#### API Base URL
```javascript
// src/config.js
const config = {
  API_BASE_URL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:8000',
  POLLING_INTERVAL: 2000,
  MAX_FILE_SIZE: 10 * 1024 * 1024 // 10MB
};
```

## 🤝 Contributing

We welcome contributions! Here's how to get started:

### Development Workflow

1. **Fork the repository**
```bash
git fork https://github.com/sidharth-code-ai/lead-enrichment.git
```

2. **Create a feature branch**
```bash
git checkout -b feature/your-feature-name
```

3. **Make your changes**
```bash
# Make changes to the code
# Add tests for new functionality
# Update documentation if needed
```

4. **Run tests**
```bash
cd backend
python -m pytest tests/
python comprehensive_test.py
```

5. **Submit a pull request**

### Code Style
- **Python**: Follow PEP 8, use Black formatter
- **JavaScript**: Follow Airbnb style guide, use Prettier
- **Comments**: Write clear, concise comments
- **Tests**: Include tests for all new features

### Issue Reporting
Please use the GitHub issue tracker to report bugs or request features:
- 🐛 **Bug reports**: Include steps to reproduce
- 💡 **Feature requests**: Describe the use case
- 📚 **Documentation**: Suggest improvements

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2025 AI Lead Generation Machine

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

<div align="center">

### 🚀 Ready to generate leads like never before?

[**Get Started**](https://github.com/sidharth-code-ai/lead-enrichment) • [**View Demo**](https://leadenrichment.ai) • [**Documentation**](docs/) • [**Support**](https://github.com/sidharth-code-ai/lead-enrichment/issues)

**Built with ❤️ by the AI Lead Generation Team**

</div>
