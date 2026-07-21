import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

/**
 * ErrorMessage Component
 * Renders a visually polished error card with a retry option for API fetch failures.
 * 
 * Props:
 * - message (string): The description of the error.
 * - onRetry (function): Callback function called when clicking the retry button.
 */
const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="flex items-center justify-center p-8 min-h-[250px]">
      <div className="bg-red-50/80 border border-red-100 rounded-xl p-6 max-w-md w-full text-center shadow-sm backdrop-blur-sm transition-all hover:shadow-md">
        <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 text-red-600 mb-4 animate-bounce-subtle">
          <AlertCircle size={28} />
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2">Something Went Wrong</h3>
        <p className="text-sm text-gray-600 mb-6 leading-relaxed">
          {message || "We encountered an unexpected error while fetching details. Please check your connection."}
        </p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="inline-flex items-center justify-center gap-2 bg-red-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-red-700 active:scale-95 transition-all shadow-sm shadow-red-100 hover:shadow-md hover:shadow-red-200"
          >
            <RefreshCw size={16} className="animate-spin-hover" />
            Try Again
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorMessage;
