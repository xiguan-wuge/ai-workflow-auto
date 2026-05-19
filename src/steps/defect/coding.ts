import type { StepConfig } from '../types.js';

export const codingStep: StepConfig = {
  name: 'coding',
  role: 'Coder 工程师',
  description: '根据分析结果执行代码修改',
  engine: 'claude',
  model: 'sonnet',
  promptKey: 'coding',
};