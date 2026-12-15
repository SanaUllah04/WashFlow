# WashFlow
### Laundry & Dry Cleaning Management Platform

**Simplifying Laundry Operations, One Order at a Time.**

WashFlow is a planned full-stack laundry and dry-cleaning management system, designed to streamline operations from garment intake through cleaning, inspection, billing, and delivery. This repository currently contains the Phase 1 foundation only; customer and business workflows are planned.

## 1. Project Overview

WashFlow is designed for laundry businesses, starting with one branch while leaving room for multi-branch growth.

## 2. Key Features

**Implemented foundation:** Next.js starter UI, ASP.NET Core GraphQL health query, EF Core PostgreSQL context registration, and Apollo Client configuration.

**Planned:** customer and garment records, orders, service workflows, inventory, payments, deliveries, employee roles, reporting, and audit history.

## 3. Technology Stack

- Next.js 16.5.1, React 19.3.1, TypeScript, Tailwind CSS
- ASP.NET Core / C# targeting .NET 10; Hot Chocolate 15.1.11
- EF Core 10.0.1, Npgsql EF Core 10.0.0, PostgreSQL
- Apollo Client 4, GraphQL.js 16
- Planned: xUnit, Playwright, Docker Compose

## 4. System Architecture

```mermaid
flowchart LR
  Browser[Next.js + Apollo Client] -->|GraphQL /graphql| API[ASP.NET Core + Hot Chocolate]
  API --> EF[Entity Framework Core]
  EF --> DB[(PostgreSQL)]
```

## 5. Project Structure

```text
backend/WashFlow.sln
backend/WashFlow.API/       GraphQL endpoint, health query, EF Core setup
frontend/                   Next.js App Router and Apollo client
docs/                       Project documentation
```

## 6. Database Design

The initial context is ready for PostgreSQL but no business entities or migrations have been added yet. Planned relationships include customers with many orders; orders with many garment items; items with selected services and processing tasks; and orders with payments, invoices, and deliveries. Branch identifiers are planned for branch-owned records. Financial values will use decimal types and stored timestamps UTC. Calculated totals will be derived from order items and discounts.

## 7. Getting Started

## 8. Prerequisites

- Node.js 20.9+ and npm
- .NET 10 SDK
- PostgreSQL 16+ (or Docker Engine with Compose)

## 9. Installation and Setup

From the repository root:

```powershell
Copy-Item backend/WashFlow.API/appsettings.example.json backend/WashFlow.API/appsettings.Development.json
Copy-Item frontend/.env.example frontend/.env.local
cd frontend
npm install
```

Set a local PostgreSQL connection string in `backend/WashFlow.API/appsettings.Development.json`. The example credentials are placeholders; create a local database and user before running. Secrets must remain in ignored local configuration or user-secrets.

## 10. Environment Variables

| Name | Purpose | Example |
|---|---|---|
| `NEXT_PUBLIC_GRAPHQL_URL` | Frontend GraphQL endpoint | `http://localhost:5000/graphql` |
| `ConnectionStrings__WashFlow` | Backend PostgreSQL connection (environment override) | `Host=localhost;Database=washflow;Username=washflow;Password=...` |

## 11. Running the Application

Run the backend from `backend/WashFlow.API` with `dotnet run --urls http://localhost:5000`. Run the frontend from `frontend` with `npm run dev`. Open `http://localhost:3000`. PostgreSQL must be running for database-backed operations; no database entities or migrations exist in this foundation yet.

## 12. GraphQL API

Endpoint: `http://localhost:5000/graphql`. Initial query: `{ status }`. The ASP.NET Core health endpoint is `http://localhost:5000/health`.

## 13. Testing

No automated tests have been added in Phase 1. Planned quality coverage includes xUnit unit/integration tests and Playwright browser tests. Run `npm run lint` and `npm run build` in `frontend`; run `dotnet build` from `backend` once .NET 10 SDK is installed.

## 14. Development Roadmap

1. Project foundation (in progress)
2. Authentication and roles
3. Customer management
4. Orders and garment-level services
5. Processing and quality inspection
6. Inventory, billing, delivery, and reporting
7. Automated quality assurance
8. Containerization and deployment

## 15. Future Improvements

Branch-aware operations, notifications, analytics, audit logs, and production deployment automation.

## 16. Contributing

Use focused changes, keep configuration secrets out of source control, and add tests with each business module.

## 17. License

See [LICENSE](LICENSE).
