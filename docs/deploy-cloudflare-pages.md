# GitHub 与 Cloudflare Pages 部署指南（tizinet.club）

## 一、项目技术特征

- **输出形态**：纯静态 HTML5 + 原生 CSS + 轻量原生 JS（零外部前端框架依赖）
- **构建命令**：`npm run build`
- **输出目录**：`dist`
- **Node.js 要求**：Node.js 18+（本地开发当前使用 Node.js 20.18.0）
- **GitHub 仓库**：`https://github.com/tangtang856/tizinet.club`

---

## 二、本地开发与构建验证

```bash
# 1. 安装依赖（如首次克隆）
npm install

# 2. 生成全站静态页面、Sitemap、robots.txt 与 IndexNow Key 文件
npm run build

# 3. 运行全量质量验收（构建 + 内容校验 + SEO 审计 + 站内链接检测）
npm run qa
```

在本地无任何 Web 服务器的情况下，也可以直接双击 `dist/index.html` 通过 `file://` 协议浏览整站、打开搜索弹窗以及使用 `/compare/index.html` 横向比较工具（全站资源与跳转链接均采用严格相对路径）。

---

## 三、Cloudflare Pages 部署步骤（人工操作）

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → 进入 **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
2. 授权并选择 GitHub 仓库 `tangtang856/tizinet.club`。
3. 配置构建参数：
   - **Production branch**：`main`
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`
   - **Root directory**：留空（`/`）
4. 如需自定义 IndexNow Key，可在 **Environment variables** 添加 `INDEXNOW_KEY`。
5. 点击 **Save and Deploy**。
6. 部署成功后，进入项目的 **Custom domains**，绑定正式域名 `tizinet.club`（及按需配置 `www.tizinet.club` 301 重定向至主域名 `tizinet.club`）。
7. 开启强制 HTTPS（Always Use HTTPS），确保全站与 Canonical（`https://tizinet.club/...`）完全一致。

---

## 四、上线后人工核验清单

- [ ] 访问 `https://tizinet.club/` 正常加载样式与交互脚本
- [ ] 访问 `https://tizinet.club/robots.txt` 返回正常内容并指向 Sitemap
- [ ] 访问 `https://tizinet.club/sitemap-index.xml` 与 `sitemap-0.xml` 返回 200 OK
- [ ] 访问 `https://tizinet.club/e7b4c9a2d1f04839a5c6b2e8d4f1093a.txt` 验证 IndexNow Key
- [ ] 使用 Chrome DevTools Lighthouse 对线上域名实测 Performance / SEO / Accessibility / Best Practices
