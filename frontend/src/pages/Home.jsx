import { useState } from 'react';
import React from 'react';
import { useListings } from '../hooks/useListings';
import ListingCard from '../components/ListingCard';
import CategoriesList from '../components/CategoriesList';
import Loading from '../components/Loading';
import Error from '../components/Error';

const Home = () => {
  const [filters, setFilters] = useState({});
  // Initialize filters from query string (global search)
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const s = params.get('search');
    const listingType = params.get('listingType');
    const category = params.get('category');
    if (s) setFilters((f) => ({ ...f, search: s }));
    if (listingType) setFilters((f) => ({ ...f, listingType }));
    if (category) setFilters((f) => ({ ...f, category }));
  }, []);
  const { data, isLoading, error } = useListings(filters);

  const handleFilterChange = (newFilters) => {
    // Merge incoming filter changes with existing filters
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  if (isLoading) {
    return <Loading message="Loading fashion listings..." />;
  }

  if (error) {
    return <Error message={error.response?.data?.message || 'Failed to load listings'} />;
  }

  const listings = data?.listings || [];
  const total = data?.total || 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Header */}
      <div className="mb-12 text-center">
        <h1 className="text-5xl font-extrabold gradient-text mb-4 slide-up">
          Fashion Marketplace
        </h1>
        <p className="text-xl text-gray-600 mb-6 fade-in">
          Discover amazing fashion items from sellers around you
        </p>
        <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border border-white/20">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <p className="text-sm text-gray-600 font-medium">
            Showing approved listings only
          </p>
        </div>
        {total > 0 && (
          <p className="text-sm text-gray-500 mt-4">
            Showing {listings.length} of {total} approved listings
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Sidebar - Categories & Filters */}
        <aside className="hidden md:block">
          <div className="sticky top-8 space-y-6">
            {/* Categories */}
            <CategoriesList
              selected={filters.category}
              onSelect={handleFilterChange}
            />
            
            {/* Filters - Always Visible like Jiji */}
            <div className="bg-white rounded-xl shadow-lg p-4">
              <h3 className="text-lg font-semibold mb-4 text-gray-900">Filters</h3>
              
              {/* Search */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
                <input
                  type="text"
                  placeholder="Search listings..."
                  value={filters.search || ''}
                  onChange={(e) => handleFilterChange({ search: e.target.value })}
                  className="input-field text-sm"
                />
              </div>

              {/* Price Range */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Min Price</label>
                  <div className="relative">
                    <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">$</span>
                    <input
                      type="number"
                      placeholder="0"
                      value={filters.minPrice || ''}
                      onChange={(e) => handleFilterChange({ minPrice: e.target.value })}
                      className="input-field text-sm pl-6"
                      min="0"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Max Price</label>
                  <div className="relative">
                    <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">$</span>
                    <input
                      type="number"
                      placeholder="9999"
                      value={filters.maxPrice || ''}
                      onChange={(e) => handleFilterChange({ maxPrice: e.target.value })}
                      className="input-field text-sm pl-6"
                      min="0"
                    />
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <input
                  type="text"
                  placeholder="Enter location..."
                  value={filters.location || ''}
                  onChange={(e) => handleFilterChange({ location: e.target.value })}
                  className="input-field text-sm"
                />
              </div>

              {/* Condition */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Condition</label>
                <select
                  value={filters.condition || ''}
                  onChange={(e) => handleFilterChange({ condition: e.target.value })}
                  className="input-field text-sm"
                >
                  <option value="">All Conditions</option>
                  <option value="New">New</option>
                  <option value="Like New">Like New</option>
                  <option value="Good">Good</option>
                  <option value="Fair">Fair</option>
                </select>
              </div>

              {/* Clear Filters */}
              {(filters.search || filters.minPrice || filters.maxPrice || filters.location || filters.condition) && (
                <button
                  onClick={() => handleFilterChange({ search: '', minPrice: '', maxPrice: '', location: '', condition: '' })}
                  className="w-full btn-secondary text-sm"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        </aside>

        {/* Main content */}
        <section className="md:col-span-3">
          {/* Category Header */}
          {filters.category && (
            <div className="mb-6 bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-3 rounded-xl">
              <h2 className="text-xl font-semibold">{filters.category}</h2>
              <p className="text-white/80 text-sm">{total} listings found</p>
            </div>
          )}

          {/* Listings Grid */}
          {listings.length === 0 ? (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-gray-600 text-xl font-medium mb-2">No listings found</p>
              <p className="text-gray-400">Try adjusting your filters or search terms</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {listings.map((listing) => (
                <div key={listing.id} className="fade-in">
                  <ListingCard listing={listing} />
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Home;
