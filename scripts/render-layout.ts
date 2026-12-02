import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import {
  BUILD_DATE,
  CONTACT_EMAIL,
  CONTACT_TELEGRAM,
  CONTACT_TELEGRAM_URL,
  SITE_DOMAIN,
  SITE_NAME,
  canonicalFor,
  escHtml,
  relPath,
  rootPrefix
} from "./site-config";

function assetVersion(relAsset: string): string {
  const full = path.join(process.cwd(), relAsset);
  if (!fs.existsSync(full)) return BUILD_DATE;
  return crypto.createHash("sha256").update(fs.readFileSync(full)).digest("hex").slice(0, 10);
}

const CSS_VERSION = assetVersion("src/assets/css/style.css");
const MAIN_JS_VERSION = assetVersion("src/assets/js/main.js");
const COMPARE_JS_VERSION = assetVersion("src/assets/js/compare.js");
const SITE_DATA_VERSION = `${BUILD_DATE}-${CSS_VERSION.slice(0, 6)}`;

export interface BreadcrumbItem {
  label: string;
  targetFile?: string;
}

export interface PageMeta {
  fileRelPath: string;
  title: string;
  description: string;
  keywords?: string;
  robots?: string;
  ogType?: "website" | "article";
  publishedAt?: string;
  updatedAt?: string;
  activeNav?: "home" | "recommend" | "ranking" | "review" | "compare" | "guides" | "blog";
  breadcrumbs?: BreadcrumbItem[];
  schemas?: Array<Record<string, unknown>>;
  extraScripts?: string[];
  bodyHtml: string;
}

const NAV_ITEMS: Array<{ id: NonNullable<PageMeta["activeNav"]>; label: string; target: string }> = [
  { id: "home", label: "首页", target: "index.html" },
  { id: "recommend", label: "机场推荐", target: "recommend/index.html" },
  { id: "ranking", label: "机场排行", target: "ranking/overall/index.html" },
  { id: "review", label: "机场评测", target: "review/index.html" },
  { id: "compare", label: "机场对比", target: "compare/index.html" },
  { id: "guides", label: "使用教程", target: "guides/index.html" },
  { id: "blog", label: "博客文章", target: "blog/index.html" }
];

export function renderBreadcrumb(fileRelPath: string, items?: BreadcrumbItem[]): {
  html: string;
  schema?: Record<string, unknown>;
} {
  if (!items || items.length === 0) return { html: "" };
  const parts = items.map((item, idx) => {
    const isLast = idx === items.length - 1;
    if (!isLast && item.targetFile) {
      return `<a href="${escHtml(relPath(fileRelPath, item.targetFile))}">${escHtml(item.label)}</a>`;
    }
    return `<span aria-current="page">${escHtml(item.label)}</span>`;
  });

  const html = `<nav class="breadcrumb container" aria-label="面包屑导航">${parts.join(
    ' <span aria-hidden="true">/</span> '
  )}</nav>`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      item: item.targetFile ? canonicalFor(item.targetFile) : canonicalFor(fileRelPath)
    }))
  };

  return { html, schema };
}

