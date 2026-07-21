import React from 'react';
import { Inbox, ArrowRight } from 'lucide-react';

/**
 * EmptyState Component
 * Displays a friendly, premium illustration / message when data queries yield empty results.
 * 
 * Props:
 * - title (string): The title of the empty state (e.g. "No Orders Found").
 * - message (string): The supporting explanation/copy.
 * - actionLabel (string): Text for the call-to-action button.
 * - onAction (function): Callback function executed when clicking the CTA.
 * - icon (React element/component): Optional icon component to display instead of the default.
 */
const EmptyState = ({ title, message, actionLabel, onAction, icon: IconComponent }) => {
  return (
    <div className="flex items-center justify-center p-8 min-h-[350px]">
      <div className="max-w-md w-full text-center p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-blue-50 text-blue-600 mb-6">
          {IconComponent ? (
            <IconComponent size={32} />
          ) : (
            <Inbox size={32} className="stroke-[1.5]" />
          )}
        </div>
        
        <h3 className="text-xl font-bold text-gray-800 mb-2 tracking-tight">
          {title || "No Results Available"}
        </h3>
        
        <p className="text-sm text-gray-500 mb-6 leading-relaxed max-w-sm mx-auto">
          {message || "We couldn't find any records matching this view."}
        </p>

        {actionLabel && onAction && (
          <button
            onClick={onAction}
            className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 active:scale-95 transition-all shadow-sm shadow-blue-100 hover:shadow-md hover:shadow-blue-200"
          >
            {actionLabel}
            <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
};

export default EmptyState;
