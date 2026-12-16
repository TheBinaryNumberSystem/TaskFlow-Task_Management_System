# TaskFlow – Task Management System

TaskFlow is a modular, microservices-based task management application designed for organizing daily workflows, task tracking, and priority management.

## Live Deployment

- **Frontend (`client`, JavaScript / React)** — Vercel: https://client-dusky-eight-76.vercel.app
- **Auth API (`api/auth-api`)** — Render: https://taskflow-auth-api.onrender.com
- **Task API (`api/task-api`)** — Render: https://taskflow-task-management-system-kz9a.onrender.com

## Branches

- **`main`**: Production branch serving the live JavaScript React frontend (`client`) and Node.js microservices (`api`).
- **`typescript-app`**: Integrates the TypeScript React frontend (`client-in-ts`, merged from `TaskFlow-TypeScript-App`) alongside the existing `client` and `api` microservices.

## Architecture

The project is structured into independent services and frontends:

- **Auth API (`api/auth-api`)**: Authentication and user management microservice built with Node.js, Express, MongoDB (Mongoose), and JWT.
  - User registration & login
  - Password hashing with bcryptjs
  - JWT token generation & verification
  - Authentication middleware & cookies support
- **Task API (`api/task-api`)**: Task lifecycle and CRUD microservice built with Node.js, Express, and MongoDB.
  - Create, view, update, and delete tasks
  - Task prioritization, statuses, and due dates
  - User authorization checks via JWT
- **Client (`client`)**: Live frontend user interface built with React 19 (JavaScript), Tailwind CSS, and Vite.
- **Client TypeScript (`client-in-ts`)**: TypeScript edition of the frontend built with React 19, TypeScript (`.tsx`), Tailwind CSS, and Vite.
  - Complete TypeScript typing for API models, users, tasks, and auth states
  - Reusable TSX component library (`Modal`, `Badge`, `StatCard`, `PriorityBreakdown`)
  - Protected routes and JWT authentication session management
  - Responsive layout and real-time toast feedback

## Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB Atlas or local MongoDB instance

### Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/TheBinaryNumberSystem/TaskFlow-Task_Management_System.git
   cd TaskFlow-Task_Management_System
   git checkout typescript-app
   ```

2. **Setup Auth Service**:
   ```bash
   cd api/auth-api
   npm install
   cp .env.example .env
   # Update .env with your MongoDB URI and JWT secrets
   npm run dev
   ```
   Runs by default on `http://localhost:5001`.

3. **Setup Task Service**:
   ```bash
   cd api/task-api
   npm install
   cp .env.example .env
   # Update .env with your MongoDB URI and JWT secrets
   npm run dev
   ```
   Runs by default on `http://localhost:5002`.

4. **Setup Client (JavaScript)**:
   ```bash
   cd client
   npm install
   cp .env.example .env
   # Update .env with VITE_AUTH_API_URL and VITE_TASK_API_URL if needed
   npm run dev
   ```
   Runs by default on `http://localhost:5173`.

5. **Setup Client (TypeScript)**:
   ```bash
   cd client-in-ts
   npm install
   cp .env.example .env.local
   # Update .env.local with VITE_AUTH_API_URL and VITE_TASK_API_URL if needed
   npm run dev
   ```
   Runs by default on `http://localhost:5174`.

## Environment Variables

### Backend (`api/auth-api` & `api/task-api`)

Refer to `.env.example` in each service folder:
- `PORT`: Service port (`5001` for `auth-api`, `5002` for `task-api`)
- `NODE_ENV`: Application environment (`development` / `production`)
- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT signing
- `JWT_EXPIRES_IN`: JWT expiration time
- `CLIENT_URL`: Allowed frontend origin for CORS

### Frontend (`client` & `client-in-ts`)

Refer to `.env.example` in `client/` and `client-in-ts/`:
- `VITE_AUTH_API_URL`: Base URL for the Auth API (defaults to `http://localhost:5001/api/auth`)
- `VITE_TASK_API_URL`: Base URL for the Task API (defaults to `http://localhost:5002/api/tasks`)

## License

ISC
