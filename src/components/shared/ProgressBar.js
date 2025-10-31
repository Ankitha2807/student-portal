import React from 'react';

const ProgressBar = ({ percentage, color = 'indigo' }) => {
  const colorClasses = {
    indigo: 'bg-indigo-600',
    purple: 'bg-purple-600',
    green: 'bg-green-500',
    gray: 'bg-gray-300'
  };

  return (
    <div className="w-full bg-gray-200 rounded-full h-3">
      <div
        className={`${colorClasses[color]} h-3 rounded-full transition-all duration-500`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
};

export default ProgressBar;