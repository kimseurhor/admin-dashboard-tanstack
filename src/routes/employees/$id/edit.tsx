import { createFileRoute } from '@tanstack/react-router';
import { getTokenFromStorage } from '@/shared/lib/utils';
import { MainLayout } from '@/widgets/MainLayout';
import { useEmployee } from '@/entities/employee/api/hooks';
import { EmployeeForm } from '@/features/employeeManagement/ui/EmployeeForm';

export const Route = createFileRoute('/employees/$id/edit')({
  component: EditEmployeePage,
  beforeLoad: async () => {
    const token = getTokenFromStorage();
    if (!token) {
      throw new Error('not-authenticated');
    }
  },
});

function EditEmployeePage() {
  const { id } = Route.useParams();
  const employeeId = parseInt(id, 10);
  const { data: employee, isLoading } = useEmployee(employeeId);

  if (isLoading) {
    return (
      <MainLayout>
        <div className="p-6 text-center">Loading employee...</div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="p-6">
        <h1 className="mb-6 text-3xl font-bold">Edit Employee</h1>
        {employee && <EmployeeForm employee={employee} />}
      </div>
    </MainLayout>
  );
}
