import type { StepConfig } from '../types.js';

export const requirementsStep: StepConfig = {
  name: 'requirements',
  role: 'Requirements 工程师',
  description: '需求分析、User Story 拆分、技术约束分析',
  engine: 'claude',
  model: 'sonnet',
  promptKey: 'requirements',
};