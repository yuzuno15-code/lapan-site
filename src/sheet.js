/**
 * La・Pan × Google スプレッドシート連携
 * 「日程と料金」「レッスンポリシー｜こども教室」「モクテル講座」の表を、スプレッドシートの内容に差し替える。
 *
 * シートの書き方（1つのタブに全部の表を上から並べる）：
 *   ■1dayレッスン｜パン          ← 「■」で始まる行が表の名前（HTML の data-sheet と同じ文字）
 *   参加条件など | なし           ← 1列目が項目、2列目以降が内容
 *   ...
 *   （空行は無視）
 *   ■オーダーメイドレッスン｜パン
 *               | マンツーマン | プライベート   ← 見出し行がある表は、■の次の行が見出し
 *   参加条件など | ...
 * 「▼」で始まる行は説明用。表には含めない（ページの区切りなどに使う）。
 * セルの中の改行は、サイトでも改行になる。
 *
 * メニュー（タブ「メニュー」）：h4.lp-menu-cat[data-sheet-list="■の名前"] のカードの中身（p.lp-menu-item）を
 *   A列＝メニュー名、B列＝価格（「8,000円～」→ 8,000<small>円～</small>）で作り直す。写真とカテゴリ名は HTML のまま。
 *
 * 失敗したとき（読めない・■が見つからない・中身が空）は、その表だけ元の HTML のまま出す。
 */

// ▼ 設定はここだけ ▼
export const SHEET_ID = '1s5uE2AMO3UMMbYAYpajVdv8q-XwYFA4GUYPTp_T1Wms';          // スプレッドシートの URL の /d/○○○/ の ○○○ 部分
export const SHEET_GIDS = ['0', '880086524']; // 読むタブの番号（URL の gid=○○○）。0＝サイトの表、880086524＝メニュー
const SHEET_PAGES = ['/schedule/', '/kids-policy/', '/mocktail/', '/order-lesson/', '/order-lesson-sweets/']; // シートを使うページ（wrangler.jsonc の run_worker_first にも足す）
const CACHE_MINUTES = 5;              // シートへ取りに行く間隔（分）
const TIMEOUT_MS = 3000;              // これ以上かかったら元の表を出す
// ▲ 設定ここまで ▲

const memo = new Map(); // gid → { at, blocks }

export function isSheetPage(pathname) {
  const p = pathname.endsWith('/') ? pathname : pathname + '/';
  return SHEET_ID !== '' && SHEET_PAGES.includes(p.replace(/index\.html\/$/, ''));
}

export async function handleSheetPage(request, env, ctx) {
  const res = await env.ASSETS.fetch(request);
  const type = res.headers.get('Content-Type') || '';
  if (!res.ok || !type.includes('text/html')) return res;

  const blocks = await getBlocks(env);
  if (!blocks) return res;
  let replacing = false;

  const out = new HTMLRewriter()
    .on('figure[data-sheet]', {
      element(el) {
        const name = el.getAttribute('data-sheet');
        const rows = blocks.get(name);
        if (!rows) return; // シートに無い表はそのまま
        const html = buildTable(rows, {
          hasHead: el.getAttribute('data-sheet-head') === '1',
          rowHead: el.getAttribute('data-sheet-rowhead') !== '0',
          tableClass: el.getAttribute('data-sheet-table-class') || '',
          cols: Number(el.getAttribute('data-sheet-cols')) || 0,
          noteClass: el.getAttribute('data-sheet-note') || '',
        });
        if (html) el.setInnerContent(html, { html: true });
      },
    })
    // メニューのカード：h4 の後ろにシートのメニューを入れ、元の p.lp-menu-item は消す
    .on('h4.lp-menu-cat', {
      element(el) {
        replacing = false;
        const name = el.getAttribute('data-sheet-list');
        const html = name && blocks.has(name) ? buildMenuItems(blocks.get(name)) : '';
        if (!html) return;
        el.after(html, { html: true });
        replacing = true;
      },
    })
    .on('p.lp-menu-item', {
      element(el) {
        if (replacing) el.remove();
      },
    })
    .on('p.lp-menu-foot', {
      element() {
        replacing = false;
      },
    })
    .transform(res);

  const headers = new Headers(out.headers);
  headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
  headers.delete('ETag');
  return new Response(out.body, { status: out.status, headers });
}

async function getBlocks(env) {
  const lists = await Promise.all(SHEET_GIDS.map((gid) => getTab(env, gid)));
  const blocks = new Map();
  for (const b of lists) if (b) for (const [k, v] of b) blocks.set(k, v);
  return blocks.size ? blocks : null;
}

