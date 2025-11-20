# Max Portfolio - 学习项目

一个使用 Next.js 构建的现代化个人 Portfolio 网站。

⚠️ **这是一个学习项目！** 所有组件都提供了详细的 TODO 注释，帮助你逐步学习和实现功能。

## 📚 开始学习

请先查看 `LEARNING_GUIDE.md` 了解学习路径和核心概念！

## 功能特性

- ✨ 现代化的 UI 设计，支持深色模式
- 📱 完全响应式设计，适配所有设备
- 🚀 使用 Next.js 14+ App Router
- 💅 使用 Tailwind CSS 进行样式设计
- 🔧 TypeScript 支持，类型安全
- 📦 模块化组件结构，易于维护和扩展

## 项目结构

```
maxprotfolio/
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── layout.tsx    # 根布局
│   │   ├── page.tsx      # 主页
│   │   └── globals.css   # 全局样式
│   └── components/       # React 组件
│       ├── Navbar.tsx    # 导航栏
│       ├── Hero.tsx      # 英雄区块
│       ├── About.tsx     # 关于我
│       ├── Skills.tsx    # 技能展示
│       ├── Projects.tsx  # 项目展示
│       └── Contact.tsx   # 联系方式
├── public/               # 静态资源
└── package.json          # 项目依赖
```

## 开始使用

### 安装依赖

```bash
npm install
```

### 运行开发服务器

```bash
npm run dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看网站。

### 构建生产版本

```bash
npm run build
```

### 启动生产服务器

```bash
npm start
```

## 自定义内容

### 更新个人信息

1. **Hero 组件** (`src/components/Hero.tsx`)
   - 修改姓名和职位
   - 更新介绍文字

2. **About 组件** (`src/components/About.tsx`)
   - 更新个人介绍
   - 修改统计数据

3. **Skills 组件** (`src/components/Skills.tsx`)
   - 添加或修改技能列表
   - 调整技能等级

4. **Projects 组件** (`src/components/Projects.tsx`)
   - 添加你的项目
   - 更新项目链接

5. **Contact 组件** (`src/components/Contact.tsx`)
   - 更新社交媒体链接
   - 配置联系表单处理

### 修改样式

项目使用 Tailwind CSS，你可以：
- 在组件中直接修改 Tailwind 类名
- 在 `globals.css` 中添加自定义样式
- 修改 `tailwind.config.js` 配置主题

## Next.js 学习要点

这个项目涵盖了以下 Next.js 核心概念：

1. **App Router**: 使用最新的 App Router 架构
2. **Server Components**: 默认组件为服务器组件
3. **Client Components**: 使用 `"use client"` 指令的客户端组件
4. **TypeScript**: 完整的类型支持
5. **Metadata API**: 在 `layout.tsx` 中配置 SEO
6. **模块化组件**: 组件化开发最佳实践
7. **样式方案**: Tailwind CSS 集成

## 技术栈

- **框架**: Next.js 16
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **UI**: 自定义组件

## 下一步

根据 Figma 设计稿，你可以：
1. 调整颜色方案和设计风格
2. 添加动画效果（可以使用 Framer Motion）
3. 集成联系表单后端服务
4. 添加博客功能
5. 优化 SEO 和性能

## 许可证

MIT License
