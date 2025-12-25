import api from './api';
import { AxiosError } from 'axios';

// Description: Login user functionality (email/password)
// Endpoint: POST /api/auth/login
// Request: { email: string, password: string }
// Response: User fields spread at root level + { accessToken: string, refreshToken: string }
export const login = async (email: string, password: string) => {
  try {
    const response = await api.post('/api/auth/login', { email, password });
    return response.data;
  } catch (error) {
    console.error('Login error:', error);
    const axiosError = error as AxiosError;
    throw new Error((axiosError?.response?.data as any)?.message || 'Login failed');
  }
};

// Description: Register user functionality
// Endpoint: POST /api/auth/register
// Request: { email: string, password: string }
// Response: { email: string }
export const register = async (email: string, password: string) => {
  try {
    const response = await api.post('/api/auth/register', { email, password });
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError;
    throw new Error((axiosError?.response?.data as any)?.message || 'Registration failed');
  }
};

// Description: Logout
// Endpoint: POST /api/auth/logout
// Request: {}
// Response: { success: boolean, message: string }
export const logout = async () => {
  try {
    return await api.post('/api/auth/logout');
  } catch (error) {
    const axiosError = error as AxiosError;
    throw new Error((axiosError?.response?.data as any)?.message || 'Logout failed');
  }
};