# Admin Dashboard - Employee Management System

A modern React Admin Dashboard for Employee Management built with Feature-Sliced Design (FSD) architecture and TanStack ecosystem.

## 📋 Quick Start

### Prerequisites

- Node.js 18+ or higher
- npm or yarn package manager
- PostgreSQL database (for production)
- Git

### Installation

1. **Clone the repository** (if applicable):
```bash
git clone <repository-url>
cd admindashboard
```

2. **Install dependencies**:
```bash
npm install
```

3. **Environment Setup**:
Create a `.env` file in the root directory with the following variables:
```env
# API Configuration
VITE_API_BASE_URL=http://localhost:3000/api

# Database (if using local PostgreSQL)
DATABASE_URL=postgresql://user:password@localhost:5432/admindashboard

# JWT Secret (for authentication)
JWT_SECRET=your_secret_key_here
```

4. **Database Setup** (optional, for production):
```bash
# Generate migrations
npm run db:generate

# Push schema to database
npm run db:push

# View database studio (optional)
npm run db:studio
```

## 🚀 Running the Application

### Development Mode
```bash
npm run dev
```
The application will be available at `http://localhost:3000`

### Production Build
```bash
npm run build
npm run preview
```

### Lint & Format Code
```bash
# Check code quality
npm run lint

# Format code
npm run format

# Fix issues automatically
npm run check
```

## 🛠 Tech Stack

- **React 19**: UI framework
- **TanStack Router**: File-based routing with type safety
- **TanStack Query**: Server state management and data fetching
- **TanStack Table**: Advanced data table component
- **shadcn/ui**: Reusable UI components
- **Tailwind CSS**: Utility-first CSS framework
- **TypeScript**: Type-safe development
- **Zod**: Schema validation
- **react-hook-form**: Efficient form management
- **Axios**: HTTP client for API communication
- **Drizzle ORM**: Database ORM

## ✨ Features

- **Employee Management**: Full CRUD operations for employees
- **Authentication**: JWT-based admin login/registration
- **Advanced Table**: Sorting, pagination, and filtering with TanStack Table
- **Status Management**: Toggle employee status with optimistic updates
- **Protected Routes**: JWT token validation for authenticated access
- **Responsive UI**: Built with Tailwind CSS and shadcn/ui components
- **Real-time Updates**: TanStack Query for efficient data fetching and caching
- **Form Validation**: Zod schemas with react-hook-form integration

## 📁 Project Structure

The project follows **Feature-Sliced Design (FSD)** principles:

```
src/
├── app/                          # Application layer
│   └── queryClient.ts            # TanStack Query configuration
│
├── entities/                     # Core business entities
│   ├── employee/                 # Employee entity
│   │   ├── api/
│   │   │   ├── hooks.ts         # useEmployees, useCreateEmployee, etc.
│   │   │   └── index.ts
│   │   ├── model/               # Business logic
│   │   ├── types/
│   │   │   └── index.ts         # Employee, CreateEmployeeInput, etc.
│   │   └── index.ts
│   │
│   └── auth/                     # Authentication entity
│       ├── api/
│       │   ├── hooks.ts         # useLogin, useRegister, useLogout
│       │   └── index.ts
│       ├── model/               # Auth logic
│       ├── types/
│       │   └── index.ts         # Admin, LoginInput, AuthResponse
│       └── index.ts
│
├── features/                     # Feature-level slices
│   ├── auth/
│   │   └── ui/
│   │       ├── LoginForm.tsx
│   │       ├── RegisterForm.tsx
│   │       └── index.ts
│   │
│   └── employeeManagement/
│       └── ui/
│           ├── EmployeeForm.tsx
│           ├── EmployeeTable.tsx
│           ├── EmployeeDetail.tsx
│           └── index.ts
│
├── widgets/                      # Reusable layout components
│   ├── Header.tsx               # Application header with logout
│   ├── Sidebar.tsx              # Navigation sidebar
│   ├── MainLayout.tsx           # Main layout wrapper
│   └── index.ts
│
├── shared/                       # Shared utilities and components
│   ├── api/
│   │   └── client.ts           # Axios HTTP client with auth interceptor
│   ├── lib/
│   │   └── utils.ts            # Helper functions (cn, storage, status)
│   └── ui/                      # Reusable UI components
│       ├── button/
│       ├── input/
│       ├── badge/
│       ├── table/
│       ├── dialog/
│       ├── form/
│       ├── toast/
│       └── index.ts
│
└── routes/                       # TanStack Router file-based routes
    ├── __root.tsx               # Root layout with providers
    ├── index.tsx                # Home redirect
    ├── login.tsx                # Login page
    ├── register.tsx             # Registration page
    └── employees/
        ├── index.tsx            # Employee list with filters
        ├── create.tsx           # Create employee
        ├── $id.tsx              # Employee detail
        └── $id/
            └── edit.tsx         # Edit employee
```

