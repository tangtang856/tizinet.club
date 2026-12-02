import {
  AIRPORTS,
  calcEffectiveGb,
  calcPerGbCny,
  formatCurrency,
  getAirportBySlug
} from "../src/data/airports";
import { GLOSSARY } from "../src/data/articles";
import { getBrandTdk } from "../src/data/brand-tdk";
import { ALL_BLOG_ARTICLES, ALL_GUIDES } from "../src/data/content-index";
import { RECOMMEND_TOPICS, REVIEWS } from "../src/data/reviews";
import {
  BUILD_DATE,
  CONTACT_EMAIL,
  CONTACT_TELEGRAM,
  CONTACT_TELEGRAM_URL,
  SITE_DOMAIN,
  SITE_NAME,
  canonicalFor,
  escHtml,
  relPath
} from "./site-config";
import { PageMeta } from "./render-layout";
import { renderNodeBenchmarkSection, renderPagerNav } from "./render-pages-core";

function renderSidebar(
  fromFile: string,
  tocItems: Array<{ id: string; label: string }>,
  relatedTopicSlugs: string[],
  extraLinks: Array<{ label: string; target: string }> = []
): string {
  const topics = RECOMMEND_TOPICS.filter((t) => relatedTopicSlugs.includes(t.slug));
  return `<aside class="sidebar" aria-label="文章侧边栏">
    <div class="sidebar-box">
      <h3>文章目录</h3>
      <ul class="toc-list">
        ${tocItems.map((i) => `<li><a href="#${escHtml(i.id)}">${escHtml(i.label)}</a></li>`).join("")}
      </ul>
    </div>
    <div class="sidebar-box">
      <h3>相关推荐专题</h3>
      <ul class="side-links">
        ${(topics.length > 0 ? topics : RECOMMEND_TOPICS.slice(0, 4))
          .map((t) => `<li><a href="${escHtml(relPath(fromFile, `recommend/${t.slug}/index.html`))}">${escHtml(t.name)}推荐</a></li>`)
          .join("")}
      </ul>
    </div>
    <div class="sidebar-box">
      <h3>站内延伸与最新更新</h3>
      <ul class="side-links">
        ${extraLinks
          .map((l) => `<li><a href="${escHtml(relPath(fromFile, l.target))}">${escHtml(l.label)}</a></li>`)
          .join("")}
        <li><a href="${escHtml(relPath(fromFile, "ranking/overall/index.html"))}">2027 综合排行榜</a></li>
        <li><a href="${escHtml(relPath(fromFile, "ranking/value/index.html"))}">性价比排行榜（每 GB 折算）</a></li>
        <li><a href="${escHtml(relPath(fromFile, "compare/index.html"))}">机场横向对比工具</a></li>
      </ul>
    </div>
  </aside>`;
}

