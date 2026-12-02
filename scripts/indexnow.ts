import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { INDEXNOW_KEY, SITE_DOMAIN } from "./site-config";

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, "dist");
const CACHE_PATH = path.join(ROOT, ".indexnow-state.json");
const LOG_PATH = path.join(ROOT, "docs", "indexnow-log.jsonl");
const ENDPOINT = "https://api.indexnow.org/indexnow";

interface CacheState {
  hashes: Record<string, string>;
  lastSubmittedAt?: string;
}

function parseSitemapUrls(): Array<{ loc: string; lastmod: string }> {
  const xmlPath = path.join(DIST_DIR, "sitemap-0.xml");
  if (!fs.existsSync(xmlPath)) {
    throw new Error("未找到 dist/sitemap-0.xml，请先运行 npm run build");
  }
  const xml = fs.readFileSync(xmlPath, "utf-8");
  const blocks = [...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>\s*<\/url>/g)];
  return blocks.map((m) => ({ loc: m[1].trim(), lastmod: m[2].trim() }));
}

function urlToLocalHtml(loc: string): string | null {
  if (!loc.startsWith(SITE_DOMAIN)) return null;
  const sub = loc.slice(SITE_DOMAIN.length);
  if (sub === "/" || sub === "") return path.join(DIST_DIR, "index.html");
  if (sub.endsWith("/")) return path.join(DIST_DIR, sub.slice(1), "index.html");
  return path.join(DIST_DIR, sub.slice(1));
}

function computePageHashes(urls: Array<{ loc: string; lastmod: string }>): Record<string, string> {
  const result: Record<string, string> = {};
  for (const { loc } of urls) {
    const file = urlToLocalHtml(loc);
    if (file && fs.existsSync(file)) {
      const content = fs.readFileSync(file, "utf-8");
      result[loc] = crypto.createHash("sha256").update(content).digest("hex");
    }
  }
  return result;
}

function loadCache(): CacheState {
  if (!fs.existsSync(CACHE_PATH)) return { hashes: {} };
  try {
    return JSON.parse(fs.readFileSync(CACHE_PATH, "utf-8")) as CacheState;
  } catch {
    return { hashes: {} };
  }
}

function saveCache(state: CacheState): void {
  fs.writeFileSync(CACHE_PATH, JSON.stringify(state, null, 2), "utf-8");
}

function verifyLocalKeyFile(key: string): void {
  const keyFile = path.join(DIST_DIR, `${key}.txt`);
  if (!fs.existsSync(keyFile)) {
    throw new Error(`Key 文件缺失：${keyFile}，请先运行 npm run build`);
  }
  const content = fs.readFileSync(keyFile, "utf-8").trim();
  if (content !== key) {
    throw new Error(`Key 文件内容不匹配：期望 ${key}，实际为 ${content}`);
  }
}

async function verifyRemoteKeyFile(key: string): Promise<boolean> {
  const keyUrl = `${SITE_DOMAIN}/${key}.txt`;
  try {
    const res = await fetch(keyUrl);
    if (!res.ok) return false;
    const text = (await res.text()).trim();
    return text === key;
  } catch {
    return false;
  }
}

function appendLog(entry: Record<string, unknown>): void {
  fs.mkdirSync(path.dirname(LOG_PATH), { recursive: true });
  fs.appendFileSync(LOG_PATH, `${JSON.stringify(entry)}\n`, "utf-8");
}

async function postWithRetry(payload: Record<string, unknown>, maxRetries = 3): Promise<{ status: number; body: string }> {
  let attempt = 0;
  let lastError: unknown;
  while (attempt < maxRetries) {
    attempt++;
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(payload)
      });
      const body = await res.text();
      if (res.status < 500 && res.status !== 429) {
        return { status: res.status, body };
      }
      lastError = new Error(`HTTP ${res.status}: ${body}`);
    } catch (err) {
      lastError = err;
    }
    if (attempt < maxRetries) {
      await new Promise((r) => setTimeout(r, 800 * Math.pow(2, attempt - 1)));
    }
  }
  throw lastError;
}

