import React from 'react';
import { Category } from '../types';
import { CATEGORY_ICONS } from '../constants';

interface CategoryListProps {
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
}

const CategoryList: React.FC<CategoryListProps> = ({ selectedCategory, onSelectCategory }) => {
  return (
    <div className="w-full bg-white border-b border-gray-200 py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-4 overflow-x-auto pb-2 scrollbar-hide">
          {Object.values(Category).map((category) => {
            const Icon = CATEGORY_ICONS[category];
            const isSelected = selectedCategory === category;
            
            return (
              <button
                key={category}
                onClick={() => onSelectCategory(category)}
                className={`flex flex-col items-center min-w-[80px] p-2 rounded-lg transition-all duration-200 ${
                  isSelected 
                    ? 'bg-blue-50 text-blue-600 ring-2 ring-blue-500 ring-offset-1' 
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <div className={`p-2 rounded-full mb-2 ${isSelected ? 'bg-blue-100' : 'bg-gray-100'}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-xs font-medium whitespace-nowrap">{category}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CategoryList;