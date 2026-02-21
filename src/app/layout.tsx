import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';
import { ThemeScript } from '@/components/theme-script';

export const metadata: Metadata = {
  title: 'Chronicle - Track Your Progress',
  description: 'A goal-oriented productivity tracker for tracking your daily activities, habits, and goals',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