function normalizeUrl(u: string): string {
  if (!u.startsWith(`${SITE_DOMAIN}/`) && u !== SITE_DOMAIN) {
    throw new Error(`仅允许提交正式域名 ${SITE_DOMAIN} 下的 URL，收到：${u}`);
  }
  return u;
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");
  const verifyRemote = args.includes("--verify-remote");
  const submitAll = args.includes("--all");
  const urlFlagIdx = args.indexOf("--url");
  const urlsFlagIdx = args.indexOf("--urls");

  verifyLocalKeyFile(INDEXNOW_KEY);
  console.log(`[indexnow] 本地 Key 文件校验通过：dist/${INDEXNOW_KEY}.txt`);

  if (verifyRemote) {
    const ok = await verifyRemoteKeyFile(INDEXNOW_KEY);
    console.log(`[indexnow] 远程 Key 校验 (${SITE_DOMAIN}/${INDEXNOW_KEY}.txt): ${ok ? "PASS" : "FAIL"}`);
    if (!ok) process.exitCode = 1;
    if (!submitAll && urlFlagIdx === -1 && urlsFlagIdx === -1) return;
  }

  const allEntries = parseSitemapUrls();
  const currentHashes = computePageHashes(allEntries);
  const cache = loadCache();

  let targetUrls: string[] = [];
  let mode = "changed";

  if (urlFlagIdx !== -1 && args[urlFlagIdx + 1]) {
    mode = "single";
    targetUrls = [normalizeUrl(args[urlFlagIdx + 1])];
  } else if (urlsFlagIdx !== -1 && args[urlsFlagIdx + 1]) {
    mode = "batch";
    targetUrls = args[urlsFlagIdx + 1]
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .map(normalizeUrl);
  } else if (submitAll) {
    mode = "all-manual";
    targetUrls = allEntries.map((e) => e.loc);
  } else {
    mode = "changed";
    targetUrls = allEntries
      .map((e) => e.loc)
      .filter((loc) => cache.hashes[loc] !== currentHashes[loc]);
  }

  if (targetUrls.length === 0) {
    console.log("[indexnow] 检测到页面内容与上次记录一致，无新增或变更 URL 需要提交。");
    return;
  }

  const host = new URL(SITE_DOMAIN).host;
  const keyLocation = `${SITE_DOMAIN}/${INDEXNOW_KEY}.txt`;

  const payload =
    targetUrls.length === 1
      ? {
          host,
          key: INDEXNOW_KEY,
          keyLocation,
          urlList: targetUrls
        }
      : {
          host,
          key: INDEXNOW_KEY,
          keyLocation,
          urlList: targetUrls
        };

  if (dryRun) {
    console.log(`[indexnow] DRY-RUN (${mode}) 将提交 ${targetUrls.length} 个 URL：`);
    for (const u of targetUrls) console.log(`  - ${u}`);
    return;
  }

  try {
    const result = await postWithRetry(payload);
    const logEntry = {
      timestamp: new Date().toISOString(),
      mode,
      count: targetUrls.length,
      httpStatus: result.status,
      responseBody: result.body,
      urls: targetUrls
    };
    appendLog(logEntry);
    console.log(
      `[indexnow] 已发送 ${targetUrls.length} 个 URL (${mode}) -> HTTP ${result.status}。注意：HTTP 200/202 仅代表 IndexNow 接口已接收通知，不代表 Bing 已完成索引收录。`
    );
    if (result.status >= 200 && result.status < 300) {
      saveCache({
        hashes: { ...cache.hashes, ...currentHashes },
        lastSubmittedAt: new Date().toISOString()
      });
    } else {
      process.exitCode = 1;
    }
  } catch (err) {
    appendLog({
      timestamp: new Date().toISOString(),
      mode,
      count: targetUrls.length,
      error: String(err),
      urls: targetUrls
    });
    console.error("[indexnow] 提交失败：", err);
    process.exitCode = 1;
  }
}

main();
