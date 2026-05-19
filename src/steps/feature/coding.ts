import type { StepConfig } from '../types.js';

export const codingStep: StepConfig = {
  name: 'coding',
  role: 'Coder 工程师',
  description: '根据设计文档实现功能代码',
  engine: 'claude',
  model: 'sonnet',
  promptKey: 'design_coding',
};