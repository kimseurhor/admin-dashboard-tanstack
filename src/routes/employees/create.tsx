import { createFileRoute, redirect } from '@tanstack/react-router';
import { getTokenFromStorage } from '@/shared/lib/utils';
import { MainLayout } from '@/widgets/MainLayout';
import { EmployeeForm } from '@/features/employeeManagement/ui/EmployeeForm';

export const Route = createFileRoute('/employees/create')({
  component: CreateEmployeePage,
  beforeLoad: async () => {
    const token = getTokenFromStorage();
    if (!token) {
      throw redirect({ to: '/login' });
    }
  },
});

function CreateEmployeePage() {
  return (
    <MainLayout>
      <div className="p-6">
        <h1 className="mb-6 text-3xl font-bold">Create Employee</h1>
        <EmployeeForm />
      </div>
    </MainLayout>
  );
}
