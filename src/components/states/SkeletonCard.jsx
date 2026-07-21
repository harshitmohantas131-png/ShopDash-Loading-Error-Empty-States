import React from 'react';

/**
 * SkeletonCard Component
 * Renders pulsing skeleton layouts for data-fetching states to match the content shape.
 * 
 * Props:
 * - count (number): Number of skeletons to render.
 * - variant (string): 'order' | 'product' | 'customer' | 'stat'.
 */
const SkeletonCard = ({ count = 3, variant = 'order' }) => {
  const items = Array.from({ length: count });

  if (variant === 'product') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((_, index) => (
          <div
            key={index}
            className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 animate-pulse flex flex-col justify-between"
          >
            <div>
              {/* Image Placeholder */}
              <div className="w-full h-32 bg-gray-200 rounded-lg mb-4"></div>
              {/* Title & Price */}
              <div className="flex justify-between items-start mb-2 gap-4">
                <div className="h-5 bg-gray-200 rounded w-2/3"></div>
                <div className="h-5 bg-gray-200 rounded w-12"></div>
              </div>
              {/* Category */}
              <div className="h-3 bg-gray-200 rounded w-24 mb-4"></div>
            </div>
            {/* Footer */}
            <div className="flex justify-between items-center mt-auto">
              <div className="h-3 bg-gray-200 rounded w-16"></div>
              <div className="h-3 bg-gray-200 rounded w-12"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'customer') {
    return (
      <>
        {items.map((_, index) => (
          <tr key={index} className="animate-pulse border-b border-gray-100">
            <td className="px-6 py-4 whitespace-nowrap">
              <div className="flex items-center">
                {/* Avatar Placeholder */}
                <div className="h-10 w-10 bg-gray-200 rounded-full flex-shrink-0"></div>
                <div className="ml-4 space-y-2">
                  {/* Name & Email Placeholder */}
                  <div className="h-4 bg-gray-200 rounded w-24"></div>
                  <div className="h-3 bg-gray-200 rounded w-36"></div>
                </div>
              </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
              <div className="h-4 bg-gray-200 rounded w-16"></div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
              <div className="h-4 bg-gray-200 rounded w-20"></div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-right">
              <div className="h-4 bg-gray-200 rounded w-16 ml-auto"></div>
            </td>
          </tr>
        ))}
      </>
    );
  }

  if (variant === 'stat') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {items.map((_, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between animate-pulse"
          >
            <div className="space-y-2 flex-1 mr-4">
              <div className="h-4 bg-gray-200 rounded w-16"></div>
              <div className="h-6 bg-gray-200 rounded w-28"></div>
            </div>
            <div className="p-3 rounded-full bg-gray-200 w-12 h-12 flex-shrink-0"></div>
          </div>
        ))}
      </div>
    );
  }

  // Default: vertical order cards
  return (
    <div className="grid grid-cols-1 gap-4">
      {items.map((_, index) => (
        <div
          key={index}
          className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex justify-between items-center animate-pulse"
        >
          <div className="space-y-2">
            {/* ID Placeholder */}
            <div className="h-4 bg-gray-200 rounded w-24"></div>
            {/* Customer Placeholder */}
            <div className="h-3 bg-gray-200 rounded w-32"></div>
          </div>
          <div className="flex flex-col items-end space-y-2">
            {/* Total Placeholder */}
            <div className="h-4 bg-gray-200 rounded w-16"></div>
            {/* Status Placeholder */}
            <div className="h-5 bg-gray-200 rounded-full w-20"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkeletonCard;
