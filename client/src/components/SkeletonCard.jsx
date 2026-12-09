import React from 'react';

const SkeletonCard = ({ lines = 3 }) => {
  return (
    <div className="card animate-pulse">
      <div className="w-full h-36 bg-gray-200 rounded-xl mb-4" />
      <div className="space-y-3">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-3 bg-gray-200 rounded w-1/2" />
        {Array.from({ length: Math.max(0, lines - 2) }).map((_, i) => (
          <div key={i} className="h-3 bg-gray-200 rounded w-full" />
        ))}
      </div>
      <div className="flex gap-2 mt-4">
        <div className="h-9 bg-gray-200 rounded-xl flex-1" />
        <div className="h-9 bg-gray-200 rounded-xl w-12" />
      </div>
    </div>
  );
};

export default SkeletonCard;
