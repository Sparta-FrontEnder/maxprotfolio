# Next.js Portfolio 学习指南

这是一个学习项目，所有组件都提供了详细的 TODO 注释，帮助你逐步实现功能。

## 📚 学习路径

### 第 1 步: 理解项目结构

首先熟悉 Next.js App Router 的项目结构：
- `src/app/page.tsx` - 主页面
- `src/app/layout.tsx` - 根布局
- `src/components/` - React 组件目录

### 第 2 步: 从简单的组件开始

建议按照以下顺序实现组件：

1. **About.tsx** - 最简单的组件，主要是静态内容
   - 学习：JSX 语法、Tailwind CSS 类名、响应式设计

2. **Skills.tsx** - 学习数据渲染和数组 map
   - 学习：数组操作、动态样式、进度条实现

3. **Projects.tsx** - 学习复杂数据结构
   - 学习：TypeScript 接口、嵌套数据渲染、条件渲染

4. **Hero.tsx** - 学习 React Hooks
   - 学习：useState、useEffect、条件渲染

5. **Contact.tsx** - 学习表单处理
   - 学习：表单状态管理、事件处理、受控组件

6. **Navbar.tsx** - 最复杂的组件
   - 学习：事件监听、条件样式、响应式菜单

## 🎯 核心概念学习点

### 1. Server Components vs Client Components

```tsx
// 服务器组件（默认）- 不需要 "use client"
export default function About() {
  return <div>...</div>;
}

// 客户端组件 - 需要使用 "use client"
"use client";
export default function Navbar() {
  const [state, setState] = useState();
  return <div>...</div>;
}
```

**何时使用 Client Components?**
- 需要使用 React Hooks (useState, useEffect)
- 需要事件监听器 (onClick, onChange)
- 需要使用浏览器 API (window, document)

### 2. useState Hook

```tsx
const [count, setCount] = useState(0);
// count 是当前值
// setCount 是更新函数
```

### 3. useEffect Hook

```tsx
useEffect(() => {
  // 副作用逻辑
  // 例如：添加事件监听器
  
  return () => {
    // 清理函数（可选）
    // 例如：移除事件监听器
  };
}, [依赖数组]);
```

### 4. 条件渲染

```tsx
{isVisible && <div>显示内容</div>}
{isVisible ? <div>A</div> : <div>B</div>}
```

### 5. 条件样式

```tsx
className={`base-class ${condition ? 'class-a' : 'class-b'}`}
```

### 6. 数组 map

```tsx
{items.map((item) => (
  <div key={item.id}>{item.name}</div>
))}
```

### 7. 事件处理

```tsx
const handleClick = (e) => {
  e.preventDefault();
  // 处理逻辑
};

<button onClick={handleClick}>点击</button>
```

### 8. 表单受控组件

```tsx
const [value, setValue] = useState('');

<input
  value={value}
  onChange={(e) => setValue(e.target.value)}
/>
```

## 🛠️ Tailwind CSS 常用类

### 布局
- `flex` - Flexbox 布局
- `grid` - Grid 布局
- `flex-col` - 纵向排列
- `items-center` - 垂直居中
- `justify-between` - 两端对齐
- `gap-4` - 间距

### 响应式
- `md:grid-cols-2` - 在 md 断点以上显示 2 列
- `hidden md:flex` - 在移动端隐藏，桌面端显示
- `sm:px-6` - 在 sm 断点以上使用更大的内边距

### 样式
- `rounded-lg` - 圆角
- `shadow-md` - 阴影
- `hover:shadow-xl` - hover 时阴影变大
- `transition-all` - 过渡动画
- `bg-blue-600` - 背景色
- `text-white` - 文字颜色

## 📖 参考资源

### Next.js 官方文档
- [Next.js 学习](https://nextjs.org/learn)
- [App Router 文档](https://nextjs.org/docs/app)
- [组件文档](https://nextjs.org/docs/app/building-your-application/routing/loading-ui-and-streaming)

### React 文档
- [React Hooks](https://react.dev/reference/react)
- [useState](https://react.dev/reference/react/useState)
- [useEffect](https://react.dev/reference/react/useEffect)

### Tailwind CSS
- [Tailwind 文档](https://tailwindcss.com/docs)
- [响应式设计](https://tailwindcss.com/docs/responsive-design)

## 💡 调试技巧

1. **使用 console.log** 查看变量值
2. **浏览器开发者工具** 检查元素和样式
3. **Next.js 错误页面** 查看编译错误
4. **TypeScript 类型检查** 确保类型正确

## 🎨 根据 Figma 设计调整

当你准备好根据 Figma 设计稿调整时：

1. **颜色方案** - 在组件中修改 Tailwind 颜色类
2. **间距** - 调整 padding、margin、gap 值
3. **字体** - 在 `layout.tsx` 中配置字体
4. **布局** - 根据设计调整 grid/flex 布局
5. **动画** - 添加更多过渡效果

## ✅ 完成检查清单

- [ ] About 组件完成
- [ ] Skills 组件完成
- [ ] Projects 组件完成
- [ ] Hero 组件完成（包含动画）
- [ ] Contact 表单功能正常
- [ ] Navbar 滚动效果正常
- [ ] Navbar 移动端菜单正常
- [ ] 所有链接都能正常跳转
- [ ] 响应式设计在所有设备正常
- [ ] 深色模式支持（如果设计稿有）

## 🚀 下一步

完成基础功能后，可以尝试：

1. 添加动画库（Framer Motion）
2. 集成联系表单后端（EmailJS、Formspree）
3. 添加博客功能
4. 优化 SEO
5. 添加国际化支持
6. 性能优化（图片优化、代码分割）

加油！慢慢来，一步一步实现！💪

