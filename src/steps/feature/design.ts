import type { StepConfig } from '../types.js';

export const designStep: StepConfig = {
  name: 'design',
  role: 'Design 工程师',
  description: '架构设计、模块划分、技术方案制定',
  engine: 'claude',
  model: 'sonnet',
  promptKey: 'design',
};