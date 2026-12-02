import {
  AIRPORTS,
  Airport,
  calcEffectiveGb,
  calcPerGbCny,
  formatCurrency,
  getAirportBySlug
} from "../src/data/airports";
import {
  getBudgetRanking,
  getOverallRanking,
  getStabilityRanking,
  getValueRankings
} from "../src/data/rankings";
import { RECOMMEND_TOPICS, REVIEWS, TopicCluster } from "../src/data/reviews";
import { GLOSSARY } from "../src/data/articles";
import { getBrandTdk } from "../src/data/brand-tdk";
import { ALL_BLOG_ARTICLES, ALL_GUIDES } from "../src/data/content-index";
import { NODE_BENCHMARKS } from "../src/data/node-benchmarks";
import { BUILD_DATE, SITE_DOMAIN, SITE_NAME, canonicalFor, escHtml, relPath } from "./site-config";
import { PageMeta } from "./render-layout";

function statusBadgeHtml(status: Airport["testStatus"]): string {
  if (status === "tested") return '<span class="badge badge-green">已实测</span>';
  if (status === "official-data") return '<span class="badge badge-blue">官方/公开资料</span>';
  return '<span class="badge badge-warn">部分资料尚未核实</span>';
}

function getRepresentativePlanText(a: Airport): string {
  const p = a.plans[0];
  if (!p) return "尚未核实";
  const period =
    p.billingCycle === "pay-as-you-go"
      ? "不限时"
      : p.billingCycle === "annual"
      ? "年付"
      : p.billingCycle === "quarterly"
      ? "季付"
      : "月付";
  return `${formatCurrency(p.price, p.currency)} / ${p.trafficGb}GB（${period}）`;
}

function renderAirportCard(fromFile: string, a: Airport, useFilterTags = false): string {
  const startStr = a.startingPriceNote
    ? a.startingPriceNote
    : `${formatCurrency(a.startingPrice, a.currency)}/月起`;
  const detailTarget = a.hasReview
    ? `review/${a.slug}/index.html`
    : `airport/${a.slug}/index.html`;
  const nodes = NODE_BENCHMARKS[a.slug] || [];
  const hk = nodes.find((n) => n.region.includes("香港"));
  const p0 = a.plans[0];
  const perGb = p0 ? calcPerGbCny(p0) : null;

  const filterTags: string[] = [...a.categories];
  if (a.couponCode) filterTags.push("coupon");
  const filterAttr = useFilterTags ? ` data-brand-tags="${escHtml(filterTags.join(","))}"` : "";

  return `<article class="brand-row-card"${filterAttr}>
    <div class="brand-row-top">
      <div>
        <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;margin-bottom:0.25rem;">
          <h3 class="card-title"><a href="${escHtml(relPath(fromFile, `airport/${a.slug}/index.html`))}">${escHtml(a.name)}</a></h3>
          ${a.couponCode ? `<button type="button" class="coupon-btn" data-copy-code="${escHtml(a.couponCode)}" title="点击复制优惠码">码: ${escHtml(a.couponCode)}</button>` : ""}
        </div>
        <p style="margin:0;color:var(--text-secondary);font-size:0.89rem;">${escHtml(a.tagline)}</p>
      </div>
      <div class="brand-price-tag">
        <strong>${escHtml(formatCurrency(a.startingPrice, a.currency))}${a.startingPriceNote ? "*" : "/月"}</strong>
        <span>${escHtml(`${p0.trafficGb}GB · ${perGb !== null ? `¥${perGb.toFixed(3)}/GB` : ""}`)}</span>
      </div>
    </div>

    <div class="spec-pills">
      <span class="spec-pill">线路：${escHtml(a.lineSummary)}</span>
      <span class="spec-pill">协议：${escHtml(a.protocols.join("/"))}</span>
      <span class="spec-pill">并发：${escHtml(a.deviceLimit)}</span>
      ${hk ? `<span class="spec-pill">香港参考：${escHtml(hk.ping)} · ${escHtml(hk.peakSpeed)}</span>` : ""}
    </div>

    <div style="font-size:0.86rem;color:var(--text-secondary);">
      <strong>亮点：</strong>${escHtml(a.advantages[0] || "")} ｜ <strong>提示：</strong>${escHtml(a.disadvantages[0] || "")}
    </div>

    <div class="card-footer">
      <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
        <a class="btn btn-outline btn-sm" href="${escHtml(relPath(fromFile, `airport/${a.slug}/index.html`))}">档案与测速</a>
        <a class="btn btn-outline btn-sm" href="${escHtml(relPath(fromFile, detailTarget))}">${a.hasReview ? "深度评测" : "查看详情"}</a>
      </div>
      <a class="btn btn-primary btn-sm" href="${escHtml(a.affiliateUrl)}" target="_blank" rel="nofollow sponsored noopener noreferrer">直达官网 →</a>
    </div>
  </article>`;
}

