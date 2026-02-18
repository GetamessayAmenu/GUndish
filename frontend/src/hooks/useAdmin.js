import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminAPI } from '../api/api';
import { listingKeys } from './useListings';

// Get pending listings
export const usePendingListings = (limit = 50, offset = 0) => {
  return useQuery({
    queryKey: ['admin', 'pending-listings', limit, offset],
    queryFn: () => adminAPI.getPendingListings(limit, offset),
  });
};

// Approve/reject listing mutation
export const useSetListingStatus = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, status }) => adminAPI.setListingStatus(id, status),
    onSuccess: () => {
      // Invalidate pending listings and all listings
      queryClient.invalidateQueries({ queryKey: ['admin', 'pending-listings'] });
      queryClient.invalidateQueries({ queryKey: listingKeys.all });
    },
  });
};

// Ban/unban user mutation
export const useBanUser = () => {
  return useMutation({
    mutationFn: ({ userId, isBanned }) => adminAPI.banUser(userId, isBanned),
  });
};
