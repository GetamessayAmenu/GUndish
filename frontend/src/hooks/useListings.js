import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { listingsAPI } from '../api/api';

// Query keys
export const listingKeys = {
  all: ['listings'],
  lists: () => [...listingKeys.all, 'list'],
  list: (filters) => [...listingKeys.lists(), filters],
  details: () => [...listingKeys.all, 'detail'],
  detail: (id) => [...listingKeys.details(), id],
  seller: (sellerId) => [...listingKeys.all, 'seller', sellerId],
};

// Get all listings with filters
export const useListings = (filters = {}, options = {}) => {
  return useQuery({
    queryKey: listingKeys.list(filters),
    queryFn: () => listingsAPI.getAll(filters),
    ...options,
  });
};

// Get single listing
export const useListing = (id) => {
  return useQuery({
    queryKey: listingKeys.detail(id),
    queryFn: () => listingsAPI.getOne(id),
    enabled: !!id,
  });
};

// Get listings by seller
export const useSellerListings = (sellerId) => {
  return useQuery({
    queryKey: listingKeys.seller(sellerId),
    queryFn: () => listingsAPI.getBySeller(sellerId),
    enabled: !!sellerId,
  });
};

// Create listing mutation
export const useCreateListing = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data) => listingsAPI.create(data),
    onSuccess: () => {
      // Invalidate listings queries to refetch
      queryClient.invalidateQueries({ queryKey: listingKeys.all });
    },
  });
};

// Update listing mutation
export const useUpdateListing = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }) => listingsAPI.update(id, data),
    onSuccess: (data, variables) => {
      // Invalidate specific listing and all listings
      queryClient.invalidateQueries({ queryKey: listingKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: listingKeys.all });
    },
  });
};
