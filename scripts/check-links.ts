import fs from "node:fs";
import path from "node:path";

const DIST_DIR = path.join(process.cwd(), "dist");

function walkFiles(dir: string, extFilter?: string[]): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full, extFilter));
    else if (!extFilter || extFilter.some((ext) => entry.name.endsWith(ext))) out.push(full);
  }
  return out;
}

function main(): void {
  if (!fs.existsSync(DIST_DIR)) {
    console.error("dist/ 不存在，请先运行 npm run build");
    process.exit(1);
  }

  const htmlFiles = walkFiles(DIST_DIR, [".html"]);
  const cssAndJsFiles = walkFiles(DIST_DIR, [".css", ".js"]);
  const errors: string[] = [];
  const inboundCounts = new Map<string, number>();
  for (const f of htmlFiles) {
    inboundCounts.set(path.relative(DIST_DIR, f).replace(/\\/g, "/"), 0);
  }
  let checkedRefs = 0;

  for (const file of htmlFiles) {
    const rel = path.relative(DIST_DIR, file).replace(/\\/g, "/");
    const dir = path.dirname(file);
    const html = fs.readFileSync(file, "utf-8");

    // Ignore canonical/og:url/json-ld which intentionally use https://tizinet.club/...
    const attrMatches = [...html.matchAll(/\b(?:href|src)="([^"]*)"/gi)];
    for (const m of attrMatches) {
      const val = m[1].trim();
      if (!val || val.startsWith("#")) continue;
      if (val.startsWith("http://") || val.startsWith("https://") || val.startsWith("mailto:")) {
        continue;
      }

      // Strictly forbid root-absolute paths starting with /
      if (val.startsWith("/")) {
        errors.push(`[${rel}] 禁止使用以 / 开头的根绝对路径: ${val}`);
        continue;
      }

      checkedRefs++;
      const cleanRef = val.split("#")[0].split("?")[0];
      if (!cleanRef) continue;
      const resolved = path.resolve(dir, cleanRef);
      if (!fs.existsSync(resolved)) {
        errors.push(`[${rel}] 失效内部路径或资源: ${val} -> ${path.relative(DIST_DIR, resolved)}`);
      } else if (resolved.endsWith(".html")) {
        const targetRel = path.relative(DIST_DIR, resolved).replace(/\\/g, "/");
        if (targetRel !== rel) {
          inboundCounts.set(targetRel, (inboundCounts.get(targetRel) || 0) + 1);
        }
      }
    }
  }

  for (const [pageRel, count] of inboundCounts.entries()) {
    if (pageRel === "404.html") continue;
    if (count === 0) {
      errors.push(`[${pageRel}] 检测到孤岛页面（0 站内入站链接）`);
    }
  }

  // Also check CSS/JS for forbidden root-absolute / paths
  for (const asset of cssAndJsFiles) {
    const rel = path.relative(DIST_DIR, asset).replace(/\\/g, "/");
    if (rel === "assets/js/site-data.js") continue; // JSON data strings
    const content = fs.readFileSync(asset, "utf-8");
    if (/url\(\s*['"]?\//.test(content) || /fetch\(\s*['"]\//.test(content)) {
      errors.push(`[${rel}] CSS/JS 中检测到根绝对路径 /`);
    }
  }

  if (errors.length > 0) {
    console.error(`[check-links] FAIL (${errors.length} 项问题):`);
    for (const e of errors) console.error("  -", e);
    process.exit(1);
  }

  console.log(
    `[check-links] PASS: 检查 ${htmlFiles.length} 个 HTML 文件与 ${checkedRefs} 个站内相对链接/静态资源，0 失效链接，0 孤岛页面，0 根绝对路径 (/)。`
  );
}

main();
