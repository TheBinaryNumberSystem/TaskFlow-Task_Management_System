import type { DashboardStats } from "./dashboard";
import type { Task } from "./task";
import type { User } from "./user";

export interface AuthResponse {
    success: boolean;
    user: User;
    token: string;
    message?: string;
}

export interface CurrentUserResponse {
    success: boolean;
    user: User;
    message?: string;
}

export interface EmployeeVerificationResponse {
    success: boolean;
    exists: boolean;
    email: string;
    name: string;
    role: "employee";
    message?: string;
}

export interface TaskListResponse {
    success: boolean;
    count: number;
    tasks: Task[];
    message?: string;
}

export interface TaskResponse {
    success: boolean;
    task: Task;
    message?: string;
}

export interface DashboardResponse {
    success: boolean;
    stats: DashboardStats;
    message?: string;
}
