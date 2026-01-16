import React, { useMemo, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  ColumnDef,
  SortingState,
  ColumnFiltersState,
} from '@tanstack/react-table';
import { useEmployees, useDeleteEmployee, useToggleEmployeeStatus } from '@/entities/employee/api/hooks';
import { Employee } from '@/entities/employee/types';
import { Button } from '@/shared/ui/button/Button';
import { Badge } from '@/shared/ui/badge/Badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shared/ui/table/Table';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/shared/ui/dialog/Dialog';
import { getStatusColor } from '@/shared/lib/utils';

interface EmployeeTableProps {
  filters?: { department?: string; status?: string };
}

export const EmployeeTable: React.FC<EmployeeTableProps> = ({ filters }) => {
  const navigate = useNavigate();
  const { data: employees = [], isLoading, isError } = useEmployees(filters);
  const deleteEmployeeMutation = useDeleteEmployee();
  const toggleStatusMutation = useToggleEmployeeStatus();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  const columns = useMemo<ColumnDef<Employee>[]>(
    () => [
      {
        accessorKey: 'full_name',
        header: 'Full Name',
      },
      {
        accessorKey: 'email',
        header: 'Email',
      },
      {
        accessorKey: 'department',
        header: 'Department',
      },
      {
        accessorKey: 'role',
        header: 'Role',
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => {
          const status = row.original.status;
          return (
            <Badge variant={getStatusColor(status)}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </Badge>
          );
        },
      },
      {
        id: 'actions',
        header: 'Actions',
        cell: ({ row }) => {
          const employee = row.original;
          return (
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => navigate({ to: `/employees/${employee.id}` })}
              >
                View
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => navigate({ to: `/employees/${employee.id}/edit` })}
              >
                Edit
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => toggleStatusMutation.mutate(employee)}
                isLoading={toggleStatusMutation.isPending}
              >
                Toggle Status
              </Button>
              <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                <DialogTrigger
                  onClick={() => setSelectedEmployee(employee)}
                  className="px-3 py-1 text-sm border border-red-200 text-red-600 rounded hover:bg-red-50"
                >
                  Delete
                </DialogTrigger>
                {selectedEmployee?.id === employee.id && (
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Delete Employee</DialogTitle>
                      <DialogDescription>
                        Are you sure you want to delete {employee.full_name}? This action cannot be undone.
                      </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                      <Button
                        variant="outline"
                        onClick={() => setDeleteDialogOpen(false)}
                      >
                        Cancel
                      </Button>
                      <Button
                        variant="destructive"
                        onClick={() => {
                          deleteEmployeeMutation.mutate(employee.id, {
                            onSuccess: () => setDeleteDialogOpen(false),
                          });
                        }}
                        isLoading={deleteEmployeeMutation.isPending}
                      >
                        Delete
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                )}
              </Dialog>
            </div>
          );
        },
      },
    ],
    [navigate, deleteEmployeeMutation, toggleStatusMutation, selectedEmployee, deleteDialogOpen]
  );

  const table = useReactTable({
    data: employees,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
      columnFilters,
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
  });

  if (isLoading) {
    return <div className="p-4 text-center">Loading employees...</div>;
  }

  if (isError) {
    return <div className="p-4 text-center text-red-600">Failed to load employees</div>;
  }

  if (employees.length === 0) {
    return <div className="p-4 text-center text-gray-500">No employees found</div>;
  }

  return (
    <div className="space-y-4">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id}>
                  {header.isPlaceholder ? null : (
                    <div
                      onClick={header.column.getToggleSortingHandler()}
                      className="cursor-pointer select-none"
                    >
                      {header.column.columnDef.header?.toString()}
                      {header.column.getIsSorted() && (
                        <span className="ml-2">
                          {header.column.getIsSorted() === 'desc' ? '↓' : '↑'}
                        </span>
                      )}
                    </div>
                  )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>
                  {typeof cell.column.columnDef.cell === 'function'
                    ? (cell.column.columnDef.cell as any)({
                        getValue: cell.getValue,
                        row: cell.row,
                        column: cell.column,
                        table,
                      })
                    : (cell.getValue() as React.ReactNode)}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Previous
        </Button>
        <span className="text-sm text-gray-600">
          Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Next
        </Button>
      </div>
    </div>
  );
};
