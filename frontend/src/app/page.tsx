"use client";

import { useState } from "react";
import CSVUploadForm from "@/components/CSVUploadForm";
import ResultsDisplay from "@/components/ResultsDisplay";

interface GenerationResult {
  status: string;
  message: string;
  leads_generated: number;
  csv_filename?: string;
  timestamp: string;
}

export default function Home() {
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerationComplete = (result: GenerationResult) => {
    setResult(result);
    setError(null);
  };

  const handleGenerationError = (error: string) => {
    setError(error);
    setResult(null);
  };

  const handleLoadingChange = (loading: boolean) => {
    setIsLoading(loading);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AI Lead Enrichment Platform
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Upload your existing leads and automatically enrich them with contact details. 
            Our AI extracts phone numbers, email addresses, social media profiles, 
            and founder information from company websites.
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <CSVUploadForm
            onResult={handleGenerationComplete}
            onError={handleGenerationError}
            onLoadingChange={handleLoadingChange}
            isLoading={isLoading}
          />
        </div>

        {/* Results or Error Display */}
        {(result || error) && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <ResultsDisplay 
              result={result}
              error={error}
              isLoading={isLoading}
            />
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-12 text-gray-500 text-sm">
          <p>© 2024 AI Lead Enrichment Platform. Built for agencies and companies.</p>
        </div>
      </div>
    </div>
  );
}