### Architecture Layers

#### 1. **Entities Layer** (`src/entities/`)
Contains core business logic, types, and API hooks.

**Employee Entity Example:**
```typescript
// types/index.ts - Define data structures
export const EmployeeSchema = z.object({
  id: z.number(),
  full_name: z.string(),
  email: z.string().email(),
  department: z.string(),
  role: z.string(),
  status: z.enum(['active', 'inactive']),
});

// api/hooks.ts - Data fetching and mutations
export const useEmployees = (filters?: {department?: string; status?: string}) => {
  return useQuery({
    queryKey: ['employees', filters],
    queryFn: async () => apiClient.get<Employee[]>('/employees'),
  });
};
```

#### 2. **Features Layer** (`src/features/`)
Contains feature-specific UI components and business flows.

**Employee Management Feature:**
- `EmployeeForm.tsx`: Handles create/update forms
- `EmployeeTable.tsx`: Displays employees with sorting, pagination, filtering
- `EmployeeDetail.tsx`: Shows single employee details

#### 3. **Widgets Layer** (`src/widgets/`)
Reusable, composable layout components used across the application.

- `Header.tsx`: Top navigation with logout
- `Sidebar.tsx`: Navigation menu
- `MainLayout.tsx`: Main layout wrapper

#### 4. **Shared Layer** (`src/shared/`)
Common utilities, UI components, and services.

- **UI Components**: Button, Input, Table, Badge, Dialog, Form, Toast
- **API Client**: Axios wrapper with JWT authentication
- **Utilities**: Helper functions for storage, status colors, etc.

#### 5. **App Layer** (`src/app/`)
Application-level configuration and setup.

- `queryClient.ts`: TanStack Query client configuration

#### 6. **Routes Layer** (`src/routes/`)
File-based routing with TanStack Router.

## 🔧 Setup & Installation

### Prerequisites
- Node.js 18+
- npm or yarn
- PostgREST backend running

### Installation Steps

```bash
# Clone the repository
git clone <repo-url>
cd admindashboard

# Install dependencies
npm install

# Create .env file
touch .env.local

# Add environment variables
VITE_API_BASE_URL=http://localhost:3001
```

### Environment Variables

```env
# Backend API URL
VITE_API_BASE_URL=http://localhost:3001

# Optional: PostgREST configuration
# VITE_DATABASE_URL=postgresql://user:password@localhost/database
```

## 🔐 API Integration

### PostgREST Endpoints

**Employees:**
- `GET /employees` - List all employees
- `GET /employees?department=eq.Engineering` - Filter by department
- `GET /employees?status=eq.active` - Filter by status
- `GET /employees/{id}` - Get single employee
- `POST /employees` - Create employee
- `PATCH /employees/{id}` - Update employee
- `DELETE /employees/{id}` - Delete employee

**Authentication:**
- `POST /auth/login` - Admin login
- `POST /auth/register` - Admin registration
- `GET /auth/me` - Get current admin

### API Client

Located in `src/shared/api/client.ts`, the API client:
- Automatically adds JWT token from localStorage to requests
- Handles 401 responses by redirecting to login
- Provides type-safe GET, POST, PUT, PATCH, DELETE methods

```typescript
// Usage in components
const data = await apiClient.get<Employee[]>('/employees');
const newEmployee = await apiClient.post<Employee>('/employees', {
  full_name: 'John Doe',
  email: 'john@example.com',
  // ...
});
```

## 📊 TanStack Query Usage

### Query Hooks

**Fetching Data:**
```typescript
// src/entities/employee/api/hooks.ts
export const useEmployees = (filters?: {department?: string; status?: string}) => {
  return useQuery({
    queryKey: ['employees', filters],
    queryFn: async () => apiClient.get<Employee[]>('/employees'),
  });
};

// In components
const { data: employees, isLoading, isError } = useEmployees({
  department: 'Engineering',
  status: 'active'
});
```

### Mutation Hooks

**Creating/Updating Data:**
```typescript
export const useCreateEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateEmployeeInput) =>
      apiClient.post<Employee>('/employees', data),
    onSuccess: (newEmployee) => {
      // Update cache after successful creation
      queryClient.setQueryData(['employees'], (old: Employee[]) => [
        ...(old || []),
        newEmployee,
      ]);
      // Show success toast
      addToast({title: 'Success', description: 'Employee created', type: 'success'});
    },
  });
};
```

