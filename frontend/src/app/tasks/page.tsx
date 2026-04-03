'use client';

import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { TaskList } from '@/components/tasks/task-list';
import { CreateTaskModal } from '@/components/tasks/create-task-modal';
import { EditTaskModal } from '@/components/tasks/edit-task-modal';
import { DeleteConfirmModal } from '@/components/tasks/delete-confirm';
import { useTasks } from '@/hooks/use-tasks';
import type { Task, TaskData } from '@/types/task';

/**
 * Tasks Page
 * 
 * Main tasks management page with CRUD operations.
 * Implements optimistic updates for all task operations.
 * 
 * Features:
 * - Task list with filtering
 * - Create, edit, delete tasks
 * - Toggle task completion
 * - Loading and error states
 * - Responsive design
 */

type FilterType = 'all' | 'active' | 'completed';

export default function TasksPage() {
  const [filter, setFilter] = useState<FilterType>('all');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const {
    tasks,
    isLoading,
    isCreating,
    isUpdating,
    isDeleting,
    // isToggling - kept for future loading state enhancements
    togglingTaskId,
    createTask,
    updateTask,
    deleteTask,
    toggleTaskCompletion,
    error,
  } = useTasks();

  /**
   * Handle create task
   */
  const handleCreateTask = useCallback(
    async (data: TaskData) => {
      const success = await createTask(data);
      if (success) {
        setIsCreateModalOpen(false);
      }
    },
    [createTask]
  );

  /**
   * Handle edit task
   */
  const handleEditTask = useCallback(
    async (data: TaskData) => {
      if (!selectedTask) return;
      const success = await updateTask(selectedTask.id, data);
      if (success) {
        setIsEditModalOpen(false);
        setSelectedTask(null);
      }
    },
    [selectedTask, updateTask]
  );

  /**
   * Handle delete task
   */
  const handleDeleteTask = useCallback(async () => {
    if (!selectedTask) return;
    const success = await deleteTask(selectedTask.id);
    if (success) {
      setIsDeleteModalOpen(false);
      setSelectedTask(null);
    }
  }, [selectedTask, deleteTask]);

  /**
   * Open edit modal
   */
  const openEditModal = useCallback((task: Task) => {
    setSelectedTask(task);
    setIsEditModalOpen(true);
  }, []);

  /**
   * Open delete modal
   */
  const openDeleteModal = useCallback((task: Task) => {
    setSelectedTask(task);
    setIsDeleteModalOpen(true);
  }, []);

  /**
   * Close modals
   */
  const closeModals = useCallback(() => {
    setIsCreateModalOpen(false);
    setIsEditModalOpen(false);
    setIsDeleteModalOpen(false);
    setSelectedTask(null);
  }, []);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            My Tasks
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage and organize your tasks
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => setIsCreateModalOpen(true)}
          leftIcon={
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
          }
        >
          New Task
        </Button>
      </div>

      {/* Filter Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex gap-4" aria-label="Task filters">
          {(['all', 'active', 'completed'] as FilterType[]).map((filterType) => (
            <button
              key={filterType}
              type="button"
              onClick={() => setFilter(filterType)}
              className={`
                pb-3 text-sm font-medium transition-colors
                ${
                  filter === filterType
                    ? 'border-b-2 border-primary-500 text-primary-600'
                    : 'border-b-2 border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                }
              `}
              aria-current={filter === filterType ? 'page' : undefined}
            >
              {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
              {filterType === 'all' && (
                <span className="ml-1.5 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
                  {tasks.length}
                </span>
              )}
              {filterType === 'active' && (
                <span className="ml-1.5 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
                  {tasks.filter((t) => t.status !== 'completed').length}
                </span>
              )}
              {filterType === 'completed' && (
                <span className="ml-1.5 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
                  {tasks.filter((t) => t.status === 'completed').length}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Error Message */}
      {error && (
        <div
          className="rounded-lg bg-danger-50 p-4 text-danger-800"
          role="alert"
        >
          <div className="flex items-center gap-2">
            <svg
              className="h-5 w-5 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            <p className="text-sm">{error}</p>
          </div>
        </div>
      )}

      {/* Task List */}
      <TaskList
        tasks={tasks}
        isLoading={isLoading}
        onToggleComplete={toggleTaskCompletion}
        onEdit={openEditModal}
        onDelete={openDeleteModal}
        togglingTaskId={togglingTaskId}
        filter={filter}
      />

      {/* Create Task Modal */}
      <CreateTaskModal
        isOpen={isCreateModalOpen}
        onClose={closeModals}
        onSubmit={handleCreateTask}
        isLoading={isCreating}
      />

      {/* Edit Task Modal */}
      <EditTaskModal
        isOpen={isEditModalOpen}
        onClose={closeModals}
        task={selectedTask}
        onSubmit={handleEditTask}
        isLoading={isUpdating}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={closeModals}
        task={selectedTask}
        onConfirm={handleDeleteTask}
        isLoading={isDeleting}
      />
    </div>
  );
}
