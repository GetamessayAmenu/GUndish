import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCurrentUser, useUpdateProfile } from '../hooks/useUser';
import Loading from '../components/Loading';
import { useAuth } from '../context/AuthContext';

const TABS = ['Personal', 'Business', 'Account', 'Preferences', 'Danger'];

const Profile = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { data: currentUser, isLoading } = useCurrentUser();
  const updateMutation = useUpdateProfile();

  const [active, setActive] = useState('Personal');
  const [message, setMessage] = useState('');

  // Personal form (only fields backend accepts will be sent)
  const [personal, setPersonal] = useState({ displayName: '', avatarUrl: '', location: '' });

  // Business details stored locally until backend added
  const [business, setBusiness] = useState({ storeName: '', description: '' });

  // Account fields (email/phone) - display only; changes require backend endpoints
  const [account, setAccount] = useState({ email: '', phone: '' });
  const [passwords, setPasswords] = useState({ current: '', newPassword: '', confirm: '' });

  // Preferences stored locally for now
  const [prefs, setPrefs] = useState({ disableChats: false, disableFeedback: false, notifications: true });

  useEffect(() => {
    if (currentUser) {
      setPersonal({
        displayName: currentUser.displayName || '',
        avatarUrl: currentUser.avatarUrl || '',
        location: currentUser.location || '',
      });
      setAccount({ email: currentUser.email || '', phone: currentUser.phone || '' });
    }

    // Load local preferences/business from localStorage
    try {
      const rawPrefs = localStorage.getItem('prefs');
      if (rawPrefs) setPrefs(JSON.parse(rawPrefs));
      const rawBus = localStorage.getItem('business');
      if (rawBus) setBusiness(JSON.parse(rawBus));
    } catch (e) {
      // ignore
    }
  }, [currentUser]);

  if (isLoading) return <Loading />;

  // Personal handlers
  const handlePersonalChange = (e) => {
    const { name, value } = e.target;
    setPersonal((p) => ({ ...p, [name]: value }));
    setMessage('');
  };

  const savePersonal = async (e) => {
    e.preventDefault();
    try {
      // Only send allowed fields
      const payload = {
        ...(personal.displayName !== undefined ? { displayName: personal.displayName } : {}),
        ...(personal.avatarUrl !== undefined ? { avatarUrl: personal.avatarUrl } : {}),
        ...(personal.location !== undefined ? { location: personal.location } : {}),
      };
      await updateMutation.mutateAsync(payload);
      setMessage('Personal details updated');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Update failed');
    }
  };

  // Business handlers (localStorage for now)
  const handleBusinessChange = (e) => {
    const { name, value } = e.target;
    setBusiness((b) => ({ ...b, [name]: value }));
  };
  const saveBusiness = (e) => {
    e.preventDefault();
    localStorage.setItem('business', JSON.stringify(business));
    setMessage('Business details saved locally. Backend integration needed to persist on server.');
  };

  // Preferences handlers
  const togglePref = (key) => {
    const next = { ...prefs, [key]: !prefs[key] };
    setPrefs(next);
    localStorage.setItem('prefs', JSON.stringify(next));
  };

  // Account handlers - change email/phone/password require backend support
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswords((p) => ({ ...p, [name]: value }));
  };
  const submitPasswordChange = (e) => {
    e.preventDefault();
    if (passwords.newPassword !== passwords.confirm) {
      setMessage('New passwords do not match');
      return;
    }
    // No backend endpoint exists — inform user
    setMessage('Change password requires backend endpoint. I can add this if you want.');
  };

  const handleDeleteAccount = () => {
    if (!window.confirm('Delete your account permanently? This action cannot be undone.')) return;
    // Backend delete not implemented
    setMessage('Account deletion endpoint not implemented on backend. Contact admin or request endpoint.');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <h1 className="text-2xl font-semibold mb-4">Settings</h1>
      {message && <div className="mb-4 text-sm text-green-700">{message}</div>}

      <div className="flex gap-6">
        <aside className="w-48">
          <nav className="flex flex-col space-y-2">
            {TABS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setActive(t)}
                className={`text-left px-3 py-2 rounded cursor-pointer ${active === t ? 'bg-gray-100 font-medium' : 'hover:bg-gray-50'}`}
              >
                {t}
              </button>
            ))}
            <button type="button" onClick={handleLogout} className="mt-4 text-left px-3 py-2 rounded hover:bg-gray-50">Log out</button>
          </nav>
        </aside>

        <section className="flex-1">
          {active === 'Personal' && (
            <form onSubmit={savePersonal} className="space-y-4">
              <h2 className="text-lg font-medium">Personal details</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700">Display name</label>
                <input name="displayName" value={personal.displayName} onChange={handlePersonalChange} className="input-field w-full" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Avatar URL</label>
                <input name="avatarUrl" value={personal.avatarUrl} onChange={handlePersonalChange} className="input-field w-full" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Location</label>
                <input name="location" value={personal.location} onChange={handlePersonalChange} className="input-field w-full" />
              </div>
              <div>
                <button type="submit" disabled={updateMutation.isLoading} className="btn-primary">
                  {updateMutation.isLoading ? 'Saving...' : 'Save personal details'}
                </button>
              </div>
            </form>
          )}

          {active === 'Business' && (
            <form onSubmit={saveBusiness} className="space-y-4">
              <h2 className="text-lg font-medium">Business details</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700">Store name</label>
                <input name="storeName" value={business.storeName} onChange={handleBusinessChange} className="input-field w-full" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea name="description" value={business.description} onChange={handleBusinessChange} className="input-field w-full" rows={4} />
              </div>
              <div>
                <button type="submit" className="btn-primary">Save business details</button>
                <p className="text-sm text-gray-500 mt-2">Business details are saved locally until backend support is added.</p>
              </div>
            </form>
          )}

          {active === 'Account' && (
            <div className="space-y-6">
              <h2 className="text-lg font-medium">Account</h2>

              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <div className="flex items-center gap-4">
                  <div className="text-sm text-gray-700">{account.email || '—'}</div>
                  <button onClick={() => setMessage('Changing email requires backend endpoint.')} className="btn-secondary text-sm">Change email</button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Phone</label>
                <div className="flex items-center gap-4">
                  <div className="text-sm text-gray-700">{account.phone || '—'}</div>
                  <button onClick={() => setMessage('Adding/changing phone requires backend support.')} className="btn-secondary text-sm">Add / Change phone</button>
                </div>
              </div>

              <div>
                <h3 className="font-medium">Change password</h3>
                <form onSubmit={submitPasswordChange} className="space-y-2">
                  <input name="current" type="password" placeholder="Current password" value={passwords.current} onChange={handlePasswordChange} className="input-field w-full" />
                  <input name="newPassword" type="password" placeholder="New password" value={passwords.newPassword} onChange={handlePasswordChange} className="input-field w-full" />
                  <input name="confirm" type="password" placeholder="Confirm new password" value={passwords.confirm} onChange={handlePasswordChange} className="input-field w-full" />
                  <button type="submit" className="btn-primary">Change password</button>
                </form>
              </div>
            </div>
          )}

          {active === 'Preferences' && (
            <div className="space-y-4">
              <h2 className="text-lg font-medium">Preferences</h2>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Disable chats</div>
                  <div className="text-sm text-gray-500">Turn off incoming chat messages</div>
                </div>
                <input type="checkbox" checked={prefs.disableChats} onChange={() => togglePref('disableChats')} />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Disable feedback</div>
                  <div className="text-sm text-gray-500">Hide feedback/ratings for your items</div>
                </div>
                <input type="checkbox" checked={prefs.disableFeedback} onChange={() => togglePref('disableFeedback')} />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Manage notifications</div>
                  <div className="text-sm text-gray-500">Enable or disable email notifications</div>
                </div>
                <input type="checkbox" checked={prefs.notifications} onChange={() => togglePref('notifications')} />
              </div>
            </div>
          )}

          {active === 'Danger' && (
            <div className="space-y-4">
              <h2 className="text-lg font-medium text-red-600">Danger zone</h2>
              <div>
                <button onClick={handleDeleteAccount} className="btn-danger">Delete my account permanently</button>
              </div>
              <div>
                <button onClick={handleLogout} className="btn-secondary">Log out</button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Profile;
