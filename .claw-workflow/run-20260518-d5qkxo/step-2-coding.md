# CODING REPORT



---

## 修改报告

### 1. 修改文件列表

| 文件路径 |
|---------|
| `packages/components/src/components/Calculator.vue` |

---

### 2. 文件 Diff

```diff
@@ -63,8 +63,8 @@ const calculate = (): number => {
       break
     case '/':
-      result = secondOperand !== 0 ? firstOperand.value! / secondOperand : 0
+      result = firstOperand.value! / secondOperand
       break
     default:
```

---

### 3. 修改摘要

**位置：** `Calculator.vue` — `calculate()` 函数，第 66 行

**缺陷：** 除法分支中的三元表达式 `secondOperand !== 0 ? ... : 0` 将所有除以零的情况统一返回 `0`，这违反了 IEEE 754 浮点运算规范——实际应返回 `Infinity`（非零 ÷ 零）或 `NaN`（零 ÷ 零）。

**修复：** 移除三元判断，让 JavaScript 引擎原生处理除零运算：

```typescript
// 修复前
result = secondOperand !== 0 ? firstOperand.value! / secondOperand : 0

// 修复后
result = firstOperand.value! / secondOperand
```

**效果：** `5 ÷ 0 =` 现在正确显示 `Infinity`，`0 ÷ 0 =` 显示 `NaN`。