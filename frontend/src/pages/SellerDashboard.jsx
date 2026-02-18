import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSellerListings, useCreateListing, useUpdateListing } from '../hooks/useListings';
import ListingCard from '../components/ListingCard';
import Loading from '../components/Loading';
import Error from '../components/Error';
import { formatPrice } from '../utils/formatting';

const SellerDashboard = () => {
  const { user } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [editingListing, setEditingListing] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    size: '',
    color: '',
    brand: '',
    condition: '',
    location: '',
    images: [{ url: '', sortOrder: 0 }],
  });

  const { data, isLoading, error } = useSellerListings(user?.id);
  const createMutation = useCreateListing();
  const updateMutation = useUpdateListing();

  const listings = data || [];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (index, field, value) => {
    const newImages = [...formData.images];
    newImages[index] = { ...newImages[index], [field]: value };
    setFormData((prev) => ({ ...prev, images: newImages }));
  };

  const addImageField = () => {
    if (formData.images.length < 10) {
      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, { url: '', sortOrder: prev.images.length }],
      }));
    }
  };

  const removeImageField = (index) => {
    if (formData.images.length > 1) {
      const newImages = formData.images.filter((_, i) => i !== index);
      setFormData((prev) => ({ ...prev, images: newImages }));
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      price: '',
      size: '',
      color: '',
      brand: '',
      condition: '',
      location: '',
      images: [{ url: '', sortOrder: 0 }],
    });
    setEditingListing(null);
    setShowForm(false);
  };

  const handleEdit = (listing) => {
    setEditingListing(listing);
    setFormData({
      title: listing.title || '',
      description: listing.description || '',
      price: listing.price?.toString() || '',
      size: listing.size || '',
      color: listing.color || '',
      brand: listing.brand || '',
      condition: listing.condition || '',
      location: listing.location || '',
      images: listing.images?.length > 0 
        ? listing.images.map((img, idx) => ({ url: img.url || '', sortOrder: img.sortOrder || idx }))
        : [{ url: '', sortOrder: 0 }],
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prepare data - ensure price is a number
    const priceValue = parseFloat(formData.price);
    if (isNaN(priceValue) || priceValue < 0) {
      alert('Please enter a valid price');
      return;
    }

    const submitData = {
      title: formData.title,
      description: formData.description,
      price: priceValue,
    };

    if (formData.size) submitData.size = formData.size;
    if (formData.color) submitData.color = formData.color;
    if (formData.brand) submitData.brand = formData.brand;
    if (formData.condition) submitData.condition = formData.condition;
    if (formData.location) submitData.location = formData.location;

    // Filter out empty image URLs
    const images = formData.images
      .filter((img) => img.url.trim() !== '')
      .map((img, idx) => ({
        url: img.url,
        sortOrder: img.sortOrder !== undefined ? img.sortOrder : idx,
      }));

    if (images.length > 0) {
      submitData.images = images;
    }

    try {
      if (editingListing) {
        await updateMutation.mutateAsync({ id: editingListing.id, data: submitData });
      } else {
        await createMutation.mutateAsync(submitData);
      }
      resetForm();
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to save listing';
      alert(errorMessage);
    }
  };

  if (isLoading) {
    return <Loading message="Loading your listings..." />;
  }

  if (error) {
    return <Error message={error.response?.data?.message || 'Failed to load listings'} />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Seller Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage your fashion listings</p>
        </div>
        <button
          onClick={() => {
            resetForm();
            setShowForm(!showForm);
          }}
          className="btn-primary"
        >
          {showForm ? 'Cancel' : '+ New Listing'}
        </button>
      </div>

      {/* Create/Edit Form */}
      {showForm && (
        <div className="card mb-8">
          <h2 className="text-2xl font-bold mb-4">
            {editingListing ? 'Edit Listing' : 'Create New Listing'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  name="title"
                  required
                  value={formData.title}
                  onChange={handleChange}
                  className="input-field"
                  maxLength={200}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Price *
                </label>
                <input
                  type="number"
                  name="price"
                  required
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Brand
                </label>
                <input
                  type="text"
                  name="brand"
                  value={formData.brand}
                  onChange={handleChange}
                  className="input-field"
                  maxLength={100}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Size
                </label>
                <input
                  type="text"
                  name="size"
                  value={formData.size}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="e.g., M, L, XL"
                  maxLength={50}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Color
                </label>
                <input
                  type="text"
                  name="color"
                  value={formData.color}
                  onChange={handleChange}
                  className="input-field"
                  maxLength={50}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Condition
                </label>
                <input
                  type="text"
                  name="condition"
                  value={formData.condition}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="e.g., New, Like New, Used"
                  maxLength={50}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="input-field"
                  maxLength={200}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description *
                </label>
                <textarea
                  name="description"
                  required
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  className="input-field"
                  maxLength={5000}
                />
              </div>
            </div>

            {/* Images */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Images (URLs from Cloudinary or CDN)
              </label>
              {formData.images.map((img, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <input
                    type="url"
                    value={img.url}
                    onChange={(e) => handleImageChange(index, 'url', e.target.value)}
                    placeholder="Image URL"
                    className="input-field flex-1"
                  />
                  <input
                    type="number"
                    value={img.sortOrder}
                    onChange={(e) => handleImageChange(index, 'sortOrder', parseInt(e.target.value) || 0)}
                    placeholder="Order"
                    className="input-field w-24"
                    min="0"
                  />
                  {formData.images.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeImageField(index)}
                      className="btn-danger"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
              {formData.images.length < 10 && (
                <button
                  type="button"
                  onClick={addImageField}
                  className="btn-secondary text-sm"
                >
                  + Add Image
                </button>
              )}
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={createMutation.isPending || updateMutation.isPending}
                className="btn-primary"
              >
                {createMutation.isPending || updateMutation.isPending
                  ? 'Saving...'
                  : editingListing
                  ? 'Update Listing'
                  : 'Create Listing'}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Listings Grid */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Your Listings ({listings.length})</h2>
        <p className="text-sm text-gray-500 mb-4">
          New listings are created with <span className="font-semibold">Pending</span> status and require admin approval before appearing on the marketplace.
        </p>
        {listings.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <p className="text-gray-600">You haven't created any listings yet.</p>
            <p className="text-gray-500 text-sm mt-2">Click "New Listing" to get started!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {listings.map((listing) => (
              <div key={listing.id} className="relative">
                <ListingCard listing={listing} showStatus={true} />
                <button
                  onClick={() => handleEdit(listing)}
                  className="absolute top-2 right-2 bg-primary-600 text-white px-3 py-1 rounded text-sm hover:bg-primary-700 z-10"
                >
                  Edit
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerDashboard;
