# Claw Workflow 设计方案

> 角色：组件库负责人（Team Lead），负责管理 + 将任务分配给专业 Agent

---

## 整体架构

```
CLI 触发（Team Lead 下达任务）
    │
    ▼
┌─────────────────────────────────────────────────────────┐
│                WorkflowCoordinator                       │
│              （Team Lead 角色：监督流程，分配任务）          │
└─────────────────────────────────────────────────────────┘
    │
    ├──────────────────────────────────▶ 【Analysis 工程师】
    │                                       缺陷分析 + 定位
    │◀──────────────────────────────────── 输出：分析报告
    │
    ├──────────────────────────────────▶ 【Coder 工程师】
    │                                       执行代码修改
    │◀──────────────────────────────────── 输出：修改记录 + Diff
    │
    ├──────────────────────────────────▶ 【Testing 工程师】
    │                                       运行测试 + 构建验证
    │◀──────────────────────────────────── 输出：测试报告 + 构建结果
    │
    └──────────────────────────────────▶ 【Review 工程师】
                                            代码 Review + 把关
                                            输出：Review 报告（Markdow
```

## 角色定义

| 角色 | 引擎 | 职责 |
|------|------|------|
| **Team Lead（我）** | — | 协调流程、分配任务、最终验收 |
| **Analysis 工程师** | Session (sonnet) | 缺陷分析、定位文件/函数、根因分析 |
| **Coder 工程师** | Session (sonnet) | 根据分析结果执行代码修改 |
| **Testing 工程师** | Session (sonnet) | 运行测试、构建验证 |
| **Review 工程师** | Session (haiku) | 代码质量把关、Review |

## 输出格式

**所有输出均为 Markdown**，便于阅读和归档。

### Step 1 - Analysis 输出
```markdown
# 缺陷分析报告

## 原始描述
...

## 定位结果
- **涉及文件**：[文件路径]
- **涉及函数**：[函数名]
- **根因分析**：[...]
- **影响范围**：[...]
```

### Step 2 - Coder 输出
```markdown
# 代码修改报告

## 修改文件
- [文件路径]

## Diff
```diff
- 删除行
+ 新增行
```

## 变更摘要
...
```

### Step 3 - Testing 输出
```markdown
# 测试验证报告

## 构建结果
✅ / ❌

## 测试结果
- 单元测试：✅ 12 passed
- 构建产物：dist/ 生成成功

## 测试日志
...
```

### Step 4 - Review 输出
```markdown
# Code Review 报告

## 修改文件
| 文件 | 变更类型 | Review 结论 |
|------|---------|------------|
| a.ts | 修改 | ✅ 通过 |
| b.ts | 新增 | ⚠️ 建议 |

## 质量评估
...

## 待改进项
...
```

## 步骤间衔接

- 每个 Step 完成后，结果写入 `.claw-workflow/run-{id}/step-{n}-{name}.md`
- 下一个 Step 从文件读取上下文
- 支持从任意 Step 断点恢复

## 状态持久化

```typescript
interface WorkflowState {
  runId: string;
  projectPath: string;
  issue: string;
  currentStep: number;
  status: 'running' | 'completed' | 'failed';
  stepOutputs: string[];  // 文件路径列表
  startedAt: string;
  completedAt?: string;
}
```

## CLI 用法

```bash
# 完整流程
node run-workflow.js --path /path/to/project --issue "Calculator 组件在值为 0 时显示 NaN"

# 从指定 Step 恢复
node run-workflow.js --resume run-2026-05-19-abc123 --step 3

# 查看状态
node run-workflow.js --status run-2026-05-19-abc123

# 查看报告
node run-workflow.js --report run-2026-05-19-abc123
```

## 输出产物

```
.claw-workflow/run-{id}/
├── state.json              # 状态快照
├── step-1-analysis.md     # 分析报告
├── step-2-coding.md        # 修改报告
├── step-3-testing.md       # 测试报告
└── step-4-review.md        # 最终 Review 报告
```

## 目录结构

```
ai-comp-auto/
├── CLAUDE.md
├── DESIGN.md
├── src/
│   ├── coordinator.ts       # Team Lead 协调逻辑
│   ├── cli.ts               # 命令行入口
│   ├── types.ts             # 类型定义
│   └── steps/
│       ├── analysis.ts      # Analysis 工程师
│       ├── coding.ts        # Coder 工程师
│       ├── testing.ts       # Testing 工程师
│       └── review.ts        # Review 工程师
├── configs/
│   └── default.yaml
└── .claw-workflow/          # 运行产物（gitignore）
```

## 技术选型

| 组件 | 选择 | 理由 |
|------|------|------|
| **工作流引擎** | SessionManager（claw-orchestrator）| 持久化 Session、多引擎支持 |
| **步骤隔离** | 每个 Step 独立 Session | 断点续跑、互不干扰 |
| **状态存储** | 本地 JSON 文件 | 简单、调试友好 |
| **输出格式** | Markdown | 阅读友好、可归档、可对比 |
| **协调逻辑** | 独立 TypeScript 脚本 | 不修改原仓库源码 |

## 触发方式

**Phase 1（当前）**：CLI 触发，走通自动化路径

**Phase 2（后续扩展）**：
- Webhook 触发
- GitHub Issue 自动触发
- MCP Server 接入

---

## 已确认项

- ✅ 4 步：Analysis → Coder → Testing → Review
- ✅ 无需并行
- ✅ 输出格式：Markdown
- ✅ 触发方式：CLI（Phase 1）
- ✅ 角色设定：Team Lead 作为协调者，下放任务给专业工程师