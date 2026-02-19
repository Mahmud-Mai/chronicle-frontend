'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Calendar, CheckCircle2, Circle, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { intentionsApi } from '@/lib/intentions';
import { activityApi } from '@/lib/activity';

export default function IntentionsPage() {
  const queryClient = useQueryClient();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newIntention, setNewIntention] = useState({
    activityId: '',
    scheduledStart: '',
    scheduledEnd: '',
    notes: '',
  });

  const { data: intentionsData, isLoading } = useQuery({
    queryKey: ['intentions'],
    queryFn: () => intentionsApi.getAll({ limit: 50 }),
  });

  const { data: activitiesData } = useQuery({
    queryKey: ['activities'],
    queryFn: () => activityApi.getAll(),
  });

  const createIntentionMutation = useMutation({
    mutationFn: (data: typeof newIntention) => intentionsApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['intentions'] });
      setShowCreateModal(false);
      setNewIntention({ activityId: '', scheduledStart: '', scheduledEnd: '', notes: '' });
    },
  });

  const toggleMutation = useMutation({
    mutationFn: (id: string) => intentionsApi.toggleComplete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['intentions'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => intentionsApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['intentions'] });
    },
  });

  const intentions = intentionsData?.data || [];
  const activities = activitiesData?.data || [];

  const formatTime = (dateStr: string) => {
    return new Date(dateStr).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  const getActivityName = (activityId: string) => {
    const activity = activities.find((a) => a.id === activityId);
    return activity ? `${activity.icon} ${activity.name}` : 'Unknown';
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">Intentions</h2>
        <Button onClick={() => setShowCreateModal(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Plan Intention
        </Button>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      ) : intentions.length === 0 ? (
        <Card className="py-12 text-center">
          <CardContent>
            <p className="mb-4 text-muted-foreground">No intentions planned. Plan your first intention!</p>
            <Button onClick={() => setShowCreateModal(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Plan Intention
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {intentions.map((intention) => (
            <Card key={intention.id} className={intention.completed ? 'opacity-60' : ''}>
              <CardContent className="flex items-center justify-between p-4">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => toggleMutation.mutate(intention.id)}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {intention.completed ? (
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                    ) : (
                      <Circle className="h-5 w-5" />
                    )}
                  </button>
                  <div>
                    <p className={`font-medium ${intention.completed ? 'line-through' : ''}`}>
                      {getActivityName(intention.activityId)}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(intention.scheduledStart)} • {formatTime(intention.scheduledStart)} -{' '}
                      {formatTime(intention.scheduledEnd)}
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => deleteMutation.mutate(intention.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Plan Intention</CardTitle>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  createIntentionMutation.mutate(newIntention);
                }}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <Label>Activity</Label>
                  <select
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={newIntention.activityId}
                    onChange={(e) => setNewIntention({ ...newIntention, activityId: e.target.value })}
                  >
                    <option value="">Select activity</option>
                    {activities.map((activity) => (
                      <option key={activity.id} value={activity.id}>
                        {activity.icon} {activity.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="start">Start Time</Label>
                    <Input
                      id="start"
                      type="datetime-local"
                      value={newIntention.scheduledStart}
                      onChange={(e) => setNewIntention({ ...newIntention, scheduledStart: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="end">End Time</Label>
                    <Input
                      id="end"
                      type="datetime-local"
                      value={newIntention.scheduledEnd}
                      onChange={(e) => setNewIntention({ ...newIntention, scheduledEnd: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Notes (optional)</Label>
                  <Input
                    id="notes"
                    value={newIntention.notes}
                    onChange={(e) => setNewIntention({ ...newIntention, notes: e.target.value })}
                  />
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
                  <Button type="submit" className="flex-1" disabled={createIntentionMutation.isPending}>
                    Plan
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
