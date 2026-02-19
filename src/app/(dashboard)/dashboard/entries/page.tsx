'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Clock, CheckCircle2, XCircle, Edit, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { entriesApi } from '@/lib/entries';
import { activityApi } from '@/lib/activity';
import { ActivityEntry, ActivityType, Activity } from '@/types';

const statusColors = {
  ACTIVE: 'text-green-500',
  CORRECTED: 'text-yellow-500',
  CANCELLED: 'text-red-500',
};

export default function EntriesPage() {
  const queryClient = useQueryClient();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newEntry, setNewEntry] = useState({
    activityId: '',
    activityType: 'TIME' as ActivityType,
    data: { duration: 0 },
    notes: '',
  });

  const { data: entriesData, isLoading } = useQuery({
    queryKey: ['entries'],
    queryFn: () => entriesApi.getAll({ limit: 50 }),
  });

  const { data: activitiesData } = useQuery({
    queryKey: ['activities'],
    queryFn: () => activityApi.getAll(),
  });

  const createEntryMutation = useMutation({
    mutationFn: (data: typeof newEntry) => entriesApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['entries'] });
      setShowCreateModal(false);
      setNewEntry({ activityId: '', activityType: 'TIME', data: { duration: 0 }, notes: '' });
    },
  });

  const deleteEntryMutation = useMutation({
    mutationFn: (id: string) => entriesApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['entries'] });
    },
  });

  const entries = entriesData?.data || [];
  const activities = activitiesData?.data || [];

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">Entries</h2>
        <Button onClick={() => setShowCreateModal(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Log Entry
        </Button>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      ) : entries.length === 0 ? (
        <Card className="py-12 text-center">
          <CardContent>
            <p className="mb-4 text-muted-foreground">No entries yet. Start tracking your activities!</p>
            <Button onClick={() => setShowCreateModal(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Log First Entry
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {entries.map((entry) => (
            <Card key={entry.id}>
              <CardContent className="flex items-center justify-between p-4">
                <div className="flex items-center gap-4">
                  <div className={`text-sm ${statusColors[entry.status]}`}>
                    {entry.status === 'ACTIVE' && <CheckCircle2 className="h-5 w-5" />}
                    {entry.status === 'CORRECTED' && <Edit className="h-5 w-5" />}
                    {entry.status === 'CANCELLED' && <XCircle className="h-5 w-5" />}
                  </div>
                  <div>
                    <p className="font-medium">{(entry as ActivityEntry & { activity?: Activity }).activity?.name || 'Unknown'}</p>
                    <p className="text-sm text-muted-foreground">{formatDate(entry.loggedAt)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  {entry.activityType === 'TIME' && (
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{formatDuration((entry.data?.duration as number) || 0)}</span>
                    </div>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteEntryMutation.mutate(entry.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Log Entry</CardTitle>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  createEntryMutation.mutate(newEntry);
                }}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <Label>Activity</Label>
                  <select
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={newEntry.activityId}
                    onChange={(e) => setNewEntry({ ...newEntry, activityId: e.target.value })}
                  >
                    <option value="">Select activity</option>
                    {activities.map((activity) => (
                      <option key={activity.id} value={activity.id}>
                        {activity.icon} {activity.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="duration">Duration (minutes)</Label>
                  <Input
                    id="duration"
                    type="number"
                    value={(newEntry.data.duration as number) / 60}
                    onChange={(e) =>
                      setNewEntry({
                        ...newEntry,
                        data: { ...newEntry.data, duration: parseInt(e.target.value) * 60 },
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Notes (optional)</Label>
                  <Input
                    id="notes"
                    value={newEntry.notes}
                    onChange={(e) => setNewEntry({ ...newEntry, notes: e.target.value })}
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
                  <Button type="submit" className="flex-1" disabled={createEntryMutation.isPending}>
                    Log Entry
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
