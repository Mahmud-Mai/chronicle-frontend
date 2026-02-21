import { Flame, Clock, Target } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface QuickStatsProps {
  streak: number;
  weeklyMinutes: number;
  activitiesCount: number;
}

function formatTime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}m`;
  return `${hours}h ${mins}m`;
}

export function QuickStats({ streak, weeklyMinutes, activitiesCount }: QuickStatsProps) {
  const stats = [
    {
      label: 'Current Streak',
      value: `${streak} days`,
      icon: Flame,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
      description: streak > 0 ? 'Keep it going!' : 'Start tracking to build your streak',
    },
    {
      label: 'This Week',
      value: formatTime(weeklyMinutes),
      icon: Clock,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      description: 'Time tracked this week',
    },
    {
      label: 'Activities',
      value: activitiesCount.toString(),
      icon: Target,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
      description: 'Active activities',
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {stats.map((stat, index) => (
        <Card
          key={stat.label}
          className="relative overflow-hidden border-border/50 bg-card/50 transition-all hover:shadow-md"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <CardContent className="flex items-center gap-4 p-4">
            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${stat.bgColor}`}>
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
            </div>
            <div className="min-w-0">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