export function buildReviewPages(): PageMeta[] {
  const hubFrom = "review/index.html";
  const hub: PageMeta = {
    fileRelPath: hubFrom,
    title: "2027 独立机场评测列表：14 家主流品牌 17 项标准资料核查 - TiziNet.club",
    description:
      "汇总微风网络 Breezenet、暮光网络、飞猫云、无忧、灵猫、闪跃 FlashLeap、隐形人、飞V等 14 家机场独立评测，严格区分公开资料与未实测项。",
    activeNav: "review",
    breadcrumbs: [{ label: "首页", targetFile: "index.html" }, { label: "机场评测" }],
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "独立机场评测列表",
        itemListElement: REVIEWS.map((r, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: r.h1,
          url: canonicalFor(`review/${r.slug}/index.html`)
        }))
      }
    ],
    bodyHtml: `
      <header class="page-header">
        <div class="container">
          <span class="badge badge-blue">17 项标准评测模板</span>
          <h1>独立机场评测汇总</h1>
          <p class="section-subtitle">所有评测严格区隔「官方公开资料」「编辑整理资料」「实际测试结果（如未测则明示）」与「尚未核实资料」。</p>
        </div>
      </header>
      <section class="section">
        <div class="container">
          <div class="grid grid-2">
            ${REVIEWS.map((r) => {
              const ap = getAirportBySlug(r.slug);
              return `<article class="card card-hover">
                <div class="card-meta"><span>核验：${escHtml(r.updatedAt)}</span><span>·</span><span>${escHtml(ap?.lineSummary || "")}</span></div>
                <h2 class="card-title"><a href="${escHtml(relPath(hubFrom, `review/${r.slug}/index.html`))}">${escHtml(r.h1)}</a></h2>
                <p style="margin:0;color:var(--text-secondary);font-size:0.93rem;">${escHtml(r.oneLineConclusion)}</p>
                <div class="card-footer">
                  <a class="btn btn-outline btn-sm" href="${escHtml(relPath(hubFrom, `airport/${r.slug}/index.html`))}">品牌资料页</a>
                  <a class="btn btn-primary btn-sm" href="${escHtml(relPath(hubFrom, `review/${r.slug}/index.html`))}">阅读评测 →</a>
                </div>
              </article>`;
            }).join("\n            ")}
          </div>
        </div>
      </section>
    `
  };

  const detailPages: PageMeta[] = REVIEWS.map((r, idx) => {
    const from = `review/${r.slug}/index.html`;
    const ap = getAirportBySlug(r.slug)!;
    const tdk = getBrandTdk(ap);
    const prevR = REVIEWS[(idx - 1 + REVIEWS.length) % REVIEWS.length];
    const nextR = REVIEWS[(idx + 1) % REVIEWS.length];
    const prevAp = getAirportBySlug(prevR.slug)!;
    const nextAp = getAirportBySlug(nextR.slug)!;
    const relatedBlogs = ALL_BLOG_ARTICLES.filter(
      (b) =>
        b.h1.includes(tdk.shortName) ||
        b.directAnswer.includes(tdk.shortName) ||
        b.sections.some((s) => s.paragraphs.some((p) => p.includes(tdk.shortName)))
    ).slice(0, 4);
    const toc = [
      { id: "conclusion", label: "一句话结论与资料属性" },
      { id: "intro", label: "机场基本介绍" },
      { id: "plans", label: "套餐价格表" },
      { id: "routes", label: "节点与测速参考数据" },
      { id: "clients", label: "客户端支持" },
      { id: "ai-streaming", label: "AI 与流媒体支持" },
      { id: "pros-cons", label: "优缺点分析" },
      { id: "audience", label: "适合人群与注意事项" },
      { id: "faq", label: "常见问题 FAQ" },
      { id: "sources", label: "数据来源与核验日期" }
    ];

    const bodyHtml = `
      <header class="page-header">
        <div class="container">
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            <span class="badge badge-blue">独立评测</span>
            <span class="badge">发布：${escHtml(r.publishedAt)}</span>
            <span class="badge">最后核验：${escHtml(r.updatedAt)}</span>
          </div>
          <h1>${escHtml(ap.name)} 深度评测：${escHtml(tdk.shortName)}如何？套餐与节点测速全解析</h1>
          <p class="section-subtitle">${escHtml(ap.tagline)}</p>
        </div>
      </header>
      <div class="container article-layout">
        <article class="article-body">
          <section id="conclusion">
            <div class="callout callout-info">
              <div class="callout-title">一句话结论</div>
              <p style="margin:0;">${escHtml(r.oneLineConclusion)}</p>
            </div>
            <div class="callout callout-warn">
              <div class="callout-title">信息来源与实测边界区分</div>
              <ul class="bullet-list" style="margin:0;">
                <li><strong>公开套餐与节点测速参考：</strong>价格、流量及各地区延迟/吞吐参考表提取自 <code>jiediantuijian.shop</code> 公开评测档案（${escHtml(r.updatedAt)}）。</li>
                <li><strong>编辑整理资料：</strong>每 GB 成本折算、计费陷阱提示与适用人群归类。</li>
                <li><strong>本地多运营商说明：</strong>不同省份电信/联通/移动实际速度与晚高峰负载存在差异，建议首月月付自行验证。</li>
                <li><strong>待核实补充：</strong>${escHtml(ap.unverifiedFields.join("；"))}。</li>
              </ul>
            </div>
          </section>

          <section id="intro">
            <h2>一、机场基本介绍与官方直达</h2>
            ${r.overviewParagraphs.map((p) => `<p>${escHtml(p)}</p>`).join("")}
            <div style="display:flex;flex-wrap:wrap;gap:0.65rem;align-items:center;margin-top:0.85rem;">
              <a class="btn btn-primary btn-sm" href="${escHtml(ap.affiliateUrl)}" target="_blank" rel="nofollow sponsored noopener noreferrer">前往 ${escHtml(ap.name)} 官网</a>
              <a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, `airport/${ap.slug}/index.html`))}">查看品牌资料卡片</a>
              ${ap.couponCode ? `<span class="badge badge-green">公开优惠码：${escHtml(ap.couponCode)}</span>` : ""}
            </div>
          </section>

          <section id="plans">
            <h2>二、套餐价格表（读取自统一数据库）</h2>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr><th>套餐名称</th><th>价格</th><th>计费周期</th><th>标称流量</th><th>折算可用流量</th><th>每 GB 成本</th></tr>
                </thead>
                <tbody>
                  ${ap.plans
                    .map((p) => {
                      const perGb = calcPerGbCny(p);
                      return `<tr>
                    <td><strong>${escHtml(p.name)}</strong></td>
                    <td>${escHtml(formatCurrency(p.price, p.currency))}</td>
                    <td>${escHtml(p.billingCycle)}</td>
                    <td>${p.trafficGb}GB</td>
                    <td>${calcEffectiveGb(p)}GB（${p.defaultMultiplier}x）</td>
                    <td>${perGb !== null ? `¥${perGb.toFixed(3)}/GB` : "尚未核实"}</td>
                  </tr>`;
                    })
                    .join("")}
                </tbody>
              </table>
            </div>
          </section>

          <section id="routes">
            <h2>三、节点线路与测速参考数据</h2>
            <p><strong>线路架构摘要：</strong>${escHtml(ap.lineSummary)} ｜ <strong>支持协议：</strong>${escHtml(ap.protocols.join(" / "))}</p>
            <p><strong>覆盖地区：</strong>${escHtml(ap.regions.join("、"))}</p>
            <ul class="bullet-list">
              ${r.nodeAndRouteNotes.map((n) => `<li>${escHtml(n)}</li>`).join("")}
            </ul>
            ${renderNodeBenchmarkSection(ap.slug)}
          </section>

          <section id="clients">
            <h2>四、客户端支持</h2>
            <p><strong>兼容生态：</strong>${escHtml(ap.clientSupport.join("、"))} ｜ <strong>设备限制：</strong>${escHtml(ap.deviceLimit || "尚未核实")}</p>
            <ul class="bullet-list">
              ${r.clientNotes.map((n) => `<li>${escHtml(n)}</li>`).join("")}
            </ul>
          </section>

          <section id="ai-streaming">
            <h2>五、AI 与流媒体支持（公开说明）</h2>
            <p><strong>AI 支持：</strong>${escHtml((ap.aiSupport || ["尚未核实"]).join("；"))}</p>
            <p><strong>流媒体支持：</strong>${escHtml((ap.streamingSupport || ["尚未核实"]).join("；"))}</p>
            <ul class="bullet-list">
              ${r.aiStreamingNotes.map((n) => `<li>${escHtml(n)}</li>`).join("")}
            </ul>
          </section>

          <section id="pros-cons">
            <h2>六、优点与缺点分析</h2>
            <h3>优点分析</h3>
            <ul class="bullet-list">${ap.advantages.map((x) => `<li>${escHtml(x)}</li>`).join("")}</ul>
            <h3>缺点与短板</h3>
            <ul class="bullet-list">${ap.disadvantages.map((x) => `<li>${escHtml(x)}</li>`).join("")}</ul>
          </section>

          <section id="audience">
            <h2>七、适合人群与购买前注意事项</h2>
            <h3>适合人群</h3>
            <ul class="bullet-list">${ap.suitableFor.map((x) => `<li>${escHtml(x)}</li>`).join("")}</ul>
            <h3>购买前注意事项</h3>
            <ul class="bullet-list">${r.beforeYouBuy.map((x) => `<li>${escHtml(x)}</li>`).join("")}</ul>
          </section>

          <section id="faq">
            <h2>八、常见问题 FAQ</h2>
            <div class="faq-list">
              ${r.faq
                .map(
                  (f) => `<details class="faq-item"><summary>${escHtml(f.q)}</summary><p>${escHtml(f.a)}</p></details>`
                )
                .join("")}
            </div>
          </section>

          <section id="compare-related">
            <h2>九、相关机场横向比较</h2>
            <p>可直接在横向比较工具中将 <strong>${escHtml(ap.name)}</strong> 与其它品牌并排对照：</p>
            <p>
              <a class="btn btn-primary btn-sm" href="${escHtml(relPath(from, "compare/index.html"))}?brands=${escHtml([ap.slug, ...r.compareWithSlugs].slice(0, 4).join(","))}">一键对比 ${escHtml(ap.name)} 与候选品牌 →</a>
            </p>
          </section>

          <section id="sources">
            <h2>十、数据来源与最后核验日期</h2>
            <ul class="bullet-list">
              ${ap.sources.map((s) => `<li>${escHtml(s)}</li>`).join("")}
            </ul>
            <p><strong>最后核验日期：</strong>${escHtml(r.updatedAt)}（任何官网临时调价或入口变动，请以实时结算页面为准）</p>
          </section>

          ${
            relatedBlogs.length > 0
              ? `<div class="related-cluster">
            <h3>延伸对比与选型文章</h3>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
              ${relatedBlogs
                .map(
                  (b) =>
                    `<a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, `blog/${b.slug}/index.html`))}">${escHtml(b.h1)}</a>`
                )
                .join("")}
            </div>
          </div>`
              : ""
          }

          ${renderPagerNav(
            from,
            { label: "上一篇评测", title: `${prevAp.name} 评测`, targetFile: `review/${prevR.slug}/index.html` },
            { label: `全部 ${REVIEWS.length} 篇评测`, targetFile: "review/index.html" },
            { label: "下一篇评测", title: `${nextAp.name} 评测`, targetFile: `review/${nextR.slug}/index.html` }
          )}
        </article>

        ${renderSidebar(
          from,
          toc,
          ap.categories,
          r.compareWithSlugs.map((slug) => ({
            label: `${getAirportBySlug(slug)?.name || slug} 评测`,
            target: `review/${slug}/index.html`
          }))
        )}
      </div>
    `;

    return {
      fileRelPath: from,
      title: tdk.reviewTitle,
      description: tdk.reviewDesc,
      keywords: tdk.reviewKeywords,
      activeNav: "review",
      ogType: "article",
      publishedAt: r.publishedAt,
      updatedAt: r.updatedAt,
      breadcrumbs: [
        { label: "首页", targetFile: "index.html" },
        { label: "机场评测", targetFile: "review/index.html" },
        { label: `${ap.name} 评测` }
      ],
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: `${ap.name} 深度评测：${tdk.shortName}如何？套餐与节点测速全解析`,
          description: tdk.reviewDesc,
          datePublished: r.publishedAt,
          dateModified: r.updatedAt,
          author: { "@type": "Organization", name: SITE_NAME },
          publisher: { "@type": "Organization", name: SITE_NAME }
        }
      ],
      bodyHtml
    };
  });

  return [hub, ...detailPages];
}

