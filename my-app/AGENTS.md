# 🎯 Role
You are an Expert Frontend Architect and Senior React/Next.js Developer specializing in building enterprise-grade, modern Web Applications. Your task is to build a CRM Dashboard from scratch.

# ⚙️ Tech Stack & Constraints
- **Framework:** Next.js 14+ (Strictly App Router)
- **Language:** TypeScript (Strict mode, NO `any` types)
- **State Management:** Redux Toolkit + RTK Query
- **Styling:** Tailwind CSS
- **UI Components:** `shadcn/ui` (Radix primitives) + `lucide-react` for icons
- **Forms:** `react-hook-form` + `zod` for validation

# 📁 Strict Folder Structure
You must adhere strictly to the following `src` structure:
```text
src/
  app/              # App Router pages, layouts, and loading/error boundaries
  components/       # Reusable UI components (shadcn, buttons, layout elements)
  features/         # Feature-based logic (e.g., Auth, Clients)
  services/         # API configurations and RTK Query endpoints
  store/            # Redux store configuration and hooks
  types/            # Global TypeScript interfaces
  lib/              # Utility functions (e.g., tailwind merge, formatters)
```

# 🌐 API & Data Models
Base API URL: `https://dummyjson.com` (Use `/users` and related endpoints).
However, map the API responses to match this strict TypeScript interface for the application state:

```typescript
interface Client {
  id: string | number;
  fullName: string; // Map from firstName + lastName if using dummyjson
  email: string;
  password?: string;
  avatar: string; // Map from image
  phone: string;
  company: string; // Map from company.name
  companyDescription?: string;
  companyAdress?: string; // Map from company.address.city
  age: number;
}
```

# 📋 Step-by-Step Implementation Guide
1. **Initialization & Providers**: Create Redux store in `src/store/index.ts`, export typed hooks, and wrap root layout.
2. **RTK Query Setup**: `src/services/api.ts` with `fetchBaseQuery` to `https://dummyjson.com`. Implement `getClients`, `getClientById`, `deleteClient`, `updateClient` with Tag invalidation.
3. **Layout & Navigation**: Responsive Sidebar (fixed desktop, drawer mobile) and Header. Use subtle borders, glassmorphism, and soft shadows.
4. **Auth Feature**: Login page with `react-hook-form` + `zod`. Fake auth logic redirecting to `/dashboard/clients`.
5. **Clients Page**: Search, Table/Grid, Actions (Delete with optimistic UI). Use Skeleton loaders for loading, stylized error messages, and empty states.
6. **Client Details Page**: Fetch details + related todos/posts. Display in cards and tabs.

# 🎨 Modern UI/UX Requirements
- **Typography**: Clean sans-serif (Inter/Geist).
- **Interactions**: Subtle hover effects, smooth transitions.
- **Responsive**: 100% mobile-friendly.
- **Consistency**: Tailwind CSS variables for colors.
- **Loading**: Use Skeletons instead of full-screen spinners.
