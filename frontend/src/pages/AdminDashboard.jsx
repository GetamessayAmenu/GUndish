import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useListings } from '../hooks/useListings';

const AdminDashboard = () => {
  const { isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState('pending');
  
  // Fetch listings that need admin attention
  const { data: pendingListings, isLoading: pendingLoading } = useListings({ 
    status: 'pending_review',
    limit: 50 
  });
  
  const { data: reportedListings, isLoading: reportedLoading } = useListings({ 
    status: 'reported',
    limit: 50 
  });

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-8">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h1>
          <p className="text-gray-600">You don&apos;t have permission to access this area.</p>
        </div>
      </div>
    );
  }

  const handleApprove = async (listingId) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/admin/listings/${listingId}/approve`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (response.ok) {
        alert('Listing approved successfully');
        window.location.reload();
      } else {
        alert('Failed to approve listing');
      }
    } catch (error) {
      console.error('Error approving listing:', error);
      alert('Failed to approve listing');
    }
  };

  const handleReject = async (listingId) => {
    const reason = prompt('Please enter rejection reason:');
    if (!reason) return;

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/admin/listings/${listingId}/reject`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ reason }),
      });

      if (response.ok) {
        alert('Listing rejected successfully');
        window.location.reload();
      } else {
        alert('Failed to reject listing');
      }
    } catch (error) {
      console.error('Error rejecting listing:', error);
      alert('Failed to reject listing');
    }
  };

  const handleHide = async (listingId) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/admin/listings/${listingId}/hide`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (response.ok) {
        alert('Listing hidden successfully');
        window.location.reload();
      } else {
        alert('Failed to hide listing');
      }
    } catch (error) {
      console.error('Error hiding listing:', error);
      alert('Failed to hide listing');
    }
  };

  const renderPendingListings = () => {
    if (pendingLoading) return <div className="text-center py-8">Loading...</div>;
    
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold mb-4">Pending Review ({pendingListings?.total || 0})</h3>
        {pendingListings?.items?.map(listing => (
          <div key={listing.id} className="bg-white p-4 rounded-lg shadow border border-gray-200">
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-medium text-gray-900">{listing.title}</h4>
              <span className="text-sm text-orange-600 bg-orange-100 px-2 py-1 rounded">
                Risk Score: {listing.riskScore || 'N/A'}
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-2">{listing.description}</p>
            <p className="text-gray-500 text-xs">Price: {listing.price} | Status: {listing.status}</p>
            <div className="flex space-x-2 mt-3">
              <button
                onClick={() => handleApprove(listing.id)}
                className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
              >
                Approve
              </button>
              <button
                onClick={() => handleReject(listing.id)}
                className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
              >
                Reject
              </button>
              <button
                onClick={() => handleHide(listing.id)}
                className="bg-gray-600 text-white px-3 py-1 rounded text-sm hover:bg-gray-700"
              >
                Hide
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderReportedListings = () => {
    if (reportedLoading) return <div className="text-center py-8">Loading...</div>;
    
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold mb-4">Reported Listings ({reportedListings?.total || 0})</h3>
        {reportedListings?.items?.map(listing => (
          <div key={listing.id} className="bg-white p-4 rounded-lg shadow border border-gray-200">
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-medium text-gray-900">{listing.title}</h4>
              <span className="text-sm text-red-600 bg-red-100 px-2 py-1 rounded">
                {listing.reportCount} Reports
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-2">{listing.description}</p>
            <div className="flex space-x-2 mt-3">
              <button
                onClick={() => handleApprove(listing.id)}
                className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
              >
                Approve
              </button>
              <button
                onClick={() => handleReject(listing.id)}
                className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
              >
                Reject
              </button>
              <button
                onClick={() => handleHide(listing.id)}
                className="bg-gray-600 text-white px-3 py-1 rounded text-sm hover:bg-gray-700"
              >
                Hide
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-8 px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage listings and user reports</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 mb-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('pending')}
            className={`pb-4 px-6 font-medium text-sm ${
              activeTab === 'pending' 
                ? 'text-indigo-600 border-b-2 border-indigo-600' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Pending Review ({pendingListings?.total || 0})
          </button>
          <button
            onClick={() => setActiveTab('reported')}
            className={`pb-4 px-6 font-medium text-sm ${
              activeTab === 'reported' 
                ? 'text-indigo-600 border-b-2 border-indigo-600' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Reported ({reportedListings?.total || 0})
          </button>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-lg shadow p-6">
          {activeTab === 'pending' && renderPendingListings()}
          {activeTab === 'reported' && renderReportedListings()}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
