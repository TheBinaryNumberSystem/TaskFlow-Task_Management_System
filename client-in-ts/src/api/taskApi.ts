import axiosClient from './axiosClient';
import type {
  DashboardResponse,
  TaskListResponse,
  TaskResponse,
} from '../types/api';
import type { Task, TaskFilters } from '../types/task';

export type CreateTaskPayload = Pick<Task, 'title'> &
  Partial<Pick<Task, 'description' | 'priority' | 'status' | 'dueDate' | 'assignedTo'>>;

export type UpdateTaskPayload = Partial<
  Pick<Task, 'title' | 'description' | 'priority' | 'status' | 'dueDate' | 'assignedTo'>
>;

let rawTaskUrl =
  (import.meta.env.VITE_TASK_API_URL as string | undefined) ||
  'http://localhost:5002/api/tasks';
rawTaskUrl = rawTaskUrl.trim().replace(/\/+$/, '');
if (!rawTaskUrl.endsWith('/api/tasks') && !rawTaskUrl.endsWith('/tasks')) {
  rawTaskUrl = `${rawTaskUrl}/api/tasks`;
}
const TASK_URL = rawTaskUrl;

export const taskApi = {
  // Get all tasks with query filter, search, sort
  getTasks: async (params: Partial<TaskFilters> = {}): Promise<TaskListResponse> => {
    const response = await axiosClient.get<TaskListResponse>(TASK_URL, {
      params,
    });
    return response.data;
  },

  // Get aggregated dashboard statistics
  getDashboardStats: async (): Promise<DashboardResponse> => {
    const response = await axiosClient.get<DashboardResponse>(
      `${TASK_URL}/dashboard`
    );
    return response.data;
  },

  // Get single task by ID
  getTaskById: async (taskId: string): Promise<TaskResponse> => {
    const response = await axiosClient.get<TaskResponse>(
      `${TASK_URL}/${encodeURIComponent(taskId)}`
    );
    return response.data;
  },

  // Create new task
  createTask: async (taskData: CreateTaskPayload): Promise<TaskResponse> => {
    const response = await axiosClient.post<TaskResponse>(TASK_URL, taskData);
    return response.data;
  },

  // Update existing task
  updateTask: async (
    taskId: string,
    updateData: UpdateTaskPayload
  ): Promise<TaskResponse> => {
    const response = await axiosClient.put<TaskResponse>(
      `${TASK_URL}/${encodeURIComponent(taskId)}`,
      updateData
    );
    return response.data;
  },

  // Delete task
  deleteTask: async (
    taskId: string
  ): Promise<{ success: boolean; message: string }> => {
    const response = await axiosClient.delete<{
      success: boolean;
      message: string;
    }>(`${TASK_URL}/${encodeURIComponent(taskId)}`);
    return response.data;
  },
};

export default taskApi;
