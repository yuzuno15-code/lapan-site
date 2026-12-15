/**
 * La・Pan × note 連携（Cloudflare Workers 版）
 * 元の note-feed.php と同じ内容を JSON で返す：
 *  - note の全記事から「新着」最大3件
 *  - 「パンの1dayレッスン」マガジンの最新記事を1件
 *  - 「お菓子の1dayレッスン」マガジンの最新記事を1件
 * /note/feed.json 以外のリクエストは、site/ の静的ファイルをそのまま返す。
 *
 * ▼ 設定はここだけ ▼
 */
const NOTE_USER = 'haru1867';         // note.com/○○○ の ○○○ 部分
const BREAD_MAG_KEY = 'mc1e3b5ddf4b5'; // パン用マガジン   note.com/○○○/m/△△△ の △△△
const SWEETS_MAG_KEY = 'm9397247ee0ae'; // お菓子用マガジン note.com/○○○/m/△△△ の △△△
const NEWS_LIMIT = 3;                  // 新着の表示件数
const CACHE_MINUTES = 30;              // note へ取りに行く間隔（分）
/* ▲ 設定ここまで ▲ */

import { isSheetPage, handleSheetPage } from './sheet.js';

const FEED_PATHS = ['/note/feed.json', '/note/note-feed.php'];

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (FEED_PATHS.includes(url.pathname)) return handleFeed(request, ctx);
    if (isSheetPage(url.pathname)) return handleSheetPage(request, env, ctx);
    return env.ASSETS.fetch(request);
  },
};

async function handleFeed(request, ctx) {
  const cache = caches.default;
  // 設定（ID・マガジン）を変えたら古いキャッシュを使わないよう、キーに設定を含める
  const cacheKey = new Request(new URL(`/note/feed.json?u=${NOTE_USER}&b=${BREAD_MAG_KEY}&s=${SWEETS_MAG_KEY}`, request.url).toString());
  const hit = await cache.match(cacheKey);
  if (hit) return hit;

  const base = `https://note.com/${NOTE_USER}`;
  const [news, bread, sweets] = await Promise.all([
    getItems(`${base}/rss`, NEWS_LIMIT),
    getItems(`${base}/m/${BREAD_MAG_KEY}/rss`, 1),
    getItems(`${base}/m/${SWEETS_MAG_KEY}/rss`, 1),
  ]);
  const data = {
    news,
    bread: bread[0] ? { ...bread[0], kind: 'bread' } : null,
    sweets: sweets[0] ? { ...sweets[0], kind: 'sweets' } : null,
  };
  const res = new Response(JSON.stringify(data), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': `public, max-age=0, s-maxage=${CACHE_MINUTES * 60}`,
    },
  });
  ctx.waitUntil(cache.put(cacheKey, res.clone()));
  return res;
}

async function getItems(feedUrl, limit) {
  try {
    const r = await fetch(feedUrl, {
      headers: { 'User-Agent': 'Lapan-site/1.0' },
      cf: { cacheTtl: CACHE_MINUTES * 60, cacheEverything: true },
    });
    if (!r.ok) return [];
    return parseFeed(await r.text(), limit);
  } catch (e) {
    return [];
  }
}

export function parseFeed(xml, limit) {
  const items = [];
  for (const m of xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/g)) {
    const block = m[1];
    const link = text(tag(block, 'link'));
    if (!/^https:\/\/note\.com\//.test(link)) continue; // note 以外のリンクは載せない

    let thumb = text(tag(block, 'media:thumbnail'));
    if (!thumb) {
      const a = block.match(/<media:thumbnail\b[^>]*\burl="([^"]+)"/);
      if (a) thumb = decode(a[1]);
    }

    let desc = decode(stripTags(text(tag(block, 'description'))));
    desc = desc.replace(/続きをみる/g, '').replace(/\s+/g, ' ').trim();
    if ([...desc].length > 80) desc = [...desc].slice(0, 80).join('') + '…';

    items.push({
      title: decode(text(tag(block, 'title'))),
      url: link,
      date: formatDate(text(tag(block, 'pubDate'))),
      excerpt: desc,
      thumb: /^https:\/\//.test(thumb) ? thumb : '',
    });
    if (items.length >= limit) break;
  }
  return items;
}

function tag(block, name) {
  const esc = name.replace(':', '\\:');
  const m = block.match(new RegExp(`<${esc}\\b[^>]*>([\\s\\S]*?)<\\/${esc}>`));
  return m ? m[1] : '';
}
function text(s) {
  return s.replace(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/, '$1').trim();
}
function stripTags(s) {
  return decode(s).replace(/<[^>]*>/g, ' ');
}
function decode(s) {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
}
function formatDate(s) {
  const t = Date.parse(s);
  if (isNaN(t)) return '';
  const d = new Date(t + 9 * 3600 * 1000); // 日本時間
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}.${p(d.getUTCMonth() + 1)}.${p(d.getUTCDate())}`;
}
