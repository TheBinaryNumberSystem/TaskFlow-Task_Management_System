# TaskFlow – Task Management System (TypeScript Edition)

TaskFlow is a modular, microservices-based task management application designed for organizing daily workflows, task tracking, and priority management.

## Architecture

The project is structured into independent services:

- **Auth API (`api/auth-api`)**: Authentication and user management microservice built with Node.js, Express, MongoDB (Mongoose), and JWT.
  - User registration & login
  - Password hashing with bcryptjs
  - JWT token generation & verification
  - Authentication middleware & cookies support
- **Task API (`api/task-api`)**: Task lifecycle and CRUD microservice built with Node.js, Express, and MongoDB.
  - Create, view, update, and delete tasks
  - Task prioritization, statuses, and due dates
  - User authorization checks via JWT
- **Client TypeScript (`client-in-ts`)**: Frontend user interface built with React 19, TypeScript (`.tsx`), Tailwind CSS, and Vite.
  - Complete TypeScript typing for API models, users, tasks, and auth states
  - Reusable TSX component library (Modals, Badges, StatCards, PriorityBreakdown)
  - Protected routes and JWT authentication session management
  - Responsive layout and real-time toast feedback

## Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB Atlas or local MongoDB instance

### Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/TheBinaryNumberSystem/TaskFlow-TypeScript-App.git
   cd TaskFlow-TypeScript-App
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

4. **Setup Client (TypeScript)**:
   ```bash
   cd client-in-ts
   npm install
   cp .env.example .env.local
   # Update .env.local with VITE_AUTH_API_URL and VITE_TASK_API_URL if needed
   npm run dev
   ```
   Runs by default on `http://localhost:5174`.

## Environment Variables

Refer to `.env.example` in each service folder:
- `PORT`: Service port
- `NODE_ENV`: Application environment (`development` / `production`)
- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT signing
- `JWT_EXPIRES_IN`: JWT expiration time
- `CLIENT_URL`: Allowed frontend origin for CORS

## License

ISC
