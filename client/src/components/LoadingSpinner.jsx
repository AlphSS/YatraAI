import React from 'react';

const LoadingSpinner = ({ size = 'md', color = 'primary', className = '' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  const colorClasses = {
    primary: 'border-primary-600',
    white: 'border-white',
    gray: 'border-gray-400',
  };

  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <div
        className={`w-full h-full rounded-full border-2 border-t-transparent animate-spin ${colorClasses[color]}`}
      />
    </div>
  );
};

export default LoadingSpinner;
