import React from 'react';

const CategoryIcons = ({ selectedCategory, onCategoryChange }) => {
  const categories = [
    { id: 'All', name: 'All', icon: '/All.png' },
    { id: 'Hair', name: 'Hair', icon: '/Hair.png' },
    { id: 'Skin', name: 'Skin', icon: '/Skin care.png' },
    { id: 'Digestion', name: 'Digestion', icon: '/Stomach.png' },
    { id: 'Bones', name: 'Bones', icon: '/Bones.png' },
    { id: 'Immunity', name: 'Immunity', icon: '/Immunity.png' },
    { id: 'More', name: 'More', icon: '/More.png' },
  ];

  return (
    <div className="flex justify-center items-center gap-8 mb-12 overflow-x-auto pb-4">
      {categories.map((category) => {
        const isSelected = selectedCategory === category.id;

        return (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`flex flex-col items-center min-w-fit group transition-all duration-200 ${
              isSelected ? 'text-green-600 scale-110' : 'text-gray-600 hover:text-green-600'
            }`}
          >
            <div
              className={`w-16 h-16 rounded-full flex items-center justify-center mb-2 transition-all duration-200 ${
                isSelected
                  ? 'bg-green-100 ring-2 ring-green-600 ring-offset-2'
                  : 'bg-gray-100 group-hover:bg-green-50 group-hover:scale-105'
              }`}
            >
              <img src={category.icon} alt={category.name} className="w-16 h-16" />
            </div>
            <span className="text-sm font-medium">{category.name}</span>
          </button>
        );
      })}
    </div>
  );
};

export default CategoryIcons;
