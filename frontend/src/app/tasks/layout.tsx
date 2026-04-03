import type { Metadata } from 'next';
import { Header } from '@/components/layout/header';

/**
 * Tasks Layout
 * 
 * Server Component layout for all task-related pages.
 * Includes the application header and main content area.
 */

export const metadata: Metadata = {
  title: 'Tasks',
  description: 'Manage your tasks and boost productivity',
};

interface TasksLayoutProps {
  children: React.ReactNode;
}

export default function TasksLayout({ children }: TasksLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