### Query Configuration

```typescript
// src/app/queryClient.ts
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,      // 5 minutes
      gcTime: 1000 * 60 * 10,        // 10 minutes (was cacheTime)
      retry: 1,
    },
    mutations: {
      retry: 1,
    },
  },
});
```

## 🎨 UI Components (shadcn/ui)

### Built-in Components

**Button** (`src/shared/ui/button/Button.tsx`)
```typescript
<Button variant="default" size="lg" isLoading={isPending}>
  Click me
</Button>
```

**Input** (`src/shared/ui/input/Input.tsx`)
```typescript
<Input
  type="email"
  placeholder="Enter email"
  {...register('email')}
/>
```

**Badge** (`src/shared/ui/badge/Badge.tsx`)
```typescript
<Badge variant={status === 'active' ? 'success' : 'inactive'}>
  {status}
</Badge>
```

**Table** (`src/shared/ui/table/Table.tsx`)
```typescript
<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {/* rows */}
  </TableBody>
</Table>
```

**Dialog** (`src/shared/ui/dialog/Dialog.tsx`)
```typescript
<Dialog open={open} onOpenChange={setOpen}>
  <DialogTrigger>Open</DialogTrigger>
  <DialogContent>
    <DialogTitle>Confirm Delete</DialogTitle>
    <DialogDescription>Are you sure?</DialogDescription>
  </DialogContent>
</Dialog>
```

**Form** (`src/shared/ui/form/Form.tsx`)
```typescript
<FormField>
  <FormLabel>Email</FormLabel>
  <FormControl>
    <Input {...register('email')} />
  </FormControl>
  <FormMessage>{errors.email?.message}</FormMessage>
</FormField>
```

**Toast** (`src/shared/ui/toast/Toast.tsx`)
```typescript
const { addToast } = useToast();
addToast({
  title: 'Success',
  description: 'Employee created',
  type: 'success'
});
```

## 🔄 Optimistic Updates

Optimistic updates improve UX by updating the UI before server confirmation.

### Status Toggle Example

```typescript
export const useToggleEmployeeStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (employee: Employee) => {
      const newStatus = employee.status === 'active' ? 'inactive' : 'active';
      return apiClient.patch(`/employees/${employee.id}`, { status: newStatus });
    },
    
    // Update UI immediately before server response
    onMutate: (employee) => {
      const newStatus = employee.status === 'active' ? 'inactive' : 'active';
      const optimisticEmployee = { ...employee, status: newStatus };
      
      queryClient.setQueryData(['employees'], (old: Employee[]) =>
        old.map(e => e.id === employee.id ? optimisticEmployee : e)
      );

      return { previousEmployee: employee };
    },
    
    // Rollback on error
    onError: (_, __, context) => {
      if (context?.previousEmployee) {
        queryClient.setQueryData(['employees'], (old: Employee[]) =>
          old.map(e => e.id === context.previousEmployee.id ? context.previousEmployee : e)
        );
      }
    },
  });
};
```

### How It Works

1. **Immediate Update**: UI updates instantly with optimistic data
2. **Server Request**: Mutation sent to backend
3. **Success**: New data confirmed, UI already updated
4. **Error**: Data rolls back to previous state with error toast

## 🔐 Authentication

### JWT Token Flow

1. **Login/Register**: User submits credentials
2. **Token Received**: Server returns JWT token
3. **Token Storage**: Token saved in localStorage
4. **Token Usage**: Added to all API requests via interceptor
5. **Token Expiry**: 401 response redirects to login

### Protected Routes

Routes use `beforeLoad` to check authentication:

```typescript
export const Route = createFileRoute('/employees')({
  component: EmployeesPage,
  beforeLoad: async () => {
    const token = getTokenFromStorage();
    if (!token) {
      throw new Error('not-authenticated'); // Redirects to login
    }
  },
});
```

### Login Form

```typescript
const { mutate: login, isPending } = useLogin();

const onSubmit = (credentials: LoginInput) => {
  login(credentials, {
    onSuccess: () => navigate({ to: '/employees' }),
  });
};
```

## 🚀 Running the Application

### Development Mode

```bash
# Start development server
npm run dev

# Server runs on http://localhost:3000
```

### Build for Production

```bash
# Build application
npm run build

# Preview production build
npm run preview
```

### Additional Commands

```bash
# Lint code
npm run lint

# Format code
npm run format

# Run type checking and formatting
npm run check
```

## 📱 Pages & Routes

