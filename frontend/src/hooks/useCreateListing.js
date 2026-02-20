import { useMutation } from '@tanstack/react-query';
import { listingsAPI } from '../api/api';

export const useCreateListing = () => {
  return useMutation({
    mutationFn: (data) => listingsAPI.create(data),
    onSuccess: (response) => {
      console.log('Listing created successfully:', response);
      // You can add success handling here if needed
    },
    onError: (error) => {
      console.error('Failed to create listing:', error);
      // You can add error handling here if needed
    },
  });
};
