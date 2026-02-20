import { useParams } from 'react-router-dom';
import { useListing, useListings } from '../hooks/useListings';
import Loading from '../components/Loading';
import Error from '../components/Error';
import ListingCard from '../components/ListingCard';
import { formatPrice } from '../utils/formatting';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import OrderForm from '../components/OrderForm';
import ImageLightbox from '../components/ImageLightbox';

const ListingDetails = () => {
  const { id } = useParams();
  const [showOrder, setShowOrder] = useState(false);
  const [lightbox, setLightbox] = useState({ open: false, index: 0 });

  // Get listing data with error handling
  const { data: listing, isLoading, error } = useListing(id);

  // Related items (same category) - only query when listing is loaded
  const relatedFilters = listing?.category ? { category: listing.category } : {};
  const { data: relatedData } = useListings(relatedFilters, { enabled: !!listing?.category });
  const relatedListings = listing?.category ? (relatedData?.listings || []).filter((i) => String(i.id) !== String(listing.id)).slice(0, 6) : [];

  if (isLoading) {
    return <Loading message="Loading listing details..." />;
  }

  if (error) {
    console.error('ListingDetails error:', error);
    return <Error message={error.response?.data?.message || error.message || 'Failed to load listing'} />;
  }

  if (!listing) {
    return <Error message="Listing not found" />;
  }

  // Safely get listing properties
  const images = listing.images || [];
  const mainImage = images[0]?.url || 'https://picsum.photos/600/600?random=1';
  const seller = listing.seller || null;
  const postedAt = listing.postedAt ? new Date(listing.postedAt) : null;

  try {
    return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* JSON-LD structured data for product */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: listing.title,
        image: images.map((i) => i.url),
        description: listing.description || '',
        sku: listing.id,
        brand: listing.brand ? { '@type': 'Brand', name: listing.brand } : undefined,
        offers: {
          '@type': 'Offer',
          priceCurrency: 'USD',
          price: listing.price,
          availability: 'https://schema.org/InStock',
          seller: seller ? { '@type': 'Organization', name: seller.displayName || seller.email || 'Seller' } : undefined,
        },
      }) }} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Images */}
        <div>
          <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden mb-4 cursor-pointer" onClick={() => setLightbox({ open: true, index: 0 })}>
            <img
              src={mainImage}
              alt={listing.title}
              className="w-full h-full object-cover"
              loading="lazy"
              onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><rect width="100%" height="100%" fill="%23f3f4f6"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23999" font-family="Arial, Helvetica, sans-serif" font-size="20">No Image</text></svg>'; }}
            />
          </div>
          
          {/* Additional Images */}
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {images.map((img, idx) => (
                <div key={idx} className="aspect-square bg-gray-200 rounded overflow-hidden cursor-pointer" onClick={() => setLightbox({ open: true, index: idx })}>
                  <img
                    src={img.url}
                    alt={`${listing.title} ${idx + 1}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="100%" height="100%" fill="%23f3f4f6"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23999" font-family="Arial, Helvetica, sans-serif" font-size="16">No Image</text></svg>'; }}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <div className="card-elevated">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-extrabold text-gray-900 mb-1">{listing.title}</h1>
                {listing.category && <div className="badge mb-2">{listing.category}</div>}
                <div className="text-sm text-gray-600">{listing.brand}</div>
              </div>

              <div className="text-right">
                <div className="price-large">{formatPrice(listing.price)}</div>
                <div className="text-sm text-gray-500">{listing.condition || 'Good condition'}</div>
              </div>
            </div>

            <div className="mt-4 flex gap-3">
              <button onClick={() => setShowOrder((s) => !s)} className="btn-primary">{showOrder ? 'Hide Order Form' : 'Order Now'}</button>
              <a href={`mailto:${seller?.email || ''}?subject=Inquiry about ${encodeURIComponent(listing.title)}`} className="btn-secondary">Contact Seller</a>
            </div>
          </div>

          {/* Attributes */}
          <div className="space-y-3 mb-6">
            {listing.brand && (
              <div>
                <span className="font-semibold text-gray-700">Brand: </span>
                <span className="text-gray-600">{listing.brand}</span>
              </div>
            )}
            {listing.size && (
              <div>
                <span className="font-semibold text-gray-700">Size: </span>
                <span className="text-gray-600">{listing.size}</span>
              </div>
            )}
            {listing.color && (
              <div>
                <span className="font-semibold text-gray-700">Color: </span>
                <span className="text-gray-600">{listing.color}</span>
              </div>
            )}
            {listing.condition && (
              <div>
                <span className="font-semibold text-gray-700">Condition: </span>
                <span className="text-gray-600">{listing.condition}</span>
              </div>
            )}
            {listing.location && (
              <div>
                <span className="font-semibold text-gray-700">Location: </span>
                <span className="text-gray-600">{listing.location}</span>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Description</h2>
            <p className="text-gray-700 whitespace-pre-wrap">{listing.description}</p>
          </div>

          {/* Seller Info */}
          {seller && (
            <div className="border-t pt-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Seller Information</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    {seller.displayName && (
                      <p className="text-gray-700">
                        <span className="font-semibold">Name: </span>
                        {seller.displayName}
                      </p>
                    )}
                    {seller.location && (
                      <p className="text-gray-700">
                        <span className="font-semibold">City: </span>
                        {seller.location}
                      </p>
                    )}
                    {seller.address && (
                      <p className="text-gray-700">
                        <span className="font-semibold">Address: </span>
                        {seller.address}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    {typeof seller.rating === 'number' && (
                      <div className="text-sm text-gray-600">Rating: <span className="font-medium text-gray-800">{seller.rating.toFixed(1)}</span></div>
                    )}
                    {postedAt && (
                      <div className="text-sm text-gray-500 mt-1">Posted: {postedAt.toLocaleDateString()}</div>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  {seller.email && (
                    <p className="text-gray-700">
                      <span className="font-semibold">Email: </span>
                      <a href={`mailto:${seller.email}?subject=Inquiry about ${encodeURIComponent(listing.title)}`} className="text-primary-600 hover:underline">
                        {seller.email}
                      </a>
                    </p>
                  )}

                  {seller.phone && (
                    <p className="text-gray-700">
                      <span className="font-semibold">Phone: </span>
                      <a href={`tel:${seller.phone}`} className="text-primary-600 hover:underline">
                        {seller.phone}
                      </a>
                    </p>
                  )}
                </div>

                <div className="flex gap-3 mt-3">
                  {seller.email && (
                    <a href={`mailto:${seller.email}?subject=Inquiry about ${encodeURIComponent(listing.title)}`} className="btn-primary">Message Seller</a>
                  )}

                  {seller.phone && (
                    <a href={`tel:${seller.phone}`} className="btn-secondary">Call Seller</a>
                  )}

                  {/* Link to seller shop or profile - route may be implemented later */}
                  {seller.id && (
                    <Link to={`/seller/${seller.id}`} className="btn-secondary">View Seller Shop</Link>
                  )}

                  {/* Map link if address available */}
                  {seller.address && (
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(seller.address)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-primary-600 underline ml-2"
                    >
                      View on map
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}

          {showOrder && (
            <div className="mt-6">
              <OrderForm 
                listing={listing} 
                onSuccess={(order) => { 
                  setShowOrder(false); 
                  alert('Order placed (mock): ' + order.id); 
                }} 
                onClose={() => setShowOrder(false)}
              />
            </div>
          )}

          {lightbox.open && (
            <ImageLightbox images={images} startIndex={lightbox.index} onClose={() => setLightbox({ open: false, index: 0 })} />
          )}

          {/* Related items */}
          {relatedListings.length > 0 && (
            <div className="mt-10">
              <h3 className="text-xl font-semibold mb-4">Related Items</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 gap-4">
                {relatedListings.map((rl) => (
                  <ListingCard key={rl.id} listing={rl} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
    );
  } catch (renderError) {
    console.error('ListingDetails render error:', renderError);
    return <Error message="Something went wrong while loading this listing. Please try again." />;
  }
};

export default ListingDetails;
