import { api } from '@/lib/api';
import { Activity, ActivityType, ApiResponse } from '@/types';

interface CreateActivityDto {
  name: string;
  type: ActivityType;
  config?: Record<string, unknown>;
  color?: string;
  icon?: string;
}

interface UpdateActivityDto {
  name?: string;
  config?: Record<string, unknown>;
  color?: string;
  icon?: string;
  isArchived?: boolean;
}

export const activityApi = {
  async getAll(includeArchived = false): Promise<ApiResponse<Activity[]>> {
    const response = await api.get<ApiResponse<Activity[]>>('/activities', {
      params: { includeArchived },
    });
    return response.data;
  },

  async getById(id: string): Promise<ApiResponse<Activity>> {
    const response = await api.get<ApiResponse<Activity>>(`/activities/${id}`);
    return response.data;
  },

  async create(data: CreateActivityDto): Promise<ApiResponse<Activity>> {
    const response = await api.post<ApiResponse<Activity>>('/activities', data);
    return response.data;
  },

  async update(id: string, data: UpdateActivityDto): Promise<ApiResponse<Activity>> {
    const response = await api.patch<ApiResponse<Activity>>(`/activities/${id}`, data);
    return response.data;
  },

  async delete(id: string): Promise<{ success: boolean }> {
    const response = await api.delete<{ success: boolean }>(`/activities/${id}`);
    return response.data;
  },
};
