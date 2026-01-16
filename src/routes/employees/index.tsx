import { useState } from 'react';
import { createFileRoute, useNavigate, redirect } from '@tanstack/react-router';
import { getTokenFromStorage } from '@/shared/lib/utils';
import { MainLayout } from '@/widgets/MainLayout';
import { Button } from '@/shared/ui/button/Button';
import { Input } from '@/shared/ui/input/Input';
import { EmployeeTable } from '@/features/employeeManagement/ui/EmployeeTable';

export const Route = createFileRoute('/employees/' as const)({
  component: EmployeesPage,
  beforeLoad: async () => {
    const token = getTokenFromStorage();
    if (!token) {
      throw redirect({ to: '/login' });
    }
  },
});

function EmployeesPage() {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({ department: '', status: '' });

  return (
    <MainLayout>
      <div className="p-6">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold">Employees</h1>
          <Button onClick={() => navigate({ to: '/employees/create' })}>
            Create Employee
          </Button>
        </div>

        <div className="mb-6 grid grid-cols-2 gap-4 max-w-md">
          <Input
            placeholder="Filter by department"
            value={filters.department}
            onChange={(e) =>
              setFilters({ ...filters, department: e.target.value })
            }
          />
          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-base"
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <EmployeeTable
          filters={{
            department: filters.department || undefined,
            status: filters.status || undefined,
          }}
        />
      </div>
    </MainLayout>
  );
}
