import { useState, useEffect } from 'react';

const FilterBar = ({ onFilterChange, filters = {}, category }) => {
  const [localFilters, setLocalFilters] = useState({
    search: filters.search || '',
    minPrice: filters.minPrice || '',
    maxPrice: filters.maxPrice || '',
    size: filters.size || '',
    color: filters.color || '',
    brand: filters.brand || '',
    condition: filters.condition || '',
    location: filters.location || '',
  });

  const [showAdvanced, setShowAdvanced] = useState(false);

  // Keep local state in sync when parent `filters` change (e.g., category selection)
  useEffect(() => {
    setLocalFilters({
      search: filters.search || '',
      minPrice: filters.minPrice || '',
      maxPrice: filters.maxPrice || '',
      size: filters.size || '',
      color: filters.color || '',
      brand: filters.brand || '',
      condition: filters.condition || '',
      location: filters.location || '',
    });
  }, [filters.search, filters.minPrice, filters.maxPrice, filters.size, filters.color, filters.brand, filters.condition, filters.location]);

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
      condition: '',
      location: '',
    };
    setLocalFilters(emptyFilters);
    // Provide explicit empty values so parent can merge without losing category
    onFilterChange(emptyFilters);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg mb-6 overflow-hidden">
      {/* Header */}
      {(category || filters.search || filters.minPrice || filters.maxPrice || 
        filters.size || filters.color || filters.brand || filters.condition || filters.location) && (
        <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">
                {category ? `Filtering: ${category}` : 'Search Filters'}
              </h3>
              <p className="text-sm text-white/80">
                {category ? 'Refine your search results' : 'Customize your search'}
              </p>
            </div>
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded-lg text-sm transition-colors"
            >
              {showAdvanced ? 'Basic' : 'Advanced'}
            </button>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {/* Search */}
          <div className="xl:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <input
              type="text"
              placeholder="Search in this category..."
              value={localFilters.search}
              onChange={(e) => handleChange('search', e.target.value)}
              className="input-field"
            />
          </div>

          {/* Price Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Min Price</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
              <input
                type="number"
                placeholder="0"
                value={localFilters.minPrice}
                onChange={(e) => handleChange('minPrice', e.target.value)}
                className="input-field pl-8"
                min="0"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Max Price</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
              <input
                type="number"
                placeholder="9999"
                value={localFilters.maxPrice}
                onChange={(e) => handleChange('maxPrice', e.target.value)}
                className="input-field pl-8"
                min="0"
              />
            </div>
          </div>

          {/* Advanced Filters */}
          {showAdvanced && (
            <>
              {/* Size */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Size</label>
                <select
                  value={localFilters.size}
                  onChange={(e) => handleChange('size', e.target.value)}
                  className="input-field"
                >
                  <option value="">All Sizes</option>
                  <option value="XS">XS</option>
                  <option value="S">S</option>
                  <option value="M">M</option>
                  <option value="L">L</option>
                  <option value="XL">XL</option>
                  <option value="XXL">XXL</option>
                </select>
              </div>

              {/* Color */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
                <select
                  value={localFilters.color}
                  onChange={(e) => handleChange('color', e.target.value)}
                  className="input-field"
                >
                  <option value="">All Colors</option>
                  <option value="Black">Black</option>
                  <option value="White">White</option>
                  <option value="Red">Red</option>
                  <option value="Blue">Blue</option>
                  <option value="Green">Green</option>
                  <option value="Yellow">Yellow</option>
                  <option value="Pink">Pink</option>
                  <option value="Purple">Purple</option>
                  <option value="Orange">Orange</option>
                  <option value="Brown">Brown</option>
                  <option value="Gray">Gray</option>
                </select>
              </div>

              {/* Brand */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Brand</label>
                <input
                  type="text"
                  placeholder="Enter brand..."
                  value={localFilters.brand}
                  onChange={(e) => handleChange('brand', e.target.value)}
                  className="input-field"
                />
              </div>

              {/* Condition */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Condition</label>
                <select
                  value={localFilters.condition}
                  onChange={(e) => handleChange('condition', e.target.value)}
                  className="input-field"
                >
                  <option value="">All Conditions</option>
                  <option value="New">New</option>
                  <option value="Like New">Like New</option>
                  <option value="Good">Good</option>
                  <option value="Fair">Fair</option>
                  <option value="Poor">Poor</option>
                </select>
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <input
                  type="text"
                  placeholder="Enter location..."
                  value={localFilters.location}
                  onChange={(e) => handleChange('location', e.target.value)}
                  className="input-field"
                />
              </div>
            </>
          )}
        </div>

        {/* Clear Filters Button */}
        {(localFilters.search || localFilters.minPrice || localFilters.maxPrice || 
          localFilters.size || localFilters.color || localFilters.brand || localFilters.condition || localFilters.location) && (
          <div className="mt-6 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              {Object.values(localFilters).filter(v => v !== '').length} filters applied
            </div>
            <button
              onClick={clearFilters}
              className="btn-secondary text-sm"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FilterBar;
