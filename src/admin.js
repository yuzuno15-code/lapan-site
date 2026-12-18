/**
 * La・Pan 編集画面（/admin/）のサーバー側
 *
 *  POST /api/login   { password }            → ログイン（Cookie を発行）
 *  POST /api/logout
 *  GET  /api/me                               → ログイン中なら 200
 *  GET  /api/source?path=/faq/                → GitHub の main にある最新のページ HTML と sha
 *  POST /api/save    { path, sha, content, images:[{ path, base64 }] }
 *       → ページの <div class="page-content"> の中身を content に置き換え、画像と一緒に main へコミット
 *         （main へのコミットで Cloudflare が自動で公開する）
 *
 * Cloudflare の「変数とシークレット」に設定するもの：
 *   ADMIN_PASSWORD … 編集画面のパスワード
 *   GITHUB_TOKEN   … GitHub のトークン（lapan-site の Contents: Read and write）
 */

const REPO = 'yuzuno15-code/lapan-site';
const BRANCH = 'main';
const SESSION_DAYS = 30;
const COOKIE = 'lp_admin';

/** 編集できるページ（/admin/ の一覧にも使う） */
export const EDIT_PAGES = [
  ['/', 'トップページ（スライダー・Instagram）'],
  ['/schedule/', 'レッスン日程と料金'],
  ['/1day-lesson/', '1dayレッスン｜パン（過去のレッスン・スライダー）'],
  ['/1day-lesson-sweets/', '1dayレッスン｜お菓子（過去のレッスン・スライダー）'],
  ['/order-lesson/', 'オーダーメイドレッスン｜パン（メニュー・スライダー）'],
  ['/order-lesson-sweets/', 'オーダーメイドレッスン｜お菓子（メニュー・スライダー）'],
  ['/kids-cooking/', 'こども教室｜お料理クラス（スライダー）'],
  ['/kids-sweets/', 'こども教室｜お菓子クラス（スライダー）'],
  ['/voice/', '生徒さまの声（動画・声）'],
  ['/mocktail/', 'モクテルマイスター®講座（受講要項）'],
  ['/reservation/', 'ご予約について（クレジットカードの場合）'],
  ['/faq/', 'よくある質問'],
  ['/policy/', 'レッスンポリシー'],
  ['/kids-policy/', 'こども教室 レッスンポリシー'],
];

/** サイト全体で一括で変えるリンク（今の値は site/admin/settings.json） */
export const SITE_LINKS = [
  ['line_adult', 'LINE（大人のレッスン）'],
  ['line_kids', 'LINE（こども教室）'],
  ['reserve_1day', '1dayレッスンの予約ページ'],
  ['blog', 'ブログ（note）'],
  ['instagram', 'Instagram'],
  ['youtube', 'YouTube チャンネル'],
];
const LINKS_PATH = 'site/admin/settings.json'; // サイト全体の設定（リンクと講師の写真）の今の値

export function isAdminApi(pathname) {
  return pathname.startsWith('/api/');
}

export async function handleAdminApi(request, env) {
  const url = new URL(request.url);
  const p = url.pathname;
  try {
    if (p === '/api/login' && request.method === 'POST') return await login(request, env);
    if (p === '/api/logout' && request.method === 'POST') return json({ ok: true }, 200, { 'Set-Cookie': `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Strict` });
    if (!(await isLoggedIn(request, env))) return json({ error: 'ログインしてください' }, 401);
    if (p === '/api/me') return json({ ok: true, pages: EDIT_PAGES, links: SITE_LINKS });
    if (p === '/api/source' && request.method === 'GET') return await source(url, env);
    if (p === '/api/save' && request.method === 'POST') return await save(request, env);
    if (p === '/api/links' && request.method === 'GET') return await getLinks(env);
    if (p === '/api/links' && request.method === 'POST') return await saveLinks(request, env);
    return json({ error: 'not found' }, 404);
  } catch (e) {
    return json({ error: String(e && e.message || e) }, 500);
  }
}

/* ---------- ログイン ---------- */

