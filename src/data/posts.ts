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
    // ================= 👇 下面是新增的 6 篇文章 =================
    {
        slug: 'react-performance-optimization',
        title: 'React 渲染性能优化：从几行代码说起',
        summary:
            '组件又卡了？了解 React.memo、useMemo 和 useCallback 的正确使用姿势，避免无效的重复渲染。',
        date: '2025-04-10',
        readingTime: 7,
        tags: ['React', '性能优化'],
        content: `
## 为什么组件会重新渲染？

在 React 中，只要父组件重新渲染，子组件默认也会跟着重新渲染，即使它接收的 Props 没有发生任何改变。

我们可以通过几个简单的 API 来阻断这种“瀑布式”的渲染。

## 1. React.memo (针对组件)

如果子组件是一个纯展示组件，你可以用 \`React.memo\` 包裹它。它会对 Props 进行浅比较，如果没有变化，则跳过渲染。

\`\`\`tsx
const Child = React.memo(({ name }: { name: string }) => {
  console.log('渲染了！');
  return <div>{name}</div>;
});
\`\`\`

## 2. useCallback (针对函数)

如果把内联函数作为 Props 传给子组件，每次父组件渲染时，这个函数的引用都会改变，导致 \`React.memo\` 失效。

\`\`\`tsx
// ❌ 每次渲染都会创建新函数
<Child onClick={() => handleClick(id)} />

// ✅ 使用 useCallback 缓存函数引用
const handleChildClick = useCallback(() => {
  handleClick(id);
}, [id]);

<Child onClick={handleChildClick} />
\`\`\`

## 3. useMemo (针对计算结果)

如果组件里有一段非常耗时的计算逻辑，不要在渲染时直接执行，用 \`useMemo\` 缓存它的结果。

> 性能优化不是银弹，不要过早优化，先用 React DevTools Profiler 找到瓶颈。
`,
    },
    {
        slug: 'css-modern-layout',
        title: '告别 float：CSS 现代布局实战 (Flex & Grid)',
        summary:
            '还在用 float 和 position 做网页布局吗？这篇文章带你快速掌握 Flexbox 和 CSS Grid 的核心技巧。',
        date: '2025-03-05',
        readingTime: 6,
        tags: ['CSS', '布局'],
        content: `
## 一维布局的王者：Flexbox

Flex 布局非常适合做导航栏、垂直居中和水平排列。

\`\`\`css
.container {
  display: flex;
  justify-content: space-between; /* 两端对齐 */
  align-items: center; /* 垂直居中 */
}
\`\`\`

## 二维布局的霸主：CSS Grid

当你需要像表格一样，同时控制行和列时，Grid 是唯一的选择。它可以用几行代码实现极其复杂的卡片瀑布流布局。

\`\`\`css
.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}
\`\`\`

## 总结

- 宏观页面框架 ➡️ Grid
- 微观组件对齐 ➡️ Flex
`,
    },
    {
        slug: 'debounce-and-throttle',
        title: '手写防抖与节流：面试与实战的常客',
        summary:
            '搜索框疯狂发请求？滚动事件导致掉帧？弄懂防抖和节流，彻底解决高频触发带来的性能灾难。',
        date: '2025-02-10',
        readingTime: 5,
        tags: ['JavaScript', '性能优化'],
        content: `
## 防抖 (Debounce)

**原理**：事件被触发 n 秒后再执行回调，如果在这 n 秒内又被触发，则重新计时。
**场景**：搜索框输入联想、窗口 resize。

\`\`\`js
function debounce(fn, delay = 300) {
  let timer = null;
  return function (...args) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}
\`\`\`

## 节流 (Throttle)

**原理**：规定在一个单位时间内，只能触发一次函数。如果这个单位时间内触发多次函数，只有一次生效。
**场景**：滚动加载、鼠标拖拽。

\`\`\`js
function throttle(fn, delay = 300) {
  let lastTime = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastTime >= delay) {
      lastTime = now;
      fn.apply(this, args);
    }
  };
}
\`\`\`
`,
    },
    {
        slug: 'browser-caching-strategy',
        title: '前端必知必会：浏览器缓存策略',
        summary:
            '为什么发版后用户看到的还是旧页面？强缓存与协商缓存的区别，以及前端工程化中的最佳实践。',
        date: '2025-01-20',
        readingTime: 6,
        tags: ['浏览器', '工程化'],
        content: `
## 强缓存 (Strong Cache)

强缓存期间，浏览器完全不会向服务器发送请求，直接读取本地缓存。状态码通常为 \`200 (from disk cache)\`。

控制强缓存的响应头：
- \`Expires\` (HTTP/1.0)：绝对时间，受限于客户端时间不准。
- \`Cache-Control\` (HTTP/1.1)：相对时间（如 \`max-age=31536000\`）。

## 协商缓存 (Negotiation Cache)

当强缓存失效后，浏览器携带标识向服务器发起请求。如果资源没变，服务器返回 \`304 Not Modified\`，浏览器继续使用本地缓存。

控制协商缓存的响应头：
- \`ETag / If-None-Match\`：文件内容哈希（优先级高）。
- \`Last-Modified / If-Modified-Since\`：文件最后修改时间。

## 最佳实践

在 Vite 或 Webpack 中：
1. **HTML 文件**：禁止缓存（\`Cache-Control: no-cache\`），确保用户能拿到最新的 JS 路径。
2. **JS/CSS/图片**：开启强缓存，并使用文件 Hash 命名（如 \`index.a1b2c3.js\`），文件变化则 Hash 变化，自动请求新文件。
`,
    },
    {
        slug: 'react-state-management',
        title: '从 Context 到 Zustand：React 状态管理演进',
        summary:
            'Redux 太重，Context 性能差？来看看现代前端项目更轻量、更优雅的状态管理方案。',
        date: '2024-12-15',
        readingTime: 7,
        tags: ['React', '状态管理'],
        content: `
## Context 的痛点

React 原生的 \`Context\` 常用来做全局状态共享（如主题切换）。但它有一个致命缺点：**只要 Context 的值发生变化，所有使用了该 Context 的组件都会重新渲染**，即使组件只依赖了没变化的部分。

## 为什么选择 Zustand？

\`Zustand\` 是近年来极受欢迎的轻量级状态管理库。它没有 \`Provider\` 包裹，直接在组件外部定义 Store。

\`\`\`ts
import { create } from 'zustand';

const useStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
}));
\`\`\`

使用起来更是简单：

\`\`\`tsx
function Counter() {
  // ✅ 只有 count 变化时，该组件才会重新渲染
  const count = useStore((state) => state.count);
  const increment = useStore((state) => state.increment);
  
  return <button onClick={increment}>{count}</button>;
}
\`\`\`

> 对于中小型项目，Zustand 绝对是替代 Redux 的最佳选择。
`,
    },
    {
        slug: 'js-closure-and-scope',
        title: '深入理解 JavaScript 闭包与作用域',
        summary:
            '什么是闭包？为什么会导致内存泄漏？一篇文章彻底搞懂作用域链与闭包的本质。',
        date: '2024-11-20',
        readingTime: 6,
        tags: ['JavaScript', '基础'],
        content: `
## 什么是作用域？

作用域就是变量的可访问范围。JavaScript 采用**词法作用域**（静态作用域），即函数的作用域在函数定义时就已经确定了，而不是在调用时确定。

## 闭包的定义

闭包（Closure）是指**有权访问另一个函数作用域中变量的函数**。

简单来说，如果一个内部函数被传递到定义它的词法作用域之外执行，它依然能记住并访问原先的作用域，这就是闭包。

\`\`\`js
function outer() {
  let count = 0;
  return function inner() {
    count++;
    console.log(count);
  };
}

const counter = outer();
counter(); // 1
counter(); // 2
\`\`\`

\`inner\` 函数就是一个闭包。按照垃圾回收机制，\`outer\` 执行完毕后，它的内部变量 \`count\` 应该被销毁。但因为 \`inner\` 函数还在引用它，所以 \`count\` 得以保留。

## 闭包的应用场景

1. **数据私有化**：如上例的 \`count\`，外部无法直接修改，只能通过特定方法操作。
2. **防抖节流**：利用闭包保存定时器 \`timer\` 和上一次执行的时间 \`lastTime\`。
3. **React Hooks**：\`useState\` 底层大量使用了闭包来保存状态。
`,
    }
];