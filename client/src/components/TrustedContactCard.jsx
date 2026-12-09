import React from 'react';
import { User, Phone, Star, Edit, Trash2 } from 'lucide-react';

const TrustedContactCard = ({ contact, onEdit, onDelete }) => {
  return (
    <div className={`card border-2 ${contact.isPrimary ? 'border-primary-200 bg-primary-50/30' : 'border-gray-100'} relative`}>
      {contact.isPrimary && (
        <span className="absolute top-3 right-3 badge bg-primary-100 text-primary-700">
          <Star className="w-3 h-3 mr-1" /> Primary
        </span>
      )}
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-secondary-500 rounded-full flex items-center justify-center flex-shrink-0">
          <User className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-gray-800 text-base">{contact.name}</h3>
          <p className="text-sm text-gray-500 capitalize">{contact.relationship}</p>
          <div className="flex items-center gap-2 mt-2">
            <Phone className="w-4 h-4 text-gray-400" />
            <a href={`tel:${contact.phoneNumber}`} className="text-sm text-primary-600 font-medium hover:underline">
              {contact.phoneNumber}
            </a>
          </div>
        </div>
      </div>
      <div className="flex gap-2 mt-4">
        <button
          onClick={() => onEdit(contact)}
          className="flex-1 flex items-center justify-center gap-1.5 btn-secondary text-sm py-2"
        >
          <Edit className="w-4 h-4" /> Edit
        </button>
        <button
          onClick={() => onDelete(contact._id)}
          className="flex items-center justify-center gap-1.5 text-red-600 hover:bg-red-50 border border-red-200 font-semibold py-2 px-4 rounded-xl text-sm transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default TrustedContactCard;
