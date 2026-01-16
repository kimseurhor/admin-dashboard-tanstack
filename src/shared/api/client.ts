import axios, { AxiosInstance, AxiosRequestConfig, AxiosError } from 'axios';
import { getTokenFromStorage } from '@/shared/lib/utils';
import { mockAuthLogin, mockAuthRegister } from './mockAuth';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';
const USE_MOCK_AUTH = import.meta.env.VITE_USE_MOCK_AUTH !== 'false'; // Default to true

class ApiClient {
  private client: AxiosInstance;

  constructor(baseURL: string = API_BASE_URL) {
    this.client = axios.create({
      baseURL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add interceptor to include token
    this.client.interceptors.request.use((config) => {
      const token = getTokenFromStorage();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Add error handling interceptor
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          // Handle unauthorized
          localStorage.removeItem('authToken');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.get<T>(url, config);
    return response.data;
  }

  async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    // Handle mock auth requests
    if (USE_MOCK_AUTH && url === '/auth/login') {
      try {
        const result = await mockAuthLogin(data.email, data.password);
        console.log('Mock login result:', result);
        return result as T;
      } catch (error) {
        console.error('Mock login error:', error);
        throw error;
      }
    }
    if (USE_MOCK_AUTH && url === '/auth/register') {
      try {
        const result = await mockAuthRegister(data.email, data.password);
        console.log('Mock register result:', result);
        return result as T;
      } catch (error) {
        console.error('Mock register error:', error);
        throw error;
      }
    }

    try {
      const response = await this.client.post<T>(url, data, config);
      return response.data;
    } catch (error) {
      console.error('API post error:', error);
      throw error;
    }
  }

  async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.put<T>(url, data, config);
    return response.data;
  }

  async patch<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.patch<T>(url, data, config);
    return response.data;
  }

  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.delete<T>(url, config);
    return response.data;
  }
}

export const apiClient = new ApiClient();
