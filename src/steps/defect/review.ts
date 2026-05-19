import type { StepConfig } from '../types.js';

export const reviewStep: StepConfig = {
  name: 'review',
  role: 'Review 工程师',
  description: '代码质量把关、最终 Review',
  engine: 'claude',
  model: 'haiku',
  promptKey: 'review',
};