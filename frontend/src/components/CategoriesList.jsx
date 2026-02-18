import { useState, useEffect } from 'react';

const defaultCategories = [
  'All',
  'Clothing',
  'Footwear',
  'Accessories',
  'Bags',
  'Jewelry',
  'Beauty',
  'Kids',
  'Sports',
  'Home & Living',
  'Electronics',
];

const CategoriesList = ({ categories = defaultCategories, selected, onSelect, showAllButton = true }) => {
  const [listingTypeFilter, setListingTypeFilter] = useState('all');
  const [isCategoriesMinimized, setIsCategoriesMinimized] = useState(true);
  const [isListingTypeMinimized, setIsListingTypeMinimized] = useState(true);
  const list = Array.isArray(categories) && categories.length ? categories : defaultCategories;

  const handleCategorySelect = (category) => {
    if (onSelect) {
      onSelect(category === 'All' ? undefined : category, listingTypeFilter === 'all' ? undefined : listingTypeFilter);
    }
  };

  const handleListingTypeFilter = (type) => {
    setListingTypeFilter(type);
    // Apply filter immediately if a category is selected
    if (selected && selected !== 'All' && onSelect) {
      onSelect(selected, type === 'all' ? undefined : type);
    }
  };
  
  // Listen for custom events from parent
  useEffect(() => {
    const handleCustomSelect = (event) => {
      if (event.detail && onSelect) {
        onSelect(event.detail.category, event.detail.listingType);
      }
    };
    
    document.addEventListener('categorySelect', handleCustomSelect);
    return () => document.removeEventListener('categorySelect', handleCustomSelect);
  }, [onSelect]);

  return (
    <div className="categories-list">
      {/* Listing Type Filter - Collapsible */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-semibold text-gray-700">Filter by Type</h4>
          <button
            onClick={() => setIsListingTypeMinimized(!isListingTypeMinimized)}
            className="text-indigo-600 hover:text-indigo-700 p-1 rounded-lg hover:bg-indigo-50 transition-all duration-200"
            title={isListingTypeMinimized ? 'Expand filter types' : 'Minimize filter types'}
          >
            <svg
              className={`w-4 h-4 transition-transform duration-200 ${isListingTypeMinimized ? '' : 'rotate-180'}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
        
        {!isListingTypeMinimized && (
          <div className="flex flex-col space-y-2">
            {['all', 'sale', 'rent'].map((type) => {
              const isActive = listingTypeFilter === type;
              const labels = {
                all: 'All Items',
                sale: 'For Sale',
                rent: 'For Rent'
              };
              
              return (
                <button
                  key={type}
                  onClick={() => handleListingTypeFilter(type)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 text-left ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {labels[type]}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Categories - Collapsible */}
      {showAllButton && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-semibold text-gray-700">Categories</h4>
            <button
              onClick={() => setIsCategoriesMinimized(!isCategoriesMinimized)}
              className="text-indigo-600 hover:text-indigo-700 p-1 rounded-lg hover:bg-indigo-50 transition-all duration-200"
              title={isCategoriesMinimized ? 'Expand categories' : 'Minimize categories'}
            >
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${isCategoriesMinimized ? '' : 'rotate-180'}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
          
          {/* Show categories only when expanded */}
          {!isCategoriesMinimized && (
            <ul className="space-y-2">
              {list.map((cat) => {
                const key = typeof cat === 'string' ? cat : cat.slug || cat.name;
                const label = typeof cat === 'string' ? cat : cat.name;
                const isActive = selected === key || (selected === undefined && key === 'All');

                return (
                  <li
                    key={key}
                    className={`category-item ${isActive ? 'category-item-active' : ''}`}
                    onClick={() => handleCategorySelect(key === 'All' ? undefined : key)}
                  >
                    {label}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default CategoriesList;
