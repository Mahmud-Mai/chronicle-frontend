'use client';

import { useQuery } from '@tanstack/react-query';
import { Flame, Clock, Target, TrendingUp, BarChart3 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { analyticsApi } from '@/lib/analytics';

export default function AnalyticsPage() {
  const { data: overview, isLoading: loadingOverview } = useQuery({
    queryKey: ['analytics-overview'],
    queryFn: () => analyticsApi.getOverview(),
  });

  const { data: distribution } = useQuery({
    queryKey: ['analytics-distribution'],
    queryFn: () => analyticsApi.getDistribution(),
  });

  const { data: breakdown } = useQuery({
    queryKey: ['analytics-breakdown'],
    queryFn: () => analyticsApi.getBreakdown(),
  });

  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold">Analytics</h2>

      <div className="mb-8 grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
            <Flame className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overview?.currentStreak || 0} days</div>
            <p className="text-xs text-muted-foreground">Keep it going!</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Time</CardTitle>
            <Clock className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overview?.totalTime || '0h 0m'}</div>
            <p className="text-xs text-muted-foreground">All time tracked</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Entries</CardTitle>
            <Target className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overview?.totalEntries || 0}</div>
            <p className="text-xs text-muted-foreground">Log entries</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Activities</CardTitle>
            <TrendingUp className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overview?.activitiesCount || 0}</div>
            <p className="text-xs text-muted-foreground">Active activities</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            {distribution && distribution.length > 0 ? (
              <div className="space-y-3">
                {distribution.map((item) => (
                  <div key={item.name} className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="flex-1 text-sm">{item.name}</span>
                    <span className="text-sm text-muted-foreground">{item.percentage}%</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">No data yet</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            {breakdown && breakdown.length > 0 ? (
              <div className="space-y-4">
                {breakdown.map((item) => (
                  <div key={item.activity.id}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">
                        {item.activity.icon} {item.activity.name}
                      </span>
                      <span className="text-sm text-muted-foreground">{item.timeFormatted}</span>
                    </div>
                    <div className="h-2 rounded-full bg-secondary overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          backgroundColor: item.activity.color,
                          width: `${Math.min((item.timeSeconds / 3600) * 100, 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">No data yet</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
