import { useAuth } from '../context/AuthContext';
import { useSellerListings } from '../hooks/useListings';
import Loading from '../components/Loading';
import { useState, useEffect } from 'react';

const Performance = () => {
  const { user, isSeller } = useAuth();
  const sellerId = isSeller ? user?.id : null;
  const { data: listings, isLoading } = useSellerListings(sellerId);
  const [stats, setStats] = useState({
    totalViews: 0,
    totalSales: 0,
    avgViewsPerListing: 0,
    conversionRate: 0
  });

  useEffect(() => {
    if (listings && listings.length > 0) {
      const totalViews = listings.reduce((sum, listing) => sum + (listing.viewsCount || 0), 0);
      const totalSales = listings.reduce((sum, listing) => sum + (listing.favoritesCount || 0), 0); // Using favorites as placeholder for sales
      const avgViews = Math.round(totalViews / listings.length);
      const conversionRate = listings.length > 0 ? Math.round((totalSales / totalViews) * 100) : 0;
      
      setStats({
        totalViews,
        totalSales,
        avgViewsPerListing: avgViews,
        conversionRate
      });
    }
  }, [listings]);

  if (isLoading) return <Loading />;

  const listingCount = listings?.length || 0;

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold gradient-text mb-2">Performance Dashboard</h1>
        <p className="text-gray-600">Track your shop&apos;s performance and metrics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium text-gray-500">Total Listings</div>
            <div className="p-2 bg-indigo-100 rounded-lg">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900">{listingCount}</div>
          <div className="text-sm text-green-600">Active listings</div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium text-gray-500">Total Views</div>
            <div className="p-2 bg-purple-100 rounded-lg">
              <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900">{stats.totalViews.toLocaleString()}</div>
          <div className="text-sm text-blue-600">All time views</div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium text-gray-500">Total Sales</div>
            <div className="p-2 bg-green-100 rounded-lg">
              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v8m0-8c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900">{stats.totalSales}</div>
          <div className="text-sm text-green-600">Completed sales</div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium text-gray-500">Conversion Rate</div>
            <div className="p-2 bg-orange-100 rounded-lg">
              <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0l-8-8-8 8M8 7V3m0 0l8 8m-8-8h-8m0 0l8 8m-8-8v4m0 0a3 3 0 01-3 3h-3m6 0a3 3 0 003-3v-4" />
              </svg>
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900">{stats.conversionRate}%</div>
          <div className="text-sm text-orange-600">Views to sales</div>
        </div>
      </div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
          <h3 className="text-lg font-semibold mb-4">Performance Breakdown</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Avg Views per Listing</span>
              <span className="font-semibold">{stats.avgViewsPerListing}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Most Viewed</span>
              <span className="font-semibold">—</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Best Performing</span>
              <span className="font-semibold">—</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full btn-primary">Download Report</button>
            <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-xl transition-colors">Export Data</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Performance;
