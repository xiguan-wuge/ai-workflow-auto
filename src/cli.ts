#!/usr/bin/env node

import { Command } from 'commander';
import { Coordinator } from './coordinator.js';
import * as fs from 'node:fs';
import * as path from 'node:path';

function generateRunId(): string {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const random = Math.random().toString(36).slice(2, 8);
  return `${date}-${random}`;
}

const program = new Command();

program
  .name('run-workflow')
  .description('AI Workflow Automation - 缺陷 → 分析 → 改代码 → 测试 → Review')
  .version('0.0.1');

program
  .command('run')
  .description('执行完整工作流')
  .requiredOption('-p, --path <path>', '项目路径')
  .requiredOption('-i, --issue <text>', '缺陷描述')
  .option('-r, --run-id <id>', '运行ID（不填则自动生成）')
  .action(async (opts) => {
    const runId = opts.runId || generateRunId();
    console.log(`[Team Lead] Starting workflow ${runId}`);
    console.log(`  Project: ${opts.path}`);
    console.log(`  Issue: ${opts.issue}`);

    const coordinator = new Coordinator(runId, opts.path, opts.issue);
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
      console.log(`Status: ${state.status}`);
      console.log(`Current Step: ${state.currentStep}`);
      console.log('\nSteps:');
      for (const step of state.steps) {
        console.log(`  ${step.step}. ${step.name}: ${step.status}`);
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