import * as fs from 'node:fs';
import * as path from 'node:path';
import { SessionManager } from '/tmp/claw-orchestrator/dist/src/session-manager.js';
import type { WorkflowState, StepOutput, StepName, WorkflowType } from './types.js';
import { STEP_PROMPTS, getStepsForWorkflow } from './steps/prompts.js';

const WORKFLOW_DIR = '.claw-workflow';

export class Coordinator {
  private manager: SessionManager;
  private runId: string;
  private projectPath: string;
  private issue: string;
  private workflowType: WorkflowType;
  private state!: WorkflowState;

  constructor(runId: string, projectPath: string, issue: string, workflowType: WorkflowType = 'defect') {
    this.runId = runId;
    this.projectPath = projectPath;
    this.issue = issue;
    this.workflowType = workflowType;
    this.manager = new SessionManager({ logger: { info: () => {}, warn: () => {}, error: () => {} } });
  }

  private getRunDir(): string {
    return path.join(WORKFLOW_DIR, `run-${this.runId}`);
  }

  private getStepOutputFile(stepName: string): string {
    return path.join(this.getRunDir(), `step-${STEP_NAMES.indexOf(stepName as any) + 1}-${stepName}.md`);
  }

  async initialize(): Promise<void> {
    const runDir = this.getRunDir();
    fs.mkdirSync(runDir, { recursive: true });

    const existingState = path.join(runDir, 'state.json');
    if (fs.existsSync(existingState)) {
      const raw = fs.readFileSync(existingState, 'utf-8');
      this.state = JSON.parse(raw);
      console.log(`[Team Lead] Resuming run ${this.runId} at step ${this.state.currentStep}`);
    } else {
      const stepNames = getStepsForWorkflow(this.workflowType);
      this.state = {
        runId: this.runId,
        projectPath: this.projectPath,
        issue: this.issue,
        workflowType: this.workflowType,
        currentStep: 0,
        status: 'running',
        steps: stepNames.map((name, i) => ({
          step: i + 1,
          name,
          status: 'pending',
          outputFile: this.getStepOutputFile(name),
        })),
        startedAt: new Date().toISOString(),
      };
      this.saveState();
    }
  }

  private saveState(): void {
    const statePath = path.join(this.getRunDir(), 'state.json');
    fs.writeFileSync(statePath, JSON.stringify(this.state, null, 2));
  }

  private getModelForStep(stepName: string): string {
    if (stepName === 'review') return 'haiku';
    return 'sonnet';
  }

  private async runStep(stepName: string, stepIndex: number, previousOutput?: string): Promise<string> {
    const stepNames = getStepsForWorkflow(this.workflowType);
    const stepNum = stepIndex + 1;
    const sessionName = `workflow-${this.runId}-${stepName}`;

    console.log(`\n[Team Lead] Dispatching ${stepName} (Step ${stepNum}/${stepNames.length})`);

    const step = this.state.steps[stepIndex];
    step.status = 'running';
    step.startedAt = new Date().toISOString();
    this.saveState();

    try {
      await this.manager.startSession({
        name: sessionName,
        cwd: this.projectPath,
        engine: 'claude',
        model: this.getModelForStep(stepName),
        permissionMode: 'acceptEdits',
        effort: 'medium',
      });

      const systemPrompt = STEP_PROMPTS[stepName as StepName];
      let userMessage: string;

      if (stepName === 'review') {
        userMessage = `这是最终 Review。请综合所有步骤的输出，给出评审结论。\n\n任务描述: ${this.issue}\n\n`;
        for (let i = 0; i < this.state.steps.length - 1; i++) {
          const prev = this.state.steps[i];
          if (prev.status === 'completed' && fs.existsSync(prev.outputFile)) {
            const content = fs.readFileSync(prev.outputFile, 'utf-8');
            userMessage += `\n=== ${prev.name.toUpperCase()} 输出 ===\n${content}`;
          }
        }
      } else {
        userMessage = `项目路径: ${this.projectPath}\n任务描述: ${this.issue}`;
        if (previousOutput) {
          userMessage += `\n\n=== 上一步输出 ===\n${previousOutput}`;
        }
      }

      const result = await this.manager.sendMessage(sessionName, `${systemPrompt}\n\n${userMessage}`, {
        timeout: 600_000,
      });

      const outputFile = this.getStepOutputFile(stepName);
      const outputContent = result.output || '（无输出）';

      fs.writeFileSync(outputFile, `# ${stepName.toUpperCase()} REPORT\n\n${outputContent}`);

      step.status = 'completed';
      step.completedAt = new Date().toISOString();
      this.saveState();

      console.log(`[Team Lead] ${stepName} completed`);
      await this.manager.stopSession(sessionName);

      return outputContent;
    } catch (err) {
      step.status = 'failed';
      step.error = err instanceof Error ? err.message : String(err);
      this.state.status = 'failed';
      this.state.error = step.error;
      this.saveState();
      console.error(`[Team Lead] ${stepName} failed: ${step.error}`);
      throw err;
    }
  }

  async run(): Promise<void> {
    await this.initialize();

    const stepNames = getStepsForWorkflow(this.workflowType);
    let previousOutput: string | undefined;

    for (let i = this.state.currentStep; i < stepNames.length; i++) {
      const stepName = stepNames[i];

      if (i > 0) {
        const prevStep = this.state.steps[i - 1];
        if (prevStep.status === 'completed' && fs.existsSync(prevStep.outputFile)) {
          previousOutput = fs.readFileSync(prevStep.outputFile, 'utf-8');
        }
      }

      this.state.currentStep = i;
      this.saveState();

      try {
        await this.runStep(stepName, i, previousOutput);
      } catch {
        console.error(`[Team Lead] Workflow halted at step ${stepName}`);
        return;
      }
    }

    this.state.status = 'completed';
    this.state.completedAt = new Date().toISOString();
    this.saveState();
    console.log('\n[Team Lead] Workflow completed successfully!');
  }

  async status(): Promise<WorkflowState> {
    const statePath = path.join(this.getRunDir(), 'state.json');
    if (fs.existsSync(statePath)) {
      return JSON.parse(fs.readFileSync(statePath, 'utf-8'));
    }
    throw new Error(`Run ${this.runId} not found`);
  }

  async getReport(): Promise<string> {
    const lines: string[] = [
      `# Workflow Report: ${this.runId}\n`,
      `**Type**: ${this.state.workflowType}\n`,
      `**Status**: ${this.state.status}\n`,
    ];

    for (const step of this.state.steps) {
      if (fs.existsSync(step.outputFile)) {
        const content = fs.readFileSync(step.outputFile, 'utf-8');
        lines.push(`\n---\n${content}`);
      }
    }

    return lines.join('\n');
  }
}

const STEP_NAMES = ['analysis', 'coding', 'testing', 'review', 'requirements', 'design', 'design_coding'] as const;