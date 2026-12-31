# WashFlow
### Laundry & Dry Cleaning Management Platform

**Simplifying Laundry Operations, One Order at a Time.**

WashFlow is a planned full-stack laundry and dry-cleaning management system, designed to streamline operations from garment intake through cleaning, inspection, billing, and delivery. The first workflow supports order intake and retrieval.

## 1. Project Overview

WashFlow is designed for laundry businesses, starting with one branch while leaving room for multi-branch growth.

## 2. Key Features

**Implemented foundation:** Next.js order form and recent orders, ASP.NET Core GraphQL health query, EF Core PostgreSQL context registration, and Apollo Client configuration.

**Planned:** customer and garment records, service workflows, inventory, payments, deliveries, employee roles, reporting, and audit history.

## 3. Technology Stack

- Next.js 16.5.1, React 19.3.1, TypeScript, Tailwind CSS
- ASP.NET Core / C# targeting .NET 10; Hot Chocolate 15.1.23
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

The CreateOrders migration stores a UUID, customer name, service, positive item count and UTC creation timestamp per order. Planned relationships include customers with many orders; orders with many garment items; items with selected services and processing tasks; and orders with payments, invoices, and deliveries. Branch identifiers are planned for branch-owned records. Financial values will use decimal types and stored timestamps UTC. Calculated totals will be derived from order items and discounts.

## 7. Shared development setup

Each developer runs a local UI and API. Both APIs use the same PostgreSQL branch and database. Use fictional data only and keep the API on localhost until authentication and authorization are implemented.

1. Install Node.js 20.9+ and the .NET 10 SDK including ASP.NET Core 10 on both machines.
2. Share this code through Git, including the migrations and dotnet-tools.json.
3. Create a Neon development project and choose one shared branch and database.
4. Use the direct host and database owner credentials for migrations only.
5. From the repository root on each machine, run `dotnet tool restore` and `dotnet restore backend/WashFlow.sln`.
6. In the migration terminal set the connection variable shown below using the owner credentials.
7. Have one developer run `dotnet ef database update --project backend/WashFlow.API` once per new migration.
8. Create two separate login roles without elevated privileges and grant both access with the SQL below using the database owner.
9. Each developer sets the same connection variable in their own API terminal with their respective login and the same host and database.
10. Each developer runs `dotnet run --project backend/WashFlow.API --urls http://localhost:5000` in that terminal.
11. In a second terminal run `cd frontend`, then `npm.cmd ci`, then `npm.cmd run dev`.
12. Open http://localhost:3000, create a fictional order on one machine and click Refresh on the other to compare IDs.
13. For future schema changes commit the EF migration and snapshot together and coordinate one database update before using the new code.

### PowerShell connection example

Replace the placeholders. Supply the password at the prompt. Keep credentials out of Git, chat and frontend variables. Close the migration terminal after the update.

```powershell
$credential = Get-Credential -UserName 'YOUR_ROLE' -Message 'PostgreSQL login'
$env:ConnectionStrings__WashFlow = "Host=YOUR_DIRECT_HOST;Port=5432;Database=YOUR_DATABASE;Username=$($credential.UserName);SSL Mode=VerifyFull"
$env:PGPASSWORD = $credential.GetNetworkCredential().Password
```

### Database grants

Replace the database and role identifiers. Use existing non-owner login roles with individual passwords.

```sql
GRANT CONNECT ON DATABASE washflow TO developer_a, developer_b;
GRANT USAGE ON SCHEMA public TO developer_a, developer_b;
GRANT SELECT, INSERT ON TABLE public."Orders" TO developer_a, developer_b;
```

## 8. GraphQL and verification

The UI defaults to http://localhost:5000/graphql. Override with `NEXT_PUBLIC_GRAPHQL_URL` if needed. Health checks at /health and GraphQL `{ status }` do not verify database access.

```graphql
mutation Intake {
  createOrder(input: { customerName: "Test Customer", service: "Wash and fold", itemCount: 3 }) {
    id createdAtUtc
  }
}

query Recent {
  recentOrders { id customerName service itemCount createdAtUtc }
}

query Lookup($id: UUID!) {
  order(id: $id) { id customerName service itemCount createdAtUtc }
}
```

Run `.\backend\Test-Orders.ps1` from the root against a running development API. It checks invalid input, creates one persistent test order and verifies both reads. To check two local APIs, pass `-Writer http://localhost:5000/graphql -Reader http://localhost:5001/graphql` with both APIs configured for the same database.
## 9. Development Roadmap

1. Project foundation (in progress)
2. Authentication and roles
3. Customer management
4. Extended orders and garment-level services
5. Processing and quality inspection
6. Inventory, billing, delivery, and reporting
7. Automated quality assurance
8. Containerization and deployment

## 10. Future Improvements

Branch-aware operations, notifications, analytics, audit logs, and production deployment automation.

## 11. Contributing

Use focused changes, keep configuration secrets out of source control, and add tests with each business module.

## 12. License

See [LICENSE](LICENSE).
