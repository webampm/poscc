import React, { useEffect, useState } from 'react';
import { productsApi } from '../api/api';
import { useStore } from '../store/useStore';

export const Sidebar: React.FC = () => {
  const [categories, setCategories] = useState<string[]>([]);
  const { currentCategory, setCurrentCategory, searchQuery, setSearchQuery } = useStore();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await productsApi.getCategories();
        setCategories(response.data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, []);

  return (
    <div className="w-64 bg-white shadow-lg h-full overflow-auto p-6">
      <h2 className="text-xl font-bold mb-6">Filters</h2>

      {/* Search */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Search Products
        </label>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search..."
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>

      {/* Categories */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Categories
        </label>
        <div className="space-y-1">
          <button
            onClick={() => setCurrentCategory('')}
            className={`w-full text-left px-3 py-2 rounded transition ${
              currentCategory === ''
                ? 'bg-primary-100 text-primary-700 font-semibold'
                : 'hover:bg-gray-100'
            }`}
          >
            All Products
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setCurrentCategory(category)}
              className={`w-full text-left px-3 py-2 rounded transition ${
                currentCategory === category
                  ? 'bg-primary-100 text-primary-700 font-semibold'
                  : 'hover:bg-gray-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