export function renderLayout(meta: PageMeta): string {
  const {
    fileRelPath,
    title,
    description,
    keywords = "机场推荐,机场节点,性价比机场,梯子推荐,vpn,vpn机场,vpn节点,vpn推荐",
    robots = "index, follow",
    ogType = "website",
    publishedAt,
    updatedAt,
    activeNav,
    breadcrumbs,
    schemas = [],
    extraScripts = [],
    bodyHtml
  } = meta;

  const prefix = rootPrefix(fileRelPath);
  const canonical = canonicalFor(fileRelPath);
  const cssHref = `${relPath(fileRelPath, "assets/css/style.css")}?v=${CSS_VERSION}`;
  const faviconHref = relPath(fileRelPath, "assets/images/favicon.svg");
  const siteDataSrc = `${relPath(fileRelPath, "assets/js/site-data.js")}?v=${SITE_DATA_VERSION}`;
  const mainJsSrc = `${relPath(fileRelPath, "assets/js/main.js")}?v=${MAIN_JS_VERSION}`;

  const bc = renderBreadcrumb(fileRelPath, breadcrumbs);
  const allSchemas = [...schemas];
  if (bc.schema) allSchemas.push(bc.schema);

  const schemaTags = allSchemas
    .map(
      (s) =>
        `<script type="application/ld+json">${JSON.stringify(s).replace(/</g, "\\u003c")}</script>`
    )
    .join("\n  ");

  const navLinksHtml = NAV_ITEMS.map((item) => {
    const cls = activeNav === item.id ? ' class="is-active"' : "";
    return `<a href="${escHtml(relPath(fileRelPath, item.target))}"${cls}>${escHtml(item.label)}</a>`;
  }).join("\n        ");

  const mobileNavHtml = NAV_ITEMS.map(
    (item) => `<a href="${escHtml(relPath(fileRelPath, item.target))}">${escHtml(item.label)}</a>`
  ).join("\n      ");

  const extraScriptTags = extraScripts
    .map((s) => {
      const ver = s.endsWith("compare.js") ? COMPARE_JS_VERSION : MAIN_JS_VERSION;
      return `<script src="${escHtml(relPath(fileRelPath, s))}?v=${ver}" defer></script>`;
    })
    .join("\n  ");

  return `<!DOCTYPE html>
<html lang="zh-CN" data-root-prefix="${escHtml(prefix)}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escHtml(title)}</title>
  <meta name="description" content="${escHtml(description)}">
  <meta name="keywords" content="${escHtml(keywords)}">
  <meta name="robots" content="${escHtml(robots)}">
  <link rel="canonical" href="${escHtml(canonical)}">
  <link rel="icon" type="image/svg+xml" href="${escHtml(faviconHref)}">
  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="${SITE_NAME}">
  <meta property="og:title" content="${escHtml(title)}">
  <meta property="og:description" content="${escHtml(description)}">
  <meta property="og:url" content="${escHtml(canonical)}">
  <meta property="og:locale" content="zh_CN">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${escHtml(title)}">
  <meta name="twitter:description" content="${escHtml(description)}">
  ${publishedAt ? `<meta property="article:published_time" content="${escHtml(publishedAt)}">` : ""}
  ${updatedAt ? `<meta property="article:modified_time" content="${escHtml(updatedAt)}">` : ""}
  <link rel="stylesheet" href="${escHtml(cssHref)}">
  ${schemaTags}
</head>
<body>
  <a class="skip-link" href="#main-content">跳到主要内容</a>

  <div class="top-strip">
    <div class="container top-strip-inner">
      <span>2027 中文机场与 VPN 节点透明资料库 · 14 家品牌参数 · 100 篇选型文章 · 30 篇实操教程</span>
      <span>快速入口：<a href="${escHtml(relPath(fileRelPath, "ranking/value/index.html"))}">每 GB 性价比榜</a> · <a href="${escHtml(relPath(fileRelPath, "compare/index.html"))}">2–4 家同屏对比</a></span>
    </div>
  </div>

  <header class="site-header">
    <div class="container header-inner">
      <a class="site-logo" href="${escHtml(relPath(fileRelPath, "index.html"))}">
        <span class="logo-mark" aria-hidden="true">T</span>
        <span>${SITE_NAME}</span>
        <span class="logo-tag">Bento 资料库</span>
      </a>

      <nav class="main-nav" aria-label="主导航">
        ${navLinksHtml}
      </nav>

      <div class="header-actions">
        <button id="contact-open-btn" class="btn-contact" type="button" aria-label="联络我们">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          <span>联络我们</span>
        </button>
        <button id="search-open-btn" class="btn-search" type="button" aria-label="站内搜索">
          <span>搜索</span>
        </button>
        <button id="mobile-menu-toggle" class="btn-menu" type="button" aria-expanded="false" aria-controls="mobile-drawer">
          <span>菜单</span>
        </button>
      </div>
    </div>

    <nav id="mobile-drawer" class="mobile-drawer" aria-label="移动端导航">
      ${mobileNavHtml}
      <button id="mobile-contact-btn" class="mobile-drawer-contact" type="button">联络我们（Gmail / Telegram）</button>
    </nav>
  </header>

  <main id="main-content">
    ${bc.html}
    ${bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <h2 class="footer-title">${SITE_NAME} · 机场与 VPN 节点资讯门户</h2>
          <p style="margin:0;font-size:0.88rem;line-height:1.65;">
            专注整理中文机场节点、VPN 套餐参数、参考测速档案、客户端配置教程与选型方法论。坚持透明数据核验与联盟链接披露，反对虚假宣传。
          </p>
        </div>

        <div>
          <h3 class="footer-title">核心栏目</h3>
          <ul class="footer-links">
            <li><a href="${escHtml(relPath(fileRelPath, "recommend/index.html"))}">机场推荐专题</a></li>
            <li><a href="${escHtml(relPath(fileRelPath, "ranking/overall/index.html"))}">综合排行榜</a></li>
            <li><a href="${escHtml(relPath(fileRelPath, "ranking/value/index.html"))}">性价比排行榜</a></li>
            <li><a href="${escHtml(relPath(fileRelPath, "compare/index.html"))}">机场横向对比</a></li>
            <li><a href="${escHtml(relPath(fileRelPath, "guides/index.html"))}">使用教程中心</a></li>
          </ul>
        </div>

        <div>
          <h3 class="footer-title">资料与百科</h3>
          <ul class="footer-links">
            <li><a href="${escHtml(relPath(fileRelPath, "review/index.html"))}">独立机场评测</a></li>
            <li><a href="${escHtml(relPath(fileRelPath, "blog/index.html"))}">选型指南文章</a></li>
            <li><a href="${escHtml(relPath(fileRelPath, "glossary/index.html"))}">网络知识百科</a></li>
            <li><a href="${escHtml(relPath(fileRelPath, "sitemap-index.xml"))}">XML Sitemap</a></li>
          </ul>
        </div>

        <div>
          <h3 class="footer-title">站点规范与合规</h3>
          <ul class="footer-links">
            <li><a href="${escHtml(relPath(fileRelPath, "editorial-policy/index.html"))}">编辑政策与评分依据</a></li>
            <li><a href="${escHtml(relPath(fileRelPath, "about/index.html"))}">关于我们</a></li>
            <li><a href="${escHtml(relPath(fileRelPath, "contact/index.html"))}">联系方式与纠错</a></li>
            <li><a href="${escHtml(relPath(fileRelPath, "privacy-policy/index.html"))}">隐私政策</a></li>
            <li><a href="${escHtml(relPath(fileRelPath, "disclaimer/index.html"))}">免责声明</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© 2027 ${SITE_NAME}（${SITE_DOMAIN}）</span>
        <span>最近构建核验日期：${BUILD_DATE}</span>
      </div>
    </div>
  </footer>

  <div id="search-modal" class="search-modal" aria-hidden="true" role="dialog" aria-label="站内搜索">
    <div class="search-dialog">
      <div class="search-top">
        <input id="site-search-input" type="search" placeholder="搜索机场、教程、协议或关键词（如：性价比、IEPL、小火箭）..." aria-label="搜索关键词">
        <button id="search-close-btn" class="btn btn-outline btn-sm" type="button">关闭</button>
      </div>
      <div id="site-search-results" class="search-results"></div>
    </div>
  </div>

  <div id="contact-modal" class="search-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
    <div class="contact-dialog">
      <div class="contact-modal-head">
        <div>
          <span class="contact-kicker">官方直联通道 · Official Contact</span>
          <h2 id="contact-modal-title" class="contact-modal-title">联络我们｜商务合作与资料勘误</h2>
          <p class="contact-modal-sub">欢迎服务商提交公开套餐收录申请、节点测速参数勘误或洽谈站点推广合作。</p>
        </div>
        <button id="contact-close-btn" class="btn btn-outline btn-sm" type="button" aria-label="关闭联络窗口">关闭</button>
      </div>

      <div class="contact-grid">
        <div class="contact-card">
          <div class="contact-card-top">
            <span class="contact-icon contact-icon-gmail" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            </span>
            <div>
              <div class="contact-channel-name">Gmail 官方邮箱</div>
              <span class="badge badge-blue">24 小时内邮件回复</span>
            </div>
          </div>
          <p class="contact-channel-desc">适用于品牌资料提交、官方价格变动核验通知与正式商务合作对接。</p>
          <div class="contact-account-box"><code>${escHtml(CONTACT_EMAIL)}</code></div>
          <div class="contact-card-actions">
            <a class="btn btn-primary btn-sm" href="mailto:${escHtml(CONTACT_EMAIL)}?subject=${encodeURIComponent(`[${SITE_NAME}] 商务合作 / 资料勘误联系`)}">发送 Gmail 邮件</a>
            <button type="button" class="btn btn-outline btn-sm" data-copy-code="${escHtml(CONTACT_EMAIL)}">复制邮箱</button>
          </div>
        </div>

        <div class="contact-card">
          <div class="contact-card-top">
            <span class="contact-icon contact-icon-tg" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </span>
            <div>
              <div class="contact-channel-name">Telegram（TLG）</div>
              <span class="badge badge-green">即时沟通 · 优先响应</span>
            </div>
          </div>
          <p class="contact-channel-desc">适用于快速确认套餐勘误、补充测速数据及站点广告/收录合作沟通。</p>
          <div class="contact-account-box"><code>${escHtml(CONTACT_TELEGRAM)}</code></div>
          <div class="contact-card-actions">
            <a class="btn btn-primary btn-sm" href="${escHtml(CONTACT_TELEGRAM_URL)}" target="_blank" rel="noopener noreferrer">前往 Telegram 联系</a>
            <button type="button" class="btn btn-outline btn-sm" data-copy-code="${escHtml(CONTACT_TELEGRAM)}">复制 TLG</button>
          </div>
        </div>
      </div>

      <div class="contact-modal-foot">
        <span>编审原则声明：本站坚持公开透明核验，不接受付费掩盖客观缺点或虚构评分的修改请求。</span>
        <a href="${escHtml(relPath(fileRelPath, "contact/index.html"))}">查看完整联络页 →</a>
      </div>
    </div>
  </div>

  <script src="${escHtml(siteDataSrc)}" defer></script>
  <script src="${escHtml(mainJsSrc)}" defer></script>
  ${extraScriptTags}
</body>
</html>
`;
}
