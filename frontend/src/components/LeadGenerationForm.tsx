"use client";

import { useState } from "react";

interface GenerationResult {
  status: string;
  message: string;
  leads_generated: number;
  csv_filename?: string;
  timestamp: string;
}

interface LeadGenerationFormProps {
  onResult: (result: GenerationResult) => void;
  onError: (error: string) => void;
  onLoadingChange: (loading: boolean) => void;
  isLoading: boolean;
}

interface FormData {
  industry: string;
  location: string;
  search_limit: number;
}

export default function LeadGenerationForm({
  onResult,
  onError,
  onLoadingChange,
  isLoading
}: LeadGenerationFormProps) {
  const [formData, setFormData] = useState<FormData>({
    industry: "",
    location: "",
    search_limit: 20
  });

  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const validateForm = (): boolean => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.industry.trim()) {
      newErrors.industry = "Industry is required";
    }

    if (!formData.location.trim()) {
      newErrors.location = "Location is required";
    }

    if (formData.search_limit < 1 || formData.search_limit > 200) {
      newErrors.search_limit = "Search limit must be between 1 and 200";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      onLoadingChange(true);
      onError("");

      // Make API call to backend
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/v1/generate-leads`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.detail || result.message || "Failed to generate leads");
      }

      onResult(result);
    } catch (error) {
      console.error("Lead generation error:", error);
      onError(error instanceof Error ? error.message : "An unexpected error occurred");
    } finally {
      onLoadingChange(false);
    }
  };

  const handleInputChange = (field: keyof FormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error for this field when user starts typing
    if (errors[field]) {
      const newErrors = { ...errors };
      delete newErrors[field];
      setErrors(newErrors);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Industry Input */}
        <div>
          <label htmlFor="industry" className="block text-sm font-medium text-gray-700 mb-2">
            Industry *
          </label>
          <input
            type="text"
            id="industry"
            value={formData.industry}
            onChange={(e) => handleInputChange("industry", e.target.value)}
            placeholder="e.g. restaurants, plumbing, dental"
            className={`w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 ${
              errors.industry ? "border-red-500" : ""
            }`}
            disabled={isLoading}
          />
          {errors.industry && (
            <p className="mt-1 text-sm text-red-600">{errors.industry}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            Enter the type of business or industry you want to target
          </p>
        </div>

        {/* Location Input */}
        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
            Location *
          </label>
          <input
            type="text"
            id="location"
            value={formData.location}
            onChange={(e) => handleInputChange("location", e.target.value)}
            placeholder="e.g. New York, NY or Miami, FL"
            className={`w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 ${
              errors.location ? "border-red-500" : ""
            }`}
            disabled={isLoading}
          />
          {errors.location && (
            <p className="mt-1 text-sm text-red-600">{errors.location}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            Enter city and state or specific area to search in
          </p>
        </div>
      </div>

      {/* Search Limit Input */}
      <div className="max-w-xs">
        <label htmlFor="search_limit" className="block text-sm font-medium text-gray-700 mb-2">
          Number of Leads
        </label>
        <input
          type="number"
          id="search_limit"
          min="1"
          max="200"
          value={formData.search_limit}
          onChange={(e) => handleInputChange("search_limit", parseInt(e.target.value) || 1)}
          className={`w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 ${
            errors.search_limit ? "border-red-500" : ""
          }`}
          disabled={isLoading}
        />
        {errors.search_limit && (
          <p className="mt-1 text-sm text-red-600">{errors.search_limit}</p>
        )}
        <p className="mt-1 text-xs text-gray-500">
          Maximum number of leads to generate (1-200)
        </p>
      </div>

      {/* Process Information */}
      <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
        <h3 className="text-sm font-medium text-blue-800 mb-2">What we&apos;ll do:</h3>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Scrape YellowPages for businesses matching your criteria</li>
          <li>• Visit each business website to find email addresses</li>
          <li>• Extract social media profiles (Instagram, Facebook, LinkedIn)</li>
          <li>• Find founder/owner names and additional contact information</li>
          <li>• Export everything to a clean CSV file for download</li>
        </ul>
      </div>

      {/* Submit Button */}
      <div className="flex justify-center">
        <button
          type="submit"
          disabled={isLoading}
          className={`px-8 py-3 rounded-md font-medium text-white transition-colors ${
            isLoading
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
              Generating Leads...
            </div>
          ) : (
            "Generate Leads"
          )}
        </button>
      </div>

      {/* Example Searches */}
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-500 mb-2">Popular searches:</p>
        <div className="flex flex-wrap justify-center gap-2">
          {[
            { industry: "restaurants", location: "Miami, FL" },
            { industry: "dental", location: "Austin, TX" },
            { industry: "plumbing", location: "Phoenix, AZ" },
            { industry: "marketing agency", location: "San Francisco, CA" }
          ].map((example, index) => (
            <button
              key={index}
              type="button"
              onClick={() => {
                setFormData(prev => ({ 
                  ...prev, 
                  industry: example.industry, 
                  location: example.location 
                }));
              }}
              disabled={isLoading}
              className="text-xs px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-700 transition-colors disabled:opacity-50"
            >
              {example.industry} in {example.location}
            </button>
          ))}
        </div>
      </div>
    </form>
  );
}