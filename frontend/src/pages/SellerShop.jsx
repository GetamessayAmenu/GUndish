import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSellerListings } from '../hooks/useListings';
import Loading from '../components/Loading';
import ListingCard from '../components/ListingCard';

const SellerShop = () => {
  const { user } = useAuth();
  const sellerId = user?.id;
  const { data, isLoading, error } = useSellerListings(sellerId);

  if (isLoading) return <Loading />;

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold gradient-text mb-2">My Shop</h1>
          <p className="text-gray-600">Manage and view your listings</p>
        </div>
        <Link to="/sell" className="btn-primary">
          + Add New Listing
        </Link>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6">
          Failed to load listings. Please try again.
        </div>
      )}

      {data?.length === 0 ? (
        <div className="text-center py-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-6">
            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 00-.293.707V20a1 1 0 001 1h6a1 1 0 001-1v-2.586a1 1 0 00-.293-.707l-2.414-2.414A1 1 0 0016.586 13H20z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No listings yet</h3>
          <p className="text-gray-600 mb-6">Start selling by creating your first listing</p>
          <Link to="/sell" className="btn-primary">Create Your First Listing</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {data.map((listing) => (
            <div key={listing.id} className="fade-in">
              <ListingCard listing={listing} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SellerShop;
