'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/auth.store';
import { authApi } from '@/lib/auth';
import { Loader2 } from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isAuthenticated, setAuth, logout } = useAuthStore();

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('accessToken');
      if (!token) {
        logout();
        router.push('/login');
        return;
      }

      try {
        const response = await authApi.getSession();
        if (response.data) {
          setAuth(response.data, token);
        } else {
          logout();
          router.push('/login');
        }
      } catch {
        logout();
        router.push('/login');
      }
    };

    if (!isAuthenticated) {
      initAuth();
    }
  }, [isAuthenticated, setAuth, logout, router]);

  if (!isAuthenticated) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return <>{children}</>;
}
