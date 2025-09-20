"use client";

import { useState, useCallback } from "react";

interface CSVUploadFormProps {
  onResult: (result: any) => void;
  onError: (error: string) => void;
  onLoadingChange: (loading: boolean) => void;
  isLoading: boolean;
}

interface CSVPreviewData {
  headers: string[];
  rows: string[][];
  totalRows: number;
}

export default function CSVUploadForm({
  onResult,
  onError,
  onLoadingChange,
  isLoading
}: CSVUploadFormProps) {
  const [file, setFile] = useState<File | null>(null);
  const [previewData, setPreviewData] = useState<CSVPreviewData | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const validateCSV = (csvText: string): { isValid: boolean; error?: string; data?: CSVPreviewData } => {
    try {
      const lines = csvText.split('\n').filter(line => line.trim());
      
      if (lines.length < 2) {
        return { isValid: false, error: "CSV must have at least a header row and one data row" };
      }

      const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
      
      // Check for required columns
      const hasBusinessName = headers.some(h => 
        h.includes('business') || h.includes('company') || h.includes('name')
      );
      const hasWebsite = headers.some(h => 
        h.includes('website') || h.includes('url') || h.includes('domain')
      );

      if (!hasBusinessName) {
        return { 
          isValid: false, 
          error: "CSV must contain a business/company name column (e.g., 'business_name', 'company', 'name')" 
        };
      }

      if (!hasWebsite) {
        return { 
          isValid: false, 
          error: "CSV must contain a website column (e.g., 'website', 'url', 'domain')" 
        };
      }

      // Parse first few rows for preview
      const rows = lines.slice(1, 6).map(line => 
        line.split(',').map(cell => cell.trim().replace(/^["']|["']$/g, ''))
      );

      return {
        isValid: true,
        data: {
          headers: lines[0].split(',').map(h => h.trim().replace(/^["']|["']$/g, '')),
          rows,
          totalRows: lines.length - 1
        }
      };
    } catch (error) {
      return { isValid: false, error: "Failed to parse CSV file" };
    }
  };

  const handleFileChange = (selectedFile: File) => {
    if (!selectedFile) return;

    // Validate file type
    if (!selectedFile.name.toLowerCase().endsWith('.csv')) {
      onError("Please select a CSV file");
      return;
    }

    // Validate file size (max 10MB)
    if (selectedFile.size > 10 * 1024 * 1024) {
      onError("File size must be less than 10MB");
      return;
    }

    setFile(selectedFile);

    // Read and preview file
    const reader = new FileReader();
    reader.onload = (e) => {
      const csvText = e.target?.result as string;
      const validation = validateCSV(csvText);
      
      if (!validation.isValid) {
        onError(validation.error || "Invalid CSV format");
        setFile(null);
        setPreviewData(null);
        return;
      }

      setPreviewData(validation.data || null);
      onError(""); // Clear any previous errors
    };

    reader.onerror = () => {
      onError("Failed to read file");
      setFile(null);
      setPreviewData(null);
    };

    reader.readAsText(selectedFile);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!file) {
      onError("Please select a CSV file");
      return;
    }

    try {
      onLoadingChange(true);
      onError("");

      const formData = new FormData();
      formData.append('csv_file', file);

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/v1/enrich-leads`, {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.detail || result.message || "Failed to enrich leads");
      }

      onResult(result);
    } catch (error) {
      console.error("Lead enrichment error:", error);
      onError(error instanceof Error ? error.message : "An unexpected error occurred");
    } finally {
      onLoadingChange(false);
    }
  };

  // Drag and drop handlers
  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  }, []);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* File Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          dragActive
            ? "border-indigo-500 bg-indigo-50"
            : "border-gray-300 hover:border-gray-400"
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="space-y-4">
          <div className="mx-auto w-16 h-16 text-gray-400">
            <svg fill="none" stroke="currentColor" viewBox="0 0 48 48">
              <path
                d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Upload Your Leads CSV
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Drag and drop your CSV file here, or click to browse
            </p>
            
            <input
              type="file"
              accept=".csv"
              onChange={(e) => e.target.files && handleFileChange(e.target.files[0])}
              className="hidden"
              id="csv-upload"
              disabled={isLoading}
            />
            
            <label
              htmlFor="csv-upload"
              className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white transition-colors cursor-pointer ${
                isLoading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-indigo-600 hover:bg-indigo-700"
              }`}
            >
              Select CSV File
            </label>
          </div>
          
          {file && (
            <div className="text-sm text-green-600">
              ✓ Selected: {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
            </div>
          )}
        </div>
      </div>

      {/* CSV Requirements */}
      <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
        <h3 className="text-sm font-medium text-blue-800 mb-2">CSV Format Requirements:</h3>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Must contain a <strong>business/company name</strong> column</li>
          <li>• Must contain a <strong>website/URL</strong> column</li>
          <li>• First row should contain column headers</li>
          <li>• Maximum file size: 10MB</li>
          <li>• Supported format: CSV (.csv)</li>
        </ul>
        
        <div className="mt-3 text-xs text-blue-600">
          <strong>Example format:</strong><br/>
          business_name,website<br/>
          Acme Corp,https://acme.com<br/>
          Tech Solutions,www.techsolutions.com
        </div>
      </div>

      {/* CSV Preview */}
      {previewData && (
        <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
          <h3 className="text-sm font-medium text-gray-800 mb-3">
            CSV Preview ({previewData.totalRows} total rows)
          </h3>
          
          <div className="overflow-x-auto">
            <table className="min-w-full text-xs">
              <thead>
                <tr className="bg-gray-100">
                  {previewData.headers.map((header, index) => (
                    <th key={index} className="px-2 py-1 text-left font-medium text-gray-700">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {previewData.rows.map((row, rowIndex) => (
                  <tr key={rowIndex} className="border-t border-gray-200">
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex} className="px-2 py-1 text-gray-600">
                        {cell.length > 30 ? `${cell.substring(0, 30)}...` : cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* What We&apos;ll Enrich */}
      <div className="bg-green-50 border border-green-200 rounded-md p-4">
        <h3 className="text-sm font-medium text-green-800 mb-2">What we&apos;ll enrich for each business:</h3>
        <ul className="text-sm text-green-700 space-y-1">
          <li>• 📞 <strong>Phone Numbers</strong> - Extract contact numbers from websites</li>
          <li>• 📧 <strong>Email Addresses</strong> - Find business email contacts</li>
          <li>• 👤 <strong>Founder/Owner Info</strong> - Identify key personnel</li>
          <li>• 📱 <strong>Social Media</strong> - Instagram, Facebook, LinkedIn profiles</li>
          <li>• 🏢 <strong>Additional Details</strong> - Any other contact information found</li>
        </ul>
      </div>

      {/* Submit Button */}
      <div className="flex justify-center">
        <button
          type="submit"
          disabled={!file || isLoading}
          className={`px-8 py-3 rounded-md font-medium text-white transition-colors ${
            !file || isLoading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-indigo-600 hover:bg-indigo-700 focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          }`}
        >
          {isLoading ? (
            <div className="flex items-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Enriching Leads...
            </div>
          ) : (
            "Enrich My Leads"
          )}
        </button>
      </div>

      {/* Sample CSV Download */}
      <div className="text-center">
        <p className="text-sm text-gray-500 mb-2">Need a sample CSV format?</p>
        <button
          type="button"
          onClick={() => {
            const csvContent = "business_name,website\nAcme Corporation,https://acme.com\nTech Solutions Inc,www.techsolutions.com\nGlobal Services LLC,globalservices.net";
            const blob = new Blob([csvContent], { type: 'text/csv' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'sample_leads.csv';
            a.click();
            window.URL.revokeObjectURL(url);
          }}
          className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
        >
          Download Sample CSV
        </button>
      </div>
    </form>
  );
}