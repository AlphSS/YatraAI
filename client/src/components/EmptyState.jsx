import React from 'react';
import { useNavigate } from 'react-router-dom';

const EmptyState = ({ icon: Icon, title, description, actionLabel, actionPath, onAction }) => {
  const navigate = useNavigate();

  const handleAction = () => {
    if (onAction) onAction();
    else if (actionPath) navigate(actionPath);
  };

  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      {Icon && (
        <div className="w-20 h-20 bg-primary-50 rounded-full flex items-center justify-center mb-6">
          <Icon className="w-10 h-10 text-primary-400" />
        </div>
      )}
      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      {description && <p className="text-gray-500 mb-6 max-w-sm">{description}</p>}
      {(actionLabel && (actionPath || onAction)) && (
        <button onClick={handleAction} className="btn-primary">
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
