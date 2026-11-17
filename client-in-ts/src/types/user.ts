export type UserRole = "manager" | "employee";

export interface User {
    _id: string;
    name: string;
    email: string;
    role: UserRole;
}