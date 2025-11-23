'use client';

import { useState, useEffect } from 'react';
import { Flow, FlowTriggerType, CreateFlowInput } from '@/lib/types';
import { useCreateFlow, useUpdateFlow } from '@/hooks/useFlows';

// Hardcoded IG account for MVP
const FIXED_IG_ACCOUNT_ID = "1de14a4c-1992-4b8f-b133-c4eb23ea1bb4";

interface FlowFormProps {
  initialValues?: Flow;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function FlowForm({ initialValues, onSuccess, onCancel }: FlowFormProps) {
  const createFlow = useCreateFlow();
  const updateFlow = useUpdateFlow();
  const isEditing = !!initialValues;

  const [formData, setFormData] = useState({
    name: initialValues?.name || '',
    trigger_type: (initialValues?.trigger_type || 'comment') as FlowTriggerType,
    keyword: '',
    match_type: 'contains' as 'contains' | 'equals',
    template_text: '',
    include_lead_capture: true,
    is_active: initialValues?.is_active ?? true,
  });

  // Parse initial values if editing
  useEffect(() => {
    if (initialValues) {
      setFormData({
        name: initialValues.name,
        trigger_type: initialValues.trigger_type,
        keyword: extractKeyword(initialValues.trigger_config),
        match_type: extractMatchType(initialValues.trigger_config),
        template_text: extractTemplateText(initialValues.flow_config),
        include_lead_capture: extractLeadCapture(initialValues.flow_config),
        is_active: initialValues.is_active,
      });
    }
  }, [initialValues]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Build trigger_config
    const trigger_config: Record<string, unknown> = {};
    if (formData.trigger_type === 'comment' || formData.trigger_type === 'dm_keyword') {
      if (formData.keyword) {
        trigger_config.keywords = [formData.keyword];
      }
      if (formData.trigger_type === 'dm_keyword') {
        trigger_config.case_sensitive = false;
        trigger_config.exact_match = formData.match_type === 'equals';
      }
    }

    // Build flow_config
    const flow_config: Record<string, unknown> = {
      message: formData.template_text,
      extract_leads: formData.include_lead_capture,
    };

    try {
      if (isEditing && initialValues) {
        await updateFlow.mutateAsync({
          id: initialValues.id,
          data: {
            name: formData.name,
            trigger_type: formData.trigger_type,
            trigger_config,
            flow_config,
            is_active: formData.is_active,
          },
        });
      } else {
        const createData: CreateFlowInput = {
          name: formData.name,
          ig_account_id: FIXED_IG_ACCOUNT_ID,
          trigger_type: formData.trigger_type,
          trigger_config,
          flow_config,
          is_active: formData.is_active,
        };
        await createFlow.mutateAsync(createData);
      }

      onSuccess?.();
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to save flow');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-2">
          Flow Name
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
          className="input-field"
          placeholder="e.g., Comment Auto-Reply"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-2">
          Trigger Type
        </label>
        <select
          value={formData.trigger_type}
          onChange={(e) =>
            setFormData({
              ...formData,
              trigger_type: e.target.value as FlowTriggerType,
            })
          }
          className="input-field"
        >
          <option value="comment">Comment</option>
          <option value="dm_keyword">DM Keyword</option>
          <option value="story_reply">Story Reply</option>
        </select>
      </div>

      {(formData.trigger_type === 'comment' ||
        formData.trigger_type === 'dm_keyword') && (
        <>
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Keyword
            </label>
            <input
              type="text"
              value={formData.keyword}
              onChange={(e) =>
                setFormData({ ...formData, keyword: e.target.value })
              }
              placeholder="e.g., interested, price, info"
              className="input-field"
            />
          </div>

          {formData.trigger_type === 'dm_keyword' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Match Type
              </label>
              <select
                value={formData.match_type}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    match_type: e.target.value as 'contains' | 'equals',
                  })
                }
                className="input-field"
              >
                <option value="contains">Contains</option>
                <option value="equals">Exact Match</option>
              </select>
            </div>
          )}
        </>
      )}

      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-2">
          DM Message Template
        </label>
        <textarea
          value={formData.template_text}
          onChange={(e) =>
            setFormData({ ...formData, template_text: e.target.value })
          }
          rows={4}
          placeholder="Hi! Thanks for your interest..."
          required
          className="input-field resize-none"
        />
      </div>

      <div className="flex items-center p-4 bg-gray-50 rounded-lg">
        <input
          type="checkbox"
          id="lead_capture"
          checked={formData.include_lead_capture}
          onChange={(e) =>
            setFormData({
              ...formData,
              include_lead_capture: e.target.checked,
            })
          }
          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
        />
        <label htmlFor="lead_capture" className="ml-3 text-sm font-medium text-gray-900">
          Extract leads (email/phone) from messages
        </label>
      </div>

      <div className="flex items-center p-4 bg-gray-50 rounded-lg">
        <input
          type="checkbox"
          id="is_active"
          checked={formData.is_active}
          onChange={(e) =>
            setFormData({ ...formData, is_active: e.target.checked })
          }
          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
        />
        <label htmlFor="is_active" className="ml-3 text-sm font-medium text-gray-900">
          Active
        </label>
      </div>

      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          disabled={createFlow.isPending || updateFlow.isPending}
          className="btn-primary flex-1"
        >
          {createFlow.isPending || updateFlow.isPending ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Saving...
            </span>
          ) : isEditing ? (
            'Update Flow'
          ) : (
            'Create Flow'
          )}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="btn-secondary"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

// Helper functions to extract values from config objects
function extractKeyword(triggerConfig: Record<string, unknown>): string {
  const keywords = triggerConfig.keywords as string[] | undefined;
  return keywords && keywords.length > 0 ? keywords[0] : '';
}

function extractMatchType(triggerConfig: Record<string, unknown>): 'contains' | 'equals' {
  const exactMatch = triggerConfig.exact_match as boolean | undefined;
  return exactMatch ? 'equals' : 'contains';
}

function extractTemplateText(flowConfig: Record<string, unknown>): string {
  return (flowConfig.message as string) || '';
}

function extractLeadCapture(flowConfig: Record<string, unknown>): boolean {
  return (flowConfig.extract_leads as boolean) ?? true;
}

