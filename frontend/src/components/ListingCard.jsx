import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/formatting';
import { useState } from 'react';
import ReportModal from './ReportModal';

const ListingCard = ({ listing }) => {
  const [showReportModal, setShowReportModal] = useState(false);
  
  // Debug logging to see what we're getting
  console.log('Listing data:', listing);
  console.log('Images:', listing.images);
  
  // Get the first image with better error handling
  const imageUrl = listing.images?.length > 0 
    ? listing.images[0].url 
    : 'https://picsum.photos/400/400?random=1';
  
  console.log('Image URL:', imageUrl);
  
  // Format price (backend returns as string)
  const formattedPrice = formatPrice(listing.price);
  
  // Check if this is a rental listing
  const isRental = listing.listingType === 'rent';
  
  // Format rent period
  const getRentPeriodLabel = (period) => {
    const labels = {
      day: 'per day',
      week: 'per week', 
      month: 'per month',
      year: 'per year'
    };
    return labels[period] || '';
  };

  const FALLBACK_SVG = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="100%" height="100%" fill="%23f3f4f6"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23999" font-family="Arial, Helvetica, sans-serif" font-size="20">No Image</text></svg>';

  return (
    <>
      <Link
        to={`/listings/${listing.id}`}
        className="group block bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105"
      >
      {/* Image */}
      <div className="aspect-square overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 relative">
        <img
          src={imageUrl}
          alt={listing.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
          onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK_SVG; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        {listing.category && (
          <div className="absolute top-3 right-3">
            <span className="badge backdrop-blur-sm bg-white/90">{listing.category}</span>
          </div>
        )}
        
        {/* Rental badge */}
        {isRental && (
          <div className="absolute top-3 left-3">
            <span className="bg-gradient-to-r from-accent-500 to-pink-500 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
              FOR RENT
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-bold text-xl line-clamp-2 text-gray-900 flex-1 group-hover:text-indigo-600 transition-colors duration-300">
            {listing.title}
          </h3>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="price-large text-2xl">{formattedPrice}</span>
            {isRental && listing.rentPeriod && (
              <span className="text-sm text-gray-600 ml-2">{getRentPeriodLabel(listing.rentPeriod)}</span>
            )}
          </div>
          {listing.brand && (
            <div className="text-sm text-gray-500 font-medium bg-gray-100 px-2 py-1 rounded-lg">{listing.brand}</div>
          )}
        </div>
        
        {/* Deposit info for rentals */}
        {isRental && listing.deposit && (
          <div className="mb-3">
            <span className="text-sm text-gray-600">Deposit: </span>
            <span className="text-sm font-semibold text-gray-800">{formatPrice(listing.deposit)}</span>
          </div>
        )}

        {/* Details */}
        <div className="flex flex-wrap gap-2 text-sm">
          {listing.size && (
            <span className="tag hover:bg-indigo-100 hover:text-indigo-700 transition-colors duration-200">Size: {listing.size}</span>
          )}
          {listing.color && (
            <span className="tag hover:bg-indigo-100 hover:text-indigo-700 transition-colors duration-200">{listing.color}</span>
          )}
        </div>
        
        {/* Quick action buttons */}
        <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button className="text-indigo-600 hover:text-indigo-700 font-medium text-sm flex items-center space-x-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <span>Save</span>
          </button>
          <button 
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setShowReportModal(true);
            }}
            className="text-red-600 hover:text-red-700 font-medium text-sm flex items-center space-x-1"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 2.502-3.148L17.5 7.5c0-1.48-1.453-3-3.25-3H7.25c-1.797 0-3.25 1.52-3.25 3v8.5c0 1.48 1.453 3 3.25 3h7.5c1.797 0 3.25-1.52 3.25-3V10.5" />
            </svg>
            <span>Report</span>
          </button>
          <button className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:shadow-lg transition-all duration-200">
            View Details
          </button>
        </div>
      </div>
    </Link>

    {/* Report Modal */}
    {showReportModal && (
      <ReportModal
        listingId={listing.id}
        onClose={() => setShowReportModal(false)}
        onReportSubmitted={() => {
          setShowReportModal(false);
          // Optionally refresh listing data or show success message
        }}
      />
    )}
    </>
  );
};

export default ListingCard;
