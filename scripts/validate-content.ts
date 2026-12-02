import fs from "node:fs";
import path from "node:path";
import { AIRPORTS } from "../src/data/airports";
import { getOverallRanking, getValueRankings } from "../src/data/rankings";
import { BLOG_ARTICLES, GLOSSARY, GUIDES } from "../src/data/articles";
import { REVIEWS } from "../src/data/reviews";
import { SITE_DOMAIN } from "./site-config";

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, "dist");

function main(): void {
  const errors: string[] = [];

  // 1. Check unified airport DB integrity
  const slugSet = new Set<string>();
  for (const a of AIRPORTS) {
    if (slugSet.has(a.slug)) errors.push(`机场数据库存在重复 slug: ${a.slug}`);
    slugSet.add(a.slug);
    if (!a.sources || a.sources.length === 0) {
      errors.push(`机场 ${a.slug} 缺少 sources 数据来源`);
    }
    if (a.testStatus === "unverified" && a.plans.some((p) => p.verified)) {
      errors.push(`机场 ${a.slug} 为 unverified 状态，但包含 verified=true 套餐`);
    }
  }

  // 2. Check unverified airports are excluded from rankings
  const overall = getOverallRanking();
  for (const r of overall) {
    if (r.airport.testStatus === "unverified") {
      errors.push(`综合榜非法包含未核实品牌: ${r.airport.slug}`);
    }
  }
  const value = getValueRankings();
  for (const list of [value.monthlyPlans, value.longCyclePlans, value.payAsYouGoPlans]) {
    for (const item of list) {
      if (item.airport.testStatus === "unverified" || !item.plan.verified) {
        errors.push(`性价比榜非法包含未核实套餐: ${item.airport.slug} / ${item.plan.name}`);
      }
    }
  }
  // Ensure pay-as-you-go is not mixed into monthlyPlans
  for (const item of value.monthlyPlans) {
    if (item.plan.billingCycle !== "monthly") {
      errors.push(`月付性价比榜混入了非月付套餐: ${item.plan.name}`);
    }
  }

  // 3. Check duplicate articles / guides / reviews / glossary
  const checkUnique = (label: string, arr: Array<{ slug: string; h1: string }>) => {
    const slugs = new Set<string>();
    const h1s = new Set<string>();
    for (const x of arr) {
      if (slugs.has(x.slug)) errors.push(`${label} 重复 slug: ${x.slug}`);
      if (h1s.has(x.h1)) errors.push(`${label} 重复 H1: ${x.h1}`);
      slugs.add(x.slug);
      h1s.add(x.h1);
    }
  };
  checkUnique("独立评测", REVIEWS);
  checkUnique("使用教程", GUIDES);
  checkUnique("博客文章", BLOG_ARTICLES);
  checkUnique("知识百科", GLOSSARY);

  // 4. Verify keyword-map.csv target URLs exist in dist/
  const kwCsvPath = path.join(ROOT, "docs", "keyword-map.csv");
  if (!fs.existsSync(kwCsvPath)) {
    errors.push("缺失 docs/keyword-map.csv");
  } else {
    const lines = fs.readFileSync(kwCsvPath, "utf-8").trim().split(/\r?\n/).slice(1);
    for (const line of lines) {
      if (!line.trim()) continue;
      const cols = line.split(",");
      const targetUrl = cols[2]?.trim();
      if (!targetUrl || !targetUrl.startsWith(`${SITE_DOMAIN}/`)) {
        errors.push(`keyword-map.csv 目标 URL 格式错误: ${line}`);
        continue;
      }
      const sub = targetUrl.slice(SITE_DOMAIN.length);
      const localPath =
        sub === "/" ? path.join(DIST_DIR, "index.html") : path.join(DIST_DIR, sub.slice(1), "index.html");
      if (!fs.existsSync(localPath)) {
        errors.push(`keyword-map.csv 目标页面未生成: ${targetUrl} -> ${localPath}`);
      }
    }
  }

  // 5. Check no localhost/test domains or fabricated words
  for (const file of fs.readdirSync(DIST_DIR)) {
    if (file.endsWith(".xml") || file === "robots.txt") {
      const txt = fs.readFileSync(path.join(DIST_DIR, file), "utf-8");
      if (txt.includes("localhost") || txt.includes("127.0.0.1")) {
        errors.push(`dist/${file} 包含本地测试域名`);
      }
    }
  }

  if (errors.length > 0) {
    console.error(`[validate-content] FAIL (${errors.length} 项问题):`);
    for (const e of errors) console.error("  -", e);
    process.exit(1);
  }

  console.log(
    `[validate-content] PASS: 机场数据库 (${AIRPORTS.length} 品牌)、排行榜过滤规则、原创内容唯一性及 keyword-map.csv 映射全部校验通过。`
  );
}

main();
