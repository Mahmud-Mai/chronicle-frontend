'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, LogOut, Settings, Clock, Target, Flame } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { activityApi } from '@/lib/activity';
import { authApi } from '@/lib/auth';
import { useAuthStore } from '@/stores/auth.store';
import { Activity, ActivityType } from '@/types';

const ACTIVITY_TYPES: { value: ActivityType; label: string }[] = [
  { value: 'TIME', label: 'Time-Based' },
  { value: 'QUANTITY', label: 'Quantity-Based' },
  { value: 'PROGRESS', label: 'Progress-Based' },
  { value: 'MEMORIZATION', label: 'Memorization' },
];

const DEFAULT_ICONS = ['🧘', '📚', '🏃', '💪', '🧠', '📝', '🎯', '⏰'];

export default function DashboardPage() {
  const queryClient = useQueryClient();
  const { user, logout } = useAuthStore();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newActivity, setNewActivity] = useState({
    name: '',
    type: 'TIME' as ActivityType,
    icon: '📊',
    color: '#6366f1',
  });

  const { data: activitiesData, isLoading } = useQuery({
    queryKey: ['activities'],
    queryFn: () => activityApi.getAll(),
  });

  const createActivityMutation = useMutation({
    mutationFn: (data: typeof newActivity) => activityApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activities'] });
      setShowCreateModal(false);
      setNewActivity({ name: '', type: 'TIME', icon: '📊', color: '#6366f1' });
    },
  });

  const handleLogout = async () => {
    try {
      await authApi.logout();
    } catch {
      // Ignore errors
    }
    logout();
    window.location.href = '/login';
  };

  const activities = activitiesData?.data || [];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <h1 className="text-xl font-bold text-primary">FocusFlow</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{user?.name}</span>
            <Button variant="ghost" size="icon" onClick={handleLogout}>
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
              <Flame className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0 days</div>
              <p className="text-xs text-muted-foreground">Start tracking to build your streak</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">This Week</CardTitle>
              <Clock className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0h 0m</div>
              <p className="text-xs text-muted-foreground">Time tracked this week</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Activities</CardTitle>
              <Target className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activities.length}</div>
              <p className="text-xs text-muted-foreground">Active activities</p>
            </CardContent>
          </Card>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Your Activities</h2>
          <Button onClick={() => setShowCreateModal(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Activity
          </Button>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        ) : activities.length === 0 ? (
          <Card className="py-12 text-center">
            <CardContent>
              <p className="mb-4 text-muted-foreground">No activities yet. Create your first one!</p>
              <Button onClick={() => setShowCreateModal(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add Activity
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {activities.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        )}
      </main>

      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Create Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  createActivityMutation.mutate(newActivity);
                }}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <Label htmlFor="name">Activity Name</Label>
                  <Input
                    id="name"
                    value={newActivity.name}
                    onChange={(e) => setNewActivity({ ...newActivity, name: e.target.value })}
                    placeholder="e.g., Morning Meditation"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Type</Label>
                  <div className="flex flex-wrap gap-2">
                    {ACTIVITY_TYPES.map((type) => (
                      <Button
                        key={type.value}
                        type="button"
                        variant={newActivity.type === type.value ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setNewActivity({ ...newActivity, type: type.value })}
                      >
                        {type.label}
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Icon</Label>
                  <div className="flex flex-wrap gap-2">
                    {DEFAULT_ICONS.map((icon) => (
                      <Button
                        key={icon}
                        type="button"
                        variant={newActivity.icon === icon ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setNewActivity({ ...newActivity, icon })}
                        className="h-8 w-8 p-0"
                      >
                        {icon}
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    onClick={() => setShowCreateModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" className="flex-1" disabled={createActivityMutation.isPending}>
                    Create
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

function ActivityCard({ activity }: { activity: Activity }) {
  const typeLabels: Record<ActivityType, string> = {
    TIME: 'Time',
    QUANTITY: 'Quantity',
    PROGRESS: 'Progress',
    MEMORIZATION: 'Memorization',
  };

  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardContent className="flex items-center gap-4 p-4">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-lg text-2xl"
          style={{ backgroundColor: `${activity.color}20` }}
        >
          {activity.icon}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold">{activity.name}</h3>
          <p className="text-sm text-muted-foreground">{typeLabels[activity.type]}</p>
        </div>
      </CardContent>
    </Card>
  );
}
