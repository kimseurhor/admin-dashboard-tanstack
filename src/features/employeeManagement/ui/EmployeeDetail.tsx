import React from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useEmployee } from '@/entities/employee/api/hooks';
import { Badge } from '@/shared/ui/badge/Badge';
import { Button } from '@/shared/ui/button/Button';
import { getStatusColor } from '@/shared/lib/utils';

interface EmployeeDetailProps {
  employeeId: number;
}

export const EmployeeDetail: React.FC<EmployeeDetailProps> = ({ employeeId }) => {
  const navigate = useNavigate();
  const { data: employee, isLoading, isError } = useEmployee(employeeId);

  if (isLoading) {
    return <div className="p-6 text-center">Loading employee details...</div>;
  }

  if (isError || !employee) {
    return (
      <div className="p-6">
        <div className="text-center text-red-600 mb-4">Failed to load employee</div>
        <Button onClick={() => navigate({ to: '/employees' })} variant="outline">
          Back to Employees
        </Button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-2xl">
      <Button
        onClick={() => navigate({ to: '/employees' })}
        variant="outline"
        className="mb-6"
      >
        Back to Employees
      </Button>

      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">{employee.full_name}</h1>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <h3 className="text-sm font-semibold text-gray-600">Email</h3>
            <p className="text-lg">{employee.email}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-600">Department</h3>
            <p className="text-lg">{employee.department}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-600">Role</h3>
            <p className="text-lg">{employee.role}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-600">Status</h3>
            <Badge variant={getStatusColor(employee.status)} className="mt-2">
              {employee.status.charAt(0).toUpperCase() + employee.status.slice(1)}
            </Badge>
          </div>
        </div>

        <div className="flex gap-2">
          <Button onClick={() => navigate({ to: `/employees/${employee.id}/edit` })}>
            Edit
          </Button>
          <Button
            onClick={() => navigate({ to: '/employees' })}
            variant="outline"
          >
            Back
          </Button>
        </div>
      </div>
    </div>
  );
};