async function login(request, env) {
  if (!env.ADMIN_PASSWORD) return json({ error: 'パスワードが設定されていません（Cloudflare の ADMIN_PASSWORD）' }, 500);
  const { password } = await request.json().catch(() => ({}));
  if (!password || !(await safeEqual(password, env.ADMIN_PASSWORD))) {
    await new Promise((r) => setTimeout(r, 800)); // 総当たり対策
    return json({ error: 'パスワードが違います' }, 401);
  }
  const exp = Date.now() + SESSION_DAYS * 86400 * 1000;
  const token = `${exp}.${await sign(String(exp), env)}`;
  return json({ ok: true }, 200, {
    'Set-Cookie': `${COOKIE}=${token}; Path=/; Max-Age=${SESSION_DAYS * 86400}; HttpOnly; Secure; SameSite=Strict`,
  });
}

async function isLoggedIn(request, env) {
  if (!env.ADMIN_PASSWORD) return false;
  const c = (request.headers.get('Cookie') || '').split(/;\s*/).find((s) => s.startsWith(COOKIE + '='));
  if (!c) return false;
  const [exp, sig] = c.slice(COOKIE.length + 1).split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return safeEqual(sig, await sign(exp, env));
}

async function sign(text, env) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode('lp-admin:' + env.ADMIN_PASSWORD),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const buf = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function safeEqual(a, b) {
  const h = async (s) => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(s))));
  const [x, y] = await Promise.all([h(a), h(b)]);
  let d = 0;
  for (let i = 0; i < x.length; i++) d |= x[i] ^ y[i];
  return d === 0;
}

/* ---------- 読み込み・保存 ---------- */

function filePath(pagePath) {
  if (!EDIT_PAGES.some(([p]) => p === pagePath)) throw new Error('このページは編集できません');
  return `site${pagePath}index.html`;
}

async function source(url, env) {
  const path = filePath(url.searchParams.get('path') || '');
  const f = await gh(env, `/repos/${REPO}/contents/${encodeURI(path)}?ref=${BRANCH}`);
  return json({ html: b64decode(f.content), sha: f.sha });
}

async function save(request, env) {
  const { path: pagePath, sha, content, images = [] } = await request.json();
  const path = filePath(pagePath);
  if (typeof content !== 'string' || content.length < 20) throw new Error('内容が空です');

  // ほかの人（や別の画面）が先に保存していないか
  const cur = await gh(env, `/repos/${REPO}/contents/${encodeURI(path)}?ref=${BRANCH}`);
  if (cur.sha !== sha) return json({ error: 'このページは別の場所で更新されています。ページを開き直してから、もう一度直してください。' }, 409);
  const html = b64decode(cur.content);

  const range = findPageContent(html) || findMain(html);
  if (!range) throw new Error('ページの本文の場所が見つかりません');
  checkScripts(html.slice(range.start, range.end), content);
  const next = html.slice(0, range.start) + content + html.slice(range.end);

  const files = [{ path, content: next, encoding: 'utf-8' }];
  for (const im of images) {
    if (!/^site\/wp-content\/uploads\/\d{4}\/\d{2}\/[\w\-.]+\.(jpe?g|png|webp)$/.test(im.path)) throw new Error('画像の保存先が正しくありません');
    if (!content.includes(im.path.slice(4))) continue; // 使われていない画像は保存しない
    files.push({ path: im.path, content: im.base64, encoding: 'base64' });
  }
  const title = (EDIT_PAGES.find(([p]) => p === pagePath) || [])[1] || pagePath;
  const commit = await commitFiles(env, files, `編集画面から「${title}」を更新`);
  const after = await gh(env, `/repos/${REPO}/contents/${encodeURI(path)}?ref=${commit}`);
  return json({ ok: true, sha: after.sha, commit });
}

/** <div class="page-content"> の中身の範囲（開始タグの直後〜対応する </div> の直前） */
export function findPageContent(html) {
  const open = html.match(/<div class="page-content">/);
  if (!open) return null;
  const start = open.index + open[0].length;
  const re = /<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>|<div\b[^>]*>|<\/div>/gi;
  re.lastIndex = start;
  let depth = 1, m;
  while ((m = re.exec(html))) {
    if (m[0].startsWith('<!--') || m[1]) continue;
    depth += m[0].startsWith('</') ? -1 : 1;
    if (depth === 0) return { start, end: m.index };
  }
  return null;
}

