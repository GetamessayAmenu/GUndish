import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCreateListing } from '../hooks/useCreateListing';

const Sell = () => {
  const navigate = useNavigate();
  const { user, isSeller, isAuthenticated } = useAuth();
  const createListingMutation = useCreateListing();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const [listingType, setListingType] = useState('sale');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [brand, setBrand] = useState('');
  const [size, setSize] = useState('');
  const [color, setColor] = useState('');
  const [condition, setCondition] = useState('');
  const [rentPeriod, setRentPeriod] = useState('');
  const [deposit, setDeposit] = useState('');
  const [files, setFiles] = useState([]);

  const maxTitle = 70;

  const handleFiles = (e) => {
    const chosen = Array.from(e.target.files).slice(0, 8);
    setFiles(chosen);
  };

  const handleClear = () => {
    setTitle('');
    setCategory('');
    setLocation('');
    setListingType('sale');
    setPrice('');
    setDescription('');
    setBrand('');
    setSize('');
    setColor('');
    setCondition('');
    setRentPeriod('');
    setDeposit('');
    setFiles([]);
  };

  const handleNext = async (e) => {
    e.preventDefault();
    
    // Check if user is authenticated
    if (!isAuthenticated) {
      alert('Please log in to create listings.');
      navigate('/login');
      return;
    }
    
    // Validation
    if (!title.trim()) {
      alert('Please enter a title');
      return;
    }
    if (!category.trim()) {
      alert('Please select a category');
      return;
    }
    if (!price.trim() || parseFloat(price) <= 0) {
      alert('Please enter a valid price');
      return;
    }
    if (!description.trim()) {
      alert('Please enter a description');
      return;
    }
    if (title.length > 200) {
      alert('Title must be 200 characters or less');
      return;
    }
    if (description.length > 5000) {
      alert('Description must be 5000 characters or less');
      return;
    }

    try {
      // Create FormData for file upload
      const formData = new FormData();
      formData.append('title', title);
      formData.append('category', category);
      formData.append('location', location);
      formData.append('listingType', listingType);
      formData.append('price', price);
      formData.append('description', description);
      formData.append('brand', brand);
      formData.append('size', size);
      formData.append('color', color);
      formData.append('condition', condition);
      
      if (listingType === 'rent') {
        formData.append('rentPeriod', rentPeriod);
        if (deposit) {
          formData.append('deposit', deposit);
        }
      }

      // Append files
      files.forEach((file, index) => {
        formData.append('files', file);
      });

      const result = await createListingMutation.mutateAsync(formData);
      console.log('Listing created successfully:', result);
      
      // Show success message and redirect
      alert('Listing created successfully! It will be reviewed and published.');
      navigate('/seller/dashboard');
      
    } catch (error) {
      console.error('Error creating listing:', error);
      
      let errorMessage = 'Failed to create listing. Please try again.';
      
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.code === 'ECONNREFUSED' || error.message?.includes('Network Error')) {
        errorMessage = 'Cannot connect to server. Please make sure the backend is running.';
      } else if (error.response?.status === 401) {
        errorMessage = 'You must be logged in as a seller to create listings.';
      } else if (error.response?.status === 403) {
        errorMessage = 'You must be a seller to create listings. Please register as a seller or contact support.';
      } else if (error.response?.status === 400) {
        errorMessage = 'Invalid data provided. Please check all required fields.';
      }
      
      alert(errorMessage);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Post ad</h1>
        <button onClick={handleClear} className="text-sm text-gray-600 hover:text-gray-800">
          Clear
        </button>
      </div>

      <form onSubmit={handleNext} className="space-y-6 bg-white p-8 rounded-2xl shadow-lg">
        {/* Show loading state */}
        {createListingMutation.isPending && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="flex items-center space-x-3">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                <span className="text-blue-600">Creating listing...</span>
              </div>
            </div>
          </div>
        )}
        {/* Listing Type Selector */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">Listing Type*</label>
          <div className="flex space-x-4">
            <button
              type="button"
              onClick={() => setListingType('sale')}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                listingType === 'sale'
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              For Sale
            </button>
            <button
              type="button"
              onClick={() => setListingType('rent')}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                listingType === 'rent'
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              For Rent
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Title*</label>
          <input
            type="text"
            maxLength={maxTitle}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Vintage denim jacket"
            className="mt-1 block w-full input-field"
          />
          <p className="text-xs text-gray-500 mt-1">{title.length} / {maxTitle}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Description*</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your item..."
            rows={4}
            className="mt-1 block w-full input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Category*</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="mt-1 block w-full input-field">
            <option value="">Select</option>
            <option>Clothing</option>
            <option>Shoes</option>
            <option>Accessories</option>
            <option>Electronics</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              {listingType === 'rent' ? 'Rental Price*' : 'Sale Price*'}
            </label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder={listingType === 'rent' ? 'e.g. 50' : 'e.g. 299'}
              className="mt-1 block w-full input-field"
            />
          </div>

          {listingType === 'rent' && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700">Rent Period*</label>
                <select value={rentPeriod} onChange={(e) => setRentPeriod(e.target.value)} className="mt-1 block w-full input-field">
                  <option value="">Select period</option>
                  <option value="day">Per Day</option>
                  <option value="week">Per Week</option>
                  <option value="month">Per Month</option>
                  <option value="year">Per Year</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Deposit (Optional)</label>
                <input
                  type="number"
                  value={deposit}
                  onChange={(e) => setDeposit(e.target.value)}
                  placeholder="e.g. 200"
                  className="mt-1 block w-full input-field"
                />
              </div>
            </>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Brand</label>
            <input
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="e.g. Nike"
              className="mt-1 block w-full input-field"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Size</label>
            <input
              type="text"
              value={size}
              onChange={(e) => setSize(e.target.value)}
              placeholder="e.g. M, 42"
              className="mt-1 block w-full input-field"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Color</label>
            <input
              type="text"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              placeholder="e.g. Blue"
              className="mt-1 block w-full input-field"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Condition</label>
          <select value={condition} onChange={(e) => setCondition(e.target.value)} className="mt-1 block w-full input-field">
            <option value="">Select condition</option>
            <option value="New">New</option>
            <option value="Like New">Like New</option>
            <option value="Good">Good</option>
            <option value="Fair">Fair</option>
            <option value="Poor">Poor</option>
          </select>
        </div>

        {/* Register as Seller - only show if not already a seller */}
        {!isSeller && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={listingType === 'sale'}
                onChange={(e) => {
                  const newListingType = e.target.checked ? 'sale' : '';
                  setListingType(newListingType);
                }}
                className="h-4 w-4 text-blue-600 mr-3"
              />
              <label htmlFor="asSeller" className="text-sm font-medium text-gray-700">
                Register as Seller (can create listings)
              </label>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              Check this box to create listings. Otherwise you can only browse and contact sellers.
            </p>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700">Select Location*</label>
          <select value={location} onChange={(e) => setLocation(e.target.value)} className="mt-1 block w-full input-field">
            <option value="">Select location</option>
            <option>New York</option>
            <option>San Francisco</option>
            <option>London</option>
            <option>Remote</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Add photo</label>
          <p className="text-xs text-gray-500">First picture is the title picture.You can change the order of photos: just grab your photos and drag</p>
          <input
            type="file"
            accept="image/jpeg,image/png"
            multiple
            onChange={handleFiles}
            className="mt-2"
          />
          <p className="text-xs text-gray-500 mt-1">Supported formats are *.jpg and *.png</p>

          {files.length > 0 && (
            <div className="mt-4 grid grid-cols-4 gap-2">
              {files.map((f, i) => (
                <div key={i} className="border rounded overflow-hidden">
                  <img src={URL.createObjectURL(f)} alt={f.name} className="w-full h-24 object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-end">
          <button type="submit" className="btn-primary">Next</button>
        </div>
      </form>
    </div>
  );
};

export default Sell;
