import { api } from '@/lib/api';
import { Intention, Activity, ApiResponse } from '@/types';

interface CreateIntentionDto {
  activityId: string;
  scheduledStart: string;
  scheduledEnd: string;
  notes?: string;
}

interface UpdateIntentionDto {
  scheduledStart?: string;
  scheduledEnd?: string;
  completed?: boolean;
  notes?: string;
}

interface IntentionWithActivity extends Intention {
  activity: Activity;
}

export const intentionsApi = {
  async getAll(params?: {
    activityId?: string;
    completed?: boolean;
    from?: string;
    to?: string;
    page?: number;
    limit?: number;
  }): Promise<ApiResponse<IntentionWithActivity[]>> {
    const response = await api.get<ApiResponse<IntentionWithActivity[]>>('/intentions', { params });
    return response.data;
  },

  async getById(id: string): Promise<ApiResponse<IntentionWithActivity>> {
    const response = await api.get<ApiResponse<IntentionWithActivity>>(`/intentions/${id}`);
    return response.data;
  },

  async create(data: CreateIntentionDto): Promise<ApiResponse<IntentionWithActivity>> {
    const response = await api.post<ApiResponse<IntentionWithActivity>>('/intentions', data);
    return response.data;
  },

  async update(id: string, data: UpdateIntentionDto): Promise<ApiResponse<IntentionWithActivity>> {
    const response = await api.patch<ApiResponse<IntentionWithActivity>>(`/intentions/${id}`, data);
    return response.data;
  },

  async toggleComplete(id: string): Promise<ApiResponse<IntentionWithActivity>> {
    const response = await api.patch<ApiResponse<IntentionWithActivity>>(`/intentions/${id}/toggle`);
    return response.data;
  },

  async delete(id: string): Promise<{ success: boolean }> {
    const response = await api.delete<{ success: boolean }>(`/intentions/${id}`);
    return response.data;
  },

  async getToday(): Promise<IntentionWithActivity[]> {
    const response = await api.get<IntentionWithActivity[]>('/intentions/today');
    return response.data;
  },

  async getUpcoming(days = 7): Promise<IntentionWithActivity[]> {
    const response = await api.get<IntentionWithActivity[]>('/intentions/upcoming', {
      params: { days },
    });
    return response.data;
  },
};
