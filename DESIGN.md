# ai-comp-auto

> Workflow 测试场：验证 Claw Orchestrator 在组件库上的自动化处理能力

## 角色设定

**组件库负责人（Team Lead）**：负责协调流程、分配任务给专业工程师、最终验收。

## 工作流类型

### Defect Workflow（缺陷修复）

| 工程师 | 职责 |
|--------|------|
| **Analysis** | 缺陷分析、定位文件/函数、根因分析 |
| **Coder** | 根据分析结果执行代码修改 |
| **Testing** | 运行测试、构建验证 |
| **Review** | 代码质量把关、最终 Review |

流程：`Analysis → Coder → Testing → Review`

### Feature Workflow（功能开发）

| 工程师 | 职责 |
|--------|------|
| **Requirements** | 需求分析、User Story 拆分、技术约束分析 |
| **Design** | 架构设计、模块划分、技术方案制定 |
| **Coder** | 根据设计文档实现功能代码 |
| **Testing** | 运行测试、构建验证 |
| **Review** | 代码质量把关、最终 Review |

流程：`Requirements → Design → Coding → Testing → Review`

## 目录结构

```
ai-comp-auto/
├── CLAUDE.md
├── DESIGN.md
├── package.json
├── tsconfig.json
├── src/
│   ├── coordinator.ts      # Team Lead 协调逻辑
│   ├── cli.ts              # 命令行入口
│   ├── types.ts            # 类型定义
│   ├── steps/
│   │   ├── index.ts        # 统一导出
│   │   ├── prompts.ts      # 所有 prompt 模板
│   │   ├── defect/         # 缺陷修复 workflow steps
│   │   │   ├── index.ts
│   │   │   ├── analysis.ts
│   │   │   ├── coding.ts
│   │   │   ├── testing.ts
│   │   │   └── review.ts
│   │   └── feature/        # 功能开发 workflow steps
│   │       ├── index.ts
│   │       ├── requirements.ts
│   │       ├── design.ts
│   │       ├── coding.ts
│   │       ├── testing.ts
│   │       └── review.ts
└── configs/
    └── default.yaml
```

## CLI 用法

```bash
# 缺陷修复 workflow
npx tsx src/cli.ts run \
  --path /path/to/project \
  --issue "Calculator 显示 NaN" \
  --type defect

# 功能开发 workflow
npx tsx src/cli.ts run \
  --path /path/to/project \
  --issue "添加一个分页组件" \
  --type feature

# 查看状态
npx tsx src/cli.ts status --run-id <run-id>

# 查看完整报告
npx tsx src/cli.ts report --run-id <run-id>
```

## 工作流状态

- [x] 设计方案
- [x] 实现 coordinator.ts
- [x] 实现各 Step Agent
- [x] 实现 CLI
- [x] 支持 defect / feature 两种工作流
- [ ] 端到端测试（defect + feature）