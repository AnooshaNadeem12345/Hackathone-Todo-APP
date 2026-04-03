'use client';

import { type ReactNode } from 'react';

/**
 * Empty State Component
 * 
 * Displays when there are no tasks to show.
 * Includes an illustration, message, and optional call-to-action.
 * 
 * Features:
 * - Responsive illustration
 * - Customizable message and description
 * - Optional CTA button
 */

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
}

const defaultTaskIcon = (
  <svg
    className="mx-auto h-16 w-16 text-gray-300 sm:h-20 sm:w-20"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
    />
  </svg>
);

export function EmptyState({
  title,
  description,
  icon = defaultTaskIcon,
  action,
  className = '',
}: EmptyStateProps) {
  return (
    <div className={`empty-state ${className}`}>
      {icon}
      <h3 className="mt-4 text-lg font-medium text-gray-900 sm:text-xl">
        {title}
      </h3>
      {description && (
        <p className="mt-2 max-w-sm text-sm text-gray-500 sm:text-base">
          {description}
        </p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export default EmptyState;
