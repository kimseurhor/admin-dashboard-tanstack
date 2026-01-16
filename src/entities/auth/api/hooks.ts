import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/shared/api/client';
import { LoginInput, RegisterInput, AuthResponse, Admin } from '../types';
import { setTokenInStorage, removeTokenFromStorage } from '@/shared/lib/utils';
import { useToast } from '@/shared/ui/toast/Toast';

const AUTH_QUERY_KEY = ['auth'];

export const useLogin = () => {
  const { addToast } = useToast();

  return useMutation({
    mutationFn: (credentials: LoginInput) => {
      console.log('useLogin: Starting login with', credentials.email);
      return apiClient.post<AuthResponse>('/auth/login', credentials);
    },
    onSuccess: (data) => {
      console.log('useLogin: Success', data);
      setTokenInStorage(data.token);
      addToast({ title: 'Success', description: 'Logged in successfully', type: 'success' });
    },
    onError: (error: any) => {
      console.error('useLogin: Error', error);
      const message = error?.message || 'Invalid email or password';
      addToast({ title: 'Error', description: message, type: 'destructive' });
    },
  });
};

export const useRegister = () => {
  const { addToast } = useToast();

  return useMutation({
    mutationFn: (credentials: RegisterInput) => {
      console.log('useRegister: Starting registration with', credentials.email);
      return apiClient.post<AuthResponse>('/auth/register', credentials);
    },
    onSuccess: (data) => {
      console.log('useRegister: Success', data);
      setTokenInStorage(data.token);
      addToast({ title: 'Success', description: 'Account created successfully', type: 'success' });
    },
    onError: (error: any) => {
      console.error('useRegister: Error', error);
      const message = error?.message || 'Registration failed';
      addToast({ title: 'Error', description: message, type: 'destructive' });
    },
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();

  return () => {
    removeTokenFromStorage();
    queryClient.removeQueries({ queryKey: AUTH_QUERY_KEY });
    queryClient.clear();
  };
};

export const useMe = () => {
  return useQuery({
    queryKey: AUTH_QUERY_KEY,
    queryFn: () => apiClient.get<Admin>('/auth/me'),
    retry: false,
  });
};
