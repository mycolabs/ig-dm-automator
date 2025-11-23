'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/apiClient';
import { Flow, CreateFlowInput, UpdateFlowInput } from '@/lib/types';

// Fetch all flows (no user dependency)
export function useFlowsList() {
  return useQuery<Flow[]>({
    queryKey: ['flows'],
    queryFn: async () => {
      try {
        // apiClient already unwraps { data: ... } responses
        const res = await apiClient.get<Flow[]>('/api/flows');
        return Array.isArray(res) ? res : [];
      } catch {
        return [];
      }
    },
  });
}

// Get a single flow by ID
export function useFlow(id: string) {
  return useQuery<Flow>({
    queryKey: ['flows', id],
    queryFn: async () => {
      try {
        // apiClient already unwraps { data: ... } responses
        const res = await apiClient.get<Flow>(`/api/flows/${id}`);
        return res;
      } catch {
        throw new Error('Flow not found');
      }
    },
    enabled: !!id,
  });
}

// Create a new flow
export function useCreateFlow() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: CreateFlowInput) => {
      // apiClient already unwraps { data: ... } responses
      const res = await apiClient.post<Flow>('/api/flows', input);
      return res;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['flows'] });
    },
  });
}

// Update an existing flow
export function useUpdateFlow() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: UpdateFlowInput }) => {
      // apiClient already unwraps { data: ... } responses
      const res = await apiClient.put<Flow>(`/api/flows/${id}`, data);
      return res;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['flows'] });
    },
  });
}

// Delete a flow
export function useDeleteFlow() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => apiClient.del(`/api/flows/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['flows'] });
    },
  });
}
