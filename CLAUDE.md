# ai-comp-auto

> Workflow 测试场：验证 Claw Orchestrator 在组件库上的自动化处理能力

## 角色设定

**组件库负责人（Team Lead）**：负责协调流程、分配任务给专业工程师、最终验收。

| 工程师 | 职责 |
|--------|------|
| **Analysis 工程师** | 缺陷分析、定位文件/函数、根因分析 |
| **Coder 工程师** | 根据分析结果执行代码修改 |
| **Testing 工程师** | 运行测试、构建验证 |
| **Review 工程师** | 代码质量把关、最终 Review |

## 目标

走通 AI 自动化路径：`缺陷描述` → `分析` → `改代码` → `测试` → `Review`

## 目录结构

```
ai-comp-auto/
├── DESIGN.md              # 工作流设计方案
├── src/
│   ├── coordinator.ts     # Team Lead 协调逻辑（待实现）
│   ├── cli.ts             # 命令行入口（待实现）
│   ├── types.ts           # 类型定义（待实现）
│   └── steps/
│       ├── analysis.ts    # Analysis 工程师（待实现）
│       ├── coding.ts       # Coder 工程师（待实现）
│       ├── testing.ts      # Testing 工程师（待实现）
│       └── review.ts       # Review 工程师（待实现）
└── configs/
    └── default.yaml       # 默认 workflow 配置
```

## 测试目标库

`/Users/xiguan-wuge/codespace/AI/ai-workflow` — Vue 3 组件库（monorepo）

- packages/components/ — 组件（Calculator、HelloWorld、NoData）
- packages/utils/ — 工具函数

## Claw Orchestrator

引擎位置：`/tmp/claw-orchestrator`，提供 SessionManager API。

## 工作流状态

- [x] 设计方案已确认
- [ ] 实现 coordinator.ts
- [ ] 实现各 Step Agent
- [ ] 实现 CLI
- [ ] 端到端测试

## 参考文档

- [DESIGN.md](./DESIGN.md) — 完整设计方案
- Claw Orchestrator: `/tmp/claw-orchestrator/CLAUDE.md`