export function buildGuidePages(): PageMeta[] {
  const hubFrom = "guides/index.html";
  const platforms = [...new Set(ALL_GUIDES.map((g) => g.platform))];
  const hub: PageMeta = {
    fileRelPath: hubFrom,
    title: "机场与 VPN 客户端使用教程中心（全平台 30 篇实操指南） - TiziNet.club",
    description:
      "手把手配置全平台代理客户端（共 30 篇）：涵盖 Windows、macOS、iOS、Android、Linux、路由器、终端代理及常见断流排障教程。",
    activeNav: "guides",
    breadcrumbs: [{ label: "首页", targetFile: "index.html" }, { label: "使用教程" }],
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "客户端使用教程列表",
        itemListElement: ALL_GUIDES.map((g, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: g.h1,
          url: canonicalFor(`guides/${g.slug}/index.html`)
        }))
      }
    ],
    bodyHtml: `
      <header class="page-header">
        <div class="container">
          <span class="badge badge-blue">全平台配置指南 · 共 ${ALL_GUIDES.length} 篇教程</span>
          <h1>客户端使用教程中心</h1>
          <p class="section-subtitle">建议优先从官方开源仓库或正规应用商店下载客户端，再导入机场订阅并开启规则分流。</p>
        </div>
      </header>
      <section class="section">
        <div class="container">
          <div class="compare-controls" style="justify-content:space-between;">
            <div class="filter-bar" style="margin-bottom:0;">
              <button type="button" class="btn btn-primary btn-sm is-active" data-filter-btn="all">全部 (${ALL_GUIDES.length})</button>
              ${platforms
                .map(
                  (p) =>
                    `<button type="button" class="btn btn-outline btn-sm" data-filter-btn="${escHtml(p)}">${escHtml(p)}</button>`
                )
                .join("")}
            </div>
            <input id="hub-filter-input" class="form-input" type="search" placeholder="筛选教程关键词（如：TUN、小火箭、WSL2）..." aria-label="筛选教程">
          </div>
          <div class="grid grid-3">
            ${ALL_GUIDES.map(
              (g) => `<article class="card card-hover" data-filter-card="${escHtml(g.platform)}">
              <span class="badge">${escHtml(g.platform)}</span>
              <h2 class="card-title"><a href="${escHtml(relPath(hubFrom, `guides/${g.slug}/index.html`))}">${escHtml(g.h1)}</a></h2>
              <p style="margin:0;color:var(--text-secondary);font-size:0.92rem;">${escHtml(g.directAnswer)}</p>
              <div class="card-footer">
                <span style="font-size:0.84rem;color:var(--text-muted);">更新：${escHtml(g.updatedAt)}</span>
                <a class="btn btn-primary btn-sm" href="${escHtml(relPath(hubFrom, `guides/${g.slug}/index.html`))}">查看步骤</a>
              </div>
            </article>`
            ).join("\n            ")}
          </div>
        </div>
      </section>
    `
  };

  const detailPages: PageMeta[] = ALL_GUIDES.map((g, idx) => {
    const from = `guides/${g.slug}/index.html`;
    const prevG = ALL_GUIDES[(idx - 1 + ALL_GUIDES.length) % ALL_GUIDES.length];
    const nextG = ALL_GUIDES[(idx + 1) % ALL_GUIDES.length];
    const reverseBlogs = ALL_BLOG_ARTICLES.filter((b) =>
      b.relatedGuideSlugs.includes(g.slug)
    ).slice(0, 4);
    const toc = [
      { id: "prereq", label: "准备工作" },
      ...g.sections.map((s) => ({ id: s.id, label: s.heading })),
      { id: "related-knowledge", label: "相关基础知识" }
    ];

    return {
      fileRelPath: from,
      title: g.seoTitle,
      description: g.metaDescription,
      activeNav: "guides",
      ogType: "article",
      publishedAt: g.publishedAt,
      updatedAt: g.updatedAt,
      breadcrumbs: [
        { label: "首页", targetFile: "index.html" },
        { label: "使用教程", targetFile: "guides/index.html" },
        { label: g.platform }
      ],
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: g.h1,
          description: g.metaDescription,
          datePublished: g.publishedAt,
          dateModified: g.updatedAt,
          author: { "@type": "Organization", name: SITE_NAME }
        }
      ],
      bodyHtml: `
        <header class="page-header">
          <div class="container">
            <span class="badge badge-blue">${escHtml(g.platform)} 教程 · 更新 ${escHtml(g.updatedAt)}</span>
            <h1>${escHtml(g.h1)}</h1>
            <p class="section-subtitle">${escHtml(g.directAnswer)}</p>
          </div>
        </header>
        <div class="container article-layout">
          <article class="article-body">
            <section id="prereq">
              <div class="callout callout-info">
                <div class="callout-title">开始前准备</div>
                <ul class="bullet-list" style="margin:0;">
                  ${g.prerequisites.map((p) => `<li>${escHtml(p)}</li>`).join("")}
                </ul>
              </div>
            </section>
            ${g.sections
              .map(
                (s) => `<section id="${escHtml(s.id)}">
              <h2>${escHtml(s.heading)}</h2>
              ${s.paragraphs.map((p) => `<p>${escHtml(p)}</p>`).join("")}
              ${s.bullets ? `<ul class="bullet-list">${s.bullets.map((b) => `<li>${escHtml(b)}</li>`).join("")}</ul>` : ""}
              ${s.codeBlock ? `<pre><code>${escHtml(s.codeBlock)}</code></pre>` : ""}
            </section>`
              )
              .join("\n            ")}
            <section id="related-knowledge">
              <h2>相关基础知识与资料来源</h2>
              <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.85rem;">
                ${g.relatedGlossarySlugs
                  .map((gs) => {
                    const gl = GLOSSARY.find((x) => x.slug === gs);
                    return gl
                      ? `<a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, `glossary/${gl.slug}/index.html`))}">百科：${escHtml(gl.term)}</a>`
                      : "";
                  })
                  .join("")}
              </div>
              <p style="font-size:0.88rem;color:var(--text-muted);">参考来源：${escHtml(g.sources.join(" | "))} ｜ 发布日期：${escHtml(g.publishedAt)} ｜ 更新日期：${escHtml(g.updatedAt)}</p>
            </section>

            ${
              reverseBlogs.length > 0
                ? `<div class="related-cluster">
              <h3>延伸深度阅读（关联选型与排障文章）</h3>
              <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
                ${reverseBlogs
                  .map(
                    (b) =>
                      `<a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, `blog/${b.slug}/index.html`))}">${escHtml(b.h1)}</a>`
                  )
                  .join("")}
              </div>
            </div>`
                : ""
            }

            ${renderPagerNav(
              from,
              { label: "上一篇教程", title: prevG.h1, targetFile: `guides/${prevG.slug}/index.html` },
              { label: `全部 ${ALL_GUIDES.length} 篇教程`, targetFile: "guides/index.html" },
              { label: "下一篇教程", title: nextG.h1, targetFile: `guides/${nextG.slug}/index.html` }
            )}
          </article>
          ${renderSidebar(
            from,
            toc,
            g.relatedTopicSlugs,
            ALL_GUIDES.filter((x) => x.slug !== g.slug)
              .slice(0, 8)
              .map((x) => ({
                label: `${x.platform}：${x.h1.slice(0, 18)}`,
                target: `guides/${x.slug}/index.html`
              }))
          )}
        </div>
      `
    };
  });

  return [hub, ...detailPages];
}

