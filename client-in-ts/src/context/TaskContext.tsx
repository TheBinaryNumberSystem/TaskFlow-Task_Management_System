import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import taskApi, {
  type CreateTaskPayload,
  type UpdateTaskPayload,
} from '../api/taskApi';
import type { Task, TaskFilters } from '../types/task';
import type { DashboardStats } from '../types/dashboard';
import toast from 'react-hot-toast';

export interface TaskContextType {
  tasks: Task[];
  dashboardStats: DashboardStats;
  filters: TaskFilters;
  loadingTasks: boolean;
  loadingStats: boolean;
  fetchTasks: (customFilters?: Partial<TaskFilters> | null) => Promise<void>;
  fetchDashboardStats: () => Promise<void>;
  createTask: (taskData: CreateTaskPayload) => Promise<Task>;
  updateTask: (taskId: string, updateData: UpdateTaskPayload) => Promise<Task>;
  deleteTask: (taskId: string) => Promise<void>;
  updateFilters: (newFilters: Partial<TaskFilters>) => void;
  resetFilters: () => void;
}

const DEFAULT_FILTERS: TaskFilters = {
  search: '',
  status: '',
  priority: '',
  sortBy: 'createdAt',
  order: 'desc',
};

const DEFAULT_STATS: DashboardStats = {
  totalTasks: 0,
  pending: 0,
  inProgress: 0,
  completed: 0,
  highPriority: 0,
  mediumPriority: 0,
  lowPriority: 0,
};

const TaskContext = createContext<TaskContextType | null>(null);

export const TaskProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [dashboardStats, setDashboardStats] = useState<DashboardStats>(DEFAULT_STATS);
  const [filters, setFilters] = useState<TaskFilters>(DEFAULT_FILTERS);
  const [loadingTasks, setLoadingTasks] = useState<boolean>(false);
  const [loadingStats, setLoadingStats] = useState<boolean>(false);

  // Fetch tasks with current or overridden filters
  const fetchTasks = useCallback(
    async (customFilters: Partial<TaskFilters> | null = null): Promise<void> => {
      setLoadingTasks(true);
      try {
        const activeFilters = { ...filters, ...(customFilters || {}) };
        // Clean empty string query params
        const cleanedParams: Partial<TaskFilters> = {};
        for (const [key, value] of Object.entries(activeFilters)) {
          if (key !== 'onlyMyTasks' && value !== '' && value !== undefined) {
            (cleanedParams as Record<string, unknown>)[key] = value;
          }
        }

        const response = await taskApi.getTasks(cleanedParams);
        if (response?.tasks) {
          setTasks(response.tasks);
        }
      } catch (err: unknown) {
        console.error('Fetch tasks error:', err);
        const error = err as {
          response?: { data?: { message?: string } };
          message?: string;
        };
        toast.error(
          error.response?.data?.message || error.message || 'Failed to fetch tasks'
        );
      } finally {
        setLoadingTasks(false);
      }
    },
    [filters]
  );

  // Fetch dashboard overview metrics
  const fetchDashboardStats = useCallback(async (): Promise<void> => {
    setLoadingStats(true);
    try {
      const response = await taskApi.getDashboardStats();
      if (response?.stats) {
        setDashboardStats(response.stats);
      }
    } catch (err: unknown) {
      console.error('Dashboard stats error:', err);
      const error = err as {
        response?: { data?: { message?: string } };
        message?: string;
      };
      toast.error(
        error.response?.data?.message ||
          error.message ||
          'Failed to load dashboard statistics'
      );
    } finally {
      setLoadingStats(false);
    }
  }, []);

  // Create a new task
  const createTask = async (taskData: CreateTaskPayload): Promise<Task> => {
    try {
      const response = await taskApi.createTask(taskData);
      if (response?.task) {
        setTasks((prev) => [response.task, ...prev]);
        toast.success('Task created successfully!');
        void fetchDashboardStats();
        return response.task;
      }
      throw new Error('Task creation did not return a task');
    } catch (err: unknown) {
      console.error('Create task error details:', err);
      const error = err as {
        response?: { data?: { message?: string } };
        message?: string;
      };
      const msg =
        error.response?.data?.message || error.message || 'Could not create task';
      toast.error(msg);
      throw err;
    }
  };

  // Update existing task
  const updateTask = async (
    taskId: string,
    updateData: UpdateTaskPayload
  ): Promise<Task> => {
    try {
      const response = await taskApi.updateTask(taskId, updateData);
      if (response?.task) {
        setTasks((prev) =>
          prev.map((t) => (t._id === taskId ? response.task : t))
        );
        toast.success('Task updated successfully!');
        void fetchDashboardStats();
        return response.task;
      }
      throw new Error('Task update did not return updated task');
    } catch (err: unknown) {
      console.error('Update task error details:', err);
      const error = err as {
        response?: { data?: { message?: string } };
        message?: string;
      };
      const msg =
        error.response?.data?.message || error.message || 'Could not update task';
      toast.error(msg);
      throw err;
    }
  };

  // Delete task
  const deleteTask = async (taskId: string): Promise<void> => {
    try {
      await taskApi.deleteTask(taskId);
      setTasks((prev) => prev.filter((t) => t._id !== taskId));
      toast.success('Task deleted successfully!');
      void fetchDashboardStats();
    } catch (err: unknown) {
      console.error('Delete task error details:', err);
      const error = err as {
        response?: { data?: { message?: string } };
        message?: string;
      };
      const msg =
        error.response?.data?.message || error.message || 'Could not delete task';
      toast.error(msg);
      throw err;
    }
  };

  const updateFilters = useCallback((newFilters: Partial<TaskFilters>): void => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  const resetFilters = useCallback((): void => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const value: TaskContextType = {
    tasks,
    dashboardStats,
    filters,
    loadingTasks,
    loadingStats,
    fetchTasks,
    fetchDashboardStats,
    createTask,
    updateTask,
    deleteTask,
    updateFilters,
    resetFilters,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

export const useTasks = (): TaskContextType => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};

export default TaskContext;
