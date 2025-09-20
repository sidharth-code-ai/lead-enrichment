# Quick Start Guide

## Running the AI Lead Generation Machine Locally

### Prerequisites
- Python 3.11+ installed
- Node.js 18+ installed
- Git (optional)

### Backend Setup (5 minutes)

1. **Open Terminal/Command Prompt**
2. **Navigate to backend folder**:
   ```bash
   cd "C:\Users\user\OneDrive\Desktop\AI Projects\AI Lead Generation Machine\backend"
   ```

3. **Activate the virtual environment** (already created):
   ```bash
   .\venv\Scripts\activate
   ```

4. **Start the backend server**:
   ```bash
   python main.py
   ```

   You should see:
   ```
   INFO - Starting AI Lead Generation API...
   INFO - Application startup complete.
   INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
   ```

   ✅ Backend is now running at http://localhost:8000

### Frontend Setup (2 minutes)

1. **Open a NEW Terminal/Command Prompt**
2. **Navigate to frontend folder**:
   ```bash
   cd "C:\Users\user\OneDrive\Desktop\AI Projects\AI Lead Generation Machine\frontend"
   ```

3. **Start the frontend development server**:
   ```bash
   npm run dev
   ```

   You should see:
   ```
   ▲ Next.js 15.5.3
   - Local:        http://localhost:3000
   ```

   ✅ Frontend is now running at http://localhost:3000

### Using the Application

1. **Open your web browser** and go to: http://localhost:3000
2. **Fill in the form**:
   - **Industry**: e.g., "restaurants", "plumbing", "dental"
   - **Location**: e.g., "Miami, FL", "New York, NY"
   - **Number of Leads**: 1-200 (start with 5-10 for testing)

3. **Click "Generate Leads"**
4. **Wait for processing** (2-5 minutes depending on the number of leads)
5. **Download your CSV file** when complete

### Example Test Queries
- **Restaurants in Miami, FL** (5 leads)
- **Dental offices in Austin, TX** (10 leads)
- **Plumbing services in Phoenix, AZ** (5 leads)

### API Documentation
- Swagger UI: http://localhost:8000/docs
- Health Check: http://localhost:8000/health

### Stopping the Application
- **Backend**: Press `Ctrl+C` in the backend terminal
- **Frontend**: Press `Ctrl+C` in the frontend terminal

### Troubleshooting

**Backend Issues:**
- Make sure Python 3.11+ is installed
- Ensure virtual environment is activated
- Check logs in `backend/logs/` folder

**Frontend Issues:**
- Make sure Node.js 18+ is installed
- Try `npm install` if there are dependency issues
- Clear browser cache and reload

**Playwright Issues:**
- If browser doesn't work, run: `python -m playwright install chromium`

### File Outputs
- **CSV files**: Saved in `backend/output/`
- **Logs**: Saved in `backend/logs/`
- **Format**: `leadgen_[industry]_[location]_[timestamp].csv`

### CSV Columns
Your generated CSV will include:
- Company Name
- Website
- Phone (YellowPages)
- Email
- Phone (Website)  
- Instagram
- Facebook
- LinkedIn
- Founder
- Address

---

🎉 **You're all set!** Start generating high-quality leads for your business!

For deployment instructions, see the main README.md file.