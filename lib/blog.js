function serviceUrl(path) {
  const base = process.env.BLOG_SERVICE_URL;
  if (!base) return "";
  return `${base.replace(/\/$/, "")}${path}`;
}

function timeoutSignal(ms) {
  if (typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function") {
    return AbortSignal.timeout(ms);
  }
  const controller = new AbortController();
  setTimeout(() => controller.abort(), ms);
  return controller.signal;
}

export function excerpt(text, length = 160) {
  const plain = String(text || "").replace(/\s+/g, " ").trim();
  if (plain.length <= length) return plain;
  return `${plain.slice(0, length).trim()}…`;
}

export async function fetchArticles(limit = 12) {
  const url = serviceUrl(`/api/articles?limit=${limit}`);
  if (!url) return { articles: [], unavailable: true };
  try {
    const response = await fetch(url, { signal: timeoutSignal(2000), cache: "no-store" });
    if (!response.ok) return { articles: [], unavailable: true };
    const data = await response.json();
    return { articles: Array.isArray(data) ? data : [], unavailable: false };
  } catch (error) {
    return { articles: [], unavailable: true };
  }
}

export async function fetchArticle(slug) {
  const url = serviceUrl(`/api/articles/${encodeURIComponent(slug || "")}`);
  if (!url) return { article: null, unavailable: true };
  try {
    const response = await fetch(url, { signal: timeoutSignal(2000), cache: "no-store" });
    if (response.status === 404) return { article: null, unavailable: false };
    if (!response.ok) return { article: null, unavailable: true };
    const article = await response.json();
    if (!article?.slug) return { article: null, unavailable: true };
    return { article, unavailable: false };
  } catch (error) {
    return { article: null, unavailable: true };
  }
}