async function getTab(env, gid) {
  const now = Date.now();
  const m = memo.get(gid);
  if (m && now - m.at < CACHE_MINUTES * 60 * 1000) return m.blocks;

  // SHEET_CSV_URL はローカル確認用（{gid} がタブ番号に置き換わる）。本番では使わない
  const url = env && env.SHEET_CSV_URL
    ? env.SHEET_CSV_URL.replace('{gid}', gid)
    : `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${gid}`;
  try {
    const r = await fetch(url, {
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cf: { cacheTtl: CACHE_MINUTES * 60, cacheEverything: true },
    });
    const type = r.headers.get('Content-Type') || '';
    // 共有設定が外れているとログイン画面（HTML）が返るので、CSV 以外は使わない
    if (!r.ok || !type.includes('text/csv')) return m ? m.blocks : null;
    const blocks = toBlocks(parseCSV(await r.text()));
    if (blocks.size === 0) return m ? m.blocks : null;
    memo.set(gid, { at: now, blocks });
    return blocks;
  } catch (e) {
    return m ? m.blocks : null; // 前回読めた内容があればそれを使う
  }
}

/** CSV（RFC 4180）を2次元配列に。セル内の改行・"" に対応 */
export function parseCSV(text) {
  const rows = [];
  let row = [], cell = '', q = false;
  text = text.replace(/^﻿/, '');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') {
        if (text[i + 1] === '"') { cell += '"'; i++; } else q = false;
      } else cell += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cell); rows.push(row); row = []; cell = '';
    } else cell += c;
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

/** ■で区切って { 表の名前 → 行の配列 } に */
export function toBlocks(rows) {
  const blocks = new Map();
  let cur = null;
  for (const raw of rows) {
    const row = raw.map((s) => s.replace(/\r\n?/g, '\n').trim());
    const first = row[0] || '';
    if (first.startsWith('▼')) { cur = null; continue; } // ▼の行は説明（表に含めない）
    if (first.startsWith('■')) {
      cur = [];
      blocks.set(first.slice(1).trim(), cur);
      continue;
    }
    if (!cur || row.every((s) => s === '')) continue;
    cur.push(row);
  }
  for (const [k, v] of blocks) if (v.length === 0) blocks.delete(k);
  return blocks;
}

/** 行の配列から <table> を作る。おかしければ空文字（＝元の表のまま） */
export function buildTable(rows, { hasHead, rowHead, tableClass, cols, noteClass = '' }) {
  let n = cols || Math.max(...rows.map((r) => lastFilled(r) + 1));
  if (n < 2) return '';
  const body = hasHead ? rows.slice(1) : rows;
  if (body.length === 0) return '';
  if (body.some((r) => (r[0] || '') === '')) return ''; // 項目名の無い行があれば使わない

  // noteClass がある表は、内容セルの2行目以降を小さい注記にする（例：モクテルの受講要項）
  const cell = (tag, s) => {
    s = s || '';
    const i = s.indexOf('\n');
    if (noteClass && tag === 'td' && i >= 0) {
      return `<td>${esc(s.slice(0, i))}<br><span class="${esc(noteClass)}">${esc(s.slice(i + 1))}</span></td>`;
    }
    return `<${tag}>${esc(s)}</${tag}>`;
  };
  const line = (r, headRow) => {
    const cells = [];
    for (let i = 0; i < n; i++) {
      const tag = headRow || (i === 0 && rowHead) ? 'th' : 'td';
      cells.push(cell(tag, r[i]));
    }
    return `<tr>${cells.join('')}</tr>`;
  };
  const cls = tableClass ? ` class="${esc(tableClass)}"` : '';
  const thead = hasHead ? `<thead>${line(rows[0], true)}</thead>` : '';
  return `<table${cls}>${thead}<tbody>${body.map((r) => line(r, false)).join('')}</tbody></table>`;
}

/** メニューの行（A列＝メニュー名、B列＝価格）から p.lp-menu-item を作る。おかしければ空文字 */
export function buildMenuItems(rows) {
  if (!rows.length || rows.some((r) => (r[0] || '') === '')) return '';
  return rows.map((r) => {
    const price = (r[1] || '').trim();
    let p = '';
    if (price) {
      const m = price.match(/^([0-9,]+)(.*)$/s);
      p = m
        ? `<span class="lp-price">${esc(m[1])}${m[2] ? `<small>${esc(m[2])}</small>` : ''}</span>`
        : `<span class="lp-price">${esc(price)}</span>`;
    }
    return `<p class="lp-menu-item wp-block-paragraph">${esc(r[0])}${p}</p>`;
  }).join('');
}

function lastFilled(r) {
  for (let i = r.length - 1; i >= 0; i--) if (r[i] !== '') return i;
  return -1;
}
function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/\n/g, '<br>');
}
