# Agency Portfolio - Fullstack Setup

This project is organized into two main parts:
- **`backend/`**: Node.js + Express + TypeScript + Prisma ORM + PostgreSQL with RentNest-style Layered Architecture.
- **`frontend/`**: Next.js (App Router) + TypeScript + Tailwind CSS + TanStack Query + Zod + Sonner + Axios.

---

## 🏗️ Backend Architecture (RentNest Pattern)

```
backend/
├── prisma/
│   └── schema/
│       ├── schema.prisma        # Datasource & generator configurations
│       ├── enum.prisma          # Role, UserStatus & shared enums
│       └── user.prisma          # User model & auth schema
├── prisma.config.ts             # Prisma multi-schema configuration
├── src/
│   ├── config.ts                # Environment configurations (Port, DB, JWT, Secrets)
│   ├── lib/
│   │   └── prisma.ts            # Prisma client instance
│   ├── middlewares/
│   │   ├── auth.ts              # JWT & Role-based authentication guard (RBAC)
│   │   ├── validateRequest.ts   # Zod request validation middleware
│   │   ├── globalErrorHandler.ts# Global error handler (Zod, Prisma, AppError)
│   │   └── notFound.ts          # 404 Handler
│   ├── utils/
│   │   ├── AppError.ts          # Custom application error class
│   │   ├── catchAsync.ts        # Async wrapper for controllers
│   │   ├── jwt.ts               # JWT creation & verification utilities
│   │   └── sendResponse.ts      # Standard response formatter
│   ├── models/auth/
│   │   ├── auth.interface.ts    # Types & payload interfaces
│   │   ├── auth.validation.ts   # Zod schema definitions
│   │   ├── auth.service.ts      # Database & business logic
│   │   ├── auth.controller.ts   # Request/response controller
│   │   └── auth.route.ts        # Route declarations & middleware bindings
│   ├── app.ts                   # Express app with CORS, CookieParser, and Routes
│   └── server.ts                # Server bootstrapper & DB connection
├── .env.example
├── tsconfig.json
└── package.json
```

### Running Backend:
```bash
cd backend

# 1. Install dependencies (auto-generates Prisma client)
npm install

# 2. Setup Environment Variables
# Copy .env.example to .env and configure your PostgreSQL DATABASE_URL
cp .env.example .env

# 3. Push schema to your local PostgreSQL database
npx prisma db push

# 4. Start development server
npm run dev
```

---

## 💻 Frontend Architecture

```
frontend/
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Root layout wrapped with QueryProvider & Toaster
│   │   ├── page.tsx             # Home landing page
│   │   └── globals.css          # Tailwind CSS styles
│   ├── lib/
│   │   ├── axios.ts             # Configured Axios instance with credentials
│   │   └── utils.ts             # Tailwind class merging utility (cn)
│   └── providers/
│       └── query-provider.tsx   # TanStack React Query provider & devtools
├── tsconfig.json
└── package.json
```

### Running Frontend:
```bash
cd frontend
npm install
npm run dev
```
