'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { LeadTable } from '@/components/leads/LeadTable';
import { useLeadsList } from '@/hooks/useLeads';

export default function LeadsPage() {
  const [filters, setFilters] = useState<{
    source?: 'comment' | 'dm' | 'story_reply';
    q?: string;
  }>({});

  const { data, isLoading } = useLeadsList({
    ...filters,
    limit: 50,
    offset: 0,
  });

  const leads = data?.data || [];
  const total = data?.total || 0;

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Leads</h2>
            {total > 0 ? (
              <p className="text-gray-600">
                {total} total lead{total !== 1 ? 's' : ''} captured
              </p>
            ) : (
              <p className="text-gray-600">Manage your captured leads</p>
            )}
          </div>
        </div>

        {isLoading ? (
          <div className="card p-12">
            <div className="flex flex-col items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
              <p className="text-gray-600 font-medium">Loading leads...</p>
            </div>
          </div>
        ) : (
          <LeadTable
            leads={leads}
            filters={filters}
            onFiltersChange={setFilters}
          />
        )}
      </div>
    </AppLayout>
  );
}
