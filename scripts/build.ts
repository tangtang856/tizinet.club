import fs from "node:fs";
import path from "node:path";
import {
  AIRPORTS,
  calcEffectiveGb,
  calcPerGbCny,
  formatCurrency
} from "../src/data/airports";
import { RECOMMEND_TOPICS } from "../src/data/reviews";
import { PageMeta, renderLayout } from "./render-layout";
import {
  buildAirportProfilePages,
  buildComparePage,
  buildHomePage,
  buildRankingPages,
  buildRecommendHubPage,
  buildRecommendTopicPage
} from "./render-pages-core";
import {
  buildBlogPages,
  buildGlossaryPages,
  buildGuidePages,
  buildReviewPages,
  buildTrustAndSystemPages
} from "./render-pages-editorial";
import { BUILD_DATE, INDEXNOW_KEY, SITE_DOMAIN, canonicalFor, escHtml } from "./site-config";

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, "dist");
const SRC_ASSETS = path.join(ROOT, "src", "assets");

function ensureDir(dir: string): void {
  fs.mkdirSync(dir, { recursive: true });
}

function copyDir(src: string, dest: string): void {
  ensureDir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function buildSiteDataJs(pages: PageMeta[]): string {
  const airportsData = AIRPORTS.map((a) => {
    const p0 = a.plans[0];
    const perGb = p0 ? calcPerGbCny(p0) : null;
    const periodLabel = p0
      ? p0.billingCycle === "pay-as-you-go"
        ? "不限时"
        : p0.billingCycle === "annual"
        ? "年付"
        : p0.billingCycle === "quarterly"
        ? "季付"
        : "月付"
      : "";
    return {
      id: a.id,
      name: a.name,
      slug: a.slug,
      testStatus: a.testStatus,
      lastVerified: a.lastVerified || "尚未核实",
      startingPriceDisplay:
        a.startingPrice != null && a.currency
          ? formatCurrency(a.startingPrice, a.currency)
          : "尚未核实",
      representativePlanDisplay: p0
        ? `${p0.name}：${formatCurrency(p0.price, p0.currency)} / ${p0.trafficGb}GB（${periodLabel}）`
        : "尚未核实",
      perGbDisplay:
        perGb !== null
          ? `¥${perGb.toFixed(3)}/GB（按 ${calcEffectiveGb(p0)}GB 折算）`
          : "尚未核实",
      regions: a.regions,
      protocols: a.protocols,
      deviceLimit: a.deviceLimit || "尚未核实",
      aiSupport: a.aiSupport || ["尚未核实"],
      streamingSupport: a.streamingSupport || ["尚未核实"],
      advantages: a.advantages,
      disadvantages: a.disadvantages,
      affiliateUrl: a.affiliateUrl,
      couponCode: a.couponCode || "",
      hasReview: a.hasReview
    };
  });

  const searchIndex = pages
    .filter((p) => !(p.robots || "").includes("noindex"))
    .map((p) => {
      let category = "资讯";
      if (p.fileRelPath.startsWith("recommend/")) category = "推荐专题";
      else if (p.fileRelPath.startsWith("ranking/")) category = "排行榜";
      else if (p.fileRelPath.startsWith("airport/")) category = "品牌档案";
      else if (p.fileRelPath.startsWith("review/")) category = "独立评测";
      else if (p.fileRelPath.startsWith("guides/")) category = "使用教程";
      else if (p.fileRelPath.startsWith("blog/")) category = "选型文章";
      else if (p.fileRelPath.startsWith("glossary/")) category = "知识百科";
      else if (p.fileRelPath.startsWith("compare/")) category = "对比工具";

      return {
        title: p.title.replace(/ - TiziNet\.club$/, ""),
        summary: p.description,
        category,
        relPath: p.fileRelPath
      };
    });

  return `window.__TIZINET_DATA__ = ${JSON.stringify({
    airports: airportsData,
    searchIndex
  })};\n`;
}

function generateSitemaps(pages: PageMeta[]): {
  sitemapIndexXml: string;
  sitemapUrlsXml: string;
  urlCount: number;
} {
  const indexablePages = pages.filter((p) => {
    const robots = (p.robots || "index, follow").toLowerCase();
    return !robots.includes("noindex") && p.fileRelPath !== "404.html";
  });

  const urlEntries = indexablePages
    .map((p) => {
      const loc = canonicalFor(p.fileRelPath);
      const lastmod = p.updatedAt || BUILD_DATE;
      return `  <url>\n    <loc>${escHtml(loc)}</loc>\n    <lastmod>${escHtml(lastmod)}</lastmod>\n  </url>`;
    })
    .join("\n");

  const sitemapUrlsXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;

  const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <sitemap>\n    <loc>${SITE_DOMAIN}/sitemap-0.xml</loc>\n    <lastmod>${BUILD_DATE}</lastmod>\n  </sitemap>\n</sitemapindex>\n`;

  return {
    sitemapIndexXml,
    sitemapUrlsXml,
    urlCount: indexablePages.length
  };
}

const GENERATED_DIRS = [
  "assets",
  "recommend",
  "ranking",
  "airport",
  "review",
  "compare",
  "guides",
  "blog",
  "glossary",
  "about",
  "contact",
  "editorial-policy",
  "privacy-policy",
  "disclaimer"
];

function writeTargetSite(
  targetDir: string,
  pages: PageMeta[],
  siteDataJs: string,
  robotsTxt: string,
  sitemapIndexXml: string,
  sitemapUrlsXml: string,
  cfHeaders: string
): void {
  copyDir(SRC_ASSETS, path.join(targetDir, "assets"));

  const siteDataPath = path.join(targetDir, "assets", "js", "site-data.js");
  ensureDir(path.dirname(siteDataPath));
  fs.writeFileSync(siteDataPath, siteDataJs, "utf-8");

  for (const page of pages) {
    const outPath = path.join(targetDir, page.fileRelPath);
    ensureDir(path.dirname(outPath));
    fs.writeFileSync(outPath, renderLayout(page), "utf-8");
  }

  fs.writeFileSync(path.join(targetDir, "robots.txt"), robotsTxt, "utf-8");
  fs.writeFileSync(path.join(targetDir, "sitemap-index.xml"), sitemapIndexXml, "utf-8");
  fs.writeFileSync(path.join(targetDir, "sitemap-0.xml"), sitemapUrlsXml, "utf-8");
  fs.writeFileSync(path.join(targetDir, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY, "utf-8");
  fs.writeFileSync(path.join(targetDir, "_headers"), cfHeaders, "utf-8");
}

function main(): void {
  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  ensureDir(DIST_DIR);

  // Clean only previously generated site folders in ROOT without touching src/scripts/docs/node_modules
  for (const dirName of GENERATED_DIRS) {
    fs.rmSync(path.join(ROOT, dirName), { recursive: true, force: true });
  }

  const pages: PageMeta[] = [
    buildHomePage(),
    buildRecommendHubPage(),
    ...RECOMMEND_TOPICS.map((t) => buildRecommendTopicPage(t)),
    ...buildRankingPages(),
    ...buildAirportProfilePages(),
    buildComparePage(),
    ...buildReviewPages(),
    ...buildGuidePages(),
    ...buildBlogPages(),
    ...buildGlossaryPages(),
    ...buildTrustAndSystemPages()
  ];

  const siteDataJs = buildSiteDataJs(pages);

  const robotsTxt = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /404.html",
    "",
    `Sitemap: ${SITE_DOMAIN}/sitemap-index.xml`,
    ""
  ].join("\n");

  const { sitemapIndexXml, sitemapUrlsXml, urlCount } = generateSitemaps(pages);

  const cfHeaders = `/assets/*
  Cache-Control: public, max-age=3600, must-revalidate

/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
`;

  writeTargetSite(DIST_DIR, pages, siteDataJs, robotsTxt, sitemapIndexXml, sitemapUrlsXml, cfHeaders);
  writeTargetSite(ROOT, pages, siteDataJs, robotsTxt, sitemapIndexXml, sitemapUrlsXml, cfHeaders);

  console.log(
    `[build] Built ${pages.length} static HTML pages (${urlCount} indexable URLs in sitemap-0.xml) -> root & dist/`
  );
}

main();
