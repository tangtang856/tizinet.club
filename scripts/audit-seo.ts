import fs from "node:fs";
import path from "node:path";
import { INDEXNOW_KEY, SITE_DOMAIN } from "./site-config";

const DIST_DIR = path.join(process.cwd(), "dist");

function walkHtml(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

function main(): void {
  if (!fs.existsSync(DIST_DIR)) {
    console.error("dist/ 不存在，请先运行 npm run build");
    process.exit(1);
  }

  const htmlFiles = walkHtml(DIST_DIR);
  const errors: string[] = [];
  const seenTitles = new Map<string, string>();
  const seenCanonicals = new Map<string, string>();

  for (const file of htmlFiles) {
    const rel = path.relative(DIST_DIR, file).replace(/\\/g, "/");
    const html = fs.readFileSync(file, "utf-8");

    // 1. Title
    const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
    if (!titleMatch || !titleMatch[1].trim()) {
      errors.push(`[${rel}] 缺失 <title>`);
    } else {
      const t = titleMatch[1].trim();
      if (seenTitles.has(t)) {
        errors.push(`[${rel}] 重复 <title>: "${t}" (已存在于 ${seenTitles.get(t)})`);
      } else {
        seenTitles.set(t, rel);
      }
    }

    // 2. Meta Description & Keywords (TDK)
    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    if (!descMatch || !descMatch[1].trim()) {
      errors.push(`[${rel}] 缺失 meta description`);
    }
    const kwMatch = html.match(/<meta\s+name="keywords"\s+content="([^"]*)"/i);
    if (!kwMatch || !kwMatch[1].trim()) {
      errors.push(`[${rel}] 缺失 meta keywords`);
    }

    // 3. H1 count === 1
    const h1Matches = [...html.matchAll(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi)];
    if (h1Matches.length !== 1) {
      errors.push(`[${rel}] H1 数量异常：期望 1 个，实际 ${h1Matches.length} 个`);
    }

    // 4. Canonical
    const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
    if (!canonMatch || !canonMatch[1].startsWith(`${SITE_DOMAIN}/`)) {
      errors.push(`[${rel}] Canonical 缺失或未使用正式域名 ${SITE_DOMAIN}: ${canonMatch?.[1] || "无"}`);
    } else {
      const c = canonMatch[1];
      if (c.includes("localhost") || c.includes("127.0.0.1")) {
        errors.push(`[${rel}] Canonical 包含本地测试域名: ${c}`);
      }
      if (seenCanonicals.has(c)) {
        errors.push(`[${rel}] 重复 Canonical: ${c}`);
      } else {
        seenCanonicals.set(c, rel);
      }
    }

    // 5. Robots Meta
    const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i);
    if (!robotsMatch) {
      errors.push(`[${rel}] 缺失 robots meta`);
    } else if (rel === "404.html" && !robotsMatch[1].includes("noindex")) {
      errors.push(`[${rel}] 404 页面必须包含 noindex`);
    }

    // 6. Blank page / unreplaced template variables
    const textOnly = html
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/<style[\s\S]*?<\/style>/gi, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (textOnly.length < 180) {
      errors.push(`[${rel}] 页面正文过短或为空 (${textOnly.length} chars)`);
    }
    if (/\{\{[^}]+\}\}/.test(html)) {
      errors.push(`[${rel}] 存在未替换的模板变量 {{...}}`);
    }

    // 7. JSON-LD Schema validation
    const ldBlocks = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    for (const block of ldBlocks) {
      try {
        const parsed = JSON.parse(block[1]);
        if (!parsed["@context"] || !parsed["@type"]) {
          errors.push(`[${rel}] JSON-LD 缺少 @context 或 @type`);
        }
      } catch (e) {
        errors.push(`[${rel}] JSON-LD JSON 解析失败: ${String(e)}`);
      }
    }
  }

  // 8. Sitemap & robots.txt & IndexNow key
  const robotsPath = path.join(DIST_DIR, "robots.txt");
  if (!fs.existsSync(robotsPath)) {
    errors.push("缺失 dist/robots.txt");
  } else {
    const rb = fs.readFileSync(robotsPath, "utf-8");
    if (!rb.includes(`Sitemap: ${SITE_DOMAIN}/sitemap-index.xml`)) {
      errors.push("robots.txt 未正确声明 sitemap-index.xml");
    }
  }

  const smIndexPath = path.join(DIST_DIR, "sitemap-index.xml");
  const sm0Path = path.join(DIST_DIR, "sitemap-0.xml");
  if (!fs.existsSync(smIndexPath) || !fs.existsSync(sm0Path)) {
    errors.push("缺失 sitemap-index.xml 或 sitemap-0.xml");
  } else {
    const sm0 = fs.readFileSync(sm0Path, "utf-8");
    const locs = [...sm0.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    if (locs.length === 0) errors.push("sitemap-0.xml 为空");
    const uniqueLocs = new Set(locs);
    if (uniqueLocs.size !== locs.length) errors.push("sitemap-0.xml 存在重复 URL");
    for (const loc of locs) {
      if (!loc.startsWith(`${SITE_DOMAIN}/`)) {
        errors.push(`sitemap-0.xml 存在非正式域名 URL: ${loc}`);
      }
      if (loc.includes("404")) {
        errors.push(`sitemap-0.xml 不应包含 404 页面: ${loc}`);
      }
    }
  }

  const keyFile = path.join(DIST_DIR, `${INDEXNOW_KEY}.txt`);
  if (!fs.existsSync(keyFile)) {
    errors.push(`缺失 IndexNow Key 文件: dist/${INDEXNOW_KEY}.txt`);
  }

  if (errors.length > 0) {
    console.error(`[audit-seo] FAIL (${errors.length} 项问题):`);
    for (const e of errors) console.error("  -", e);
    process.exit(1);
  }

  console.log(`[audit-seo] PASS: 已检查 ${htmlFiles.length} 个 HTML 页面、Sitemap、robots.txt、Schema 与 IndexNow Key。`);
}

main();
