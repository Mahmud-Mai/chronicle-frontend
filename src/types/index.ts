export interface User {
  userId: string;
  email: string;
  name: string;
  profileImage?: string;
}

export interface Activity {
  id: string;
  userId: string;
  name: string;
  type: ActivityType;
  config: Record<string, unknown>;
  color: string;
  icon: string;
  isArchived: boolean;
  createdAt: string;
  updatedAt: string;
}

export type ActivityType = 'TIME' | 'QUANTITY' | 'PROGRESS' | 'MEMORIZATION';

export interface ActivityEntry {
  id: string;
  activityId: string;
  userId: string;
  status: 'ACTIVE' | 'CORRECTED' | 'CANCELLED';
  correctedFromId?: string;
  activityType: ActivityType;
  data: Record<string, unknown>;
  notes?: string;
  loggedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface TimerSession {
  id: string;
  userId: string;
  activityId: string;
  duration: number;
  status: 'RUNNING' | 'PAUSED' | 'COMPLETED' | 'CANCELLED';
  soundType: 'CHIME' | 'GONG' | 'DIGITAL';
  startedAt: string;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Intention {
  id: string;
  userId: string;
  activityId: string;
  scheduledStart: string;
  scheduledEnd: string;
  completed: boolean;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  data: T;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
  };
}

export interface AuthResponse {
  data: {
    userId: string;
    email: string;
  };
  accessToken: string;
}