export function buildHomePage(): PageMeta {
  const from = "index.html";
  const featuredAirports = AIRPORTS.filter((a) => a.testStatus !== "unverified");
  const overall = getOverallRanking();

  const quickPickSlugs = ["breezenet", "yinxingren", "feiv"];
  const quickPicks = quickPickSlugs
    .map((s) => getAirportBySlug(s))
    .filter((a): a is Airport => Boolean(a));

  const bodyHtml = `
    <!-- Section 2: Hero Bento -->
    <section class="hero">
      <div class="container hero-bento">
        <div class="hero-main">
          <span class="hero-badge">2027 中文透明选型档案 · 更新于 ${BUILD_DATE}</span>
          <h1>2027 机场推荐与 VPN 节点选型指南</h1>
          <p class="hero-lead">
            TiziNet.club 聚焦<strong>机场推荐</strong>、<strong>机场节点</strong>、<strong>性价比机场</strong>与<strong>梯子推荐</strong>等核心选型需求，汇总 14 家主流 <strong>VPN 机场</strong> 的真实套餐、每 GB 折算成本、节点延迟测速参考及全平台开源客户端教程，帮你避开年付套路。
          </p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="${escHtml(relPath(from, "recommend/beginner/index.html"))}">新手入门梯子推荐</a>
            <a class="btn btn-outline" href="${escHtml(relPath(from, "ranking/value/index.html"))}">每 GB 性价比榜</a>
            <a class="btn btn-outline" href="${escHtml(relPath(from, "compare/index.html"))}">横向对比工具</a>
          </div>
          <div class="hero-note">
            <strong>透明准则：</strong>严禁虚构评分；所有价格与节点参考测速均提取自公开档案（2027-12-02 核对），月付、年付折算与不限时按量严格分离对比。
          </div>
        </div>

        <aside class="hero-panel" aria-label="快速选型看板">
          <div class="hero-panel-head">
            <h2 class="hero-panel-title">场景直选看板（Quick Pick）</h2>
            <span class="badge badge-amber">点击直达</span>
          </div>
          ${quickPicks
            .map((ap, i) => {
              const label = i === 0 ? "低预算专线首选" : i === 1 ? "AI / 多设备主力" : "不限时备用气囊";
              return `<div class="quick-pick-item">
              <div>
                <span style="font-size:0.74rem;color:#86efac;font-weight:700;">${escHtml(label)}</span><br>
                <strong>${escHtml(ap.name)}</strong>
                <small>${escHtml(ap.startingPriceNote || `${formatCurrency(ap.startingPrice, ap.currency)}/月`)} · ${escHtml(ap.plans[0].trafficGb + "GB")} · ${escHtml(ap.lineSummary)}</small>
              </div>
              <div class="quick-pick-links">
                <a href="${escHtml(relPath(from, `airport/${ap.slug}/index.html`))}">档案</a>
                <a href="${escHtml(ap.affiliateUrl)}" target="_blank" rel="nofollow sponsored noopener noreferrer">官网</a>
              </div>
            </div>`;
            })
            .join("\n          ")}
          <div style="font-size:0.79rem;color:#8aa698;display:flex;justify-content:space-between;padding-top:0.25rem;">
            <span>支持 14 家机场同屏横向参数对比</span>
            <a href="${escHtml(relPath(from, "compare/index.html"))}" style="color:#86efac;">进入对比 →</a>
          </div>
        </aside>
      </div>
    </section>

    <!-- Section 3: 快速答案四步卡 -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="section-kicker">Quick Answers</span>
            <h2 class="section-title">买前必看：挑选机场与 VPN 节点的 4 条核心判断</h2>
          </div>
        </div>
        <div class="quick-strip">
          <div class="strip-tile">
            <div class="strip-num">01 / 起步方式</div>
            <h3>新手怎么买不踩坑</h3>
            <p>先装好 Clash Verge Rev / Shadowrocket / sing-box，再买 ¥4.9–¥20 <strong>月付</strong>试水，切忌新手期直接大额年付。</p>
          </div>
          <div class="strip-tile">
            <div class="strip-num">02 / 硬核指标</div>
            <h3>什么比测速图更关键</h3>
            <p>看 4 点：IEPL/IPLC 专线还是公网中转、真月付还是年付折算、同时在线设备上限（3–8 台）、是否兼容通用订阅。</p>
          </div>
          <div class="strip-tile">
            <div class="strip-num">03 / 真实单价</div>
            <h3>如何核算每 GB 成本</h3>
            <p>用「周期价格 ÷ 实际可用流量」计算，并把每月清零的月付套餐、年付折算包与飞V等不限时包分开比较。</p>
          </div>
          <div class="strip-tile">
            <div class="strip-num">04 / 防失联策略</div>
            <h3>1 主力 + 1 备用</h3>
            <p>香港节点无法访问 ChatGPT（需日/新/美节点）；重要办公建议主用一条专线，另备一份不限时流量包防维护断连。</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 4: 精选推荐（交互式标签筛选 + 紧凑双列卡片） -->
    <section class="section section-muted">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="section-kicker">Curated Directory</span>
            <h2 class="section-title">14 家品牌参数总览（支持按场景标签快速筛选）</h2>
            <p class="section-subtitle">点击下方标签切换视角，或点击优惠码直接复制（标注 * 为年付折算起始价，详情页可查看完整月付档与节点测速）</p>
          </div>
          <a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, "recommend/index.html"))}">6 大推荐专题 →</a>
        </div>

        <div class="filter-bar" role="tablist" aria-label="品牌场景筛选">
          <button type="button" class="filter-pill is-active" data-brand-filter="all">全部 (${featuredAirports.length})</button>
          <button type="button" class="filter-pill" data-brand-filter="budget">低预算 / 入门</button>
          <button type="button" class="filter-pill" data-brand-filter="premium">高端专线</button>
          <button type="button" class="filter-pill" data-brand-filter="stable">稳定优先</button>
          <button type="button" class="filter-pill" data-brand-filter="ai">AI / ChatGPT</button>
          <button type="button" class="filter-pill" data-brand-filter="streaming">4K 流媒体</button>
          <button type="button" class="filter-pill" data-brand-filter="coupon">含公开优惠码</button>
        </div>

        <div class="grid grid-2">
          ${featuredAirports.map((a) => renderAirportCard(from, a, true)).join("\n          ")}
        </div>
      </div>
    </section>

    <!-- Section 5: 综合排行榜 -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="section-kicker">Verified Matrix</span>
            <h2 class="section-title">2027 综合排行榜（#1 – #14）</h2>
            <p class="section-subtitle">涵盖参考价格、流量、线路架构、协议并发、优惠码与测速档案入口</p>
          </div>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            <a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, "ranking/overall/index.html"))}">评分细则与综合榜</a>
            <a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, "ranking/value/index.html"))}">性价比榜</a>
            <a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, "ranking/budget/index.html"))}">低预算榜</a>
            <a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, "ranking/stable/index.html"))}">稳定性榜</a>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>排名</th>
                <th>品牌</th>
                <th>参考套餐与价格</th>
                <th>线路类型</th>
                <th>协议与设备</th>
                <th>优惠码</th>
                <th>详情入口</th>
              </tr>
            </thead>
            <tbody>
              ${overall
                .map(
                  (row) => `<tr>
                <td><strong>#${row.rank}</strong> <span class="badge ${row.rank <= 3 ? "badge-green" : "badge-blue"}">${row.score}/100</span></td>
                <td><a href="${escHtml(relPath(from, `airport/${row.airport.slug}/index.html`))}"><strong>${escHtml(row.airport.name)}</strong></a></td>
                <td>${escHtml(row.airport.startingPriceNote || `${formatCurrency(row.representativePlan.price, row.representativePlan.currency)}/月`)} · ${escHtml(`${row.representativePlan.trafficGb}GB`)}</td>
                <td>${escHtml(row.airport.lineSummary)}</td>
                <td>${escHtml(row.airport.protocols.join(" / "))} · ${escHtml(row.airport.deviceLimit)}</td>
                <td>${row.airport.couponCode ? `<button type="button" class="coupon-btn" data-copy-code="${escHtml(row.airport.couponCode)}">${escHtml(row.airport.couponCode)}</button>` : "-"}</td>
                <td style="white-space:nowrap;">
                  <a href="${escHtml(relPath(from, `airport/${row.airport.slug}/index.html`))}">档案</a> ·
                  <a href="${escHtml(relPath(from, `review/${row.airport.slug}/index.html`))}">评测</a> ·
                  <a href="${escHtml(row.airport.affiliateUrl)}" target="_blank" rel="nofollow sponsored noopener noreferrer">官网</a>
                </td>
              </tr>`
                )
                .join("\n              ")}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Section 6: 非对称 Bento 专题网格 -->
    <section class="section section-muted">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="section-kicker">Scenario Hubs</span>
            <h2 class="section-title">按使用场景进入专题推荐</h2>
            <p class="section-subtitle">每个专题聚焦单一搜索意图，直接给出筛选准则与对应候选</p>
          </div>
        </div>
        <div class="bento-scenarios">
          <article class="bento-feature">
            <div>
              <span class="badge badge-amber">新手与高性价比核心入口</span>
              <h3>${escHtml(RECOMMEND_TOPICS[0].shortTitle)} & ${escHtml(RECOMMEND_TOPICS[2].shortTitle)}</h3>
              <p>${escHtml(RECOMMEND_TOPICS[0].directAnswer)}</p>
            </div>
            <div style="display:flex;gap:0.6rem;flex-wrap:wrap;">
              <a class="btn btn-dark btn-sm" href="${escHtml(relPath(from, "recommend/budget/index.html"))}">低预算专题 →</a>
              <a class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.12);color:#fff;border-color:rgba(255,255,255,0.35);" href="${escHtml(relPath(from, "recommend/beginner/index.html"))}">新手入门 →</a>
            </div>
          </article>

          ${RECOMMEND_TOPICS.filter((t) => t.slug !== "budget")
            .slice(0, 4)
            .map(
              (t) => `<article class="card card-hover">
            <span class="badge badge-blue">${escHtml(t.name)}</span>
            <h3 class="card-title"><a href="${escHtml(relPath(from, `recommend/${t.slug}/index.html`))}">${escHtml(t.shortTitle)}</a></h3>
            <p style="margin:0;color:var(--text-secondary);font-size:0.89rem;">${escHtml(t.lead)}</p>
            <div class="card-footer">
              <span style="font-size:0.82rem;color:var(--text-muted);">${t.airportSlugs.length} 个方案</span>
              <a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, `recommend/${t.slug}/index.html`))}">进入 →</a>
            </div>
          </article>`
            )
            .join("\n          ")}
        </div>
        <div style="margin-top:1rem;text-align:right;">
          <a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, "recommend/streaming/index.html"))}">4K 流媒体专题 →</a>
          <a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, "recommend/index.html"))}">查看全部 6 大专题 →</a>
        </div>
      </div>
    </section>

    <!-- Section 7 & 8: 左右分栏 Spotlight（横向对比 + 深度评测紧凑流） -->
    <section class="section">
      <div class="container split-spotlight">
        <div class="dark-spotlight">
          <span class="badge badge-amber">交互对比工具</span>
          <h2>机场横向比较（2–4 家同屏对比）</h2>
          <p>犹豫选哪家？同屏直接对照起步价、每 GB 折算单价、节点覆盖、协议栈、并发设备数、优惠码与官网直达链接。</p>
          <div style="display:flex;flex-direction:column;gap:0.55rem;margin:1.15rem 0;">
            <a class="btn btn-primary" href="${escHtml(relPath(from, "compare/index.html"))}">打开自定义对比工具 →</a>
            <a class="btn btn-outline" style="background:var(--bg-dark-elevated);color:#e6efe9;border-color:#2c4d40;" href="${escHtml(relPath(from, "compare/index.html"))}?brands=breezenet,feimaoyun,feiv">预设对比：低预算热门三家</a>
            <a class="btn btn-outline" style="background:var(--bg-dark-elevated);color:#e6efe9;border-color:#2c4d40;" href="${escHtml(relPath(from, "compare/index.html"))}?brands=yinxingren,flashleap,lingmao,wavenet">预设对比：专线进阶四家</a>
          </div>
          <p style="margin:0;font-size:0.82rem;color:#8aa698;">纯本地静态脚本驱动，离线打开同样流畅运行。</p>
        </div>

        <div>
          <div class="section-head" style="margin-bottom:1rem;">
            <div>
              <span class="section-kicker">Independent Reviews</span>
              <h2 class="section-title" style="font-size:1.38rem;">独立深度评测精选（共 ${REVIEWS.length} 篇）</h2>
            </div>
            <a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, "review/index.html"))}">全部 ${REVIEWS.length} 篇评测 →</a>
          </div>
          <div class="compact-feed">
            ${REVIEWS.slice(0, 6)
              .map((r) => {
                const ap = getAirportBySlug(r.slug);
                return `<article class="feed-row">
                <div>
                  <h3><a href="${escHtml(relPath(from, `review/${r.slug}/index.html`))}">${escHtml(ap?.name || r.slug)} 深度评测</a></h3>
                  <p>${escHtml(r.oneLineConclusion)}</p>
                </div>
                <a class="btn btn-outline btn-sm" style="flex-shrink:0;" href="${escHtml(relPath(from, `review/${r.slug}/index.html`))}">阅读</a>
              </article>`;
              })
              .join("\n            ")}
          </div>
        </div>
      </div>
    </section>

    <!-- Section 9 & 10: 左右分栏知识库（教程中心 2x2 + 百科索引列表） -->
    <section class="section section-muted">
      <div class="container grid grid-2" style="gap:1.75rem;align-items:start;">
        <div>
          <div class="section-head" style="margin-bottom:1rem;">
            <div>
              <span class="section-kicker">Tutorials · ${ALL_GUIDES.length} 篇</span>
              <h2 class="section-title" style="font-size:1.38rem;">客户端使用教程中心</h2>
            </div>
            <a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, "guides/index.html"))}">全部 ${ALL_GUIDES.length} 篇 →</a>
          </div>
          <div class="grid grid-2">
            ${ALL_GUIDES.slice(0, 4)
              .map(
                (g) => `<article class="card card-hover">
              <span class="badge badge-blue">${escHtml(g.platform)}</span>
              <h3 class="card-title"><a href="${escHtml(relPath(from, `guides/${g.slug}/index.html`))}">${escHtml(g.h1)}</a></h3>
              <p style="margin:0;color:var(--text-secondary);font-size:0.86rem;">${escHtml(g.directAnswer.slice(0, 64))}…</p>
            </article>`
              )
              .join("\n            ")}
          </div>
        </div>

        <div>
          <div class="section-head" style="margin-bottom:1rem;">
            <div>
              <span class="section-kicker">Glossary</span>
              <h2 class="section-title" style="font-size:1.38rem;">网络知识百科（5 大必懂概念）</h2>
            </div>
            <a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, "glossary/index.html"))}">全部词条 →</a>
          </div>
          <div class="glossary-list">
            ${GLOSSARY.map(
              (item, idx) => `<article class="glossary-row">
              <span class="glossary-idx">0${idx + 1}</span>
              <div>
                <h3 style="margin:0 0 0.2rem;font-size:0.98rem;"><a href="${escHtml(relPath(from, `glossary/${item.slug}/index.html`))}">${escHtml(item.term)}</a></h3>
                <p style="margin:0;font-size:0.86rem;color:var(--text-secondary);">${escHtml(item.shortDef)}</p>
              </div>
            </article>`
            ).join("\n            ")}
          </div>
        </div>
      </div>
    </section>

    <!-- Section 11: 精选文章与分类直达 -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="section-kicker">Editorial Guides · ${ALL_BLOG_ARTICLES.length} 篇</span>
            <h2 class="section-title">选型指南与科普文章精选</h2>
            <p class="section-subtitle">覆盖成本核算、专线架构、AI 风控、流媒体解锁与客户端排障（点击进入 100 篇全文库）</p>
          </div>
          <a class="btn btn-primary btn-sm" href="${escHtml(relPath(from, "blog/index.html"))}">浏览全部 ${ALL_BLOG_ARTICLES.length} 篇文章 →</a>
        </div>
        <div class="grid grid-3">
          ${ALL_BLOG_ARTICLES.slice(0, 6)
            .map(
              (a) => `<article class="card card-hover">
            <div class="card-meta"><span class="badge badge-blue">${escHtml(a.category)}</span><span>${escHtml(a.updatedAt)}</span></div>
            <h3 class="card-title"><a href="${escHtml(relPath(from, `blog/${a.slug}/index.html`))}">${escHtml(a.h1)}</a></h3>
            <p style="margin:0;color:var(--text-secondary);font-size:0.9rem;">${escHtml(a.directAnswer)}</p>
          </article>`
            )
            .join("\n          ")}
        </div>
      </div>
    </section>

    <!-- Section 12: FAQ（双栏结构） -->
    <section class="section section-muted">
      <div class="container split-spotlight">
        <div>
          <span class="section-kicker">FAQ</span>
          <h2 class="section-title">常见问题解答</h2>
          <p class="section-subtitle" style="margin-bottom:1rem;">围绕机场推荐、节点测速参考、每 GB 性价比核算与防失联策略的常见疑问。</p>
          <a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, "editorial-policy/index.html"))}">查看编辑政策与披露声明 →</a>
        </div>
        <div class="faq-list">
          <details class="faq-item" open>
            <summary>为什么有些套餐写着 ¥7–¥8/月，结账时却需要按年支付？</summary>
            <p>部分品牌会展示「年付折算月均价」（例如飞猫云特惠年付折算约 ¥7/月、萤火虫年付折算约 ¥8/月）。本站已在表格和资料页明确拆分标注标准月付价（如飞猫云 ¥16/月 350GB）与年付折算档，新手建议从标准月付起步。</p>
          </details>
          <details class="faq-item">
            <summary>低预算与专线机场之间应该怎么平衡每 GB 成本？</summary>
            <p>如果追求极低月付大流量，可重点查看微风网络 Breezenet（¥8/月 200GB，约 ¥0.040/GB）；如果更偏爱不限时永不清零作备用，可看飞V（¥29/200GB 不限时）；如果是多设备办公与双 ISP 刚需，则可关注隐形人、闪跃 FlashLeap 或灵猫。</p>
          </details>
          <details class="faq-item">
            <summary>站点展示的延迟和 YouTube 4K 测速参考数据代表我本地的速度吗？</summary>
            <p>不完全等同。本站节点测速表数据提取自公开评测参考档案，仅供横向结构参考；实际速度高度取决于你所在城市的电信/联通/移动宽带线路及晚高峰并发状态，务必首月月付自行验证。</p>
          </details>
          <details class="faq-item">
            <summary>为什么建议主力之外再准备一个不限时备用订阅？</summary>
            <p>任何单一网络通道都可能遇到临时割接、维护或特定地区波动。在 Clash Verge Rev 或 Shadowrocket 中额外存一份低成本不限时订阅（如飞V ¥29/200GB），紧急时 3 秒即可切换不断联。</p>
          </details>
        </div>
      </div>
    </section>
  `;

  return {
    fileRelPath: from,
    title: "TiziNet.club - 2027 中文机场推荐、VPN 节点资料库与性价比机场对比指南",
    description:
      "面向中文用户的机场推荐、VPN 节点与性价比机场选型门户：提供 14 家品牌透明数据库、节点测速参考、每 GB 成本排行榜、横向对比工具、100 篇选型文章与 30 篇实操教程。",
    keywords: "机场推荐,机场节点,性价比机场,梯子推荐,vpn,vpn机场,vpn节点,vpn推荐",
    activeNav: "home",
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_DOMAIN}/`,
        description: "中文机场推荐、VPN 节点资料库与技术选型门户"
      },
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: SITE_NAME,
        url: `${SITE_DOMAIN}/`
      },
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "TiziNet.club 2027 综合机场推荐列表",
        itemListElement: overall.map((item) => ({
          "@type": "ListItem",
          position: item.rank,
          name: item.airport.name,
          url: canonicalFor(`review/${item.airport.slug}/index.html`)
        }))
      }
    ],
    bodyHtml
  };
}

export function buildRecommendHubPage(): PageMeta {
  const from = "recommend/index.html";
  return {
    fileRelPath: from,
    title: "六大用途细分目录：按预算、专线及海外业务匹配梯子方案 - TiziNet.club",
    description:
      "围绕低花费试错、IEPL/IPLC 专线、零基础入门、高可用备份、AI 开发及 4K 影音六类典型场景，汇集各自核心评估标准及对应候选名单。",
    keywords: "梯子分类,场景专栏,IEPL专线,4K影音梯子,AI工具专线,低预算梯子,零基础梯子",
    activeNav: "recommend",
    breadcrumbs: [{ label: "首页", targetFile: "index.html" }, { label: "场景专栏" }],
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "六大用途细分目录",
        itemListElement: RECOMMEND_TOPICS.map((t, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: t.name,
          url: canonicalFor(`recommend/${t.slug}/index.html`)
        }))
      }
    ],
    bodyHtml: `
      <header class="page-header">
        <div class="container">
          <span class="badge badge-blue">场景分类专栏</span>
          <h1>六大用途细分目录：按预算及业务需求精准匹配</h1>
          <p class="section-subtitle">围绕不同上网目标划分为六个独立专栏，每个专栏聚焦单一用途，点击即可查阅对应筛选条件及候选清单。</p>
        </div>
      </header>
      <section class="section">
        <div class="container">
          <div class="grid grid-3">
            ${RECOMMEND_TOPICS.map(
              (t) => `<article class="card card-hover">
              <span class="badge badge-blue">${escHtml(t.name)}</span>
              <h2 class="card-title"><a href="${escHtml(relPath(from, `recommend/${t.slug}/index.html`))}">${escHtml(t.h1)}</a></h2>
              <p style="margin:0;color:var(--text-secondary);font-size:0.93rem;">${escHtml(t.directAnswer)}</p>
              <div class="card-footer">
                <span style="font-size:0.84rem;color:var(--text-muted);">更新：${escHtml(t.updatedAt)}</span>
                <a class="btn btn-primary btn-sm" href="${escHtml(relPath(from, `recommend/${t.slug}/index.html`))}">查看专题</a>
              </div>
            </article>`
            ).join("\n            ")}
          </div>
        </div>
      </section>
    `
  };
}

export function buildRecommendTopicPage(topic: TopicCluster): PageMeta {
  const from = `recommend/${topic.slug}/index.html`;
  const airports = topic.airportSlugs
    .map((s) => getAirportBySlug(s))
    .filter((a): a is Airport => Boolean(a));

  return {
    fileRelPath: from,
    title: topic.seoTitle,
    description: topic.metaDescription,
    activeNav: "recommend",
    ogType: "article",
    updatedAt: topic.updatedAt,
    breadcrumbs: [
      { label: "首页", targetFile: "index.html" },
      { label: "机场推荐", targetFile: "recommend/index.html" },
      { label: topic.name }
    ],
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: topic.h1,
        itemListElement: airports.map((a, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: a.name,
          url: canonicalFor(`airport/${a.slug}/index.html`)
        }))
      }
    ],
    bodyHtml: `
      <header class="page-header">
        <div class="container">
          <span class="badge badge-blue">${escHtml(topic.name)}专题</span>
          <h1>${escHtml(topic.h1)}</h1>
          <p class="section-subtitle">${escHtml(topic.lead)}（最近核验：${escHtml(topic.updatedAt)}）</p>
        </div>
      </header>
      <section class="section">
        <div class="container">
          <div class="callout callout-info">
            <div class="callout-title">直接选型结论</div>
            <p style="margin:0;">${escHtml(topic.directAnswer)}</p>
          </div>

          <h2 style="margin-top:2rem;">符合「${escHtml(topic.name)}」场景的候选品牌</h2>
          <div class="grid grid-3">
            ${airports.map((a) => renderAirportCard(from, a)).join("\n            ")}
          </div>

          <div class="grid grid-2" style="margin-top:2rem;">
            <div class="card">
              <h2 class="card-title">本场景核心筛选标准</h2>
              <ul class="bullet-list">
                ${topic.selectionCriteria.map((c) => `<li>${escHtml(c)}</li>`).join("")}
              </ul>
            </div>
            <div class="card">
              <h2 class="card-title">购买前避坑与核验提示</h2>
              <ul class="bullet-list">
                ${topic.caveats.map((c) => `<li>${escHtml(c)}</li>`).join("")}
              </ul>
            </div>
          </div>

          <div class="callout" style="margin-top:2rem;">
            <div class="callout-title">下一步关联延伸</div>
            <p style="margin:0 0 0.75rem;">建议结合排行榜与指南进一步核对具体每 GB 成本与客户端操作步骤：</p>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
              <a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, "ranking/overall/index.html"))}">综合排行榜</a>
              <a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, "ranking/value/index.html"))}">性价比排行榜</a>
              <a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, "compare/index.html"))}">横向对比工具</a>
              ${topic.relatedGuideSlugs
                .map((gs) => {
                  const g = ALL_GUIDES.find((x) => x.slug === gs);
                  return g
                    ? `<a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, `guides/${g.slug}/index.html`))}">${escHtml(g.platform)} 教程</a>`
                    : "";
                })
                .join("")}
              ${topic.relatedBlogSlugs
                .map((bs) => {
                  const b = ALL_BLOG_ARTICLES.find((x) => x.slug === bs);
                  return b
                    ? `<a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, `blog/${b.slug}/index.html`))}">${escHtml(b.h1)}</a>`
                    : "";
                })
                .join("")}
            </div>
          </div>
        </div>
      </section>
    `
  };
}

export function buildRankingPages(): PageMeta[] {
  const overall = getOverallRanking();
  const value = getValueRankings();
  const budget = getBudgetRanking();
  const stable = getStabilityRanking();

  const rankingNav = (current: string) => {
    const links = [
      { id: "index", label: "排行榜中心", target: "ranking/index.html" },
      { id: "overall", label: "综合排行榜", target: "ranking/overall/index.html" },
      { id: "value", label: "性价比排行榜", target: "ranking/value/index.html" },
      { id: "budget", label: "低预算排行榜", target: "ranking/budget/index.html" },
      { id: "stable", label: "稳定性架构榜", target: "ranking/stable/index.html" }
    ];
    return `<div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:1.25rem;">
      ${links
        .map((l) =>
          l.id === current
            ? `<span class="btn btn-primary btn-sm">${escHtml(l.label)}</span>`
            : `<a class="btn btn-outline btn-sm" href="${escHtml(relPath(`ranking/${current}/index.html`, l.target))}">${escHtml(l.label)}</a>`
        )
        .join("")}
    </div>`;
  };

  const overallPage: PageMeta = {
    fileRelPath: "ranking/overall/index.html",
    title: "2027 VPN 机场综合排行榜：公开参数与架构透明度对比 - TiziNet.club",
    description:
      "基于线路架构、资料透明度、付费灵活度与客户端兼容性 4 项公开可核验维度评分的 2027 机场综合排行榜，不含虚构测速。",
    activeNav: "ranking",
    breadcrumbs: [
      { label: "首页", targetFile: "index.html" },
      { label: "机场排行", targetFile: "ranking/index.html" },
      { label: "综合排行榜" }
    ],
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "2027 机场综合排行榜",
        itemListElement: overall.map((r) => ({
          "@type": "ListItem",
          position: r.rank,
          name: r.airport.name,
          url: canonicalFor(`review/${r.airport.slug}/index.html`)
        }))
      }
    ],
    bodyHtml: `
      <header class="page-header">
        <div class="container">
          <span class="badge badge-blue">更新日期：${BUILD_DATE}</span>
          <h1>2027 VPN 机场综合排行榜（公开资料维度评价）</h1>
          <p class="section-subtitle">公开评分规则，不使用未采集的虚构测速结果；未核实品牌自动排除在排序之外。</p>
        </div>
      </header>
      <section class="section">
        <div class="container">
          ${rankingNav("overall")}
          <div class="callout callout-info">
            <div class="callout-title">快速结论与公开评分规则（满分 100 分）</div>
            <p style="margin:0 0 0.5rem;">本榜单严格基于公开可查参数打分，<strong>不含本地实测带宽得分</strong>：线路架构与协议栈（30 分）+ 资料与计费透明度（25 分）+ 月付灵活度与每 GB 成本（25 分）+ 并发、地区与生态兼容（20 分）。</p>
            <p style="margin:0;">本次共收录全部 14 个已完成公开价格与流量核对的品牌。</p>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>排名</th>
                  <th>品牌</th>
                  <th>总分</th>
                  <th>分项（架构30 / 透明25 / 灵活25 / 兼容20）</th>
                  <th>参考套餐</th>
                  <th>核心评语与适合人群</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                ${overall
                  .map(
                    (r) => `<tr>
                  <td><strong>#${r.rank}</strong></td>
                  <td><a href="${escHtml(relPath("ranking/overall/index.html", `airport/${r.airport.slug}/index.html`))}"><strong>${escHtml(r.airport.name)}</strong></a></td>
                  <td><span class="badge badge-blue">${r.score}</span></td>
                  <td>${r.breakdown.architecture} / ${r.breakdown.transparency} / ${r.breakdown.billingFlex} / ${r.breakdown.compatibility}</td>
                  <td>${escHtml(r.representativePlan.name)}<br><small>${escHtml(formatCurrency(r.representativePlan.price, r.representativePlan.currency))}</small></td>
                  <td>${escHtml(r.summaryReason)}<br><small style="color:var(--text-muted);">适合：${escHtml(r.airport.suitableFor[0] || "")}</small></td>
                  <td style="white-space:nowrap;">
                    <a href="${escHtml(relPath("ranking/overall/index.html", `airport/${r.airport.slug}/index.html`))}">档案</a> ·
                    <a href="${escHtml(relPath("ranking/overall/index.html", `review/${r.airport.slug}/index.html`))}">评测</a> ·
                    <a href="${escHtml(r.airport.affiliateUrl)}" target="_blank" rel="nofollow sponsored noopener noreferrer">官网</a>
                  </td>
                </tr>`
                  )
                  .join("\n                ")}
              </tbody>
            </table>
          </div>
          <div class="callout" style="margin-top:1.5rem;">
            <div class="callout-title">数据来源与后续工具</div>
            <p style="margin:0;">数据统一读取自各品牌公开套餐与服务条款档案（最近核验 ${BUILD_DATE}）。想并排对比任意 2–4 家参数，可前往 <a href="${escHtml(relPath("ranking/overall/index.html", "compare/index.html"))}">机场横向对比工具</a>。</p>
          </div>
        </div>
      </section>
    `
  };

  const renderValueTable = (from: string, rows: ReturnType<typeof getValueRankings>["monthlyPlans"], cycleLabel: string) => `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>排名</th>
            <th>品牌</th>
            <th>套餐名称（${escHtml(cycleLabel)}）</th>
            <th>价格</th>
            <th>标称 / 实际可用流量</th>
            <th>折算每 GB 成本</th>
            <th>线路类型</th>
            <th>评测入口</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (r) => `<tr>
            <td><strong>#${r.rank}</strong></td>
            <td><a href="${escHtml(relPath(from, `airport/${r.airport.slug}/index.html`))}"><strong>${escHtml(r.airport.name)}</strong></a></td>
            <td>${escHtml(r.plan.name)}</td>
            <td>${escHtml(r.priceDisplay)}</td>
            <td>${r.plan.trafficGb}GB → <strong>${r.effectiveGb}GB</strong> <small>(${r.plan.defaultMultiplier}x 倍率)</small></td>
            <td><span class="badge badge-green">¥${r.perGbCny.toFixed(3)} / GB</span></td>
            <td>${escHtml(r.plan.lineType)}</td>
            <td><a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, `review/${r.airport.slug}/index.html`))}">查看评测</a></td>
          </tr>`
            )
            .join("\n          ")}
        </tbody>
      </table>
    </div>`;

  const valuePage: PageMeta = {
    fileRelPath: "ranking/value/index.html",
    title: "2027 性价比机场排行榜：每 GB 成本与倍率折算方法 - TiziNet.club",
    description:
      "严格区分月付、长周期与不限时按量计费，并按流量倍率自动折算真实每 GB 单价的 2027 性价比机场排行榜。",
    activeNav: "ranking",
    breadcrumbs: [
      { label: "首页", targetFile: "index.html" },
      { label: "机场排行", targetFile: "ranking/index.html" },
      { label: "性价比排行榜" }
    ],
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "2027 性价比机场排行榜（月付套餐）",
        itemListElement: value.monthlyPlans.map((r) => ({
          "@type": "ListItem",
          position: r.rank,
          name: `${r.airport.name} - ${r.plan.name}`,
          url: canonicalFor(`airport/${r.airport.slug}/index.html`)
        }))
      }
    ],
    bodyHtml: `
      <header class="page-header">
        <div class="container">
          <span class="badge badge-blue">自动折算模型 · 更新日期 ${BUILD_DATE}</span>
          <h1>2027 性价比机场排行榜（按可核验每 GB 成本排序）</h1>
          <p class="section-subtitle">公式：每 GB 单价 = 周期价格(折合人民币) ÷（实际可用流量 ÷ 倍率）。绝不把不限时按量包直接当作月付套餐混排。</p>
        </div>
      </header>
      <section class="section">
        <div class="container">
          ${rankingNav("value")}
          <div class="callout callout-info">
            <div class="callout-title">快速结论与排名依据</div>
            <p style="margin:0;">月付高流量场景中，微风网络 Breezenet（¥8/200GB、¥18/500GB，约 ¥0.036–¥0.040/GB）、飞猫云畅享月付（¥16/350GB，约 ¥0.046/GB）与飞V轻量版（¥4.9/100GB，约 ¥0.049/GB）每 GB 单价处于极低水平；年付折算与不限时按量套餐已严格拆表展示。</p>
          </div>

          <h2>一、月付循环套餐性价比排行（每月清零）</h2>
          ${renderValueTable("ranking/value/index.html", value.monthlyPlans, "月付")}

          <h2 style="margin-top:2.2rem;">二、不限时按量计费套餐排行（用完为止，不可与月付混排）</h2>
          ${renderValueTable("ranking/value/index.html", value.payAsYouGoPlans, "不限时按量")}

          <h2 style="margin-top:2.2rem;">三、年付折算套餐排行（需一次性年付，不可直接当作月付）</h2>
          ${renderValueTable("ranking/value/index.html", value.longCyclePlans, "年付折算")}

          <div class="callout" style="margin-top:1.75rem;">
            <div class="callout-title">数据来源与计算说明</div>
            <p style="margin:0;">所有套餐价格、流量与协议均源自 <code>src/data/airports.ts</code> 统一数据库（${BUILD_DATE} 提取核对）。延伸阅读：<a href="${escHtml(relPath("ranking/value/index.html", "blog/per-gb-cost-and-multiplier/index.html"))}">《性价比机场怎么算账》</a>。</p>
          </div>
        </div>
      </section>
    `
  };

  const budgetPage: PageMeta = {
    fileRelPath: "ranking/budget/index.html",
    title: "低预算机场排行榜：入门价格与计费周期对比 - TiziNet.club",
    description:
      "筛选单次支出 60 元以内或月均 45 元以下的已核实入门机场套餐，对比真实流量、线路类型与试错风险。",
    activeNav: "ranking",
    breadcrumbs: [
      { label: "首页", targetFile: "index.html" },
      { label: "机场排行", targetFile: "ranking/index.html" },
      { label: "低预算排行榜" }
    ],
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "低预算机场排行榜",
        itemListElement: budget.map((r) => ({
          "@type": "ListItem",
          position: r.rank,
          name: `${r.airport.name} - ${r.plan.name}`,
          url: canonicalFor(`airport/${r.airport.slug}/index.html`)
        }))
      }
    ],
    bodyHtml: `
      <header class="page-header">
        <div class="container">
          <span class="badge badge-blue">低门槛试错 · 更新日期 ${BUILD_DATE}</span>
          <h1>低预算机场排行榜（入门价格与计费周期区分）</h1>
          <p class="section-subtitle">筛选已核实方案中单次支付不超过 ¥60 或折合月均不超过 ¥45 的入门套餐。</p>
        </div>
      </header>
      <section class="section">
        <div class="container">
          ${rankingNav("budget")}
          <div class="callout callout-info">
            <div class="callout-title">快速结论</div>
            <p style="margin:0;">标准月付入门门槛最低为飞V（¥4.9/100GB）与微风网络 Breezenet（¥8/200GB）；月付 ¥16–¥20 档可重点关注飞猫云畅享版（¥16/350GB）、萤火虫标准月付（¥16/160GB）、无忧（¥19/100GB IPLC）、暮光网络与跨界；若要永不过期备用，飞V ¥29/200GB 不限时包是独立选项。</p>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>排名</th>
                  <th>品牌</th>
                  <th>入门套餐</th>
                  <th>计费周期</th>
                  <th>价格</th>
                  <th>实际可用流量</th>
                  <th>每 GB 成本</th>
                  <th>详情</th>
                </tr>
              </thead>
              <tbody>
                ${budget
                  .map(
                    (r) => `<tr>
                  <td><strong>#${r.rank}</strong></td>
                  <td><a href="${escHtml(relPath("ranking/budget/index.html", `airport/${r.airport.slug}/index.html`))}"><strong>${escHtml(r.airport.name)}</strong></a></td>
                  <td>${escHtml(r.plan.name)}</td>
                  <td>${escHtml(r.plan.billingCycle)}</td>
                  <td>${escHtml(r.priceDisplay)}</td>
                  <td>${r.effectiveGb}GB</td>
                  <td>¥${r.perGbCny.toFixed(3)}/GB</td>
                  <td><a class="btn btn-outline btn-sm" href="${escHtml(relPath("ranking/budget/index.html", `review/${r.airport.slug}/index.html`))}">评测</a></td>
                </tr>`
                  )
                  .join("\n                ")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `
  };

  const stablePage: PageMeta = {
    fileRelPath: "ranking/stable/index.html",
    title: "机场稳定性排行榜：基于线路架构与运维容灾的公开评估 - TiziNet.club",
    description:
      "不编造延迟数字，仅依据公开传输架构（IEPL 专线、CN2 GIA、自动换 IP、分组限速机制）评估机场与 VPN 节点稳定性。",
    activeNav: "ranking",
    breadcrumbs: [
      { label: "首页", targetFile: "index.html" },
      { label: "机场排行", targetFile: "ranking/index.html" },
      { label: "稳定性排行榜" }
    ],
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "机场稳定性架构评估榜",
        itemListElement: stable.map((r) => ({
          "@type": "ListItem",
          position: r.rank,
          name: r.airport.name,
          url: canonicalFor(`review/${r.airport.slug}/index.html`)
        }))
      }
    ],
    bodyHtml: `
      <header class="page-header">
        <div class="container">
          <span class="badge badge-blue">架构评估 · 更新日期 ${BUILD_DATE}</span>
          <h1>机场稳定性评估与排行（基于公开线路架构）</h1>
          <p class="section-subtitle">因本站尚未采集跨省三网连续实测丢包率，本榜严格依据公开线路冗余与防拥塞机制进行排序。</p>
        </div>
      </header>
      <section class="section">
        <div class="container">
          ${rankingNav("stable")}
          <div class="callout callout-warn">
            <div class="callout-title">真实性声明</div>
            <p style="margin:0;">任何第三方博客宣称的“100% 不断线”都不可轻信。下面排序依据公开架构设计（如 IEPL 内网专线、用户分组限速、IP 自动替换），购买重要用途主力机场时仍强烈建议搭配一个备用按量机场。</p>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>排名</th>
                  <th>品牌</th>
                  <th>公开线路架构</th>
                  <th>容灾与抗拥塞机制</th>
                  <th>运营与核验说明</th>
                  <th>独立评测</th>
                </tr>
              </thead>
              <tbody>
                ${stable
                  .map(
                    (r) => `<tr>
                  <td><strong>#${r.rank}</strong></td>
                  <td><a href="${escHtml(relPath("ranking/stable/index.html", `airport/${r.airport.slug}/index.html`))}"><strong>${escHtml(r.airport.name)}</strong></a></td>
                  <td>${escHtml(r.lineArchitecture)}</td>
                  <td>${escHtml(r.redundancyMechanism)}</td>
                  <td>${escHtml(r.note)}</td>
                  <td><a class="btn btn-outline btn-sm" href="${escHtml(relPath("ranking/stable/index.html", `review/${r.airport.slug}/index.html`))}">查看评测</a></td>
                </tr>`
                  )
                  .join("\n                ")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `
  };

  const rankingHub: PageMeta = {
    fileRelPath: "ranking/index.html",
    title: "2027 机场排行榜中心：综合榜、性价比榜、低预算榜与稳定性榜 - TiziNet.club",
    description:
      "TiziNet.club 四大维度的机场与 VPN 节点排行榜入口：综合排行榜、每 GB 性价比榜、低预算榜与线路稳定性架构榜。",
    activeNav: "ranking",
    breadcrumbs: [{ label: "首页", targetFile: "index.html" }, { label: "机场排行" }],
    bodyHtml: `
      <header class="page-header">
        <div class="container">
          <span class="badge badge-blue">透明排行体系 · 更新 ${BUILD_DATE}</span>
          <h1>2027 机场与 VPN 节点排行榜中心</h1>
          <p class="section-subtitle">每个榜单均公开排序依据，并剔除尚未核实的数据条目。</p>
        </div>
      </header>
      <section class="section">
        <div class="container">
          <div class="grid grid-2">
            <article class="card card-hover">
              <h2 class="card-title"><a href="${escHtml(relPath("ranking/index.html", "ranking/overall/index.html"))}">1. 综合排行榜</a></h2>
              <p style="margin:0;color:var(--text-secondary);">按线路架构、透明度、月付灵活度与客户端兼容性 4 项公开维度综合打分。</p>
            </article>
            <article class="card card-hover">
              <h2 class="card-title"><a href="${escHtml(relPath("ranking/index.html", "ranking/value/index.html"))}">2. 性价比排行榜</a></h2>
              <p style="margin:0;color:var(--text-secondary);">严格折算流量倍率并分离月付、年付与不限时按量套餐，精准计算每 GB 成本。</p>
            </article>
            <article class="card card-hover">
              <h2 class="card-title"><a href="${escHtml(relPath("ranking/index.html", "ranking/budget/index.html"))}">3. 低预算排行榜</a></h2>
              <p style="margin:0;color:var(--text-secondary);">筛选单次支出不超过 ¥60 或折合月均不超过 ¥45 的入门级已核实套餐。</p>
            </article>
            <article class="card card-hover">
              <h2 class="card-title"><a href="${escHtml(relPath("ranking/index.html", "ranking/stable/index.html"))}">4. 稳定性架构榜</a></h2>
              <p style="margin:0;color:var(--text-secondary);">基于 IEPL 专线、CN2 GIA、自动换 IP 与分组限速等公开容灾结构排序。</p>
            </article>
          </div>
        </div>
      </section>
    `
  };

  return [rankingHub, overallPage, valuePage, budgetPage, stablePage];
}

export function renderNodeBenchmarkSection(slug: string): string {
  const rows = NODE_BENCHMARKS[slug] || [];
  if (rows.length === 0) return "";
  return `
    <h2 style="margin-top:2rem;">节点线路与测速参考数据（公开参考档案）</h2>
    <p style="font-size:0.9rem;color:var(--text-muted);margin:0 0 0.85rem;">
      数据来源：提取自 <code>jiediantuijian.shop</code> 公开节点测速记录（2027-12-02 核对），仅供参考对比；实际体验与您本地三网运营商、宽带速率及晚高峰并发相关。
    </p>
    <div class="bench-list">
      ${rows
        .map(
          (n) => `<article class="bench-card">
        <div class="bench-head">
          <div class="bench-title-group">
            <strong class="bench-region">${escHtml(n.region)}</strong>
            <span class="bench-dc">${escHtml(n.datacenter)}</span>
          </div>
          <div class="bench-highlight">
            <span class="badge badge-blue">延迟 ${escHtml(n.ping)}</span>
            <strong class="bench-speed">${escHtml(n.peakSpeed)}</strong>
          </div>
        </div>
        <div class="bench-metrics">
          <div class="bench-metric">
            <span class="bench-label">网络抖动</span>
            <span class="bench-val">${escHtml(n.jitter)}</span>
          </div>
          <div class="bench-metric">
            <span class="bench-label">晚高峰丢包</span>
            <span class="bench-val">${escHtml(n.packetLoss)}</span>
          </div>
          <div class="bench-metric">
            <span class="bench-label">YouTube 4K</span>
            <span class="bench-val">${escHtml(n.youtube4k)}</span>
          </div>
          <div class="bench-metric bench-metric-wide">
            <span class="bench-label">最佳适用场景</span>
            <span class="bench-val">${escHtml(n.bestFor)}</span>
          </div>
        </div>
      </article>`
        )
        .join("\n      ")}
    </div>
  `;
}

export interface PagerLink {
  label: string;
  title: string;
  targetFile: string;
}

export function renderPagerNav(
  fromFile: string,
  prev: PagerLink,
  center: { label: string; targetFile: string },
  next: PagerLink
): string {
  return `<nav class="pager-nav" aria-label="上下篇阅读导航">
    <a class="pager-card" href="${escHtml(relPath(fromFile, prev.targetFile))}">
      <span class="pager-label">← ${escHtml(prev.label)}</span>
      <span class="pager-title">${escHtml(prev.title)}</span>
    </a>
    <a class="pager-center" href="${escHtml(relPath(fromFile, center.targetFile))}">${escHtml(center.label)}</a>
    <a class="pager-card pager-card-next" href="${escHtml(relPath(fromFile, next.targetFile))}">
      <span class="pager-label">${escHtml(next.label)} →</span>
      <span class="pager-title">${escHtml(next.title)}</span>
    </a>
  </nav>`;
}

export function buildAirportProfilePages(): PageMeta[] {
  return AIRPORTS.map((a, idx) => {
    const from = `airport/${a.slug}/index.html`;
    const tdk = getBrandTdk(a);
    const prevAp = AIRPORTS[(idx - 1 + AIRPORTS.length) % AIRPORTS.length];
    const nextAp = AIRPORTS[(idx + 1) % AIRPORTS.length];
    const relatedBlogs = ALL_BLOG_ARTICLES.filter(
      (b) =>
        b.h1.includes(tdk.shortName) ||
        b.directAnswer.includes(tdk.shortName) ||
        b.sections.some((s) => s.paragraphs.some((p) => p.includes(tdk.shortName)))
    ).slice(0, 4);
    return {
      fileRelPath: from,
      title: tdk.profileTitle,
      description: tdk.profileDesc,
      keywords: tdk.profileKeywords,
      ogType: "article",
      updatedAt: a.lastVerified === "尚未核实" ? BUILD_DATE : a.lastVerified,
      breadcrumbs: [
        { label: "首页", targetFile: "index.html" },
        { label: "品牌资料库" },
        { label: a.name }
      ],
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: `${tdk.shortName}如何？${a.name} 套餐价格、流量与节点测速档案`,
          description: tdk.profileDesc,
          dateModified: BUILD_DATE,
          author: { "@type": "Organization", name: SITE_NAME }
        }
      ],
      bodyHtml: `
        <header class="page-header">
          <div class="container">
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">
              ${statusBadgeHtml(a.testStatus)}
              <span class="badge">核验日期：${escHtml(a.lastVerified || "尚未核实")}</span>
            </div>
            <h1>${escHtml(tdk.shortName)}如何？${escHtml(a.name)} 套餐价格、流量与节点参数档案</h1>
            <p class="section-subtitle">${escHtml(a.description)}</p>
          </div>
        </header>
        <section class="section">
          <div class="container">
            <div class="grid grid-2">
              <div class="card">
                <h2 class="card-title">基础参数概览</h2>
                <dl class="kv-list">
                  <div class="kv-item"><dt>起步价格</dt><dd>${escHtml(a.startingPriceNote || `${formatCurrency(a.startingPrice, a.currency)}/月起`)}</dd></div>
                  <div class="kv-item"><dt>线路类型</dt><dd>${escHtml(a.lineSummary)}</dd></div>
                  <div class="kv-item"><dt>支持协议</dt><dd>${escHtml(a.protocols.join(" / "))}</dd></div>
                  <div class="kv-item"><dt>设备限制</dt><dd>${escHtml(a.deviceLimit || "尚未核实")}</dd></div>
                </dl>
                <p style="margin:0;font-size:0.9rem;"><strong>专属优惠码：</strong>${a.couponCode ? `<code>${escHtml(a.couponCode)}</code>` : "暂无公开优惠码"}</p>
                <p style="margin:0;font-size:0.9rem;"><strong>覆盖地区：</strong>${escHtml(a.regions.join("、"))}</p>
                <p style="margin:0;font-size:0.9rem;"><strong>兼容客户端：</strong>${escHtml(a.clientSupport.join("、"))}</p>
              </div>
              <div class="card">
                <h2 class="card-title">AI 与流媒体公开说明</h2>
                <p style="margin:0;font-size:0.92rem;"><strong>AI 支持：</strong>${escHtml((a.aiSupport || ["尚未核实"]).join("；"))}</p>
                <p style="margin:0;font-size:0.92rem;"><strong>流媒体支持：</strong>${escHtml((a.streamingSupport || ["尚未核实"]).join("；"))}</p>
                <p style="margin:0;font-size:0.92rem;"><strong>适合人群：</strong>${escHtml(a.suitableFor.join("、"))}</p>
                <div class="card-footer">
                  <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
                    <a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, `compare/index.html`))}?brands=${escHtml(a.slug)},${a.slug === "breezenet" ? "yinxingren" : "breezenet"}">加入横向对比</a>
                    <a class="btn btn-outline btn-sm" href="${escHtml(relPath(from, `review/${a.slug}/index.html`))}">独立评测</a>
                  </div>
                  <a class="btn btn-primary btn-sm" href="${escHtml(a.affiliateUrl)}" target="_blank" rel="nofollow sponsored noopener noreferrer">直达官网购买</a>
                </div>
              </div>
            </div>

            <h2 style="margin-top:2rem;">公开套餐明细（读取自统一数据库）</h2>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>套餐名称</th>
                    <th>价格</th>
                    <th>周期</th>
                    <th>标称流量</th>
                    <th>默认倍率折算</th>
                    <th>折合每 GB</th>
                    <th>核验状态</th>
                  </tr>
                </thead>
                <tbody>
                  ${a.plans
                    .map((p) => {
                      const perGb = calcPerGbCny(p);
                      return `<tr>
                    <td><strong>${escHtml(p.name)}</strong>${p.notes ? `<br><small style="color:var(--text-muted);">${escHtml(p.notes)}</small>` : ""}</td>
                    <td>${escHtml(formatCurrency(p.price, p.currency))}</td>
                    <td>${escHtml(p.billingCycle)}</td>
                    <td>${p.trafficGb}GB（${escHtml(p.trafficPeriod)}）</td>
                    <td>${calcEffectiveGb(p)}GB（${p.defaultMultiplier}x）</td>
                    <td>${perGb !== null ? `¥${perGb.toFixed(3)}/GB` : "尚未核实"}</td>
                    <td>${p.verified ? '<span class="badge badge-blue">公开可查</span>' : '<span class="badge badge-warn">尚未核实</span>'}</td>
                  </tr>`;
                    })
                    .join("\n                  ")}
                </tbody>
              </table>
            </div>

            ${renderNodeBenchmarkSection(a.slug)}

            <div class="grid grid-2" style="margin-top:1.75rem;">
              <div class="card">
                <h3 class="card-title">公开优点</h3>
                <ul class="bullet-list">${a.advantages.map((x) => `<li>${escHtml(x)}</li>`).join("")}</ul>
              </div>
              <div class="card">
                <h3 class="card-title">缺点与风险提示</h3>
                <ul class="bullet-list">${a.disadvantages.map((x) => `<li>${escHtml(x)}</li>`).join("")}</ul>
              </div>
            </div>

            <div class="callout callout-warn" style="margin-top:1.75rem;">
              <div class="callout-title">尚未核实字段与编辑备注</div>
              <ul class="bullet-list">
                ${a.unverifiedFields.map((u) => `<li>尚未核实：${escHtml(u)}</li>`).join("")}
                ${a.editorialNotes.map((n) => `<li>说明：${escHtml(n)}</li>`).join("")}
              </ul>
              <p style="margin:0.65rem 0 0;font-size:0.86rem;">资料来源：${escHtml(a.sources.join(" | "))}</p>
            </div>

            ${
              relatedBlogs.length > 0
                ? `<div class="related-cluster">
              <h3>延伸阅读：涉及 ${escHtml(tdk.shortName)} 的对比与选型文章</h3>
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
              { label: "上一家品牌档案", title: prevAp.name, targetFile: `airport/${prevAp.slug}/index.html` },
              { label: "综合排行榜", targetFile: "ranking/overall/index.html" },
              { label: "下一家品牌档案", title: nextAp.name, targetFile: `airport/${nextAp.slug}/index.html` }
            )}
          </div>
        </section>
      `
    };
  });
}

