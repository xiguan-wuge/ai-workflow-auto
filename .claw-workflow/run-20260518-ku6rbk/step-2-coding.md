# CODING REPORT



修改已完成。以下是修改报告：

---

# CHANGE REPORT

## 1. 修改的文件列表

| 文件 | 操作 |
|------|------|
| `packages/utils/src/string.ts` | 新建 |
| `packages/utils/src/index.ts` | 修改 |

## 2. Diff

**packages/utils/src/string.ts**（新建）
```diff
+ export function capitalize(str: string): string {
+   if (str.length === 0) return '';
+   return str[0].toUpperCase() + str.slice(1);
+ }
```

**packages/utils/src/index.ts**
```diff
  // @ai-workflow/utils - Common utilities placeholder
  // This package is reserved for future common utilities
- export {};
+ export { capitalize } from './string';
```

## 3. 修改摘要

- 新建 `packages/utils/src/string.ts`，导出 `capitalize(str: string): string` 函数
  - 空字符串返回空字符串
  - 非空字符串首字符大写，其余部分保留
- 修改 `packages/utils/src/index.ts`，重新导出 `capitalize`

类型检查和构建验证尚未执行（需要用户授权 `pnpm` 命令）。如需验证，请告知。