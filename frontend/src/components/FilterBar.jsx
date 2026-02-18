import { useState, useEffect } from 'react';

const FilterBar = ({ onFilterChange, filters = {} }) => {
  const [localFilters, setLocalFilters] = useState({
    search: filters.search || '',
    minPrice: filters.minPrice || '',
    maxPrice: filters.maxPrice || '',
    size: filters.size || '',
    color: filters.color || '',
    brand: filters.brand || '',
  });

  // Keep local state in sync when parent `filters` change (e.g., category selection)
  useEffect(() => {
    setLocalFilters({
      search: filters.search || '',
      minPrice: filters.minPrice || '',
      maxPrice: filters.maxPrice || '',
      size: filters.size || '',
      color: filters.color || '',
      brand: filters.brand || '',
    });
  }, [filters.search, filters.minPrice, filters.maxPrice, filters.size, filters.color, filters.brand]);

  const handleChange = (field, value) => {
    const newFilters = { ...localFilters, [field]: value };
    setLocalFilters(newFilters);
    
    // Convert empty strings to undefined for API
    const apiFilters = Object.fromEntries(
      Object.entries(newFilters).map(([k, v]) => [k, v === '' ? undefined : v])
    );
    
    onFilterChange(apiFilters);
  };

  const clearFilters = () => {
    const emptyFilters = {
      search: '',
      minPrice: '',
      maxPrice: '',
      size: '',
      color: '',
      brand: '',
    };
    setLocalFilters(emptyFilters);
    // Provide explicit empty values so parent can merge without losing category
    onFilterChange(emptyFilters);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {/* Search */}
        <div className="xl:col-span-2">
          <input
            type="text"
            placeholder="Search..."
            value={localFilters.search}
            onChange={(e) => handleChange('search', e.target.value)}
            className="input-field"
          />
        </div>

        {/* Min Price */}
        <div>
          <input
            type="number"
            placeholder="Min Price"
            value={localFilters.minPrice}
            onChange={(e) => handleChange('minPrice', e.target.value)}
            className="input-field"
            min="0"
          />
        </div>

        {/* Max Price */}
        <div>
          <input
            type="number"
            placeholder="Max Price"
            value={localFilters.maxPrice}
            onChange={(e) => handleChange('maxPrice', e.target.value)}
            className="input-field"
            min="0"
          />
        </div>

        {/* Size */}
        <div>
          <input
            type="text"
            placeholder="Size (e.g., M, L, XL)"
            value={localFilters.size}
            onChange={(e) => handleChange('size', e.target.value)}
            className="input-field"
          />
        </div>

        {/* Color */}
        <div>
          <input
            type="text"
            placeholder="Color"
            value={localFilters.color}
            onChange={(e) => handleChange('color', e.target.value)}
            className="input-field"
          />
        </div>

        {/* Brand */}
        <div>
          <input
            type="text"
            placeholder="Brand"
            value={localFilters.brand}
            onChange={(e) => handleChange('brand', e.target.value)}
            className="input-field"
          />
        </div>
      </div>

      {/* Clear Filters Button */}
      {(localFilters.search || localFilters.minPrice || localFilters.maxPrice || 
        localFilters.size || localFilters.color || localFilters.brand) && (
        <div className="mt-4">
          <button
            onClick={clearFilters}
            className="btn-secondary text-sm"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default FilterBar;