/** トップページなど page-content が無いページは <main> の中身 */
export function findMain(html) {
  const open = html.match(/<main\b[^>]*>/);
  if (!open) return null;
  const start = open.index + open[0].length;
  const end = html.indexOf('</main>', start);
  return end < 0 ? null : { start, end };
}

/* ---------- サイト全体のリンク（LINE・1dayの予約） ---------- */

async function readLinks(env) {
  const f = await gh(env, `/repos/${REPO}/contents/${LINKS_PATH}?ref=${BRANCH}`);
  return JSON.parse(b64decode(f.content));
}

async function getLinks(env) {
  return json({ links: await readLinks(env) });
}

const attr = (u) => u.replace(/&/g, '&amp;').replace(/"/g, '%22').replace(/</g, '%3C').replace(/>/g, '%3E');

async function saveLinks(request, env) {
  const { links: next, teacherPhoto } = await request.json();
  const cur = await readLinks(env);
  const changes = [];
  // 講師の写真（トップ・講師について・モクテルで共通）
  let photo = null;
  if (teacherPhoto) {
    if (!/^[A-Za-z0-9+/=]+$/.test(teacherPhoto) || teacherPhoto.length > 8_000_000) throw new Error('写真が正しくありません');
    const d = new Date(Date.now() + 9 * 3600 * 1000); // 日本時間
    const p2 = (n) => String(n).padStart(2, '0');
    const name = `teacher-${d.getUTCFullYear()}${p2(d.getUTCMonth() + 1)}${p2(d.getUTCDate())}-${p2(d.getUTCHours())}${p2(d.getUTCMinutes())}${p2(d.getUTCSeconds())}.jpg`;
    photo = { from: cur.teacher_photo, to: `/wp-content/uploads/${d.getUTCFullYear()}/${p2(d.getUTCMonth() + 1)}/${name}`, base64: teacherPhoto };
  }
  for (const [key] of SITE_LINKS) {
    const v = String((next || {})[key] || '').trim();
    if (!/^https:\/\/[^\s"<>]+$/.test(v)) throw new Error('リンクは https:// から始まる URL を入れてください');
    if (v !== cur[key]) changes.push([key, cur[key], v]);
  }
  if (!changes.length && !photo) return json({ ok: true, files: 0 });

  // サイトの HTML をまとめて読む（GraphQL 1回）
  const q = `query { repository(owner:"${REPO.split('/')[0]}", name:"${REPO.split('/')[1]}") { object(expression:"${BRANCH}:site") {
    ... on Tree { entries { name type object {
      ... on Blob { text isTruncated }
      ... on Tree { entries { name type object { ... on Blob { text isTruncated } } } } } } } } } }`;
  const r = await gh(env, '/graphql', { query: q });
  const files = [];
  for (const e of r.data.repository.object.entries) {
    if (e.type === 'blob' && e.name.endsWith('.html')) files.push([`site/${e.name}`, e.object]);
    if (e.type === 'tree' && e.object && e.object.entries) {
      for (const c of e.object.entries) if (c.type === 'blob' && c.name.endsWith('.html')) files.push([`site/${e.name}/${c.name}`, c.object]);
    }
  }
  const tree = [];
  let count = 0;
  for (const [path, blob] of files) {
    if (!blob || blob.text == null || blob.isTruncated) continue;
    let t = blob.text;
    for (const [, from, to] of changes) t = t.split(`href="${attr(from)}"`).join(`href="${attr(to)}"`);
    if (photo) t = swapPhoto(t, photo.from, photo.to);
    if (t !== blob.text) { tree.push({ path, mode: '100644', type: 'blob', content: t }); count++; }
  }
  const merged = { ...cur };
  for (const [key, , to] of changes) merged[key] = to;
  if (photo) {
    const blob = await gh(env, `/repos/${REPO}/git/blobs`, { content: photo.base64, encoding: 'base64' });
    tree.push({ path: 'site' + photo.to, mode: '100644', type: 'blob', sha: blob.sha });
    merged.teacher_photo = photo.to;
  }
  tree.push({ path: LINKS_PATH, mode: '100644', type: 'blob', content: JSON.stringify(merged, null, 2) + '\n' });

  const ref = await gh(env, `/repos/${REPO}/git/ref/heads/${BRANCH}`);
  const base = await gh(env, `/repos/${REPO}/git/commits/${ref.object.sha}`);
  const t = await gh(env, `/repos/${REPO}/git/trees`, { base_tree: base.tree.sha, tree });
  const names = [...changes.map(([k]) => (SITE_LINKS.find(([x]) => x === k) || [])[1]), ...(photo ? ['講師の写真'] : [])].join('・');
  const c = await gh(env, `/repos/${REPO}/git/commits`, { message: `編集画面から「${names}」を変更（${count}ページ）`, tree: t.sha, parents: [ref.object.sha] });
  await gh(env, `/repos/${REPO}/git/refs/heads/${BRANCH}`, { sha: c.sha }, 'PATCH');
  return json({ ok: true, files: count, links: merged });
}

/** 講師の写真：from と同じ写真（大きさ違い -969x1024 なども含む）の <img> を to に差し替える */
export function swapPhoto(html, from, to) {
  if (!from) return html;
  const stem = from.replace(/\.(jpe?g|png|webp)$/i, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`<img\\b[^>]*\\ssrc="${stem}(?:-\\d+x\\d+)?\\.(?:jpe?g|png|webp)"[^>]*>`, 'gi');
  return html.replace(re, (tag) => tag
    .replace(/\s(?:srcset|sizes|width|height)="[^"]*"/g, '')
    .replace(/\ssrc="[^"]*"/, ` src="${to}"`));
}

/** 保存する本文に、元に無いスクリプトが入っていないか */
function checkScripts(oldPart, newPart) {
  const scripts = (s) => [...s.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1].trim());
  const allowed = new Set(scripts(oldPart));
  for (const s of scripts(newPart)) if (!allowed.has(s)) throw new Error('保存できない内容（スクリプト）が含まれています');
  if (/\son[a-z]+\s*=/i.test(newPart.replace(/<script\b[\s\S]*?<\/script>/gi, '')) &&
      !/\son[a-z]+\s*=/i.test(oldPart.replace(/<script\b[\s\S]*?<\/script>/gi, ''))) {
    throw new Error('保存できない内容（on〜属性）が含まれています');
  }
}

async function commitFiles(env, files, message) {
  const ref = await gh(env, `/repos/${REPO}/git/ref/heads/${BRANCH}`);
  const base = await gh(env, `/repos/${REPO}/git/commits/${ref.object.sha}`);
  const tree = [];
  for (const f of files) {
    const blob = await gh(env, `/repos/${REPO}/git/blobs`, { content: f.content, encoding: f.encoding });
    tree.push({ path: f.path, mode: '100644', type: 'blob', sha: blob.sha });
  }
  const t = await gh(env, `/repos/${REPO}/git/trees`, { base_tree: base.tree.sha, tree });
  const c = await gh(env, `/repos/${REPO}/git/commits`, { message, tree: t.sha, parents: [ref.object.sha] });
  await gh(env, `/repos/${REPO}/git/refs/heads/${BRANCH}`, { sha: c.sha }, 'PATCH');
  return c.sha;
}

async function gh(env, path, body, method) {
  if (!env.GITHUB_TOKEN) throw new Error('GitHub のトークンが設定されていません（Cloudflare の GITHUB_TOKEN）');
  const api = env.GITHUB_API || 'https://api.github.com';
  const r = await fetch(api + path, {
    method: method || (body ? 'POST' : 'GET'),
    headers: {
      Authorization: `Bearer ${env.GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'User-Agent': 'lapan-site-editor',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!r.ok) throw new Error(`GitHub への保存に失敗しました（${r.status}）`);
  return r.json();
}

function b64decode(b64) {
  const bin = atob(b64.replace(/\s/g, ''));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers },
  });
}
