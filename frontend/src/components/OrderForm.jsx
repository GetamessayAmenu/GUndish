import { useState } from 'react';
import { ordersAPI } from '../api/api';
import { formatPrice } from '../utils/formatting';

const OrderForm = ({ listing, onSuccess, onClose }) => {
  const [form, setForm] = useState({
    size: listing.size || '',
    color: listing.color || '',
    quantity: 1,
    name: '',
    phone: '',
    address: '',
    note: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleChange = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    // Basic client-side validation
    if (!form.name || !form.phone || !form.address) {
      setError('Please provide your name, phone and delivery address.');
      setLoading(false);
      return;
    }
    if (!form.quantity || Number(form.quantity) < 1) {
      setError('Quantity must be at least 1.');
      setLoading(false);
      return;
    }
    try {
      const payload = {
        listingId: listing.id,
        price: listing.price,
        ...form,
      };

      const res = await ordersAPI.create(payload);
      setSuccess('Order placed successfully! The seller will contact you soon.');
      setLoading(false);
      if (onSuccess) onSuccess(res);
    } catch (err) {
      setError(err.message || 'Failed to place order');
      setLoading(false);
    }
  };

  const totalPrice = (listing.price || 0) * form.quantity;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Place Your Order</h2>
              <p className="text-white/90 mt-1">{listing.title}</p>
            </div>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Product Summary */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 bg-gray-100 rounded-xl flex items-center justify-center">
              {listing.images && listing.images[0] ? (
                <img src={listing.images[0].url} alt={listing.title} className="w-full h-full object-cover rounded-xl" />
              ) : (
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              )}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">{listing.title}</h3>
              <div className="flex items-center space-x-4 mt-2">
                <span className="text-2xl font-bold text-indigo-600">{formatPrice(listing.price)}</span>
                <span className="text-gray-500">x {form.quantity}</span>
                <span className="text-lg font-semibold text-gray-900">= {formatPrice(totalPrice)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Order Form */}
        <form onSubmit={submit} className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Product Options */}
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900 text-lg">Product Options</h4>
              
              {listing.size && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Size</label>
                  <input 
                    value={form.size} 
                    onChange={(e) => handleChange('size', e.target.value)} 
                    className="input-field" 
                    placeholder={listing.size}
                  />
                </div>
              )}

              {listing.color && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
                  <input 
                    value={form.color} 
                    onChange={(e) => handleChange('color', e.target.value)} 
                    className="input-field" 
                    placeholder={listing.color}
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                <div className="flex items-center space-x-3">
                  <button
                    type="button"
                    onClick={() => handleChange('quantity', Math.max(1, form.quantity - 1))}
                    className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                    </svg>
                  </button>
                  <input 
                    type="number" 
                    min="1" 
                    value={form.quantity} 
                    onChange={(e) => handleChange('quantity', e.target.value)} 
                    className="input-field w-20 text-center"
                  />
                  <button
                    type="button"
                    onClick={() => handleChange('quantity', form.quantity + 1)}
                    className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Customer Information */}
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900 text-lg">Your Information</h4>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Name *</label>
                <input 
                  value={form.name} 
                  onChange={(e) => handleChange('name', e.target.value)} 
                  className="input-field" 
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                <input 
                  value={form.phone} 
                  onChange={(e) => handleChange('phone', e.target.value)} 
                  className="input-field" 
                  placeholder="Enter your phone number"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Delivery Address *</label>
                <textarea 
                  value={form.address} 
                  onChange={(e) => handleChange('address', e.target.value)} 
                  className="input-field" 
                  rows={2}
                  placeholder="Enter your complete delivery address"
                  required
                />
              </div>
            </div>
          </div>

          {/* Additional Notes */}
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Additional Notes (Optional)</label>
            <textarea 
              value={form.note} 
              onChange={(e) => handleChange('note', e.target.value)} 
              className="input-field" 
              rows={3}
              placeholder="Any special instructions or requests..."
            />
          </div>

          {/* Messages */}
          {error && (
            <div className="mt-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
              {error}
            </div>
          )}
          {success && (
            <div className="mt-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl">
              {success}
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-6 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Total: <span className="text-xl font-bold text-gray-900">{formatPrice(totalPrice)}</span>
            </div>
            <div className="flex space-x-3">
              <button 
                type="button" 
                className="btn-secondary" 
                onClick={() => { 
                  setForm({ size: listing.size || '', color: listing.color || '', quantity: 1, name: '', phone: '', address: '', note: '' }); 
                  setError(null); 
                  setSuccess(null); 
                }}
              >
                Reset
              </button>
              <button 
                type="submit" 
                className="btn-primary bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700" 
                disabled={loading}
              >
                {loading ? 'Placing Order...' : 'Place Order'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OrderForm;
