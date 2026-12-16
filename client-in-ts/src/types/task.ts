export type TaskStatus = "Pending" | "In Progress" | "Completed";

export type TaskPriority = "Low" | "Medium" | "High";

export interface Task {
    _id: string;
    title: string;
    description?: string;
    priority: TaskPriority;
    status: TaskStatus;
    dueDate?: string; // ISO date string
    assignedTo: string;
    createdBy: string;
    createdAt: string; // ISO date string
    updatedAt: string; // ISO date string
}

export interface TaskFilters {
    search?: string;
    status?: string;
    priority?: string;
    sortBy?: string;
    order?: "asc" | "desc" | string;
    onlyMyTasks?: boolean;
}