| Route | Purpose | Auth Required |
|-------|---------|---------------|
| `/` | Home redirect | ✓ |
| `/login` | Admin login | ✗ |
| `/register` | Admin registration | ✗ |
| `/employees` | Employee list with filters | ✓ |
| `/employees/create` | Create new employee | ✓ |
| `/employees/:id` | View employee details | ✓ |
| `/employees/:id/edit` | Edit employee | ✓ |

## 🎯 Key Concepts

### 1. Feature-Sliced Design
- **Isolation**: Each feature is self-contained and independent
- **Scalability**: Easy to add new features without affecting others
- **Maintainability**: Clear folder structure and responsibilities
- **Testability**: Features can be tested in isolation

### 2. TanStack Query Benefits
- **Automatic Caching**: Prevents unnecessary API calls
- **Background Refetch**: Keeps data fresh
- **Optimistic Updates**: Better UX with immediate feedback
- **Devtools**: Browser extension for debugging

### 3. Type Safety
- **Zod Schemas**: Runtime validation and TypeScript types
- **API Client**: Typed requests and responses
- **React Hook Form**: Type-safe form handling
- **TanStack Router**: Type-safe navigation

### 4. Component Composition
- **Atomic Design**: UI components are small and composable
- **Reusability**: Shared components across features
- **Consistency**: Unified UI/UX across the app

## 🧪 Testing

Testing structure follows FSD principles:

```
src/features/employeeManagement/__tests__/
├── EmployeeTable.test.tsx
├── EmployeeForm.test.tsx
└── hooks.test.ts
```

## 🚨 Error Handling

- **Form Validation**: Zod schema validation with error messages
- **API Errors**: Toast notifications for user feedback
- **Network Errors**: Automatic retry with TanStack Query
- **Auth Errors**: Automatic redirect on 401 responses

## 📚 Best Practices

1. **Use Entity Hooks**: Always use hooks from entities layer for data
2. **Keep Components Pure**: Components focus on presentation
3. **Centralize Types**: Define types in entities layer
4. **Validate Input**: Always validate with Zod
5. **Handle Errors**: Always handle loading and error states
6. **Cache Keys**: Use consistent, hierarchical query key structures
7. **Optimistic Updates**: Use for better UX on mutations

## 🤝 Contributing

When adding new features:

1. Create entity if needed in `src/entities/`
2. Add feature in `src/features/`
3. Use existing shared components
4. Follow FSD structure
5. Add types and validation
6. Test thoroughly

## 📄 License

MIT

## 🔗 Resources

