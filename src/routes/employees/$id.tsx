import { createFileRoute, redirect } from '@tanstack/react-router';
import { getTokenFromStorage } from '@/shared/lib/utils';
import { MainLayout } from '@/widgets/MainLayout';
import { EmployeeDetail } from '@/features/employeeManagement/ui/EmployeeDetail';

export const Route = createFileRoute('/employees/$id')({
  component: EmployeeDetailPage,
  beforeLoad: async () => {
    const token = getTokenFromStorage();
    if (!token) {
      throw redirect({ to: '/login' });
    }
  },
});

function EmployeeDetailPage() {
  const { id } = Route.useParams();
  const employeeId = parseInt(id, 10);

  return (
    <MainLayout>
      <EmployeeDetail employeeId={employeeId} />
    </MainLayout>
  );
}
