import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Activity, ActivityType } from '@/types';

interface ActivityCardProps {
  activity: Activity;
}

const typeConfig: Record<ActivityType, { label: string; color: string }> = {
  TIME: { label: 'Time', color: 'text-blue-500' },
  QUANTITY: { label: 'Quantity', color: 'text-green-500' },
  PROGRESS: { label: 'Progress', color: 'text-purple-500' },
  MEMORIZATION: { label: 'Memorization', color: 'text-amber-500' },
};

export function ActivityCard({ activity }: ActivityCardProps) {
  const config = typeConfig[activity.type];

  return (
    <Link href={`/dashboard/activities/${activity.id}`}>
      <div className="group relative overflow-hidden rounded-xl border border-border/50 bg-card/50 p-4 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
        {/* Gradient background */}
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `linear-gradient(135deg, ${activity.color}10 0%, transparent 50%)`,
          }}
        />

        <div className="relative flex items-center gap-4">
          {/* Icon */}
          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-2xl shadow-sm"
            style={{ backgroundColor: `${activity.color}20` }}
          >
            {activity.icon}
          </div>

          {/* Content */}
          <div className="min-w-0 flex-1">
            <h3 className="truncate font-semibold">{activity.name}</h3>
            <p className={cn('text-sm', config.color)}>{config.label}</p>
          </div>

          {/* Arrow */}
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary/50 text-muted-foreground opacity-0 transition-all group-hover:opacity-100">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}
