#!/usr/bin/env node

import { Command } from 'commander';
import { Coordinator } from './coordinator.js';
import { getStepsForWorkflow } from './steps/prompts.js';
import type { WorkflowType } from './steps/prompts.js';

function generateRunId(): string {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const random = Math.random().toString(36).slice(2, 8);
  return `${date}-${random}`;
}

const program = new Command();

program
  .name('run-workflow')
  .description('AI Workflow Automation - 缺陷修复 / 新功能开发')
  .version('0.0.1');

program
  .command('run')
  .description('执行工作流')
  .requiredOption('-p, --path <path>', '项目路径')
  .requiredOption('-i, --issue <text>', '任务描述（缺陷描述或功能需求）')
  .option('-t, --type <type>', '工作流类型：defect（缺陷修复）/ feature（功能开发）', 'defect')
  .option('-r, --run-id <id>', '运行ID（不填则自动生成）')
  .action(async (opts) => {
    const type = opts.type as WorkflowType;
    if (!['defect', 'feature'].includes(type)) {
      console.error('[Team Lead] Invalid workflow type. Use: defect | feature');
      process.exit(1);
    }

    const runId = opts.runId || generateRunId();
    const steps = getStepsForWorkflow(type).join(' → ');

    console.log(`[Team Lead] Starting workflow ${runId}`);
    console.log(`  Type: ${type}`);
    console.log(`  Path: ${opts.path}`);
    console.log(`  Issue: ${opts.issue}`);
    console.log(`  Steps: ${steps}`);

    const coordinator = new Coordinator(runId, opts.path, opts.issue, type);
    try {
      await coordinator.run();
      console.log('\n[Team Lead] Done!');
    } catch (err) {
      console.error('[Team Lead] Workflow failed:', err);
      process.exit(1);
    }
  });

program
  .command('status')
  .description('查看工作流状态')
  .requiredOption('-r, --run-id <id>', '运行ID')
  .action(async (opts) => {
    const coordinator = new Coordinator(opts.runId, '', '');
    try {
      const state = await coordinator.status();
      console.log(`Run: ${state.runId}`);
      console.log(`Type: ${state.workflowType}`);
      console.log(`Status: ${state.status}`);
      console.log(`Current Step: ${state.currentStep + 1}/${state.steps.length}`);
      console.log('\nSteps:');
      for (const step of state.steps) {
        const time = step.completedAt ? ` (${step.completedAt})` : step.startedAt ? ` [running]` : '';
        console.log(`  ${step.step}. ${step.name}: ${step.status}${time}`);
      }
    } catch (err) {
      console.error('Error:', err);
      process.exit(1);
    }
  });

program
  .command('report')
  .description('查看工作流完整报告')
  .requiredOption('-r, --run-id <id>', '运行ID')
  .action(async (opts) => {
    const coordinator = new Coordinator(opts.runId, '', '');
    try {
      const report = await coordinator.getReport();
      console.log(report);
    } catch (err) {
      console.error('Error:', err);
      process.exit(1);
    }
  });

program.parse();