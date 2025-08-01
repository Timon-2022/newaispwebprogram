# AISP Website 部署指南

## 🚀 快速部署

### 前置要求

1. **Node.js 18+** - 确保安装了Node.js 18或更高版本
2. **npm或yarn** - 包管理器
3. **Git** - 版本控制
4. **Vercel账户** - 用于部署（推荐）

### 本地开发环境设置

```bash
# 1. 克隆项目
git clone <repository-url>
cd aisp-website

# 2. 安装依赖
npm install

# 3. 复制环境变量模板
cp .env.example .env.local

# 4. 配置环境变量
# 编辑 .env.local 文件，填入必要的配置

# 5. 启动开发服务器
npm run dev
```

访问 http://localhost:3000 查看网站。

## 🌐 生产环境部署

### 方式一：Vercel部署（推荐）

#### 1. 通过Vercel Dashboard部署

1. 登录 [Vercel Dashboard](https://vercel.com/dashboard)
2. 点击 "New Project"
3. 导入GitHub仓库
4. 配置环境变量
5. 点击 "Deploy"

#### 2. 通过Vercel CLI部署

```bash
# 安装Vercel CLI
npm install -g vercel

# 登录Vercel
vercel login

# 部署到预览环境
vercel

# 部署到生产环境
vercel --prod
```

#### 3. 环境变量配置

在Vercel Dashboard中配置以下环境变量：

```bash
# 基本配置
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_SITE_NAME=AISP
NODE_ENV=production

# API配置
API_SECRET_KEY=your-secure-api-key

# 邮件服务
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
CONTACT_EMAIL=contact@aisp.com

# 分析和监控
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
SENTRY_DSN=your-sentry-dsn

# 安全配置
JWT_SECRET=your-jwt-secret-256-bit
ENCRYPTION_KEY=your-encryption-key-256-bit
```

### 方式二：Docker部署

#### 1. 构建Docker镜像

```bash
# 构建镜像
docker build -t aisp-website .

# 运行容器
docker run -p 3000:3000 aisp-website
```

#### 2. 使用Docker Compose

创建 `docker-compose.yml` 文件：

```yaml
version: '3.8'
services:
  aisp-website:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_SITE_URL=https://your-domain.com
    restart: unless-stopped
```

运行：

```bash
docker-compose up -d
```

### 方式三：传统服务器部署

#### 1. 服务器准备

```bash
# 更新系统
sudo apt update && sudo apt upgrade -y

# 安装Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 安装PM2
sudo npm install -g pm2

# 安装Nginx
sudo apt install nginx -y
```

#### 2. 项目部署

```bash
# 克隆项目
git clone <repository-url> /var/www/aisp-website
cd /var/www/aisp-website

# 安装依赖
npm ci --only=production

# 构建项目
npm run build

# 使用PM2启动
pm2 start npm --name "aisp-website" -- start
pm2 save
pm2 startup
```

#### 3. Nginx配置

创建 `/etc/nginx/sites-available/aisp-website`：

```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

启用站点：

```bash
sudo ln -s /etc/nginx/sites-available/aisp-website /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

## 🔒 SSL证书配置

### 使用Let's Encrypt

```bash
# 安装Certbot
sudo apt install certbot python3-certbot-nginx -y

# 获取SSL证书
sudo certbot --nginx -d your-domain.com -d www.your-domain.com

# 自动续期
sudo crontab -e
# 添加以下行：
# 0 12 * * * /usr/bin/certbot renew --quiet
```

## 📊 监控和日志

### 1. 应用监控

#### Vercel Analytics
```bash
# 在Vercel Dashboard中启用Analytics
# 无需额外配置，自动收集数据
```

#### 自定义监控
```bash
# 健康检查端点
curl https://your-domain.com/api/health

# 性能监控
# 查看Vercel Dashboard中的性能指标
```

### 2. 错误追踪

#### Sentry配置
```bash
# 在Sentry中创建项目
# 配置DSN环境变量
SENTRY_DSN=your-sentry-dsn
```

### 3. 日志管理

#### Vercel日志
```bash
# 查看部署日志
vercel logs

# 查看函数日志
vercel logs --follow
```

#### 服务器日志
```bash
# PM2日志
pm2 logs aisp-website

# Nginx日志
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

## 🔄 CI/CD配置

### GitHub Actions

项目已包含 `.github/workflows/deploy.yml` 文件，配置了自动化部署流程。

#### 设置Secrets

在GitHub仓库设置中添加以下Secrets：

```bash
VERCEL_TOKEN=your-vercel-token
VERCEL_ORG_ID=your-org-id
VERCEL_PROJECT_ID=your-project-id
```

#### 工作流程

1. **代码推送** → 触发工作流
2. **运行测试** → 单元测试和类型检查
3. **构建项目** → 生成生产版本
4. **部署预览** → PR创建预览环境
5. **部署生产** → main分支部署到生产
6. **运行E2E测试** → 验证部署结果
7. **性能检查** → Lighthouse性能测试

## 🛠️ 故障排除

### 常见问题

#### 1. 构建失败

```bash
# 检查Node.js版本
node --version  # 应该是18+

# 清理缓存
npm cache clean --force
rm -rf node_modules package-lock.json
npm install

# 检查TypeScript错误
npm run type-check
```

#### 2. 环境变量问题

```bash
# 检查环境变量
echo $NEXT_PUBLIC_SITE_URL

# 验证.env文件
cat .env.local
```

#### 3. 部署后页面404

```bash
# 检查路由配置
# 确保next.config.ts中的rewrites配置正确

# 检查静态文件生成
npm run build
ls -la .next/static/
```

#### 4. 性能问题

```bash
# 分析包大小
npm run analyze

# 检查Core Web Vitals
# 使用Chrome DevTools或Lighthouse
```

### 调试工具

#### 1. 本地调试

```bash
# 启用调试模式
DEBUG=* npm run dev

# 查看构建分析
ANALYZE=true npm run build
```

#### 2. 生产调试

```bash
# 启用详细日志
NODE_ENV=production DEBUG=* npm start

# 检查内存使用
node --inspect npm start
```

## 📋 部署检查清单

### 部署前检查

- [ ] 所有测试通过
- [ ] 构建成功
- [ ] 环境变量配置完成
- [ ] SSL证书配置
- [ ] 域名DNS配置
- [ ] 监控和日志配置

### 部署后验证

- [ ] 网站可正常访问
- [ ] 所有页面加载正常
- [ ] 表单功能正常
- [ ] 移动端显示正常
- [ ] SEO标签正确
- [ ] 性能指标达标
- [ ] 错误监控正常

### 定期维护

- [ ] 依赖更新（每月）
- [ ] 安全补丁（及时）
- [ ] 性能监控（每周）
- [ ] 备份验证（每月）
- [ ] SSL证书续期（自动）

## 📞 支持联系

如果在部署过程中遇到问题，请联系：

- **技术支持**: tech@aisp.com
- **紧急联系**: emergency@aisp.com
- **文档更新**: docs@aisp.com

---

*本部署指南涵盖了多种部署方式，请根据实际需求选择合适的部署方案。建议在生产环境中使用Vercel部署，以获得最佳的性能和开发体验。*