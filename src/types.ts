import type { WorkflowType } from './steps/prompts.js';

export { STEP_NAMES, STEP_PROMPTS, getStepPrompt, getStepsForWorkflow } from './steps/prompts.js';
export type { StepName, WorkflowType } from './steps/prompts.js';

export interface StepConfig {
  name: string;
  role: string;
  description: string;
  engine: string;
  model: string;
  promptKey: string;
}

export interface StepOutput {
  step: number;
  name: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  outputFile: string;
  startedAt?: string;
  completedAt?: string;
  error?: string;
}

export interface WorkflowState {
  runId: string;
  projectPath: string;
  issue: string;
  workflowType: WorkflowType;
  currentStep: number;
  status: 'running' | 'completed' | 'failed';
  steps: StepOutput[];
  startedAt: string;
  completedAt?: string;
  error?: string;
}