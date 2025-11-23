'use client';

import { Flow } from '@/lib/types';
import { useDeleteFlow, useUpdateFlow } from '@/hooks/useFlows';
import { useState } from 'react';

interface FlowListProps {
  flows: Flow[];
  onEdit: (flow: Flow) => void;
}

export function FlowList({ flows, onEdit }: FlowListProps) {
  const deleteFlow = useDeleteFlow();
  const updateFlow = useUpdateFlow();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this flow?')) {
      return;
    }

    setDeletingId(id);
    try {
      await deleteFlow.mutateAsync(id);
    } catch (error) {
      alert('Failed to delete flow');
    } finally {
      setDeletingId(null);
    }
  };

  const handleToggleActive = async (flow: Flow) => {
    try {
      await updateFlow.mutateAsync({
        id: flow.id,
        data: { is_active: !flow.is_active },
      });
    } catch (error) {
      alert('Failed to update flow');
    }
  };

  if (flows.length === 0) {
    return (
      <div className="card p-12 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No flows yet</h3>
          <p className="text-gray-600 mb-6">Create your first automation flow to get started with Instagram DM automation.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {flows.map((flow) => (
        <div key={flow.id} className="card p-6 hover:shadow-lg transition-all duration-200">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{flow.name}</h3>
              <div className="flex items-center gap-2 mt-2">
                <span className={`badge ${
                  flow.trigger_type === 'comment' ? 'bg-blue-100 text-blue-800' :
                  flow.trigger_type === 'dm_keyword' ? 'bg-purple-100 text-purple-800' :
                  'bg-pink-100 text-pink-800'
                }`}>
                  {flow.trigger_type.replace('_', ' ')}
                </span>
                <span className={`badge ${
                  flow.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
                }`}>
                  {flow.is_active ? 'Active' : 'Inactive'}
                </span>
              </div>
            </div>
          </div>

          <div className="text-sm text-gray-500 mb-4">
            Created {new Date(flow.created_at).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })}
          </div>

          <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
            <button
              onClick={() => handleToggleActive(flow)}
              className={`flex-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                flow.is_active
                  ? 'bg-green-50 text-green-700 hover:bg-green-100'
                  : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
              }`}
            >
              {flow.is_active ? '✓ Active' : 'Activate'}
            </button>
            <button
              onClick={() => onEdit(flow)}
              className="flex-1 px-3 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
            >
              Edit
            </button>
            <button
              onClick={() => handleDelete(flow.id)}
              disabled={deletingId === flow.id}
              className="px-3 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {deletingId === flow.id ? (
                <span className="flex items-center gap-1">
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                </span>
              ) : (
                'Delete'
              )}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