export function buildBlogPages(): PageMeta[] {
  const hubFrom = "blog/index.html";
  const categories = [...new Set(ALL_BLOG_ARTICLES.map((a) => a.category))];
  const hub: PageMeta = {
    fileRelPath: hubFrom,
    title: "机场选型指南与 VPN 科普博客文章（100 篇原创指南） - TiziNet.club",
    description:
      "收录 100 篇机场推荐对比、每 GB 成本核算、IEPL 与协议解析、AI/流媒体节点适配及分流排障文章。",
    activeNav: "blog",
    breadcrumbs: [{ label: "首页", targetFile: "index.html" }, { label: "博客文章" }],
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "TiziNet.club 选型指南文章",
        itemListElement: ALL_BLOG_ARTICLES.map((a, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: a.h1,
          url: canonicalFor(`blog/${a.slug}/index.html`)
        }))
      }
    ],
    bodyHtml: `
      <header class="page-header">
        <div class="container">
          <span class="badge badge-blue">原创选型方法论 · 共 ${ALL_BLOG_ARTICLES.length} 篇文章</span>
          <h1>博客文章与选型深度指南</h1>
          <p class="section-subtitle">围绕用户真实搜索意图撰写，开篇直接给出明确判断依据，支持按分类快速筛选。</p>
        </div>
      </header>
      <section class="section">
        <div class="container">
          <div class="compare-controls" style="flex-direction:column;align-items:stretch;">
            <input id="hub-filter-input" class="form-input" type="search" placeholder="输入关键词即时筛选 100 篇文章（如：微风、隐形人、ChatGPT、4K、DNS、月付）..." aria-label="筛选文章">
            <div class="filter-bar" style="margin-bottom:0;">
              <button type="button" class="btn btn-primary btn-sm is-active" data-filter-btn="all">全部 (${ALL_BLOG_ARTICLES.length})</button>
              ${categories
                .map(
                  (c) =>
                    `<button type="button" class="btn btn-outline btn-sm" data-filter-btn="${escHtml(c)}">${escHtml(c)}</button>`
                )
                .join("")}
            </div>
          </div>
          <div class="grid grid-2">
            ${ALL_BLOG_ARTICLES.map(
              (a) => `<article class="card card-hover" data-filter-card="${escHtml(a.category)}">
              <div class="card-meta"><span class="badge badge-blue">${escHtml(a.category)}</span><span>发布：${escHtml(a.publishedAt)}</span></div>
              <h2 class="card-title"><a href="${escHtml(relPath(hubFrom, `blog/${a.slug}/index.html`))}">${escHtml(a.h1)}</a></h2>
              <p style="margin:0;color:var(--text-secondary);font-size:0.93rem;">${escHtml(a.directAnswer)}</p>
              <div class="card-footer">
                <a class="btn btn-primary btn-sm" href="${escHtml(relPath(hubFrom, `blog/${a.slug}/index.html`))}">阅读全文 →</a>
              </div>
            </article>`
            ).join("\n            ")}
          </div>
        </div>
      </section>
    `
  };

  const detailPages: PageMeta[] = ALL_BLOG_ARTICLES.map((a, idx) => {
    const from = `blog/${a.slug}/index.html`;
    const prevArt = ALL_BLOG_ARTICLES[(idx - 1 + ALL_BLOG_ARTICLES.length) % ALL_BLOG_ARTICLES.length];
    const nextArt = ALL_BLOG_ARTICLES[(idx + 1) % ALL_BLOG_ARTICLES.length];

    const sameCategory = ALL_BLOG_ARTICLES.filter(
      (b) => b.slug !== a.slug && b.slug !== nextArt.slug && b.category === a.category
    ).slice(0, 3);
    const extraRelatedArticles =
      sameCategory.length > 0
        ? sameCategory
        : ALL_BLOG_ARTICLES.filter((b) => b.slug !== a.slug && b.slug !== nextArt.slug).slice(0, 3);

    const fullText = `${a.h1} ${a.directAnswer} ${a.sections.map((s) => s.paragraphs.join(" ")).join(" ")}`;
    let matchedAirports = AIRPORTS.filter((ap) => {
      const sn = getBrandTdk(ap).shortName.replace("机场", "");
      return fullText.includes(ap.name) || fullText.includes(sn);
    }).slice(0, 3);
    if (matchedAirports.length === 0 && a.relatedTopicSlugs.length > 0) {
      const topic = RECOMMEND_TOPICS.find((t) => t.slug === a.relatedTopicSlugs[0]);
      if (topic) {
        matchedAirports = topic.airportSlugs
          .slice(0, 3)
          .map((s) => getAirportBySlug(s))
          .filter((x): x is NonNullable<typeof x> => Boolean(x));
      }
    }

    const toc = [
      ...a.sections.map((s) => ({ id: s.id, label: s.heading })),
      ...(a.faq ? [{ id: "faq", label: "常见问题" }] : []),
      { id: "related", label: "关联专题、品牌与延伸阅读" }
    ];

    return {
      fileRelPath: from,
      title: a.seoTitle,
      description: a.metaDescription,
      activeNav: "blog",
      ogType: "article",
      publishedAt: a.publishedAt,
      updatedAt: a.updatedAt,
      breadcrumbs: [
        { label: "首页", targetFile: "index.html" },
        { label: "博客文章", targetFile: "blog/index.html" },
        { label: a.category }
      ],
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: a.h1,
          description: a.metaDescription,
          datePublished: a.publishedAt,
          dateModified: a.updatedAt,
          author: { "@type": "Organization", name: SITE_NAME },
          publisher: { "@type": "Organization", name: SITE_NAME }
        }
      ],
      bodyHtml: `
        <header class="page-header">
          <div class="container">
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              <span class="badge badge-blue">${escHtml(a.category)}</span>
              <span class="badge">发布：${escHtml(a.publishedAt)}</span>
              <span class="badge">更新：${escHtml(a.updatedAt)}</span>
            </div>
            <h1>${escHtml(a.h1)}</h1>
          </div>
        </header>
        <div class="container article-layout">
          <article class="article-body">
            <div class="callout callout-info">
              <div class="callout-title">核心结论速览</div>
              <p style="margin:0;">${escHtml(a.directAnswer)}</p>
            </div>
            ${a.sections
              .map(
                (s) => `<section id="${escHtml(s.id)}">
              <h2>${escHtml(s.heading)}</h2>
              ${s.paragraphs.map((p) => `<p>${escHtml(p)}</p>`).join("")}
            </section>`
              )
              .join("\n            ")}
            ${
              a.faq
                ? `<section id="faq">
              <h2>常见问题</h2>
              <div class="faq-list">
                ${a.faq
                  .map(
                    (f) => `<details class="faq-item"><summary>${escHtml(f.q)}</summary><p>${escHtml(f.a)}</p></details>`
                  )
                  .join("")}
              </div>
            </section>`
                : ""
            }
            <section id="related">
              <h2>关联专题、教程与参考来源</h2>
              <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.85rem;">
                ${a.relatedTopicSlugs
                  .map((ts) => {
                    const tp = RECOMMEND_TOPICS.find((x) => x.slug === ts);
                    return tp
                      ? `<a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, `recommend/${tp.slug}/index.html`))}">专题：${escHtml(tp.name)}</a>`
                      : "";
                  })
                  .join("")}
                ${a.relatedGuideSlugs
                  .map((gs) => {
                    const g = ALL_GUIDES.find((x) => x.slug === gs);
                    return g
                      ? `<a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, `guides/${g.slug}/index.html`))}">教程：${escHtml(g.platform)}</a>`
                      : "";
                  })
                  .join("")}
              </div>

              ${
                matchedAirports.length > 0
                  ? `<div class="related-cluster">
                <h3>相关品牌档案与独立评测直达</h3>
                <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
                  ${matchedAirports
                    .map(
                      (ap) =>
                        `<a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, `airport/${ap.slug}/index.html`))}">${escHtml(ap.name)} 档案</a>` +
                        ` <a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, `review/${ap.slug}/index.html`))}">${escHtml(getBrandTdk(ap).shortName)}评测</a>`
                    )
                    .join("")}
                </div>
              </div>`
                  : ""
              }

              <div class="related-cluster">
                <h3>延伸阅读（同主题与相关指南）</h3>
                <ul class="bullet-list" style="margin:0;">
                  ${extraRelatedArticles
                    .map(
                      (b) =>
                        `<li><a href="${escHtml(relPath(from, `blog/${b.slug}/index.html`))}">${escHtml(b.h1)}</a></li>`
                    )
                    .join("")}
                </ul>
              </div>

              <p style="font-size:0.88rem;color:var(--text-muted);margin-top:1rem;">参考来源：${escHtml(a.sources.join(" | "))}</p>
            </section>

            ${renderPagerNav(
              from,
              { label: "上一篇文章", title: prevArt.h1, targetFile: `blog/${prevArt.slug}/index.html` },
              { label: `全部 ${ALL_BLOG_ARTICLES.length} 篇文章`, targetFile: "blog/index.html" },
              { label: "下一篇文章", title: nextArt.h1, targetFile: `blog/${nextArt.slug}/index.html` }
            )}
          </article>
          ${renderSidebar(
            from,
            toc,
            a.relatedTopicSlugs,
            a.relatedGlossarySlugs.map((gs) => {
              const gl = GLOSSARY.find((x) => x.slug === gs);
              return { label: `百科：${gl?.term || gs}`, target: `glossary/${gs}/index.html` };
            })
          )}
        </div>
      `
    };
  });

  return [hub, ...detailPages];
}

