import { api } from '@/lib/api';
import { ActivityEntry, ActivityType, ApiResponse } from '@/types';

interface CreateEntryDto {
  activityId: string;
  activityType: ActivityType;
  data: Record<string, unknown>;
  notes?: string;
  loggedAt?: string;
}

interface UpdateEntryDto {
  data?: Record<string, unknown>;
  notes?: string;
  status?: 'ACTIVE' | 'CORRECTED' | 'CANCELLED';
  duration?: number;
}

interface EntryStats {
  totalEntries: number;
  totalTimeSeconds: number;
  totalTimeFormatted: string;
}

export const entriesApi = {
  async getAll(params?: {
    activityId?: string;
    status?: string;
    from?: string;
    to?: string;
    page?: number;
    limit?: number;
  }): Promise<ApiResponse<ActivityEntry[]>> {
    const response = await api.get<ApiResponse<ActivityEntry[]>>('/entries', { params });
    return response.data;
  },

  async getById(id: string): Promise<ApiResponse<ActivityEntry>> {
    const response = await api.get<ApiResponse<ActivityEntry>>(`/entries/${id}`);
    return response.data;
  },

  async create(data: CreateEntryDto): Promise<ApiResponse<ActivityEntry>> {
    const response = await api.post<ApiResponse<ActivityEntry>>('/entries', data);
    return response.data;
  },

  async update(id: string, data: UpdateEntryDto): Promise<ApiResponse<ActivityEntry>> {
    const response = await api.patch<ApiResponse<ActivityEntry>>(`/entries/${id}`, data);
    return response.data;
  },

  async delete(id: string): Promise<{ success: boolean }> {
    const response = await api.delete<{ success: boolean }>(`/entries/${id}`);
    return response.data;
  },

  async getStats(activityId?: string, from?: string, to?: string): Promise<EntryStats> {
    const response = await api.get<EntryStats>('/entries/stats', {
      params: { activityId, from, to },
    });
    return response.data;
  },
};
