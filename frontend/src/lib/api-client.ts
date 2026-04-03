/**
 * API Client (Spec 1 - Task API)
 * 
 * This client handles all HTTP requests to the backend Task API.
 * It provides a clean interface for CRUD operations on tasks.
 * 
 * NOTE: This is a placeholder implementation. The actual API client
 * will connect to the Spec 1 (Backend Task API) implementation.
 */

import type {
  Task,
  TaskData,
  TaskUpdateData,
  ApiResponse,
  PaginatedResponse,
} from '@/types/task';
import { getSessionSync } from './auth-client';

/**
 * API configuration
 */
const API_CONFIG = {
  baseURL: process.env.API_BASE_URL || 'http://localhost:8000',
  timeout: 10000, // 10 seconds
};

/**
 * Custom error class for API errors
 */
export class ApiError extends Error {
  status: number;
  code: string;
  
  constructor(message: string, status: number, code: string = 'API_ERROR') {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

/**
 * Get auth token from session
 */
function getAuthToken(): string | null {
  const session = getSessionSync();
  if (!session) return null;
  
  // In a real implementation, this would be a proper JWT token
  // For now, we use the user ID as a placeholder
  return session.user.id;
}

/**
 * Build headers for API requests
 */
function buildHeaders(includeAuth: boolean = true): HeadersInit {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };
  
  if (includeAuth) {
    const token = getAuthToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }
  
  return headers;
}

/**
 * Handle API response with error checking
 */
async function handleResponse<T>(response: Response): Promise<ApiResponse<T>> {
  const contentType = response.headers.get('content-type');
  
  // Handle non-JSON responses
  if (!contentType || !contentType.includes('application/json')) {
    if (!response.ok) {
      throw new ApiError(
        'Server returned non-JSON response',
        response.status,
        'INVALID_RESPONSE'
      );
    }
    return { success: true };
  }
  
  const data = await response.json();
  
  if (!response.ok) {
    throw new ApiError(
      data.error || data.message || 'Request failed',
      response.status,
      data.code || 'API_ERROR'
    );
  }
  
  return {
    success: true,
    data: data.data || data,
    message: data.message,
  };
}

/**
 * Make an HTTP request with timeout handling
 */
async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.timeout);
  
  try {
    const url = `${API_CONFIG.baseURL}${endpoint}`;
    const headers = buildHeaders(options.method !== 'GET');
    
    const response = await fetch(url, {
      ...options,
      headers: { ...headers, ...options.headers },
      signal: controller.signal,
    });
    
    clearTimeout(timeoutId);
    return await handleResponse<T>(response);
  } catch (error) {
    clearTimeout(timeoutId);
    
    if (error instanceof ApiError) {
      throw error;
    }
    
    if (error instanceof Error && error.name === 'AbortError') {
      throw new ApiError('Request timed out', 408, 'TIMEOUT');
    }
    
    // Network error
    throw new ApiError(
      'Network error. Please check your connection.',
      0,
      'NETWORK_ERROR'
    );
  }
}

// ==================== Task API Methods ====================

/**
 * Get all tasks for the current user
 */
export async function getTasks(params?: {
  page?: number;
  limit?: number;
  status?: string;
  priority?: string;
}): Promise<ApiResponse<PaginatedResponse<Task>>> {
  try {
    const searchParams = new URLSearchParams();
    
    if (params?.page) searchParams.set('page', params.page.toString());
    if (params?.limit) searchParams.set('limit', params.limit.toString());
    if (params?.status) searchParams.set('status', params.status);
    if (params?.priority) searchParams.set('priority', params.priority);
    
    const queryString = searchParams.toString();
    const endpoint = `/api/tasks${queryString ? `?${queryString}` : ''}`;
    
    // Placeholder: Simulated response for development
    // Remove this and uncomment the actual request when Spec 1 is ready
    await new Promise((resolve) => setTimeout(resolve, 300));
    
    const mockTasks: PaginatedResponse<Task> = {
      data: [],
      pagination: {
        page: params?.page || 1,
        limit: params?.limit || 10,
        total: 0,
        totalPages: 0,
      },
    };
    
    return { success: true, data: mockTasks };
    
    // Actual implementation:
    // return await request<PaginatedResponse<Task>>(endpoint);
  } catch (error) {
    if (error instanceof ApiError) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Failed to fetch tasks' };
  }
}

/**
 * Get a single task by ID
 */
export async function getTaskById(id: string): Promise<ApiResponse<Task>> {
  try {
    // Placeholder: Simulated response for development
    await new Promise((resolve) => setTimeout(resolve, 200));
    
    return {
      success: false,
      error: 'Task not found',
    };
    
    // Actual implementation:
    // return await request<Task>(`/api/tasks/${id}`);
  } catch (error) {
    if (error instanceof ApiError) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Failed to fetch task' };
  }
}

/**
 * Create a new task
 */
export async function createTask(data: TaskData): Promise<ApiResponse<Task>> {
  try {
    // Placeholder: Simulated response for development
    await new Promise((resolve) => setTimeout(resolve, 300));
    
    const mockTask: Task = {
      id: 'task_' + Date.now(),
      title: data.title,
      description: data.description || null,
      status: data.status || 'pending',
      priority: data.priority || 'medium',
      dueDate: data.dueDate || null,
      userId: getSessionSync()?.user.id || 'unknown',
      createdAt: new Date(),
      updatedAt: new Date(),
      completedAt: null,
    };
    
    return { success: true, data: mockTask, message: 'Task created successfully' };
    
    // Actual implementation:
    // return await request<Task>('/api/tasks', {
    //   method: 'POST',
    //   body: JSON.stringify(data),
    // });
  } catch (error) {
    if (error instanceof ApiError) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Failed to create task' };
  }
}

/**
 * Update an existing task
 */
export async function updateTask(
  id: string,
  data: TaskUpdateData
): Promise<ApiResponse<Task>> {
  try {
    // Placeholder: Simulated response for development
    await new Promise((resolve) => setTimeout(resolve, 300));
    
    return {
      success: false,
      error: 'Task not found',
    };
    
    // Actual implementation:
    // return await request<Task>(`/api/tasks/${id}`, {
    //   method: 'PATCH',
    //   body: JSON.stringify(data),
    // });
  } catch (error) {
    if (error instanceof ApiError) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Failed to update task' };
  }
}

/**
 * Delete a task
 */
export async function deleteTask(id: string): Promise<ApiResponse<void>> {
  try {
    // Placeholder: Simulated response for development
    await new Promise((resolve) => setTimeout(resolve, 300));
    
    return {
      success: false,
      error: 'Task not found',
    };
    
    // Actual implementation:
    // return await request<void>(`/api/tasks/${id}`, {
    //   method: 'DELETE',
    // });
  } catch (error) {
    if (error instanceof ApiError) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Failed to delete task' };
  }
}

/**
 * Toggle task completion status
 */
export async function toggleTaskCompletion(
  id: string,
  completed: boolean
): Promise<ApiResponse<Task>> {
  try {
    // Placeholder: Simulated response for development
    await new Promise((resolve) => setTimeout(resolve, 200));
    
    return {
      success: false,
      error: 'Task not found',
    };
    
    // Actual implementation:
    // return await request<Task>(`/api/tasks/${id}/toggle`, {
    //   method: 'POST',
    //   body: JSON.stringify({ completed }),
    // });
  } catch (error) {
    if (error instanceof ApiError) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Failed to toggle task completion' };
  }
}

// Note: ApiError is already exported at the top of the file
