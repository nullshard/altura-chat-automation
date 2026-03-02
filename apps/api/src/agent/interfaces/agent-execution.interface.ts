export interface AgentExecutionInput {
  agentType: string;
  input: Record<string, any>;
}

export interface AgentExecutionContext {
  userId: string;
  organizationId: string;
  role: string;
  executionId?: string;
}

export interface AgentExecutionResult {
  executionId: string;
  status: 'SUCCESS' | 'FAILURE';
  data?: any;
  error?: string;
  timestamp: string;
}