- [TanStack Router](https://tanstack.com/router/)
- [TanStack Query](https://tanstack.com/query/)
- [TanStack Table](https://tanstack.com/table/)
- [Feature-Sliced Design](https://feature-sliced.design/)
- [Zod Documentation](https://zod.dev/)
- [react-hook-form](https://react-hook-form.com/)

---

**Last Updated**: January 16, 2026

# Building For Production

To build this application for production:

```bash
npm run build
```

## Testing

This project uses [Vitest](https://vitest.dev/) for testing. You can run the tests with:

```bash
npm run test
```

## Styling

This project uses [Tailwind CSS](https://tailwindcss.com/) for styling.


## Linting & Formatting


This project uses [eslint](https://eslint.org/) and [prettier](https://prettier.io/) for linting and formatting. Eslint is configured using [tanstack/eslint-config](https://tanstack.com/config/latest/docs/eslint). The following scripts are available:

```bash
npm run lint
npm run format
npm run check
```


## Shadcn

Add components using the latest version of [Shadcn](https://ui.shadcn.com/).

```bash
pnpm dlx shadcn@latest add button
```



## Routing
This project uses [TanStack Router](https://tanstack.com/router). The initial setup is a file based router. Which means that the routes are managed as files in `src/routes`.

### Adding A Route

To add a new route to your application just add another a new file in the `./src/routes` directory.

TanStack will automatically generate the content of the route file for you.

Now that you have two routes you can use a `Link` component to navigate between them.

### Adding Links

To use SPA (Single Page Application) navigation you will need to import the `Link` component from `@tanstack/react-router`.

```tsx
import { Link } from "@tanstack/react-router";
```

Then anywhere in your JSX you can use it like so:

```tsx
<Link to="/about">About</Link>
```

This will create a link that will navigate to the `/about` route.

More information on the `Link` component can be found in the [Link documentation](https://tanstack.com/router/v1/docs/framework/react/api/router/linkComponent).

### Using A Layout

In the File Based Routing setup the layout is located in `src/routes/__root.tsx`. Anything you add to the root route will appear in all the routes. The route content will appear in the JSX where you use the `<Outlet />` component.

Here is an example layout that includes a header:

```tsx
import { Outlet, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

import { Link } from "@tanstack/react-router";

export const Route = createRootRoute({
  component: () => (
    <>
      <header>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
        </nav>
      </header>
      <Outlet />
      <TanStackRouterDevtools />
    </>
  ),
})
```

The `<TanStackRouterDevtools />` component is not required so you can remove it if you don't want it in your layout.

More information on layouts can be found in the [Layouts documentation](https://tanstack.com/router/latest/docs/framework/react/guide/routing-concepts#layouts).


## Data Fetching

There are multiple ways to fetch data in your application. You can use TanStack Query to fetch data from a server. But you can also use the `loader` functionality built into TanStack Router to load the data for a route before it's rendered.

For example:

```tsx
const peopleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/people",
  loader: async () => {
    const response = await fetch("https://swapi.dev/api/people");
    return response.json() as Promise<{
      results: {
        name: string;
      }[];
    }>;
  },
  component: () => {
    const data = peopleRoute.useLoaderData();
    return (
      <ul>
        {data.results.map((person) => (
          <li key={person.name}>{person.name}</li>
        ))}
      </ul>
    );
  },
});
```

Loaders simplify your data fetching logic dramatically. Check out more information in the [Loader documentation](https://tanstack.com/router/latest/docs/framework/react/guide/data-loading#loader-parameters).

### React-Query

React-Query is an excellent addition or alternative to route loading and integrating it into you application is a breeze.

First add your dependencies:

```bash
npm install @tanstack/react-query @tanstack/react-query-devtools
```

Next we'll need to create a query client and provider. We recommend putting those in `main.tsx`.

```tsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// ...

const queryClient = new QueryClient();

// ...

if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);

  root.render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
```

You can also add TanStack Query Devtools to the root route (optional).

```tsx
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <ReactQueryDevtools buttonPosition="top-right" />
      <TanStackRouterDevtools />
    </>
  ),
});
```

Now you can use `useQuery` to fetch your data.

```tsx
import { useQuery } from "@tanstack/react-query";

import "./App.css";

function App() {
  const { data } = useQuery({
    queryKey: ["people"],
    queryFn: () =>
      fetch("https://swapi.dev/api/people")
        .then((res) => res.json())
        .then((data) => data.results as { name: string }[]),
    initialData: [],
  });

  return (
    <div>
      <ul>
        {data.map((person) => (
          <li key={person.name}>{person.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
```

You can find out everything you need to know on how to use React-Query in the [React-Query documentation](https://tanstack.com/query/latest/docs/framework/react/overview).

## State Management

Another common requirement for React applications is state management. There are many options for state management in React. TanStack Store provides a great starting point for your project.

First you need to add TanStack Store as a dependency:

```bash
npm install @tanstack/store
```

Now let's create a simple counter in the `src/App.tsx` file as a demonstration.

```tsx
import { useStore } from "@tanstack/react-store";
import { Store } from "@tanstack/store";
import "./App.css";

const countStore = new Store(0);

function App() {
  const count = useStore(countStore);
  return (
    <div>
      <button onClick={() => countStore.setState((n) => n + 1)}>
        Increment - {count}
      </button>
    </div>
  );
}

export default App;
```

One of the many nice features of TanStack Store is the ability to derive state from other state. That derived state will update when the base state updates.

Let's check this out by doubling the count using derived state.

```tsx
import { useStore } from "@tanstack/react-store";
import { Store, Derived } from "@tanstack/store";
import "./App.css";

const countStore = new Store(0);

const doubledStore = new Derived({
  fn: () => countStore.state * 2,
  deps: [countStore],
});
doubledStore.mount();

function App() {
  const count = useStore(countStore);
  const doubledCount = useStore(doubledStore);

  return (
    <div>
      <button onClick={() => countStore.setState((n) => n + 1)}>
        Increment - {count}
      </button>
      <div>Doubled - {doubledCount}</div>
    </div>
  );
}

export default App;
```

We use the `Derived` class to create a new store that is derived from another store. The `Derived` class has a `mount` method that will start the derived store updating.

Once we've created the derived store we can use it in the `App` component just like we would any other store using the `useStore` hook.

You can find out everything you need to know on how to use TanStack Store in the [TanStack Store documentation](https://tanstack.com/store/latest).

# Demo files

Files prefixed with `demo` can be safely deleted. They are there to provide a starting point for you to play around with the features you've installed.

# Learn More

You can learn more about all of the offerings from TanStack in the [TanStack documentation](https://tanstack.com).
