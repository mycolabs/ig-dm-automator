'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { FlowList } from '@/components/flows/FlowList';
import { FlowForm } from '@/components/flows/FlowForm';
import { useFlowsList } from '@/hooks/useFlows';
import { Flow } from '@/lib/types';

export default function FlowsPage() {
  const { data: flows = [], isLoading } = useFlowsList();
  const [showForm, setShowForm] = useState(false);
  const [editingFlow, setEditingFlow] = useState<Flow | null>(null);

  const handleEdit = (flow: Flow) => {
    setEditingFlow(flow);
    setShowForm(true);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingFlow(null);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingFlow(null);
  };

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Flows</h2>
            <p className="text-gray-600">Automate your Instagram DM responses</p>
          </div>
          {!showForm && (
            <button
              onClick={() => setShowForm(true)}
              className="btn-primary flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              New Flow
            </button>
          )}
        </div>

        {showForm ? (
          <div className="card p-8 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">
                {editingFlow ? 'Edit Flow' : 'Create New Flow'}
              </h3>
              <button
                onClick={handleCancel}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <FlowForm
              initialValues={editingFlow || undefined}
              onSuccess={handleFormSuccess}
              onCancel={handleCancel}
            />
          </div>
        ) : (
          <>
            {isLoading ? (
              <div className="card p-12">
                <div className="flex flex-col items-center justify-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
                  <p className="text-gray-600 font-medium">Loading flows...</p>
                </div>
              </div>
            ) : (
              <FlowList flows={flows} onEdit={handleEdit} />
            )}
          </>
        )}
      </div>
    </AppLayout>
  );
}
