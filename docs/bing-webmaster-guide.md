# Bing Webmaster Tools 配置与运维操作指南（tizinet.club）

本指南对应正式域名 `https://tizinet.club`，涵盖上线后的站长后台人工配置步骤与日常监控项。

> **重要说明：** 以下涉及登录 Bing 账户、DNS 解析或授权的操作必须由站点管理员人工在浏览器中完成，无法在本地离线自动替代。

---

## 1. 网站验证（Site Verification）

1. 人工登录 [Bing Webmaster Tools](https://www.bing.com/webmasters)。
2. 点击 **Add a site**，输入 `https://tizinet.club`。
3. 推荐验证方式（任选其一）：
   - **DNS 验证（推荐）**：前往域名所在的 DNS 服务商（如 Cloudflare）添加一条按 Bing 提示生成的 `CNAME` 或 `TXT` 记录。
   - **Google Search Console 导入**：若你已在 GSC 验证过 `tizinet.club`，可直接在 Bing 后台选择从 GSC 授权导入。

---

## 2. Sitemap 提交

网站构建后已在根目录生成：
- Sitemap Index：`https://tizinet.club/sitemap-index.xml`
- URL 列表文件：`https://tizinet.club/sitemap-0.xml`

操作步骤：
1. 在 Bing Webmaster Tools 左侧菜单进入 **Sitemaps**。
2. 点击 **Submit sitemap**，填入 `https://tizinet.club/sitemap-index.xml`。
3. 检查状态是否变为 `Success`，并核对发现的 URL 数量（当前构建为 49 个可索引页面，已排除 `404.html`）。

---

## 3. IndexNow 验证与日常提交

本项目已内置 IndexNow Key 文件及增量提交脚本：
- Key 文件路径（上线后）：`https://tizinet.club/e7b4c9a2d1f04839a5c6b2e8d4f1093a.txt`（可通过环境变量 `INDEXNOW_KEY` 自定义替换，需同步重新构建发布）。

上线后操作流程：
1. 在浏览器访问 `https://tizinet.club/e7b4c9a2d1f04839a5c6b2e8d4f1093a.txt`，确认返回纯文本 Key。
2. 在本地运行校验与增量提交：
   ```bash
   # 仅预览将提交的 URL（不发请求）
   npm run indexnow -- --dry-run --all

   # 首次上线后手动全量提交一次
   npm run indexnow -- --all

   # 后续日常仅提交新增或内容发生变更的 URL（禁止每次构建无差别全量提交）
   npm run indexnow

   # 单独提交某一更新文章
   npm run indexnow -- --url https://tizinet.club/review/just-my-socks/
   ```
3. **注意事项**：IndexNow 接口返回 HTTP 200 或 202 仅表示已成功通知接收端，**不代表 Bing 已经收录该页面**。提交日志记录在 `docs/indexnow-log.jsonl`。

---

## 4. URL Inspection（URL 检查）

当核心落地页（如首页、`/ranking/value/`、新发布的 `/review/...`）上线或重大改版后：
1. 打开 Bing Webmaster Tools → **URL Inspection**。
2. 输入完整正式 URL（如 `https://tizinet.club/`），点击 **Inspect**。
3. 使用 **Live URL** 检查页面渲染状态、Canonical 指向（必须为 `https://tizinet.club/...`）以及结构化数据识别情况。

---

## 5. Search Performance（搜索表现）

每周在 **Search Performance** 面板重点跟踪以下主攻关键词的曝光（Impressions）、点击（Clicks）与平均排名：
- `机场推荐`、`机场节点`、`性价比机场`、`梯子推荐`
- `vpn`、`vpn机场`、`vpn节点`、`vpn推荐`

关注点击率（CTR）偏低但曝光较高的页面，优化对应页面的 `Title` 与 `Meta Description` 匹配度。

---

## 6. Index Coverage & Crawl Issues（索引覆盖与抓取问题）

1. 在 **Site Explorer / Index Coverage** 中核查是否存在误标记 `noindex`、`4xx/5xx` 错误或 Canonical 冲突。
2. 在 **Crawl Control / Crawl Issues** 中检查是否存在被 `robots.txt` 意外拦截的资源（本站 `robots.txt` 默认允许抓取所有公开 HTML 及 CSS/JS 资源，仅屏蔽 `/404.html`）。
