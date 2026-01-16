import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/shared/api/client';
import { Employee, CreateEmployeeInput, UpdateEmployeeInput } from '../types';
import { useToast } from '@/shared/ui/toast/Toast';

const EMPLOYEES_QUERY_KEY = ['employees'];
const EMPLOYEE_QUERY_KEY = (id: number) => ['employees', id];

export const useEmployees = (filters?: { department?: string; status?: string }) => {
  const queryParams = new URLSearchParams();
  if (filters?.department) queryParams.append('department', `eq.${filters.department}`);
  if (filters?.status) queryParams.append('status', `eq.${filters.status}`);

  return useQuery({
    queryKey: [EMPLOYEES_QUERY_KEY, filters],
    queryFn: async () => {
      const queryString = queryParams.toString();
      const url = `/employees${queryString ? `?${queryString}` : ''}`;
      return apiClient.get<Employee[]>(url);
    },
  });
};

export const useEmployee = (id: number | null) => {
  return useQuery({
    queryKey: EMPLOYEE_QUERY_KEY(id || 0),
    queryFn: () => apiClient.get<Employee>(`/employees/${id}`),
    enabled: id !== null,
  });
};

export const useCreateEmployee = () => {
  const queryClient = useQueryClient();
  const { addToast } = useToast();

  return useMutation({
    mutationFn: (data: CreateEmployeeInput) => apiClient.post<Employee>('/employees', data),
    onSuccess: (newEmployee) => {
      queryClient.setQueryData(EMPLOYEES_QUERY_KEY, (old: Employee[] | undefined) => [
        ...(old || []),
        newEmployee,
      ]);
      addToast({ title: 'Success', description: 'Employee created successfully', type: 'success' });
    },
    onError: () => {
      addToast({ title: 'Error', description: 'Failed to create employee', type: 'destructive' });
    },
  });
};

export const useUpdateEmployee = () => {
  const queryClient = useQueryClient();
  const { addToast } = useToast();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateEmployeeInput }) =>
      apiClient.patch<Employee>(`/employees/${id}`, data),
    onSuccess: (updatedEmployee) => {
      queryClient.setQueryData(EMPLOYEE_QUERY_KEY(updatedEmployee.id), updatedEmployee);
      queryClient.setQueryData(EMPLOYEES_QUERY_KEY, (old: Employee[] | undefined) =>
        old?.map((emp) => (emp.id === updatedEmployee.id ? updatedEmployee : emp)) || []
      );
      addToast({ title: 'Success', description: 'Employee updated successfully', type: 'success' });
    },
    onError: () => {
      addToast({ title: 'Error', description: 'Failed to update employee', type: 'destructive' });
    },
  });
};

export const useDeleteEmployee = () => {
  const queryClient = useQueryClient();
  const { addToast } = useToast();

  return useMutation({
    mutationFn: (id: number) => apiClient.delete(`/employees/${id}`),
    onSuccess: (_, deletedId) => {
      queryClient.setQueryData(EMPLOYEES_QUERY_KEY, (old: Employee[] | undefined) =>
        old?.filter((emp) => emp.id !== deletedId) || []
      );
      addToast({ title: 'Success', description: 'Employee deleted successfully', type: 'success' });
    },
    onError: () => {
      addToast({ title: 'Error', description: 'Failed to delete employee', type: 'destructive' });
    },
  });
};

export const useToggleEmployeeStatus = () => {
  const queryClient = useQueryClient();
  const { addToast } = useToast();

  return useMutation({
    mutationFn: (employee: Employee) => {
      const newStatus = employee.status === 'active' ? 'inactive' : 'active';
      return apiClient.patch<Employee>(`/employees/${employee.id}`, { status: newStatus });
    },
    onMutate: (employee) => {
      // Optimistic update
      const newStatus = employee.status === 'active' ? 'inactive' : 'active';
      const optimisticEmployee = { ...employee, status: newStatus as 'active' | 'inactive' };
      
      queryClient.setQueryData(EMPLOYEE_QUERY_KEY(employee.id), optimisticEmployee);
      queryClient.setQueryData(EMPLOYEES_QUERY_KEY, (old: Employee[] | undefined) =>
        old?.map((emp) => (emp.id === employee.id ? optimisticEmployee : emp)) || []
      );

      return { previousEmployee: employee };
    },
    onSuccess: () => {
      addToast({ title: 'Success', description: 'Status updated successfully', type: 'success' });
    },
    onError: (_, __, context) => {
      if (context?.previousEmployee) {
        queryClient.setQueryData(EMPLOYEE_QUERY_KEY(context.previousEmployee.id), context.previousEmployee);
        queryClient.setQueryData(EMPLOYEES_QUERY_KEY, (old: Employee[] | undefined) =>
          old?.map((emp) => (emp.id === context.previousEmployee.id ? context.previousEmployee : emp)) || []
        );
      }
      addToast({ title: 'Error', description: 'Failed to update status', type: 'destructive' });
    },
  });
};
