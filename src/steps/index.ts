import type { StepConfig, StepName } from '../types.js';

// Defect workflow steps
export { analysisStep } from './defect/analysis.js';
export { codingStep } from './defect/coding.js';
export { testingStep } from './defect/testing.js';
export { reviewStep } from './defect/review.js';

import { analysisStep, codingStep, testingStep, reviewStep } from './defect/index.js';

// Feature workflow steps
export { requirementsStep } from './feature/requirements.js';
export { designStep } from './feature/design.js';
export { codingStep as featureCodingStep } from './feature/coding.js';
export { testingStep as featureTestingStep } from './feature/testing.js';
export { reviewStep as featureReviewStep } from './feature/review.js';

import { requirementsStep, designStep, codingStep as featureCodingStep, testingStep as featureTestingStep, reviewStep as featureReviewStep } from './feature/index.js';

import type { WorkflowType } from '../prompts.js';
import { STEP_NAMES } from '../prompts.js';

export const WORKFLOWS: Record<WorkflowType, StepConfig[]> = {
  defect: [analysisStep, codingStep, testingStep, reviewStep],
  feature: [requirementsStep, designStep, featureCodingStep, featureTestingStep, featureReviewStep],
};

export function getWorkflowSteps(type: WorkflowType): StepConfig[] {
  return WORKFLOWS[type];
}

export type { StepConfig, StepName, WorkflowType } from '../prompts.js';
export { STEP_NAMES, STEP_PROMPTS, getStepPrompt } from '../prompts.js';