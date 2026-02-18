import { useState } from 'react';
import { usePendingListings, useSetListingStatus } from '../hooks/useAdmin';
import Loading from '../components/Loading';
import Error from '../components/Error';
import { formatPrice, getStatusBadgeClass, capitalize } from '../utils/formatting';

const AdminDashboard = () => {
  const [limit] = useState(50);
  const [offset, setOffset] = useState(0);
  
  const { data, isLoading, error } = usePendingListings(limit, offset);
  const statusMutation = useSetListingStatus();

  const listings = data?.listings || [];
  const total = data?.total || 0;

  const handleStatusChange = async (listingId, status) => {
    try {
      await statusMutation.mutateAsync({ id: listingId, status });
      // Query invalidation happens automatically in the hook
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to update listing status';
      alert(errorMessage);
    }
  };

  if (isLoading) {
    return <Loading message="Loading pending listings..." />;
  }

  if (error) {
    return <Error message={error.response?.data?.message || 'Failed to load pending listings'} />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-1">Review and approve pending listings</p>
        {total > 0 && (
          <p className="text-sm text-gray-500 mt-2">
            {listings.length} of {total} pending listings shown
          </p>
        )}
      </div>

      {listings.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow-md">
          <p className="text-gray-600 text-lg">No pending listings to review.</p>
          <p className="text-gray-500 text-sm mt-2">All listings have been reviewed!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {listings.map((listing) => {
            const mainImage = listing.images?.[0]?.url || 'https://via.placeholder.com/400x400?text=No+Image';
            const formattedPrice = formatPrice(listing.price);

            return (
              <div key={listing.id} className="bg-white rounded-lg shadow-md p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Image */}
                  <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                    <img
                      src={mainImage}
                      alt={listing.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="md:col-span-2">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{listing.title}</h2>
                    <p className="text-xl font-semibold text-primary-600 mb-4">{formattedPrice}</p>

                    <div className="space-y-2 mb-4">
                      {listing.brand && (
                        <p className="text-sm text-gray-600">
                          <span className="font-semibold">Brand:</span> {listing.brand}
                        </p>
                      )}
                      {listing.size && (
                        <p className="text-sm text-gray-600">
                          <span className="font-semibold">Size:</span> {listing.size}
                        </p>
                      )}
                      {listing.color && (
                        <p className="text-sm text-gray-600">
                          <span className="font-semibold">Color:</span> {listing.color}
                        </p>
                      )}
                      {listing.condition && (
                        <p className="text-sm text-gray-600">
                          <span className="font-semibold">Condition:</span> {listing.condition}
                        </p>
                      )}
                      {listing.location && (
                        <p className="text-sm text-gray-600">
                          <span className="font-semibold">Location:</span> {listing.location}
                        </p>
                      )}
                    </div>

                    <div className="mb-4">
                      <p className="text-sm font-semibold text-gray-700 mb-1">Description:</p>
                      <p className="text-sm text-gray-600 whitespace-pre-wrap">{listing.description}</p>
                    </div>

                    {listing.seller && (
                      <div className="mb-4 p-3 bg-gray-50 rounded">
                        <p className="text-sm font-semibold text-gray-700 mb-1">Seller:</p>
                        <p className="text-sm text-gray-600">
                          {listing.seller.displayName || listing.seller.email || listing.seller.phone}
                        </p>
                      </div>
                    )}

                    {/* Status Badge */}
                    <div className="mb-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusBadgeClass(listing.status)}`}>
                        {capitalize(listing.status)}
                      </span>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleStatusChange(listing.id, 'approved')}
                        disabled={statusMutation.isPending || listing.status === 'approved'}
                        className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {statusMutation.isPending ? 'Processing...' : 'Approve'}
                      </button>
                      <button
                        onClick={() => handleStatusChange(listing.id, 'rejected')}
                        disabled={statusMutation.isPending || listing.status === 'rejected'}
                        className="btn-danger disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {statusMutation.isPending ? 'Processing...' : 'Reject'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {total > limit && (
        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={() => setOffset(Math.max(0, offset - limit))}
            disabled={offset === 0}
            className="btn-secondary"
          >
            Previous
          </button>
          <button
            onClick={() => setOffset(offset + limit)}
            disabled={offset + limit >= total}
            className="btn-secondary"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
