import { useMutation } from '@tanstack/react-query';
import { authAPI } from '../api/api';
import { useAuth as useAuthContext } from '../context/AuthContext';

// Login mutation
export const useLogin = () => {
  const { login } = useAuthContext();
  
  return useMutation({
    mutationFn: (data) => authAPI.login(data),
    onSuccess: (response) => {
      // Save token and user data. Accept either snake_case or camelCase
      const token = response.access_token || response.accessToken || response.accessToken;
      login(token, response.user);
    },
  });
};

// Register mutation
export const useRegister = () => {
  const { login } = useAuthContext();
  
  return useMutation({
    mutationFn: (data) => authAPI.register(data),
    onSuccess: (response) => {
      // Save token and user data. Accept either snake_case or camelCase
      const token = response.access_token || response.accessToken || response.accessToken;
      login(token, response.user);
    },
  });
};
