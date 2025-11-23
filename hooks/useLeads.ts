'use client';

import { useQuery, useMutation } from '@tanstack/react-query';
import { apiClient } from '@/lib/apiClient';
import { Lead } from '@/lib/types';

interface LeadsListParams {
  source?: 'comment' | 'dm' | 'story_reply';
  ig_account_id?: string;
  q?: string;
  limit?: number;
  offset?: number;
}

interface LeadsListResponse {
  data: Lead[];
  total: number;
  limit: number;
  offset: number;
}

export function useLeadsList(params?: LeadsListParams) {
  return useQuery<LeadsListResponse>({
    queryKey: ['leads', params],
    queryFn: async () => {
      const queryParams = new URLSearchParams();
      if (params?.source) {
        queryParams.append('source', params.source);
      }
      if (params?.ig_account_id) {
        queryParams.append('ig_account_id', params.ig_account_id);
      }
      if (params?.q) {
        queryParams.append('q', params.q);
      }
      if (params?.limit) {
        queryParams.append('limit', String(params.limit));
      }
      if (params?.offset) {
        queryParams.append('offset', String(params.offset));
      }

      const path = `/api/leads${queryParams.toString() ? `?${queryParams}` : ''}`;
      return apiClient.get<LeadsListResponse>(path);
    },
  });
}

export function useExportLeads(params?: LeadsListParams) {
  return useMutation({
    mutationFn: async () => {
      const queryParams = new URLSearchParams();
      if (params?.source) {
        queryParams.append('source', params.source);
      }
      if (params?.ig_account_id) {
        queryParams.append('ig_account_id', params.ig_account_id);
      }
      if (params?.q) {
        queryParams.append('q', params.q);
      }

      const path = `/api/leads/export${queryParams.toString() ? `?${queryParams}` : ''}`;
      const response = await apiClient.get<{ data: Lead[]; total: number }>(path);

      // Download as JSON file
      const blob = new Blob([JSON.stringify(response.data, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `leads-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    },
  });
}

