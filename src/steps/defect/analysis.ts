import type { StepConfig } from '../types.js';

export const analysisStep: StepConfig = {
  name: 'analysis',
  role: 'Analysis 工程师',
  description: '缺陷分析、定位文件/函数、根因分析',
  engine: 'claude',
  model: 'sonnet',
  promptKey: 'analysis',
};