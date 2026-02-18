import { useState } from 'react';
import { ordersAPI } from '../api/api';

const OrderForm = ({ listing, onSuccess }) => {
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
      setSuccess('Order placed successfully. The seller will contact you soon.');
      setLoading(false);
      if (onSuccess) onSuccess(res);
    } catch (err) {
      setError(err.message || 'Failed to place order');
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="mt-4 bg-white p-4 rounded shadow">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700">Size</label>
          <input value={form.size} onChange={(e) => handleChange('size', e.target.value)} className="input-field mt-1" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Color</label>
          <input value={form.color} onChange={(e) => handleChange('color', e.target.value)} className="input-field mt-1" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Quantity</label>
          <input type="number" min="1" value={form.quantity} onChange={(e) => handleChange('quantity', e.target.value)} className="input-field mt-1" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Your Name</label>
          <input value={form.name} onChange={(e) => handleChange('name', e.target.value)} className="input-field mt-1" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Phone</label>
          <input value={form.phone} onChange={(e) => handleChange('phone', e.target.value)} className="input-field mt-1" />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700">Delivery Address</label>
          <input value={form.address} onChange={(e) => handleChange('address', e.target.value)} className="input-field mt-1" />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700">Additional Notes / Specifications</label>
          <textarea value={form.note} onChange={(e) => handleChange('note', e.target.value)} className="input-field mt-1" rows={3} />
        </div>
      </div>

      {error && <div className="text-red-600 mt-2">{error}</div>}
      {success && <div className="text-green-600 mt-2">{success}</div>}

      <div className="mt-4 flex gap-2">
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Placing order...' : 'Place Order'}
        </button>
        <button type="button" className="btn-secondary" onClick={() => { setForm({ size: listing.size || '', color: listing.color || '', quantity: 1, name: '', phone: '', address: '', note: '' }); setError(null); setSuccess(null); }}>
          Reset
        </button>
      </div>
    </form>
  );
};

export default OrderForm;
