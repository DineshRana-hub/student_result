# Copilot Instructions for AI Coding Agents

## Overview
This monorepo contains three main Next.js projects:
- `admin-panel/`: Admin dashboard for managing schools, students, teachers, and results.
- `school-frontend/`: School-facing frontend for students, teachers, and school staff.
- `school-result/`: Backend API (Next.js app router) for managing data, authentication, and business logic.

## Architecture & Data Flow
- **Frontend apps** (`admin-panel`, `school-frontend`) communicate with the backend (`school-result`) via API routes under `src/app/route.ts` and `[slug]/`.
- **Backend** uses a modular structure: `controllers/`, `dto/`, `models/`, `repositories/`, `services/`, and `middleware/`.
- **Database access** is abstracted in `src/lib/db.ts`.
- **Authentication** uses JWT, with keys in `private.key` and `public.key` (see `src/middleware/auth.ts`).
- **DTOs** in `src/dto/` define request/response shapes for each domain.
- **Business logic** is in `services/` and `controllers/`.

## Developer Workflows
- **Start any app**: `npm run dev` (in the respective directory)
- **API development**: Edit backend routes in `school-result/src/app/route.ts` or `[slug]/`.
- **Frontend development**: Edit pages/components in `src/app/` and `src/components/`.
- **Environment variables**: Use `.env` files in each project root as needed.
- **JWT keys**: Regenerate with `node generate-keys.js` in `school-result/` if needed.

## Project Conventions
- **TypeScript** is used throughout.
- **DTO pattern**: All API input/output types are defined in `src/dto/`.
- **Controllers**: One per domain (e.g., `admin.controller.ts`, `result.controller.ts`).
- **Models**: One per entity (e.g., `Admin.ts`, `School.ts`).
- **Services**: Business logic, called by controllers.
- **Repositories**: (If present) for data access abstraction.
- **Frontend**: Uses modular folders for UI (`components/`), forms, and utilities.
- **Error handling**: Centralized in backend controllers/services.

## Integration Points
- **Email**: See `src/lib/email.ts` in `school-result/` for email logic.
- **Axios**: Used for API calls in frontend (`src/lib/axios.ts`).
- **Middleware**: Auth and other logic in `src/middleware/`.

## Examples
- To add a new API: Create a controller, DTO, and route in `school-result/src/app/`.
- To add a new frontend page: Add a file in `src/app/` of the relevant frontend project.

## References
- See each project's `README.md` for Next.js basics and dev commands.
- Key backend files: `school-result/src/controllers/`, `src/dto/`, `src/models/`, `src/services/`, `src/middleware/`.
- Key frontend files: `src/components/`, `src/app/`, `src/form/`, `src/lib/axios.ts`.

---
For more details, review the folder structure and code comments. Update this file as conventions evolve.