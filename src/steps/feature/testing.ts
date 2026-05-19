import type { StepConfig } from '../types.js';

export const testingStep: StepConfig = {
  name: 'testing',
  role: 'Testing 工程师',
  description: '运行测试、构建验证',
  engine: 'claude',
  model: 'sonnet',
  promptKey: 'testing',
};