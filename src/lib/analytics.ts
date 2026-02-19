import { api } from '@/lib/api';

interface AnalyticsOverview {
  totalEntries: number;
  totalTime: string;
  currentStreak: number;
  activitiesCount: number;
}

interface ActivityStats {
  totalEntries: number;
  totalValue: number;
  totalTimeSeconds: number;
  totalTimeFormatted: string;
  averagePerDay: number;
}

interface HeatmapData {
  date: string;
  value: number;
}

interface DistributionItem {
  name: string;
  color: string;
  count: number;
  percentage: number;
}

interface ActivityBreakdownItem {
  activity: {
    id: string;
    name: string;
    color: string;
    icon: string;
  };
  entries: number;
  timeSeconds: number;
  timeFormatted: string;
}

export const analyticsApi = {
  async getOverview(params?: {
    activityId?: string;
    from?: string;
    to?: string;
  }): Promise<AnalyticsOverview> {
    const response = await api.get<AnalyticsOverview>('/analytics/overview', { params });
    return response.data;
  },

  async getActivityStats(
    activityId: string,
    params?: {
      from?: string;
      to?: string;
    },
  ): Promise<ActivityStats> {
    const response = await api.get<ActivityStats>(`/analytics/activity/${activityId}`, { params });
    return response.data;
  },

  async getHeatmap(params?: {
    activityId?: string;
    from?: string;
    to?: string;
  }): Promise<HeatmapData[]> {
    const response = await api.get<HeatmapData[]>('/analytics/heatmap', { params });
    return response.data;
  },

  async getStreak(activityId?: string): Promise<number> {
    const response = await api.get<number>('/analytics/streak', { params: { activityId } });
    return response.data;
  },

  async getDistribution(params?: {
    activityId?: string;
    from?: string;
    to?: string;
  }): Promise<DistributionItem[]> {
    const response = await api.get<DistributionItem[]>('/analytics/distribution', { params });
    return response.data;
  },

  async getBreakdown(params?: {
    activityId?: string;
    from?: string;
    to?: string;
  }): Promise<ActivityBreakdownItem[]> {
    const response = await api.get<ActivityBreakdownItem[]>('/analytics/breakdown', { params });
    return response.data;
  },
};
