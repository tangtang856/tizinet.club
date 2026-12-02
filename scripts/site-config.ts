import path from "node:path";

export const SITE_DOMAIN = "https://tizinet.club";
export const SITE_NAME = "梯子云";
export const SITE_TAGLINE = "中文机场与 VPN 节点透明资料库";
export const CONTACT_EMAIL = "xintangtang888@gmail.com";
export const CONTACT_TELEGRAM = "@xintangtang";
export const CONTACT_TELEGRAM_URL = "https://t.me/xintangtang";
export const INDEXNOW_KEY = process.env.INDEXNOW_KEY || "e7b4c9a2d1f04839a5c6b2e8d4f1093a";
export const BUILD_DATE = "2027-12-02";

export function relPath(fromHtmlFile: string, targetFile: string): string {
  const fromDir = path.posix.dirname(fromHtmlFile);
  const rel = path.posix.relative(fromDir === "." ? "" : fromDir, targetFile);
  return rel || "index.html";
}

export function rootPrefix(fromHtmlFile: string): string {
  const fromDir = path.posix.dirname(fromHtmlFile);
  if (fromDir === "." || fromDir === "") return "";
  const depth = fromDir.split("/").filter(Boolean).length;
  return "../".repeat(depth);
}

export function canonicalFor(fileRelPath: string): string {
  if (fileRelPath === "index.html") return `${SITE_DOMAIN}/`;
  if (fileRelPath.endsWith("/index.html")) {
    return `${SITE_DOMAIN}/${fileRelPath.slice(0, -"index.html".length)}`;
  }
  return `${SITE_DOMAIN}/${fileRelPath}`;
}

export function escHtml(str: string): string {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
