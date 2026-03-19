# 部署指南 - 包豪斯个人网站

## 🌐 线上部署步骤

### 方案一：GitHub Pages（推荐）
1. **访问** [GitHub](https://github.com) 并登录/注册
2. **创建新仓库**
   - 点击右上角 "+" → "New repository"
   - 仓库名: `bauhaus-personal-site`
   - 描述: 包豪斯风格个人网站
   - 选择: Public（公开）
   - 不勾选 "Initialize with README"
   - 点击 "Create repository"

3. **上传文件**
   - 在仓库页面，点击 "uploading an existing file"
   - 拖拽本文件夹所有文件到页面
   - 点击 "Commit changes"

4. **启用 GitHub Pages**
   - 进入仓库 → "Settings" → "Pages"
   - "Source": 选择 "Deploy from a branch"
   - "Branch": 选择 "main"，文件夹 "/ (root)"
   - 点击 "Save"
   - 等待1-2分钟，显示你的网站地址

5. **访问网站**
   - 地址: `https://你的用户名.github.io/bauhaus-personal-site`
   - 示例: `https://zhuanz.github.io/bauhaus-personal-site`

### 方案二：Vercel（更简单）
1. **访问** [Vercel](https://vercel.com) 并登录（可用 GitHub 账户）
2. **点击 "Add New" → "Project"**
3. **导入 GitHub 仓库**（需要先完成 GitHub 步骤1-3）
4. **点击 "Deploy"**
5. **自动获得域名**: `https://bauhaus-personal-site.vercel.app`

### 方案三：Netlify
1. **访问** [Netlify](https://netlify.com) 并登录
2. **拖拽本文件夹到上传区域**
3. **自动部署完成**
4. **获得域名**: `https://随机名称.netlify.app`

## 🔧 自定义域名（可选）

如果你有自己的域名：
1. 在域名注册商处添加 CNAME 记录
2. 在 GitHub Pages/Vercel/Netlify 设置中添加自定义域名
3. 等待 DNS 生效（最多24小时）

## 📊 网站统计（可选）

### 添加 Google Analytics
1. 注册 [Google Analytics](https://analytics.google.com)
2. 获取跟踪 ID: `UA-XXXXXXXXX-X`
3. 在 `index.html` 的 `<head>` 中添加：
```html
<!-- Global site tag (gtag.js) - Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=UA-XXXXXXXXX-X"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'UA-XXXXXXXXX-X');
</script>
```

### 添加访问统计
- **Vercel/Netlify** 自带基础统计
- **GitHub Pages** 需要第三方工具

## 🐛 常见问题

### 网站不更新
- 清除浏览器缓存
- 等待 GitHub Pages 缓存更新（最多10分钟）

### 样式/脚本不加载
- 检查文件路径是否正确
- 确保所有文件已上传

### 自定义域名不工作
- 检查 DNS 设置
- 等待 DNS 传播（最多24小时）

## 📞 支持

如有问题：
1. 查看 [GitHub Pages 文档](https://docs.github.com/pages)
2. 搜索相关错误信息
3. 联系我获取帮助

---

**部署时间：** 约10-15分钟  
**成本：** 免费  
**维护：** 几乎无需维护

祝你部署顺利！🚀