# REQUIREMENTS REPORT



根据对项目结构的探索分析，以下是需求分析报告：

---

## 需求分析报告：capitalize 字符串工具函数

### 1. 功能概述

在 `@ai-workflow/utils` 包中添加一个 `capitalize` 工具函数，用于将字符串的首字母转为大写，其余字符保持不变。

### 2. 核心用例（User Story 格式）

```
作为一名前端开发者，
我希望在处理用户输入或数据展示时能够方便地将单词首字母大写，
以便统一文本格式，提升 UI 展示效果。

验收场景：
- capitalize("hello")       → "Hello"
- capitalize("world")       → "World"
- capitalize("apple banana") → "Apple banana"
- capitalize("")            → ""
- capitalize("a")          → "A"
- capitalize("123abc")     → "123abc"（数字开头不变化）
```

### 3. 涉及的模块/文件

| 文件路径 | 操作类型 | 说明 |
|---|---|---|
| `packages/utils/src/index.ts` | 修改 | 添加 capitalize 函数导出 |
| `packages/utils/src/string.ts` | 新增 | 实现 capitalize 函数 |

> 注：如果后续还有其他字符串工具函数，建议统一放在 `string.ts` 中管理。

### 4. 技术约束

- **框架无关**：utils 包应保持对 Vue/React 等框架的中立，不引入 UI 框架依赖
- **TypeScript**：必须提供完整类型声明，函数签名：`capitalize(str: string): string`
- **空字符串保护**：输入空字符串时返回空字符串，不抛异常
- **Vite 构建**：符合现有 `vite.config.ts` 的 ESM 库构建配置

### 5. 验收标准

- [ ] `capitalize` 函数导出于 `packages/utils/src/index.ts`
- [ ] TypeScript 类型声明为 `(str: string) => string`
- [ ] 通过以下测试用例：
  - `"hello"` → `"Hello"`
  - `""` → `""`
  - `"a"` → `"A"`
  - `"123abc"` → `"123abc"`
- [ ] `pnpm build` 成功，dist 输出包含该函数
- [ ] 类型检查通过：`pnpm --filter @ai-workflow/utils exec tsc --noEmit`

---

需求已分析完毕。如需继续实现，请告知。