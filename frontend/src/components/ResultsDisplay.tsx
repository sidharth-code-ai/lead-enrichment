"use client";

import { useState } from "react";

interface GenerationResult {
  status: string;
  message: string;
  leads_generated: number;
  csv_filename?: string;
  timestamp: string;
}

interface ResultsDisplayProps {
  result: GenerationResult | null;
  error: string | null;
  isLoading: boolean;
}

export default function ResultsDisplay({ result, error, isLoading }: ResultsDisplayProps) {
  const [downloadError, setDownloadError] = useState<string>("");
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    if (!result?.csv_filename) return;

    try {
      setIsDownloading(true);
      setDownloadError("");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/v1/download/${result.csv_filename}`
      );

      if (!response.ok) {
        throw new Error("Failed to download file");
      }

      // Create blob and download
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = result.csv_filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

    } catch (error) {
      console.error("Download error:", error);
      setDownloadError("Failed to download file. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="text-center py-8">
        <div className="inline-flex items-center px-6 py-3 bg-blue-50 rounded-lg">
          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span className="text-blue-800 font-medium">Generating your leads...</span>
        </div>
        <p className="text-gray-600 mt-4 text-sm">
          This may take a few minutes. We&apos;re scraping YellowPages and enriching each lead with website data.
        </p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="rounded-md bg-red-50 p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-red-800">
              Lead Generation Failed
            </h3>
            <div className="mt-2 text-sm text-red-700">
              <p>{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Success state
  if (result && result.status === "success") {
    return (
      <div className="space-y-6">
        {/* Success Header */}
        <div className="rounded-md bg-green-50 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-green-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-green-800">
                Leads Generated Successfully!
              </h3>
              <div className="mt-2 text-sm text-green-700">
                <p>{result.message}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Generation Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-md border">
              <div className="text-2xl font-bold text-indigo-600">{result.leads_generated}</div>
              <div className="text-sm text-gray-600">Total Leads Generated</div>
            </div>
            <div className="bg-white p-4 rounded-md border">
              <div className="text-2xl font-bold text-green-600">
                {new Date(result.timestamp).toLocaleDateString()}
              </div>
              <div className="text-sm text-gray-600">Generation Date</div>
            </div>
            <div className="bg-white p-4 rounded-md border">
              <div className="text-2xl font-bold text-blue-600">CSV</div>
              <div className="text-sm text-gray-600">Export Format</div>
            </div>
          </div>
        </div>

        {/* Download Section */}
        {result.csv_filename && (
          <div className="bg-white border-2 border-dashed border-gray-300 rounded-lg p-6">
            <div className="text-center">
              <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className="mt-4">
                <h3 className="text-lg font-medium text-gray-900">Your leads are ready!</h3>
                <p className="text-sm text-gray-600 mt-2">
                  Download your CSV file containing all the enriched business leads
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  File: {result.csv_filename}
                </p>
              </div>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={isDownloading}
                  className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isDownloading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Downloading...
                    </>
                  ) : (
                    <>
                      <svg className="-ml-1 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                      Download CSV File
                    </>
                  )}
                </button>
              </div>
              {downloadError && (
                <p className="text-sm text-red-600 mt-3">{downloadError}</p>
              )}
            </div>
          </div>
        )}

        {/* Data Information */}
        <div className="bg-blue-50 rounded-lg p-4">
          <h4 className="text-sm font-medium text-blue-800 mb-2">Your CSV file includes:</h4>
          <div className="grid grid-cols-2 gap-2 text-sm text-blue-700">
            <div>• Company Name</div>
            <div>• Website URL</div>
            <div>• Phone Number (YellowPages)</div>
            <div>• Email Address</div>
            <div>• Phone Number (Website)</div>
            <div>• Instagram Profile</div>
            <div>• Facebook Profile</div>
            <div>• LinkedIn Profile</div>
            <div>• Founder/Owner Name</div>
            <div>• Business Address</div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-amber-50 rounded-lg p-4">
          <h4 className="text-sm font-medium text-amber-800 mb-2">Next Steps:</h4>
          <ul className="text-sm text-amber-700 space-y-1">
            <li>• Import the CSV into your CRM or email marketing tool</li>
            <li>• Verify email addresses before sending campaigns</li>
            <li>• Personalize your outreach using the founder names</li>
            <li>• Connect on social media for warmer outreach</li>
          </ul>
        </div>
      </div>
    );
  }

  return null;
}