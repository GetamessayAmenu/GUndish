import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { usersAPI } from '../api/api';
import { getToken } from '../utils/auth';

// Get current user profile (validates JWT)
export const useCurrentUser = () => {
  const token = getToken(); // Get token reactively
  
  return useQuery({
    queryKey: ['user', 'me'],
    queryFn: () => usersAPI.getMe(),
    enabled: !!token, // Only fetch if token exists
    retry: (failureCount, error) => {
      // Don't retry on 401 errors
      if (error?.response?.status === 401) return false;
      return failureCount < 1;
    },
    staleTime: 5 * 60 * 1000, // Consider fresh for 5 minutes
  });
};

// Hook to update current user's profile
export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => usersAPI.updateProfile(data),
    onSuccess: (updated) => {
      // Update cached current user
      queryClient.setQueryData(['user', 'me'], updated);
      // Update localStorage user for immediate UI
      try {
        const token = localStorage.getItem('token');
        if (token) localStorage.setItem('user', JSON.stringify(updated));
      } catch (e) {
        // ignore
      }
    },
  });
};
