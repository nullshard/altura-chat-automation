export interface Tool {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'Basic' | 'Advanced';
}

export interface Agent {
  id: string;
  name: string;
  description: string;
  model: string;
  memory: string;
  tools: string;
  icon: string;
  instructions: string;
  toolsInstructions: string;
  response: string;
  createdAt: Date;
}

export * from './analytics';
