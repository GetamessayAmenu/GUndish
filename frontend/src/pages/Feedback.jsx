import { useAuth } from '../context/AuthContext';

const Feedback = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <h1 className="text-2xl font-semibold mb-4">Feedback</h1>
      <p className="text-sm text-gray-600">No feedback endpoint exists yet. This page will show reviews and ratings for {user?.displayName || 'your account'} when implemented.</p>
    </div>
  );
};

export default Feedback;
