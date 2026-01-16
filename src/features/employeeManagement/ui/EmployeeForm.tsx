import React from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCreateEmployee, useUpdateEmployee } from '@/entities/employee/api/hooks';
import { CreateEmployeeSchema, CreateEmployeeInput, Employee } from '@/entities/employee/types';
import { Button } from '@/shared/ui/button/Button';
import { Input } from '@/shared/ui/input/Input';
import { FormField, FormLabel, FormControl, FormMessage } from '@/shared/ui/form/Form';

interface EmployeeFormProps {
  employee?: Employee;
  onSuccess?: () => void;
}

export const EmployeeForm: React.FC<EmployeeFormProps> = ({ employee, onSuccess }) => {
  const navigate = useNavigate();
  const createMutation = useCreateEmployee();
  const updateMutation = useUpdateEmployee();
  const isLoading = createMutation.isPending || updateMutation.isPending;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateEmployeeInput>({
    resolver: zodResolver(CreateEmployeeSchema),
    defaultValues: employee || {
      status: 'active',
    },
  });

  const onSubmit = async (data: CreateEmployeeInput) => {
    if (employee) {
      updateMutation.mutate(
        { id: employee.id, data },
        {
          onSuccess: () => {
            onSuccess?.();
            navigate({ to: '/employees' });
          },
        }
      );
    } else {
      createMutation.mutate(data, {
        onSuccess: () => {
          onSuccess?.();
          navigate({ to: '/employees' });
        },
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md">
      <FormField>
        <FormLabel>Full Name</FormLabel>
        <FormControl>
          <Input placeholder="John Doe" {...register('full_name')} />
        </FormControl>
        {errors.full_name && <FormMessage>{errors.full_name.message}</FormMessage>}
      </FormField>

      <FormField>
        <FormLabel>Email</FormLabel>
        <FormControl>
          <Input type="email" placeholder="john@example.com" {...register('email')} />
        </FormControl>
        {errors.email && <FormMessage>{errors.email.message}</FormMessage>}
      </FormField>

      <FormField>
        <FormLabel>Department</FormLabel>
        <FormControl>
          <Input placeholder="Engineering" {...register('department')} />
        </FormControl>
        {errors.department && <FormMessage>{errors.department.message}</FormMessage>}
      </FormField>

      <FormField>
        <FormLabel>Role</FormLabel>
        <FormControl>
          <Input placeholder="Senior Engineer" {...register('role')} />
        </FormControl>
        {errors.role && <FormMessage>{errors.role.message}</FormMessage>}
      </FormField>

      <FormField>
        <FormLabel>Status</FormLabel>
        <FormControl>
          <select
            {...register('status')}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </FormControl>
        {errors.status && <FormMessage>{errors.status.message}</FormMessage>}
      </FormField>

      <div className="flex gap-2">
        <Button type="submit" isLoading={isLoading}>
          {employee ? 'Update Employee' : 'Create Employee'}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => navigate({ to: '/employees' })}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
};
