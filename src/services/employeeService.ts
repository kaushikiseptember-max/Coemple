import { useAppStore } from '../stores/useAppStore';
import { Employee } from '../types';

export const employeeService = {
  async getEmployees(): Promise<Employee[]> {
    return useAppStore.getState().employees;
  },

  async getEmployeeById(id: string): Promise<Employee | undefined> {
    return useAppStore.getState().employees.find((e) => e.id === id);
  },

  async reassignWorkload(fromEmpId: string, toEmpId: string, count: number): Promise<void> {
    useAppStore.getState().reassignEmployeeWorkload(fromEmpId, toEmpId, count);
  },
};
