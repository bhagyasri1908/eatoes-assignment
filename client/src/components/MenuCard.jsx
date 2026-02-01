import { useState } from 'react';
import { Search, Plus, Edit, Trash2, Eye, EyeOff } from 'lucide-react';

function MenuCard({ item, onEdit, onDelete, onToggle }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
        <div className="flex gap-2">
          <button
            onClick={() => onToggle(item._id, item.isAvailable)}
            className={`p-1 rounded ${
              item.isAvailable ? 'text-green-600 hover:bg-green-50' : 'text-red-600 hover:bg-red-50'
            }`}
          >
            {item.isAvailable ? <Eye size={16} /> : <EyeOff size={16} />}
          </button>
          <button
            onClick={() => onEdit(item)}
            className="p-1 text-blue-600 hover:bg-blue-50 rounded"
          >
            <Edit size={16} />
          </button>
          <button
            onClick={() => onDelete(item._id)}
            className="p-1 text-red-600 hover:bg-red-50 rounded"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      <p className="text-gray-600 text-sm mb-2">{item.category}</p>
      <p className="text-gray-500 text-sm mb-2">{item.description}</p>
      <div className="flex justify-between items-center">
        <span className="text-lg font-bold text-green-600">${item.price}</span>
        <span className={`px-2 py-1 rounded text-xs ${
          item.isAvailable ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {item.isAvailable ? 'Available' : 'Unavailable'}
        </span>
      </div>
    </div>
  );
}

export default MenuCard;