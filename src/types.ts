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
  currentStep: number;
  status: 'running' | 'completed' | 'failed';
  steps: StepOutput[];
  startedAt: string;
  completedAt?: string;
  error?: string;
}

export interface AnalysisResult {
  files: string[];
  functions: string[];
  rootCause: string;
  impact: string;
}

export interface CodingResult {
  changedFiles: string[];
  diff: string;
}

export interface TestingResult {
  buildSuccess: boolean;
  testResults: {
    name: string;
    passed: boolean;
    error?: string;
  }[];
}

export interface ReviewResult {
  fileReviews: {
    file: string;
    status: 'approved' | 'suggestions' | 'rejected';
    comments: string[];
  }[];
  overall: 'approved' | 'needs_revision' | 'rejected';
}

export interface WorkflowConfig {
  steps: {
    name: string;
    engine: string;
    model: string;
    prompt: string;
  }[];
}