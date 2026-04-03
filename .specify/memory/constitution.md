<!--
Sync Impact Report
==================
Version change: 0.0.0 → 1.0.0 (initial constitution)
Modified principles: N/A (initial creation)
Added sections:
  - I. Independent Specifications
  - II. Separation of Concerns
  - III. Service Communication
  - IV. Layered Backend Structure
  - V. User Ownership Enforcement
  - VI. Structured Error Handling
  - Technology Stack (Backend, Frontend, Authentication)
  - API Design Standards
  - Governance
Removed sections: N/A (initial creation)
Templates requiring updates:
  - .specify/templates/plan-template.md ⚠ pending review
  - .specify/templates/spec-template.md ⚠ pending review
  - .specify/templates/tasks-template.md ⚠ pending review
  - .specify/templates/commands/*.md ⚠ pending review
Follow-up TODOs: None
-->

# Hack II Constitution

## Core Principles

### I. Independent Specifications
The system is divided into three independent specifications: (1) Backend Core API, (2) Authentication & Security Layer, (3) Frontend Application. Each specification must be independently runnable and testable before integration.

### II. Separation of Concerns
Strict separation of concerns must be enforced: Backend owns business logic and persistence. Authentication layer owns identity and token lifecycle. Frontend owns UI and API consumption.

### III. Service Communication
Services communicate strictly via REST APIs. No cross-service database access is permitted. No direct authentication service calls from backend are allowed.

### IV. Layered Backend Structure
Clear layered backend structure must be maintained: Routes → Services → Repositories → Database. No ORM queries inside route handlers. No business logic inside repositories.

### V. User Ownership Enforcement
All task operations must enforce user ownership at the service layer. Every database query must be filtered by the authenticated user ID to prevent unauthorized data access.

### VI. Structured Error Handling
Async operations must follow structured error handling. No unhandled exceptions across API boundaries. Standardized error responses only.

## Technology Stack

### Backend
- Python 3.12
- FastAPI for all API surfaces
- SQLModel as ORM
- Neon Serverless PostgreSQL database
- Alembic for migrations
- No raw SQL except inside migration files

### Frontend
- Next.js 16+ (App Router)
- TypeScript with strict mode enabled
- Centralized API client layer for all backend communication

### Authentication
- Better Auth (JWT mode enabled)
- Stateless JWT verification in backend
- Shared secret via environment variable `BETTER_AUTH_SECRET`
- Token expiration required (maximum 7 days)
- No session-based or cookie-based backend validation

## API Design Standards

All endpoints must be RESTful and version-ready. All endpoints require a valid JWT token. Missing or invalid token returns `401 Unauthorized`. User ID mismatch between token and URL returns `403 Forbidden`. All database queries must be filtered by authenticated user ID.

## Governance

This constitution supersedes all other development practices within the project. Amendments require:
- Documentation of the proposed change
- Approval via consensus or designated authority
- Migration plan for existing code if applicable
- Version bump following semantic versioning

Compliance review is mandatory for all pull requests. Reviewers must verify adherence to principles before approval.

**Version**: 1.0.0 | **Ratified**: 2026-03-01 | **Last Amended**: 2026-03-01
