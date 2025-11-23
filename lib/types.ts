/**
 * Frontend types (mirrored from backend for MVP)
 * Keep simple; don't import directly from backend
 */

export type FlowTriggerType = 'comment' | 'dm_keyword' | 'story_reply';

export interface Flow {
  id: string;
  user_id: string;
  ig_account_id: string;
  name: string;
  trigger_type: FlowTriggerType;
  trigger_config: Record<string, unknown>;
  flow_config: Record<string, unknown>;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export type LeadSource = 'comment' | 'dm' | 'story_reply';

export interface Lead {
  id: string;
  user_id: string;
  ig_account_id: string | null;
  flow_id: string | null;
  ig_user_id: string;
  ig_username: string | null;
  email: string | null;
  phone: string | null;
  source: LeadSource;
  metadata: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface CreateFlowInput {
  name: string;
  ig_account_id: string;
  trigger_type: FlowTriggerType;
  trigger_config: Record<string, unknown>;
  flow_config: Record<string, unknown>;
  is_active?: boolean;
}

export interface UpdateFlowInput {
  name?: string;
  trigger_type?: FlowTriggerType;
  trigger_config?: Record<string, unknown>;
  flow_config?: Record<string, unknown>;
  is_active?: boolean;
}

