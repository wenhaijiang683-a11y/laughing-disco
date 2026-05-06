# HKEX Trading - 港股模拟交易平台

## 项目简介

港股模拟交易平台，支持：
- 前台：用户注册/登录、股票行情浏览、充值、提现、实名认证、银行卡绑定、在线客服（对接WB渠道）
- 后台：数据看板、用户管理、实名审核、充值/提现审核、股票管理、系统设置

## 技术栈

- 前端：React 19 + TypeScript + Vite + Tailwind CSS + shadcn/ui
- 后端：Hono + tRPC + Drizzle ORM
- 数据库：MySQL（推荐 PlanetScale 免费版）
- 部署：Netlify（前端 CDN + Serverless Functions）

## 部署步骤

### 第一步：注册 PlanetScale 数据库（免费）

1. 访问 https://planetscale.com，用 GitHub 账号登录
2. 创建数据库，名称随意（如 `hkex-db`）
3. 进入数据库 → Settings → Password → Generate New Password
4. 获取连接字符串，格式：
   ```
   mysql://用户名:密码@主机地址:3306/数据库名
   ```
5. 保存这个连接字符串，下一步需要

### 第二步：推送到 GitHub

1. 在 GitHub 创建私有仓库（如 `hkex-trading`）
2. 本地解压项目后执行：
   ```bash
   cd hkex-trading
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/你的用户名/hkex-trading.git
   git push -u origin main
   ```

### 第三步：Netlify 部署

1. 登录 https://app.netlify.com
2. 点击 "Add new site" → "Import an existing project"
3. 选择 GitHub 仓库 `hkex-trading`
4. 配置构建：
   - **Build command**: `npm run build`
   - **Publish directory**: `dist/public`
5. 点击 "Show advanced" → **Environment variables**，添加：
   - `DATABASE_URL` = PlanetScale 连接字符串（第一步获取的）
   - `APP_ID` = 任意值即可
   - `APP_SECRET` = 任意值即可
6. 点击 Deploy Site

### 第四步：初始化数据库

部署完成后，需要创建表结构和初始数据：

**方式一：本地执行（推荐）**
```bash
cd hkex-trading
# 修改 .env 文件里的 DATABASE_URL 为 PlanetScale 连接字符串
npm install
npm run db:push        # 创建数据库表
npx tsx db/seed.ts     # 创建默认管理员和股票数据
```

**方式二：Netlify CLI**
安装 Netlify CLI 后执行：
```bash
netlify login
netlify link
netlify functions:invoke api --data '{"path":"/db-push"}'
```

### 第五步：验证

1. 打开 Netlify 分配的域名（如 `https://xxx.netlify.app`）
2. 前台注册一个测试账号
3. 访问 `https://xxx.netlify.app/#/admin/login`
4. 用默认管理员账号登录：
   - 账号：`whxj`
   - 密码：`FF888999`
5. 后台应能看到注册用户数据

## 后台功能

| 路径 | 功能 |
|------|------|
| `/#/admin/login` | 后台登录 |
| `/#/admin/dashboard` | 数据看板 |
| `/#/admin/users` | 用户管理 |
| `/#/admin/auth-review` | 实名审核 |
| `/#/admin/bank-review` | 银行卡审核 |
| `/#/admin/recharge` | 充值订单审核 |
| `/#/admin/withdraw` | 提现订单审核 |
| `/#/admin/capital-flow` | 资金流水 |
| `/#/admin/market-control` | 大盘调控 |
| `/#/admin/user-profit` | 盈亏查询 |
| `/#/admin/ipo` | IPO管理 |
| `/#/admin/news` | 资讯管理 |
| `/#/admin/settings` | 系统设置 |
| `/#/admin/logs` | 操作日志 |
| `/#/admin/stocks` | 股票管理 |

## 注意事项

1. **Netlify Functions 免费额度**：每月 125,000 次调用，足够小型应用
2. **PlanetScale 免费额度**：每月 5 亿行读取 + 1000 万行写入
3. **冷启动**：Netlify Functions 首次调用可能有 1-2 秒延迟
4. **域名绑定**：在 Netlify Site settings → Domain management 中添加自定义域名

## 故障排除

### 页面显示 404
- 确认 Publish directory 是 `dist/public`
- 确认 `npm run build` 在本地能成功执行

### API 返回 404
- 检查 Netlify Functions 日志（Site overview → Functions → api）
- 确认 `DATABASE_URL` 环境变量已设置

### 数据库连接失败
- 确认 PlanetScale 连接字符串格式正确
- 确认数据库已执行 `npm run db:push` 创建表

### 前端调用 API 失败
- 打开浏览器 DevTools → Network 检查请求 URL
- 确认 `netlify.toml` 中的 redirect 规则已生效

## 自定义域名

在 Netlify Site settings → Domain management → Add custom domain 中绑定自己的域名。

## 开发命令

```bash
npm run dev        # 启动开发服务器（http://localhost:3000）
npm run build      # 构建生产版本
npm run check      # TypeScript 类型检查
npm run db:push    # 同步数据库结构
```
# trigger rebuild Wed May  6 11:29:13 CST 2026
