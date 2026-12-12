import type { Post } from '@/types';

export const posts: Post[] = [
    {
        slug: 'react-hooks-form',
        title: '使用 React Hooks 优雅地管理表单状态',
        summary:
            '受控组件写多了容易变成样板代码地狱。这篇文章分享一个轻量的 useForm 思路，让表单逻辑回归清晰。',
        date: '2025-03-18',
        readingTime: 6,
        tags: ['React', 'Hooks'],
        content: `
## 为什么需要封装

当表单字段超过五个，\`useState\` 就会开始失控。每个字段一个 state、一个 onChange，
再加校验和重置逻辑，组件很快就膨胀了。

## 一个最小的 useForm

\`\`\`ts
function useForm<T extends Record<string, string>>(initial: T) {
  const [values, setValues] = useState(initial);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
  };

  const reset = () => setValues(initial);

  return { values, handleChange, reset };
}
\`\`\`

使用起来非常直观：

\`\`\`tsx
const { values, handleChange } = useForm({ email: '', password: '' });
// <input name="email" value={values.email} onChange={handleChange} />
\`\`\`

## 小结

> 好的抽象不是写得更少，而是读起来更清楚。

后续可以在此基础上叠加校验、错误提示与提交状态。
`,
    },
    {
        slug: 'typescript-practical-tips',
        title: 'TypeScript 实用技巧：从 any 走向类型安全',
        summary:
            '不要把 TypeScript 当带类型的 JavaScript 用。整理了 5 个日常开发中最能提升类型安全的小技巧。',
        date: '2025-02-27',
        readingTime: 8,
        tags: ['TypeScript'],
        content: `
## 1. 用 unknown 替代 any

\`any\` 会关闭类型检查，而 \`unknown\` 强制你先收窄类型再使用。

\`\`\`ts
function parse(json: string): unknown {
  return JSON.parse(json);
}
\`\`\`

## 2. 用 satisfies 保留字面量推断

\`\`\`ts
const routes = {
  home: '/',
  about: '/about',
} satisfies Record<string, string>;
\`\`\`

## 3. 用 as const 收窄数组

\`\`\`ts
const TAGS = ['React', 'TS', 'SCSS'] as const;
type Tag = (typeof TAGS)[number]; // 'React' | 'TS' | 'SCSS'
\`\`\`

## 4. 判别联合做状态机

\`\`\`ts
type State =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: string[] }
  | { status: 'error'; message: string };
\`\`\`

## 5. 善用工具类型

\`Partial\`、\`Pick\`、\`Omit\`、\`Record\` 能省掉大量手写接口的工作。
`,
    },
    {
        slug: 'scss-architecture',
        title: 'SCSS 架构：如何组织你的样式文件',
        summary:
            '项目一变大，样式就成了没人敢动的部分。分享一套我在中小型项目里验证过的 SCSS 分层方案。',
        date: '2025-01-15',
        readingTime: 5,
        tags: ['SCSS', 'CSS'],
        content: `
## 分层思路

1. **variables** —— 颜色、间距、断点，只放变量
2. **mixins** —— 可复用片段，如卡片、响应式断点
3. **global** —— reset 与全局基础样式
4. **组件样式** —— 与组件同名同目录，就近维护

## 使用 @use 而非 @import

\`@import\` 已被废弃，\`@use\` 有命名空间、只加载一次，更安全：

\`\`\`scss
@use './variables' as *;
@use './mixins' as *;
\`\`\`

## 命名约定

推荐 BEM：

\`\`\`scss
.post-card {
  &__title { /* ... */ }
  &--featured { /* ... */ }
}
\`\`\`

配合 SCSS 的 \`&\` 嵌套，结构清晰且不会污染全局。
`,
    },
    {
        slug: 'frontend-roadmap-2025',
        title: '我的 2025 前端学习路线',
        summary:
            '框架只是工具，底层能力才是护城河。整理一份我正在执行的年度学习计划，供同样在路上的人参考。',
        date: '2024-12-30',
        readingTime: 4,
        tags: ['成长', '前端'],
        content: `
## 一季度：夯实基础

- 重新通读 JavaScript 语言规范（重点：执行上下文、闭包、模块）
- 手写 Promise、防抖节流、深拷贝

## 二季度：工程化

- Vite 插件开发
- Monorepo 与包管理策略
- CI/CD 与自动化测试

## 三季度：性能与体验

- Core Web Vitals 优化
- 渲染性能分析（Performance 面板实战）

## 四季度：输出

- 每月至少两篇技术文章
- 维护一个开源小项目

> 学习路线不是目标，持续交付才是。
`,
    },
];