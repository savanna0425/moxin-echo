# Vercel 部署指南

本指南将帮助您将 Moxin Echo 项目部署到 Vercel 公网上。

## 方法一：通过 Vercel 网页界面部署（推荐）

### 步骤 1：准备代码仓库

1. **初始化 Git 仓库**（如果还没有）
   ```bash
   cd moxin-echo
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **创建 GitHub/GitLab/Bitbucket 仓库**
   - 访问 [GitHub](https://github.com) 并登录
   - 点击右上角 "+" → "New repository"
   - 输入仓库名称（如：`moxin-echo`）
   - 选择 Public 或 Private
   - **不要**初始化 README、.gitignore 或 license
   - 点击 "Create repository"

3. **推送代码到远程仓库**
   ```bash
   git remote add origin https://github.com/你的用户名/moxin-echo.git
   git branch -M main
   git push -u origin main
   ```

### 步骤 2：在 Vercel 上部署

1. **注册/登录 Vercel**
   - 访问 [vercel.com](https://vercel.com)
   - 点击 "Sign Up" 或 "Log In"
   - 使用 GitHub 账号登录（推荐，方便后续集成）

2. **导入项目**
   - 登录后，点击 "Add New..." → "Project"
   - 在 "Import Git Repository" 中，选择你的 GitHub 仓库
   - 如果没有看到仓库，点击 "Adjust GitHub App Permissions" 授权访问

3. **配置项目**
   - **Framework Preset**: Next.js（应该自动检测）
   - **Root Directory**: 如果项目在子目录，设置为 `moxin-echo`，否则留空
   - **Build Command**: `npm run build`（默认）
   - **Output Directory**: `.next`（默认）
   - **Install Command**: `npm install`（默认）

4. **环境变量**（如果需要）
   - 如果有环境变量，在 "Environment Variables" 中添加
   - 本项目目前不需要环境变量

5. **部署**
   - 点击 "Deploy" 按钮
   - 等待构建完成（通常 1-3 分钟）
   - 部署成功后，会显示 "Congratulations! Your project has been deployed."

### 步骤 3：访问网站

- 部署完成后，Vercel 会自动生成一个 URL，格式如：`https://moxin-echo.vercel.app`
- 点击 URL 即可访问你的网站
- 每次推送代码到 main 分支，Vercel 会自动重新部署

## 方法二：通过 Vercel CLI 部署

### 步骤 1：安装 Vercel CLI

```bash
npm install -g vercel
```

### 步骤 2：登录 Vercel

```bash
vercel login
```

这会打开浏览器，让你登录 Vercel 账号。

### 步骤 3：在项目目录中部署

```bash
cd moxin-echo
vercel
```

按照提示操作：
- **Set up and deploy?** → 输入 `Y`
- **Which scope?** → 选择你的账号或团队
- **Link to existing project?** → 输入 `N`（首次部署）
- **What's your project's name?** → 输入项目名称（如：`moxin-echo`）
- **In which directory is your code located?** → 输入 `./`（当前目录）

### 步骤 4：生产环境部署

```bash
vercel --prod
```

这会部署到生产环境，并获得一个永久的 URL。

## 配置自定义域名（可选）

1. **在 Vercel 项目设置中添加域名**
   - 进入项目 Dashboard
   - 点击 "Settings" → "Domains"
   - 输入你的域名（如：`www.moxin-echo.com`）
   - 按照提示配置 DNS 记录

2. **配置 DNS**
   - 在你的域名注册商处添加 CNAME 记录
   - 指向 Vercel 提供的地址（通常是 `cname.vercel-dns.com`）

## 常见问题排查

### 1. 构建失败

**问题**: 构建时出现错误

**解决方案**:
- 检查 `package.json` 中的依赖是否正确
- 确保所有必要的文件都已提交到 Git
- 查看 Vercel 构建日志中的详细错误信息

### 2. 图片加载失败

**问题**: 外部图片无法显示

**解决方案**:
- 检查 `next.config.js` 中的 `images.domains` 配置
- 确保所有外部图片域名都已添加到配置中

### 3. 环境变量问题

**问题**: 某些功能在生产环境不工作

**解决方案**:
- 在 Vercel 项目设置中添加必要的环境变量
- 确保环境变量名称和值正确

## 部署检查清单

在部署前，请确认：

- [ ] 代码已推送到 Git 仓库
- [ ] `package.json` 中的依赖完整
- [ ] `next.config.js` 配置正确
- [ ] 所有外部图片域名已添加到 `images.domains`
- [ ] 本地测试 `npm run build` 成功
- [ ] 没有硬编码的本地路径或 localhost URL

## 后续维护

### 自动部署

- 每次推送到 main 分支，Vercel 会自动触发部署
- 可以在 Vercel Dashboard 中查看部署历史

### 预览部署

- 每次创建 Pull Request，Vercel 会自动创建预览部署
- 可以在 PR 中直接查看预览链接

### 回滚部署

- 在 Vercel Dashboard 中，可以轻松回滚到之前的部署版本

## 性能优化建议

1. **启用 Vercel Analytics**（可选）
   - 在项目设置中启用 Analytics
   - 查看网站性能和用户行为数据

2. **配置缓存策略**
   - Vercel 自动优化静态资源缓存
   - 可以通过 `vercel.json` 进一步配置

3. **使用 Vercel Edge Functions**（如需要）
   - 对于需要低延迟的功能，可以使用 Edge Functions

## 联系支持

如果遇到问题：
- 查看 [Vercel 文档](https://vercel.com/docs)
- 访问 [Vercel 社区](https://github.com/vercel/vercel/discussions)
- 联系 Vercel 支持团队

