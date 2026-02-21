'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Menu, LogOut, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { activityApi } from '@/lib/activity';
import { analyticsApi } from '@/lib/analytics';
import { authApi } from '@/lib/auth';
import { useAuthStore } from '@/stores/auth.store';
import { Sidebar } from '@/components/layout/sidebar';
import { ThemeProvider } from '@/components/theme-provider';
import { ActivityCard } from '@/components/dashboard/activity-card';
import { QuickStats } from '@/components/dashboard/quick-stats';
import { CreateActivityModal } from '@/components/dashboard/create-activity-modal';
import { OnboardingModal } from '@/components/dashboard/onboarding-modal';
import { Activity, ActivityType } from '@/types';

const DEFAULT_ICONS = ['🧘', '📚', '🏃', '💪', '🧠', '📝', '🎯', '⏰', '📖', '🕋'];

const ACTIVITY_TYPES: { value: ActivityType; label: string; description: string }[] = [
  { value: 'TIME', label: 'Time-Based', description: 'Track duration (meditation, work)' },
  { value: 'QUANTITY', label: 'Quantity-Based', description: 'Track sets/reps (exercise)' },
  { value: 'PROGRESS', label: 'Progress-Based', description: 'Track chapters/pages (reading)' },
  { value: 'MEMORIZATION', label: 'Memorization', description: 'Track memorization (Quran)' },
];

function DashboardContent() {
  const queryClient = useQueryClient();
  const { user, logout } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(() => {
    if (typeof window !== 'undefined') {
      return !localStorage.getItem('onboarding-seen');
    }
    return true;
  });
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

  const { data: analyticsData } = useQuery({
    queryKey: ['analytics', 'overview'],
    queryFn: () => analyticsApi.getOverview(),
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
      <Sidebar 
        open={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
        onHelpClick={() => setShowOnboarding(true)}
      />

      <div className="lg:pl-64">
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border/50 bg-background/80 px-4 backdrop-blur-xl lg:px-8">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>

          <div className="flex-1" />

          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">{user?.name}</span>
            <Button variant="ghost" size="icon" onClick={handleLogout}>
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </header>

        {/* Main content */}
        <main className="px-4 py-8 lg:px-8">
          <div className="mx-auto max-w-6xl">
            {/* Page header */}
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="mt-1 text-muted-foreground">
                  Track your daily activities and progress
                </p>
              </div>
              <Button onClick={() => setShowCreateModal(true)} className="gap-2">
                <Plus className="h-4 w-4" />
                Add Activity
              </Button>
            </div>

            {/* Stats */}
            <QuickStats
              streak={analyticsData?.currentStreak || 0}
              weeklyMinutes={analyticsData ? parseInt(analyticsData.totalTime) : 0}
              activitiesCount={activities.length}
            />

            {/* Activities section */}
            <div className="mt-8">
              <h2 className="mb-4 text-xl font-semibold">Your Activities</h2>

              {isLoading ? (
                <div className="flex justify-center py-12">
                  <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
                </div>
              ) : activities.length === 0 ? (
                <div className="rounded-xl border border-dashed border-border p-12 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Plus className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg font-medium">No activities yet</h3>
                  <p className="mb-4 text-muted-foreground">
                    Create your first activity to start tracking your progress
                  </p>
                  <Button onClick={() => setShowCreateModal(true)}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Activity
                  </Button>
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {activities.map((activity) => (
                    <ActivityCard key={activity.id} activity={activity} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Create Activity Modal */}
      {showCreateModal && (
        <CreateActivityModal
          activity={newActivity}
          setActivity={setNewActivity}
          onClose={() => setShowCreateModal(false)}
          onSubmit={() => createActivityMutation.mutate(newActivity)}
          isLoading={createActivityMutation.isPending}
          types={ACTIVITY_TYPES}
          icons={DEFAULT_ICONS}
        />
      )}

      {/* Onboarding Modal */}
      {showOnboarding && activities.length === 0 && (
        <OnboardingModal onClose={() => setShowOnboarding(false)} />
      )}
    </div>
  );
}

export default function DashboardLayout() {
  return (
    <ThemeProvider>
      <DashboardContent />
    </ThemeProvider>
  );
}
