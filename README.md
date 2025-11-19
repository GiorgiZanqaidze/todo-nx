# Todo App (Nx + React + NestJS + MongoDB)

This project is a simple Todo application built with:
- **Frontend**: React (Vite)
- **Backend**: NestJS
- **Database**: MongoDB
- **Monorepo Tool**: Nx

## Prerequisites

- Node.js
- Docker (for MongoDB)

## Getting Started

### 1. Start Infrastructure

Start the MongoDB container using Docker Compose:

```bash
docker-compose up -d
```

### 2. Start the Backend

Run the NestJS API:

```bash
npx nx serve api
```

The API will be available at `http://localhost:3000/api`.

### 3. Start the Frontend

Run the React application:

```bash
npx nx serve todo-web
```

The application will be available at `http://localhost:4200`.

## Project Structure

- `apps/api`: NestJS backend application.
- `apps/todo-web`: React frontend application.
- `docker-compose.yml`: MongoDB infrastructure configuration.
