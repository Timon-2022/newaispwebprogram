#!/bin/bash

# AISP Website 部署脚本
# 用于自动化部署到 Vercel

set -e

echo "🚀 开始部署 AISP 网站..."

# 检查环境
if [ -z "$VERCEL_TOKEN" ]; then
    echo "❌ 错误: VERCEL_TOKEN 环境变量未设置"
    exit 1
fi

# 安装依赖
echo "📦 安装依赖..."
npm ci

# 运行测试
echo "🧪 运行测试..."
npm run test:ci

# 构建检查
echo "🔨 构建检查..."
npm run build

# 部署到 Vercel
echo "🌐 部署到 Vercel..."
if [ "$1" = "production" ]; then
    echo "📈 部署到生产环境..."
    vercel --prod --token $VERCEL_TOKEN
else
    echo "🔧 部署到预览环境..."
    vercel --token $VERCEL_TOKEN
fi

echo "✅ 部署完成!"

# 运行部署后检查
echo "🔍 运行部署后检查..."
if [ "$1" = "production" ]; then
    npm run test:e2e
fi

echo "🎉 部署流程完成!"