'use client';

import { type Task } from '@/types/task';
import { TaskCheckbox } from '@/components/tasks/task-checkbox';
import { TaskActions } from '@/components/tasks/task-actions';

/**
 * Task Item Component
 * 
 * Displays a single task with all its information.
 * Includes checkbox for completion toggle and action menu.
 * 
 * Features:
 * - Task title and description
 * - Priority badge with color coding
 * - Due date display
 * - Completion checkbox
 * - Action menu (edit/delete)
 * - Responsive layout
 * - Completed state styling
 */

interface TaskItemProps {
  task: Task;
  onToggleComplete: (taskId: string, completed: boolean) => Promise<void>;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  isToggling?: boolean;
}

const priorityConfig = {
  low: {
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    border: 'border-blue-200',
    label: 'Low',
  },
  medium: {
    bg: 'bg-yellow-50',
    text: 'text-yellow-700',
    border: 'border-yellow-200',
    label: 'Medium',
  },
  high: {
    bg: 'bg-danger-50',
    text: 'text-danger-700',
    border: 'border-danger-200',
    label: 'High',
  },
};

/**
 * Format date for display
 */
function formatDate(dateString: string | null): string {
  if (!dateString) return '';
  
  const date = new Date(dateString);
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  // Check if it's today
  if (date.toDateString() === now.toDateString()) {
    return 'Today';
  }
  
  // Check if it's tomorrow
  if (date.toDateString() === tomorrow.toDateString()) {
    return 'Tomorrow';
  }
  
  // Format as date
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
  });
}

/**
 * Check if task is overdue
 */
function isOverdue(dueDate: string | null, status: string): boolean {
  if (!dueDate || status === 'completed') return false;
  return new Date(dueDate) < new Date();
}

export function TaskItem({
  task,
  onToggleComplete,
  onEdit,
  onDelete,
  isToggling = false,
}: TaskItemProps) {
  const isCompleted = task.status === 'completed';
  const overdue = isOverdue(task.dueDate, task.status);
  const priority = priorityConfig[task.priority];

  const handleToggle = async (_taskId: string, checked: boolean) => {
    await onToggleComplete(task.id, checked);
  };

  return (
    <li
      className={`
        group flex items-start gap-3 rounded-lg border bg-white p-4
        transition-all duration-200
        hover:shadow-md
        ${isCompleted ? 'border-gray-200 bg-gray-50' : 'border-gray-200'}
        ${overdue ? 'border-l-4 border-l-danger-500' : ''}
      `}
      role="listitem"
    >
      {/* Checkbox */}
      <TaskCheckbox
        taskId={task.id}
        checked={isCompleted}
        onChange={handleToggle}
        isLoading={isToggling}
        className="mt-0.5 flex-shrink-0"
      />

      {/* Content */}
      <div className="min-w-0 flex-1">
        {/* Title */}
        <h3
          className={`
            text-base font-medium truncate
            ${isCompleted ? 'text-gray-500 line-through' : 'text-gray-900'}
          `}
        >
          {task.title}
        </h3>

        {/* Description */}
        {task.description && (
          <p
            className={`
              mt-1 text-sm truncate
              ${isCompleted ? 'text-gray-400' : 'text-gray-600'}
            `}
          >
            {task.description}
          </p>
        )}

        {/* Meta information */}
        <div className="mt-2 flex flex-wrap items-center gap-2">
          {/* Priority Badge */}
          <span
            className={`
              inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium
              ${priority.bg} ${priority.text} ${priority.border} border
            `}
          >
            {priority.label}
          </span>

          {/* Due Date */}
          {task.dueDate && (
            <span
              className={`
                inline-flex items-center gap-1 text-xs
                ${
                  overdue
                    ? 'text-danger-600 font-medium'
                    : isCompleted
                      ? 'text-gray-400'
                      : 'text-gray-500'
                }
              `}
            >
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              {formatDate(task.dueDate)}
              {overdue && <span>(Overdue)</span>}
            </span>
          )}

          {/* Completed Date */}
          {isCompleted && task.completedAt && (
            <span className="text-xs text-success-600">
              Completed {formatDate(task.completedAt.toISOString())}
            </span>
          )}
        </div>
      </div>

      {/* Actions */}
      <TaskActions
        task={task}
        onEdit={onEdit}
        onDelete={onDelete}
        className="flex-shrink-0 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100"
      />
    </li>
  );
}

export default TaskItem;
