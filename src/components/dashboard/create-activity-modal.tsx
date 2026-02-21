'use client';

import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ActivityType } from '@/types';
import { cn } from '@/lib/utils';

interface CreateActivityModalProps {
  activity: {
    name: string;
    type: ActivityType;
    icon: string;
    color: string;
  };
  setActivity: (activity: CreateActivityModalProps['activity']) => void;
  onClose: () => void;
  onSubmit: () => void;
  isLoading: boolean;
  types: { value: ActivityType; label: string; description: string }[];
  icons: string[];
}

const COLORS = [
  '#6366f1', // Indigo
  '#8b5cf6', // Violet
  '#ec4899', // Pink
  '#ef4444', // Red
  '#f97316', // Orange
  '#eab308', // Yellow
  '#22c55e', // Green
  '#14b8a6', // Teal
  '#0ea5e9', // Sky
  '#64748b', // Slate
];

export function CreateActivityModal({
  activity,
  setActivity,
  onClose,
  onSubmit,
  isLoading,
  types,
  icons,
}: CreateActivityModalProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activity.name.trim()) return;
    onSubmit();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md animate-scale-in">
        <div className="overflow-hidden rounded-2xl border border-border/50 bg-card shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border/50 px-6 py-4">
            <h2 className="text-lg font-semibold">Create Activity</h2>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={onClose}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6 p-6">
            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name">Activity Name</Label>
              <Input
                id="name"
                value={activity.name}
                onChange={(e) =>
                  setActivity({ ...activity, name: e.target.value })
                }
                placeholder="e.g., Quran Memorization"
                className="h-11"
                autoFocus
              />
            </div>

            {/* Type */}
            <div className="space-y-2">
              <Label>Activity Type</Label>
              <div className="grid grid-cols-2 gap-2">
                {types.map((type) => (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() =>
                      setActivity({ ...activity, type: type.value })
                    }
                    className={cn(
                      'flex flex-col items-start rounded-lg border p-3 text-left transition-all',
                      activity.type === type.value
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    )}
                  >
                    <span className="font-medium">{type.label}</span>
                    <span className="text-xs text-muted-foreground">
                      {type.description}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Icon */}
            <div className="space-y-2">
              <Label>Icon</Label>
              <div className="flex flex-wrap gap-2">
                {icons.map((icon) => (
                  <button
                    key={icon}
                    type="button"
                    onClick={() => setActivity({ ...activity, icon })}
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-lg text-xl transition-all',
                      activity.icon === icon
                        ? 'bg-primary/20 ring-2 ring-primary'
                        : 'bg-secondary hover:bg-secondary/80'
                    )}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>

            {/* Color */}
            <div className="space-y-2">
              <Label>Color</Label>
              <div className="flex flex-wrap gap-2">
                {COLORS.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setActivity({ ...activity, color })}
                    className={cn(
                      'h-8 w-8 rounded-full transition-all',
                      activity.color === color && 'ring-2 ring-offset-2 ring-offset-background ring-primary'
                    )}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={onClose}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1"
                disabled={isLoading || !activity.name.trim()}
              >
                {isLoading ? 'Creating...' : 'Create Activity'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