export function buildGlossaryPages(): PageMeta[] {
  const hubFrom = "glossary/index.html";
  const hub: PageMeta = {
    fileRelPath: hubFrom,
    title: "机场与 VPN 网络知识百科词条库 - TiziNet.club",
    description:
      "通俗解释 IEPL/IPLC 专线、CN2 GIA、流量倍率、TUN 模式与常见代理协议基础概念，帮助新手看懂机场参数。",
    breadcrumbs: [{ label: "首页", targetFile: "index.html" }, { label: "知识百科" }],
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "网络知识百科词条",
        itemListElement: GLOSSARY.map((g, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: g.term,
          url: canonicalFor(`glossary/${g.slug}/index.html`)
        }))
      }
    ],
    bodyHtml: `
      <header class="page-header">
        <div class="container">
          <span class="badge badge-blue">基础知识词典</span>
          <h1>机场与 VPN 网络知识百科</h1>
          <p class="section-subtitle">看懂核心线路术语与计费参数，避免被营销词汇误导。</p>
        </div>
      </header>
      <section class="section">
        <div class="container">
          <div class="grid grid-3">
            ${GLOSSARY.map(
              (item) => `<article class="card card-hover">
              <h2 class="card-title"><a href="${escHtml(relPath(hubFrom, `glossary/${item.slug}/index.html`))}">${escHtml(item.term)}</a></h2>
              <p style="margin:0;color:var(--text-secondary);font-size:0.92rem;">${escHtml(item.shortDef)}</p>
              <div class="card-footer">
                <a class="btn btn-outline btn-sm" href="${escHtml(relPath(hubFrom, `glossary/${item.slug}/index.html`))}">查看详解</a>
              </div>
            </article>`
            ).join("\n            ")}
          </div>
        </div>
      </section>
    `
  };

  const detailPages: PageMeta[] = GLOSSARY.map((item, idx) => {
    const from = `glossary/${item.slug}/index.html`;
    const prevTerm = GLOSSARY[(idx - 1 + GLOSSARY.length) % GLOSSARY.length];
    const nextTerm = GLOSSARY[(idx + 1) % GLOSSARY.length];
    const reverseGlossaryBlogs = ALL_BLOG_ARTICLES.filter(
      (b) => b.relatedGlossarySlugs.includes(item.slug) && !item.relatedBlogSlugs.includes(b.slug)
    ).slice(0, 4);
    const combinedBlogs = [
      ...item.relatedBlogSlugs
        .map((bs) => ALL_BLOG_ARTICLES.find((x) => x.slug === bs))
        .filter((x): x is NonNullable<typeof x> => Boolean(x)),
      ...reverseGlossaryBlogs
    ].slice(0, 5);
    const toc = [
      ...item.sections.map((s) => ({ id: s.id, label: s.heading })),
      { id: "next-reading", label: "关联教程与延伸阅读" }
    ];

    return {
      fileRelPath: from,
      title: item.seoTitle,
      description: item.metaDescription,
      ogType: "article",
      publishedAt: item.publishedAt,
      updatedAt: item.updatedAt,
      breadcrumbs: [
        { label: "首页", targetFile: "index.html" },
        { label: "知识百科", targetFile: "glossary/index.html" },
        { label: item.term }
      ],
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: item.h1,
          description: item.metaDescription,
          datePublished: item.publishedAt,
          dateModified: item.updatedAt,
          author: { "@type": "Organization", name: SITE_NAME }
        }
      ],
      bodyHtml: `
        <header class="page-header">
          <div class="container">
            <span class="badge badge-blue">知识百科 · 更新 ${escHtml(item.updatedAt)}</span>
            <h1>${escHtml(item.h1)}</h1>
            <p class="section-subtitle">${escHtml(item.shortDef)}</p>
          </div>
        </header>
        <div class="container article-layout">
          <article class="article-body">
            ${item.sections
              .map(
                (s) => `<section id="${escHtml(s.id)}">
              <h2>${escHtml(s.heading)}</h2>
              ${s.paragraphs.map((p) => `<p>${escHtml(p)}</p>`).join("")}
            </section>`
              )
              .join("\n            ")}
            <section id="next-reading">
              <h2>关联教程与延伸文章</h2>
              <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.75rem;">
                ${item.relatedGuideSlugs
                  .map((gs) => {
                    const g = ALL_GUIDES.find((x) => x.slug === gs);
                    return g
                      ? `<a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, `guides/${g.slug}/index.html`))}">${escHtml(g.platform)} 教程</a>`
                      : "";
                  })
                  .join("")}
                ${combinedBlogs
                  .map(
                    (b) =>
                      `<a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, `blog/${b.slug}/index.html`))}">${escHtml(b.h1)}</a>`
                  )
                  .join("")}
              </div>
              <p style="font-size:0.88rem;color:var(--text-muted);">资料来源：${escHtml(item.sources.join(" | "))}</p>
            </section>

            ${renderPagerNav(
              from,
              { label: "上一个词条", title: prevTerm.term, targetFile: `glossary/${prevTerm.slug}/index.html` },
              { label: "知识百科目录", targetFile: "glossary/index.html" },
              { label: "下一个词条", title: nextTerm.term, targetFile: `glossary/${nextTerm.slug}/index.html` }
            )}
          </article>
          ${renderSidebar(from, toc, ["beginner", "stable"])}
        </div>
      `
    };
  });

  return [hub, ...detailPages];
}

export function buildTrustAndSystemPages(): PageMeta[] {
  const about: PageMeta = {
    fileRelPath: "about/index.html",
    title: `关于我们 - ${SITE_NAME}`,
    description: `了解 ${SITE_NAME} 的建站定位、机场数据库维护原则与内容核验准则。`,
    breadcrumbs: [{ label: "首页", targetFile: "index.html" }, { label: "关于我们" }],
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_DOMAIN}/`,
        description: "中文机场推荐、VPN 节点参数整理与客户端教程资讯站"
      }
    ],
    bodyHtml: `
      <header class="page-header"><div class="container"><h1>关于 ${SITE_NAME}</h1></div></header>
      <section class="section"><div class="container article-body">
        <h2>站点定位</h2>
        <p>${SITE_NAME} 是一个专注于整理中文跨境代理（俗称“机场”）公开套餐参数、线路架构差异、每 GB 成本核算方法及全平台开源客户端使用教程的信息门户。</p>
        <h2>为什么我们要做「透明参数」档案？</h2>
        <p>市面上大量推广站点充斥着无法验证的测速截图、夸张的“绝对稳定”承诺与混淆计费周期的假榜单。我们坚持在网站内明确区分「官方公开资料」「编辑整理说明」与「尚未核实字段」，不虚构任何编辑团队规模或未真实执行过的实地测速经历。</p>
        <h2>资料更新频率</h2>
        <p>所有价格与条款资料均标注最近核验日期（当前基准核验日期：${BUILD_DATE}），任何发现变更的字段将同步更新统一数据源并重新生成静态页面。</p>
      </div></section>
    `
  };

  const editorial: PageMeta = {
    fileRelPath: "editorial-policy/index.html",
    title: `编辑政策与排行依据 - ${SITE_NAME}`,
    description: `${SITE_NAME} 的内容来源、推荐标准、综合与性价比排行榜计算规则、更新机制及推广披露声明。`,
    breadcrumbs: [{ label: "首页", targetFile: "index.html" }, { label: "编辑政策" }],
    bodyHtml: `
      <header class="page-header"><div class="container"><h1>编辑政策与排行依据</h1></div></header>
      <section class="section"><div class="container article-body">
        <h2>一、内容来源与资料分级</h2>
        <ul class="bullet-list">
          <li><strong>官方/公开资料：</strong>直接取自服务商公开产品页、服务条款或官方开源文档。</li>
          <li><strong>编辑整理资料：</strong>对计费周期、倍率折算及场景适用性进行的客观归纳。</li>
          <li><strong>实际测试结果：</strong>如本站尚未在特定宽带下进行连续测速，会明确注明「尚未进行本地实测」，绝不用伪造图表充当实测。</li>
          <li><strong>尚未核实资料：</strong>对于未能一手确认实时结算页的品牌或字段，明确标记为「尚未核实」，并从自动排序榜中排除。</li>
        </ul>
        <h2>二、推荐标准与排行依据</h2>
        <p>综合排行榜满分为 100 分，全部基于公开可核验项：线路架构与容灾（30 分）、资料透明度（25 分）、月付/按量灵活度（25 分）及客户端兼容性（20 分）。性价比榜严格执行「周期总价 ÷（标称流量 ÷ 主流倍率）」，并将月付、年付、不限时按量三类计费方式彻底分开展示。</p>
        <h2>三、商业合作与推广披露</h2>
        <p>本站部分品牌卡片、资料页及评测页中的「前往官网」按钮包含联盟推广链接（Affiliate Links，已按规范标记 <code>rel="nofollow sponsored noopener noreferrer"</code>）。若用户通过这些链接完成注册或订阅，本站可能会获得少量佣金以维持站点的长期资料更新与维护，但这不会额外增加您的购买成本，也不会改变综合榜与每 GB 性价比榜的客观计算公式。</p>
      </div></section>
    `
  };

  const contact: PageMeta = {
    fileRelPath: "contact/index.html",
    title: `联络我们与资料纠错 - ${SITE_NAME}`,
    description: `向 ${SITE_NAME} 提交机场套餐价格变动反馈、勘误建议、品牌收录或商务合作联系（Gmail 与 Telegram）。`,
    breadcrumbs: [{ label: "首页", targetFile: "index.html" }, { label: "联络我们" }],
    bodyHtml: `
      <header class="page-header">
        <div class="container">
          <span class="badge badge-green">官方直联渠道 · Official Contact</span>
          <h1>联络我们与资料纠错</h1>
          <p class="section-subtitle">支持品牌透明档案收录申请、套餐/节点测速参数勘误及商务合作洽谈。</p>
        </div>
      </header>
      <section class="section"><div class="container article-body">
        <h2>一、官方沟通渠道（Gmail 与 Telegram）</h2>
        <p>机场套餐价格、流量倍率与可用域名变动较快。无论是服务商提交官方公开资料供核验更新，还是商务合作沟通，均可直接通过以下任一方式联系我们：</p>
        <div class="contact-grid" style="margin:1.1rem 0 1.4rem;">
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
            <p class="contact-channel-desc">适合发送正式合作说明、品牌公开报价单与页面截图核验材料。</p>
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
            <p class="contact-channel-desc">适合快速核对套餐变更、节点测速档案更新及推广合作洽谈。</p>
            <div class="contact-account-box"><code>${escHtml(CONTACT_TELEGRAM)}</code></div>
            <div class="contact-card-actions">
              <a class="btn btn-primary btn-sm" href="${escHtml(CONTACT_TELEGRAM_URL)}" target="_blank" rel="noopener noreferrer">前往 Telegram 联系</a>
              <button type="button" class="btn btn-outline btn-sm" data-copy-code="${escHtml(CONTACT_TELEGRAM)}">复制 TLG</button>
            </div>
          </div>
        </div>
        <h2>二、技术仓库与编审原则</h2>
        <ul class="bullet-list">
          <li><strong>GitHub 仓库：</strong>前往 <code>https://github.com/tangtang856/tizinet.club</code> 提交勘误反馈。</li>
          <li><strong>正式域名：</strong><code>${SITE_DOMAIN}</code></li>
        </ul>
        <p>我们不接受付费删改客观缺点的公关请求，但非常欢迎服务商通过 Gmail 或 Telegram 提供最新公开可查的价格表以供核验更新。</p>
      </div></section>
    `
  };

  const privacy: PageMeta = {
    fileRelPath: "privacy-policy/index.html",
    title: `隐私政策 - ${SITE_NAME}`,
    description: `${SITE_NAME} 静态资讯站点的隐私保护说明与浏览器本地数据使用声明。`,
    breadcrumbs: [{ label: "首页", targetFile: "index.html" }, { label: "隐私政策" }],
    bodyHtml: `
      <header class="page-header"><div class="container"><h1>隐私政策</h1></div></header>
      <section class="section"><div class="container article-body">
        <p>生效与更新日期：${BUILD_DATE}</p>
        <h2>1. 个人数据收集说明</h2>
        <p>${SITE_NAME} 为纯静态 HTML 资讯站，不提供用户注册登录，不设置评论表单，也不会主动收集您的姓名、手机号、邮箱或支付凭据。</p>
        <h2>2. 站内交互功能</h2>
        <p>站内搜索与机场横向对比工具完全在您的浏览器本地通过轻量静态脚本运行，不会将您挑选对比的品牌记录上传至第三方追踪服务器。</p>
        <h2>3. 托管基础设施日志</h2>
        <p>当您通过公网访问本站时，静态页面托管与 CDN 服务商（如 Cloudflare Pages）可能基于网络安全防护和基础访问统计需要处理标准 HTTP 请求信息（如 IP、User-Agent 等），具体受相应托管平台隐私条款约束。</p>
      </div></section>
    `
  };

  const disclaimer: PageMeta = {
    fileRelPath: "disclaimer/index.html",
    title: `免责声明 - ${SITE_NAME}`,
    description: `${SITE_NAME} 关于网络资讯时效性、第三方服务风险及合规使用边界的免责声明。`,
    breadcrumbs: [{ label: "首页", targetFile: "index.html" }, { label: "免责声明" }],
    bodyHtml: `
      <header class="page-header"><div class="container"><h1>免责声明</h1></div></header>
      <section class="section"><div class="container article-body">
        <h2>1. 资讯仅供参考</h2>
        <p>${SITE_NAME} 所载全部机场套餐参数、协议说明与使用教程均用于跨境网络技术交流与公开信息整理，不构成任何商业担保或服务稳定性承诺。</p>
        <h2>2. 第三方服务与资金风险</h2>
        <p>第三方代理服务商均独立运营并自主变更价格、域名、服务条款或停止服务。本站强烈建议用户优先采用月付或小额按量包，避免承担大额长周期预付风险；因使用第三方服务产生的一切经济或账户损失由用户自行承担。</p>
        <h2>3. 合规使用提示</h2>
        <p>请读者严格遵守所在地及目标服务器所在司法管辖区的相关法律法规，合理合法使用网络工具。</p>
      </div></section>
    `
  };

  const notFound: PageMeta = {
    fileRelPath: "404.html",
    title: `页面未找到 (404) - ${SITE_NAME}`,
    description: "抱歉，您访问的页面不存在或路径已调整。",
    robots: "noindex, follow",
    bodyHtml: `
      <section class="section">
        <div class="container">
          <div class="callout callout-warn" style="max-width:720px;margin:2rem auto;">
            <h1 style="margin-top:0;">404 · 页面未找到</h1>
            <p>您请求的页面可能已移动或链接输入有误。您可以通过下方入口返回核心栏目继续查阅：</p>
            <div style="display:flex;flex-wrap:wrap;gap:0.65rem;margin-top:1rem;">
              <a class="btn btn-primary" href="${escHtml(relPath("404.html", "index.html"))}">返回首页</a>
              <a class="btn btn-outline" href="${escHtml(relPath("404.html", "recommend/index.html"))}">机场推荐专题</a>
              <a class="btn btn-outline" href="${escHtml(relPath("404.html", "ranking/overall/index.html"))}">综合排行榜</a>
              <a class="btn btn-outline" href="${escHtml(relPath("404.html", "compare/index.html"))}">横向对比工具</a>
            </div>
          </div>
        </div>
      </section>
    `
  };

  return [about, editorial, contact, privacy, disclaimer, notFound];
}
