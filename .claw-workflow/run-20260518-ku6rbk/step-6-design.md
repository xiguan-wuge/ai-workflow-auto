# DESIGN REPORT



技术设计文档已输出至 `designs/capitalize-design.md`，要点如下：

**文件划分**
- `string.ts`（新建）：承载所有字符串工具函数
- `index.ts`（修改）：统一导出入口

**核心实现** 仅 3 行：
```typescript
export function capitalize(str: string): string {
  if (str.length === 0) return '';
  return str[0].toUpperCase() + str.slice(1);
}
```

**验收路径**：类型检查 → 构建验证 →（可选）单元测试覆盖

如需直接实现，告知即可。