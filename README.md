
# Learning NestJS API

This project is a simple RESTful API built with [NestJS](https://nestjs.com/) and TypeScript, using PostgreSQL as the database via Prisma ORM. It demonstrates user authentication, registration, and basic user management.

## Features

- User registration and login with JWT authentication
- Role-based access control (USER/ADMIN)
- Secure password hashing with bcrypt
- User CRUD operations (create, get all, get by email)
- Prisma ORM integration with PostgreSQL
- Modular NestJS structure

## Project Structure

```
src/
  app.module.ts         # Main application module
  main.ts               # Entry point
  auth/                 # Authentication (register, login, JWT, roles)
  users/                # User management (CRUD)
  prisma/               # Prisma service integration
prisma/
  schema.prisma         # Prisma schema (User model)
```

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm or bun
- PostgreSQL database

### Installation

Clone the repository and install dependencies:

```bash
git clone <repo-url>
cd learning-nest
npm install
# or
bun install
```

Set up your database connection in `.env`:

```
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
```

Generate Prisma client:

```bash
npm run prisma:generate
# or
npx prisma generate
```

Run database migrations:

```bash
npx prisma migrate dev
```

### Running the App

```bash
# development
npm run start
# watch mode
npm run start:dev
# production
npm run start:prod
```

### Testing

```bash
# unit tests
npm run test
# e2e tests
npm run test:e2e
# test coverage
npm run test:cov
```

## API Endpoints

### Auth

- `POST /auth/register` — Register a new user
- `POST /auth/login` — Login and receive JWT
- `GET /auth/me` — Get current user profile (requires JWT, role: USER)

### Users

- `POST /users/create` — Create a user (admin or open registration)
- `GET /users/get-all` — Get all users
- `GET /users/get-by-email?email=...` — Get user by email

## User Model (Prisma)

```
model User {
  id        String   @id @default(uuid())
  name      String
  email     String   @unique
  password  String
  role      String   @default("USER")
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

## Security

- Passwords are hashed with bcrypt before storage.
- JWT is used for authentication and protected routes.
- Role-based guards restrict access to certain endpoints.

## License

This project is for learning purposes. See [LICENSE](LICENSE) for more info.
