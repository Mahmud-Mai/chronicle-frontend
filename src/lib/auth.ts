import { api } from '@/lib/api';
import { User, AuthResponse } from '@/types';

export const authApi = {
  async signup(email: string, password: string, name?: string): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/signup', { email, password, name });
    return response.data;
  },

  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/login', { email, password });
    return response.data;
  },

  async logout(): Promise<void> {
    await api.post('/auth/logout');
  },

  async getSession(): Promise<{ data: User | null }> {
    const response = await api.get<{ data: User | null }>('/auth/session');
    return response.data;
  },

  async updateProfile(data: { name?: string; profileImage?: string }): Promise<{ data: User }> {
    const response = await api.patch<{ data: User }>('/auth/profile', data);
    return response.data;
  },
};