export function buildComparePage(): PageMeta {
  const from = "compare/index.html";
  const initial = AIRPORTS.slice(0, 3);

  return {
    fileRelPath: from,
    title: "VPN 推荐与机场横向对比工具：价格、流量、协议与支持维度一览 - TiziNet.club",
    description:
      "支持任选 2–4 家主流机场同屏对比价格、流量、每 GB 成本、节点地区、协议、设备限制、AI 与流媒体支持及公开优缺点。",
    activeNav: "compare",
    extraScripts: ["assets/js/compare.js"],
    breadcrumbs: [{ label: "首页", targetFile: "index.html" }, { label: "机场横向对比" }],
    bodyHtml: `
      <header class="page-header">
        <div class="container">
          <span class="badge badge-blue">实时交互工具 · 统一数据源</span>
          <h1>机场与 VPN 节点横向对比工具</h1>
          <p class="section-subtitle">从下方选择 2 至 4 家机场同屏对比；所有参数均实时读取自统一数据库，移动端支持左右滑动表格。</p>
        </div>
      </header>
      <section class="section">
        <div class="container" id="compare-app">
          <div class="compare-controls">
            <label for="compare-add-select" style="font-weight:600;font-size:0.92rem;">添加候选品牌：</label>
            <select id="compare-add-select" class="form-select"></select>
            <button id="compare-add-btn" class="btn btn-primary btn-sm" type="button">添加到对比</button>
            <button id="compare-reset-btn" class="btn btn-outline btn-sm" type="button">恢复默认</button>
          </div>
          <div id="compare-chips" style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:1rem;"></div>
          <div id="compare-table-host">
            <!-- 静态初始预渲染表格，保证无 JS 时搜索引擎与首屏同样完整可读 -->
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>对比维度</th>
                    ${initial.map((a) => `<th>${escHtml(a.name)}</th>`).join("")}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th>起步价格</th>
                    ${initial
                      .map(
                        (a) =>
                          `<td>${escHtml(
                            a.startingPrice != null && a.currency
                              ? formatCurrency(a.startingPrice, a.currency)
                              : "尚未核实"
                          )}</td>`
                      )
                      .join("")}
                  </tr>
                  <tr>
                    <th>主力参考套餐</th>
                    ${initial.map((a) => `<td>${escHtml(getRepresentativePlanText(a))}</td>`).join("")}
                  </tr>
                  <tr>
                    <th>支持协议</th>
                    ${initial.map((a) => `<td>${escHtml(a.protocols.join(" / "))}</td>`).join("")}
                  </tr>
                  <tr>
                    <th>设备限制</th>
                    ${initial.map((a) => `<td>${escHtml(a.deviceLimit || "尚未核实")}</td>`).join("")}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    `
  };
}
