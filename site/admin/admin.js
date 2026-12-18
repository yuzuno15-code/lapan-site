/* La・Pan 編集画面
 * ページの HTML（GitHub の最新版）を iframe に表示し、本文（.page-content）だけを編集できるようにする。
 * 保存すると本文と新しい写真をサーバー（/api/save）に送り、サーバーが GitHub に記録 → 自動で公開される。
 */
(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);

  // 文字を直せる要素（この中に同じ種類の要素を含まない「いちばん内側」だけを編集対象にする）
  const TEXT_SEL = 'h1,h2,h3,h4,h5,h6,p,li,.ed-sum,th,td,figcaption,dt,dd,.lp-line-txt,a.wp-block-button__link,a.btn-line';
  // 複製・並べ替え・削除できる項目
  const REP_SEL = [
    'details.lp-faq', 'p.lp-menu-item', '.lp-cards > .wp-block-column:not(.lp-card-empty)',
    'tbody > tr', 'ul > li', 'ol > li', '.lp-step', '.lp-menu-card',
    '.lp-slider__item:not([aria-hidden])',
  ].join(',');
  // 編集しない場所（note の記事が自動で入る場所・流れる写真の2周目）
  const SKIP_SEL = '#next-lesson-bread,#next-lesson-sweets,#note-news,script,style';
  // ページごとに直せる場所（この中だけ編集できる）
  const ZONES = {
    '/': '.strip .lp-slider, #instagram .ig__item',
    '/schedule/': 'figure.lp-table',
    '/1day-lesson/': '.lp-past .lp-cards, .lp-slider',
    '/1day-lesson-sweets/': '.lp-past .lp-cards, .lp-slider',
    '/order-lesson/': '.lp-menu-grid, p.lp-menu-foot, .lp-slider',
    '/order-lesson-sweets/': '.lp-menu-grid, p.lp-menu-foot, .lp-slider',
    '/kids-cooking/': '.lp-slider',
    '/kids-sweets/': '.lp-slider',
    '/voice/': '.lp-voices, figure.wp-block-embed-youtube',
    '/mocktail/': 'figure.lp-table',
    '/reservation/': '.lp-band .lp-scards',
    '/faq/': '.lp-faq-list',
    '/policy/': '.page-content',
    '/kids-policy/': '.page-content',
  };
  // 写真だけ差し替えられて、追加・削除はできない場所
  const FIXED_COUNT_SEL = '#instagram';

  // 直せる場所の中でも直さないもの（見出し・ボタン・緑の帯）
  const LOCK_SEL = 'h1,h2,h3,h4,h5,h6,.lp-line-txt,.wp-block-buttons,.lp-btns,.lp-panel,a.wp-block-button__link,a.btn-line,.lp-more-wrap,.lp-scard-num,.lp-band-label,.lp-voice-no';
  // 見出しでも直してよいもの（生徒さまの声のタイトル、予約の手順のタイトル）
  const UNLOCK_SEL = 'h3.lp-voice-ttl,h3.lp-scard-ttl';
  // マーカー（黄色い線）を付けられる文章：生徒さまの声の大人の声（1件に1か所）
  const MARK_P_SEL = '.lp-voices-line p[data-ed-text]:not(.lp-voice-who):not(.lp-voice-no)';
  const MARK_CARD_SEL = '.lp-voices-line > .wp-block-column';
  // 太字だけの段落を小見出しとして扱い、直せないようにするページ
  const BOLD_HEAD_PAGES = ['/policy/', '/kids-policy/'];
  // 追加・削除しない場所（中身の書き換えだけ）
  const NO_REP_SEL = '.lp-voices,#instagram,.lp-scards';
  const MAX_W = 1200, QUALITY = 0.82;

  // 編集する範囲：ふつうのページは .page-content、トップは <main>
  const pageRoot = (doc) => doc.querySelector('.page-content') || doc.querySelector('main');
  const state = { path: '', sha: '', doc: null, dirty: false, uploads: new Map(), undo: [], pickImg: null };

  /* ---------- 通信 ---------- */
  async function api(path, opt = {}) {
    const r = await fetch(path, {
      method: opt.body ? 'POST' : 'GET',
      headers: opt.body ? { 'Content-Type': 'application/json' } : {},
      body: opt.body ? JSON.stringify(opt.body) : undefined,
      credentials: 'same-origin',
    });
    const data = await r.json().catch(() => ({}));
    if (r.status === 401 && path !== '/api/login') { showLogin(); throw new Error(data.error || 'ログインしてください'); }
    if (!r.ok) throw new Error(data.error || `エラー（${r.status}）`);
    return data;
  }

  function toast(msg, isError) {
    const t = $('#toast');
    t.textContent = msg; t.classList.toggle('is-error', !!isError); t.hidden = false;
    clearTimeout(toast.tm); toast.tm = setTimeout(() => (t.hidden = true), isError ? 8000 : 5000);
  }
  function setStatus(s) { $('#status').textContent = s; }
  function setDirty(v) {
    state.dirty = v;
    $('#save').disabled = !v;
    setStatus(v ? '保存していない変更があります' : '');
  }

  /* ---------- ログイン ---------- */
  function showLogin() { $('#editor').hidden = true; $('#login').hidden = false; $('#pw').focus(); }
  $('#login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    $('#login-msg').textContent = '';
    try {
      await api('/api/login', { body: { password: $('#pw').value } });
      $('#pw').value = '';
      start();
    } catch (err) { $('#login-msg').textContent = err.message; }
  });
  $('#logout').addEventListener('click', async () => {
    if (state.dirty && !confirm('保存していない変更があります。ログアウトしますか？')) return;
    await api('/api/logout', { body: {} }).catch(() => {});
    setDirty(false); showLogin();
  });

  async function start() {
    let me;
    try { me = await api('/api/me'); } catch (e) { return; }
    $('#login').hidden = true; $('#editor').hidden = false;
    const sel = $('#page-select');
    sel.innerHTML = '';
    for (const [p, title] of me.pages) sel.append(new Option(title, p));
    state.linkLabels = me.links || [];
    const want = new URLSearchParams(location.search).get('page');
    if (want && me.pages.some(([p]) => p === want)) sel.value = want;
    load(sel.value);
  }

  $('#page-select').addEventListener('change', (e) => {
    if (state.dirty && !confirm('保存していない変更があります。破棄して別のページを開きますか？')) {
      e.target.value = state.path; return;
    }
    load(e.target.value);
  });

  document.querySelectorAll('.seg__btn').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('.seg__btn').forEach((x) => x.classList.toggle('is-on', x === b));
    $('#stage').classList.toggle('is-narrow', !!b.dataset.width);
  }));

  window.addEventListener('beforeunload', (e) => { if (state.dirty) { e.preventDefault(); e.returnValue = ''; } });

  /* ---------- サイト全体の設定（LINE・1dayの予約のリンク） ---------- */
  const HINTS = {
    line_adult: 'LINE公式アカウントの「友だち追加」のリンク（https://lin.ee/… ）',
    line_kids: 'こども教室用の LINE公式アカウントのリンク',
    reserve_1day: '1dayレッスンの予約ページのリンク（https://select-type.com/… など）',
    blog: 'ブログのリンク（https://note.com/… ）。別の note アカウントに変えるときは、お知らせ・次回のメニューの自動表示も切り替えが必要なのでご相談ください',
    instagram: 'Instagram のプロフィールのリンク（https://www.instagram.com/… ）。トップとよくある質問に入っています',
    youtube: 'YouTube チャンネルのリンク（https://www.youtube.com/@… ）。トップに入っています',
  };
  $('#open-links').addEventListener('click', async () => {
    if (state.dirty && !confirm('このページに保存していない変更があります。先に「保存して公開」をおすすめします。このまま開きますか？')) return;
    $('#links-msg').textContent = '';
    try {
      const { links } = await api('/api/links');
      const box = $('#links-fields');
      box.innerHTML = '';
      for (const [key, label] of state.linkLabels) {
        const f = document.createElement('label');
        f.className = 'modal__field';
        f.innerHTML = `<span></span><input type="url" required pattern="https://.+"><small></small>`;
        f.querySelector('span').textContent = label;
        f.querySelector('input').name = key;
        f.querySelector('input').value = links[key] || '';
        f.querySelector('small').textContent = HINTS[key] || '';
        box.append(f);
      }
      // 講師の写真（3ページ共通）
      state.teacherPhoto = null;
      const ph = document.createElement('div');
      ph.className = 'modal__field modal__photo';
      ph.innerHTML = '<span>講師の写真（トップ・講師について・モクテル講座で共通）</span><div class="modal__photo-row"><img alt=""><button type="button" class="btn">写真を選ぶ</button></div><small>縦長（4:5くらい）に切り抜かれます。お顔が上の方・真ん中にある写真がおすすめです。</small>';
      ph.querySelector('img').src = links.teacher_photo || '';
      ph.querySelector('button').addEventListener('click', () => $('#teacher-file').click());
      box.append(ph);
      $('#links').showModal();
    } catch (e) { toast(e.message, true); }
  });
  $('#links-cancel').addEventListener('click', () => $('#links').close());
  $('#teacher-file').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try {
      const { dataUrl, base64 } = await shrink(file);
      state.teacherPhoto = base64;
      $('#links-fields .modal__photo img').src = dataUrl;
    } catch (err) { $('#links-msg').textContent = err.message; }
  });
  $('#links-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const links = {};
    $('#links-fields').querySelectorAll('input[name]').forEach((i) => (links[i.name] = i.value.trim()));
    const btn = $('#links-save');
    btn.disabled = true; $('#links-msg').textContent = '保存しています…';
    try {
      const r = await api('/api/links', { body: { links, teacherPhoto: state.teacherPhoto } });
      state.teacherPhoto = null;
      $('#links').close();
      toast(r.files ? `${r.files}ページを変えました。1〜2分でサイトに反映されます` : '変更はありませんでした');
      if (r.files) load(state.path); // 開いているページも新しい内容で読み直す
    } catch (err) { $('#links-msg').textContent = err.message; }
    btn.disabled = false;
  });

  /* ---------- ページの読み込み ---------- */
  /* ---------- 価格の表示・非表示（オーダーメイドお菓子） ---------- */
  const PRICE_SEL = '.lp-menu-grid, p.lp-menu-foot';
  function syncPriceToggle() {
    const root = state.doc && pageRoot(state.doc);
    const has = !!root && !!root.querySelector('.lp-price');
    $('#price-toggle').hidden = !has;
    if (has) $('#price-toggle input').checked = !root.querySelector('.lp-menu-grid.lp-price-off');
  }
  $('#price-toggle input').addEventListener('change', (e) => {
    const root = pageRoot(state.doc);
    snapshot();
    root.querySelectorAll(PRICE_SEL).forEach((el) => el.classList.toggle('lp-price-off', !e.target.checked));
    setDirty(true);
    toast(e.target.checked ? '価格を表示します。「保存して公開」で反映されます' : '価格を隠します。「保存して公開」で反映されます（価格は消えずに残ります）');
  });

  async function load(path) {
    $('#loading').hidden = false;
    $('#price-toggle').hidden = true;
    $('#help-marker').hidden = path !== '/voice/';
    try {
      const { html, sha } = await api('/api/source?path=' + encodeURIComponent(path));
      state.path = path; state.sha = sha; state.uploads.clear(); state.undo = [];
      $('#undo').disabled = true;
      $('#view').href = path;
      history.replaceState(null, '', '?page=' + encodeURIComponent(path));
      const frame = $('#frame');
      frame.onload = () => { setup(frame.contentDocument); syncPriceToggle(); $('#loading').hidden = true; setDirty(false); };
      frame.srcdoc = prepare(html);
    } catch (e) {
      $('#loading').hidden = true;
      toast(e.message, true);
    }
  }

  // スクリプトを止めて（type="text/plain"）、編集用の見た目を足す
  function prepare(html) {
    html = html.replace(/<script\b/gi, '<script type="text/plain" data-lp-off');
    const css = `<style id="lp-ed-css">
      .lp-loader{display:none!important}
      .fx,.fx-up,.fx-img,.fx-title,.fx-line,.fx-ch,.ttl__ja{opacity:1!important;transform:none!important}
      .lp-past .lp-cards.lp-cards--more{display:flex!important}
      .lp-slider{overflow:visible!important;--w:clamp(150px,18vw,220px)!important}
      .lp-slider__track{animation:none!important;transform:none!important;width:auto!important;flex-wrap:wrap;justify-content:center;padding:0 16px}
      .lp-slider__item[aria-hidden="true"]{display:none!important}
      .lp-slider__track{counter-reset:ed-slide}
      .lp-slider__item:not([aria-hidden]){position:relative;counter-increment:ed-slide}
      .lp-slider__item:not([aria-hidden])::before{content:counter(ed-slide);position:absolute;left:8px;top:8px;z-index:2;min-width:28px;height:28px;padding:0 6px;border-radius:999px;background:rgba(58,54,48,.85);color:#fff;font:600 14px/28px "Hiragino Sans",system-ui,sans-serif;text-align:center;pointer-events:none}
      .ed-video{position:relative}
      .ed-video iframe{pointer-events:none}
      .ed-video-btn{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:10;font:600 14px/1 "Hiragino Sans",system-ui,sans-serif;background:#3a3630;color:#fff;border:0;border-radius:999px;padding:14px 22px;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.3)}
      .ed-video-btn:hover{background:#7f9487}
      .lp-more-wrap{opacity:.35;pointer-events:none}
      .header{position:relative!important}
      header,footer,.cta,.page-head{opacity:.55;pointer-events:none}
      .ed-locked{opacity:.4;pointer-events:none;filter:grayscale(.3)}
      [data-ed-text]{outline:1px dashed transparent;outline-offset:3px;cursor:text;transition:outline-color .15s}
      [data-ed-text]:hover{outline-color:rgba(127,148,135,.9)}
      [data-ed-text]:focus{outline:2px solid #7f9487;background:rgba(255,255,255,.55)}
      img[data-ed-img]{cursor:pointer;transition:filter .15s}
      img[data-ed-img]:hover{filter:brightness(.85);outline:3px solid #7f9487;outline-offset:-3px}
      [data-ed-skip]{position:relative}
      [data-ed-skip]::after{content:"この部分は note の記事が自動で入ります";position:absolute;inset:0;display:grid;place-items:center;background:rgba(244,239,233,.75);font-size:13px;color:#8b6e54;border-radius:8px;z-index:5}
      .ed-tools{position:absolute;z-index:99999;display:flex;gap:4px;background:#3a3630;border-radius:999px;padding:4px;box-shadow:0 4px 14px rgba(0,0,0,.25);font:12px/1 "Hiragino Sans",system-ui,sans-serif}
      .ed-tools button{font:inherit;border:0;background:none;color:#fff;padding:6px 10px;border-radius:999px;cursor:pointer;white-space:nowrap}
      .ed-tools button:hover{background:rgba(255,255,255,.18)}
      .ed-tools button.is-del:hover{background:#b3473a}
      .ed-rep-hover{outline:2px dashed #8b6e54!important;outline-offset:4px}
      .lp-price-off .lp-price,.lp-menu-foot.lp-price-off{opacity:.35}
      .ed-mtools{position:absolute;z-index:99999;background:#3a3630;border-radius:999px;padding:4px;box-shadow:0 4px 14px rgba(0,0,0,.25);font:12px/1 "Hiragino Sans",system-ui,sans-serif}
      .ed-mtools button{font:inherit;border:0;background:none;color:#fff;padding:7px 12px;border-radius:999px;cursor:pointer;white-space:nowrap}
      .ed-mtools button:hover{background:rgba(255,255,255,.18)}
    </style>`;
    return html.replace(/<\/head>/i, css + '</head>');
  }

  /* ---------- 編集できるようにする ---------- */
  function setup(doc) {
    state.doc = doc;
    const root = pageRoot(doc);
    doc.body.classList.add('ed-mode'); // 隠している価格も編集画面では薄く見せる
    if (!root) { toast('このページは編集できません（本文が見つかりません）', true); return; }
    root.querySelectorAll('details').forEach((d) => { if (d.open) d.dataset.edOpen = '1'; d.open = true; });
    bind(root);

    // リンクやボタンを押してもページを移動しない
    doc.addEventListener('click', (e) => {
      const a = e.target.closest('a');
      if (a) e.preventDefault();
      const sum = e.target.closest('summary');
      if (sum) e.preventDefault();
    }, true);

    root.addEventListener('input', () => setDirty(true));
    root.addEventListener('keydown', onKey);
    root.addEventListener('paste', onPaste);
    root.addEventListener('click', onImgClick);

    // 項目のツールバー
    const tools = doc.createElement('div');
    tools.className = 'ed-tools';
    tools.hidden = true;
    tools.innerHTML = '<button type="button" data-op="dup">＋複製</button><button type="button" data-op="up">↑上へ</button><button type="button" data-op="down">↓下へ</button><button type="button" data-op="del" class="is-del">削除</button>';
    doc.body.append(tools);
    let cur = null, hideTm;
    const show = (item) => {
      clearTimeout(hideTm);
      if (cur && cur !== item) cur.classList.remove('ed-rep-hover');
      cur = item; item.classList.add('ed-rep-hover');
      const r = item.getBoundingClientRect();
      tools.hidden = false;
      tools.style.top = Math.max(0, r.top + doc.defaultView.scrollY - 34) + 'px';
      tools.style.left = Math.max(4, r.right + doc.defaultView.scrollX - tools.offsetWidth) + 'px';
    };
    const hide = () => { hideTm = setTimeout(() => { tools.hidden = true; if (cur) cur.classList.remove('ed-rep-hover'); cur = null; }, 300); };
    root.addEventListener('mouseover', (e) => {
      const item = e.target.closest(REP_SEL);
      if (item && root.contains(item) && item.closest('[data-ed-zone]') && !item.closest(LOCK_SEL) && !item.closest(NO_REP_SEL) &&
          !item.closest(SKIP_SEL) && !item.closest('[data-ed-skip]')) show(item); else hide();
    });
    root.addEventListener('mouseleave', hide);
    tools.addEventListener('mouseenter', () => clearTimeout(hideTm));
    tools.addEventListener('mouseleave', hide);
    tools.addEventListener('mousedown', (e) => e.preventDefault());
    doc.defaultView.addEventListener('scroll', () => { if (cur && !tools.hidden) show(cur); }, { passive: true });
    tools.addEventListener('click', (e) => {
      const op = e.target.dataset.op;
      if (!op || !cur) return;
      const item = cur;
      if (op === 'del' && !confirm('この項目を削除しますか？')) return;
      snapshot();
      const res = repOp(item, op);
      if (res === false) { state.undo.pop(); return; }
      tools.hidden = true; item.classList.remove('ed-rep-hover'); cur = null;
      bind(root); setDirty(true);
    });

    setupMarker(doc, root);
  }

  /* ---------- マーカー（生徒さまの声） ---------- */
  function setupMarker(doc, root) {
    const bar = doc.createElement('div');
    bar.className = 'ed-mtools';
    bar.hidden = true;
    bar.innerHTML = '<button type="button"></button>';
    doc.body.append(bar);
    const btn = bar.querySelector('button');
    let action = null;
    bar.addEventListener('mousedown', (e) => e.preventDefault()); // 選んだ範囲を消さない

    const place = (rect) => {
      const w = doc.defaultView;
      bar.hidden = false;
      bar.style.top = Math.max(0, rect.top + w.scrollY - 40) + 'px';
      bar.style.left = Math.max(4, rect.left + w.scrollX + rect.width / 2 - bar.offsetWidth / 2) + 'px';
    };
    const update = () => {
      action = null; bar.hidden = true;
      const sel = doc.getSelection();
      if (!sel || !sel.rangeCount) return;
      const r = sel.getRangeAt(0);
      const el = (n) => (n.nodeType === 1 ? n : n.parentElement);
      const p = el(r.commonAncestorContainer).closest(MARK_P_SEL);
      if (!p || !root.contains(p)) return;
      const markAt = el(r.startContainer).closest('mark.lp-marker');
      if (markAt && (r.collapsed || markAt.contains(r.endContainer))) {
        action = () => unwrapMark(markAt);
        btn.textContent = 'マーカーを外す';
        place(markAt.getBoundingClientRect());
        return;
      }
      if (r.collapsed || !sel.toString().trim()) return;
      action = () => addMark(p, r);
      btn.textContent = 'マーカーを付ける';
      place(r.getBoundingClientRect());
    };
    doc.addEventListener('selectionchange', update);
    btn.addEventListener('click', () => { if (action) { action(); bar.hidden = true; } });
  }

  function unwrapMark(m) {
    snapshot();
    m.replaceWith(...m.childNodes);
    setDirty(true);
  }

  function addMark(p, range) {
    const doc = state.doc;
    const card = p.closest(MARK_CARD_SEL) || p;
    const old = card.querySelector('mark.lp-marker');
    if (old && !confirm('この声には、すでにマーカーがあります。前のマーカーを外して、新しく付けますか？')) return;
    const text = range.toString();
    snapshot();
    // 選んだ部分の中にあるマーカーは外してから、新しく囲む
    const frag = range.extractContents();
    frag.querySelectorAll('mark.lp-marker').forEach((m) => m.replaceWith(...m.childNodes));
    const mark = doc.createElement('mark');
    mark.className = 'lp-marker';
    mark.append(frag);
    range.insertNode(mark);
    if (old && old.isConnected && old !== mark) old.replaceWith(...old.childNodes);
    doc.getSelection().removeAllRanges();
    setDirty(true);
    const len = text.trim().length;
    toast(len > 25 ? `マーカーを付けました（${len}文字）。10〜20文字くらいがおすすめです` : 'マーカーを付けました。「保存して公開」で反映されます');
  }

  function bind(root) {
    root.querySelectorAll('#next-lesson-bread,#next-lesson-sweets,#note-news').forEach((el) => (el.dataset.edSkip = '1'));
    // summary は Chrome で直接編集できないので、編集中だけ中身を span で包む（保存時に外す）
    root.querySelectorAll('summary').forEach((sm) => {
      if (sm.querySelector(':scope > .ed-sum')) return;
      const w = state.doc.createElement('span');
      w.className = 'ed-sum';
      w.append(...sm.childNodes);
      sm.append(w);
    });
    const zoneSel = ZONES[state.path] || '';
    const inZone = (el) => {
      if (!zoneSel || !el.closest(zoneSel) || !root.contains(el.closest(zoneSel))) return false;
      const lk = el.closest(LOCK_SEL);
      return !lk || (lk.matches(UNLOCK_SEL) && lk === el.closest(UNLOCK_SEL));
    };
    root.querySelectorAll('[data-ed-zone]').forEach((z) => delete z.dataset.edZone);
    if (zoneSel) root.querySelectorAll(zoneSel).forEach((z) => (z.dataset.edZone = '1'));
    if (zoneSel && root.matches(zoneSel)) root.dataset.edZone = '1';
    // 直せる場所を含まないブロックは薄く表示する
    root.querySelectorAll('.ed-locked').forEach((e) => e.classList.remove('ed-locked'));
    if (!root.matches('[data-ed-zone]')) {
      const mark = (el) => {
        for (const c of el.children) {
          if (c.matches('[data-ed-zone],script,style')) continue;
          if (c.querySelector('[data-ed-zone]')) mark(c); else c.classList.add('ed-locked');
        }
      };
      mark(root);
    }
    // 直せる場所の中にある見出し・ボタンなども薄く表示して、直せないことが分かるようにする
    if (zoneSel) {
      root.querySelectorAll(LOCK_SEL).forEach((el) => {
        if (el.closest('[data-ed-zone]') && !el.matches(UNLOCK_SEL) && !el.parentElement.closest(LOCK_SEL)) el.classList.add('ed-locked');
      });
    }
    // 太字だけの段落（例：「レッスンの前日」「振替」）は小見出しなので直せないように
    if (BOLD_HEAD_PAGES.includes(state.path)) {
      root.querySelectorAll('p').forEach((p) => {
        const kids = [...p.childNodes].filter((n) => !(n.nodeType === 3 && !n.textContent.trim()));
        // 対象年齢（〜歳）が書いてある太字の段落（「2. 対象」の①②）は、年齢や時間が変わることがあるので直せるままにする
        if (kids.length === 1 && kids[0].nodeType === 1 && /^(STRONG|B)$/.test(kids[0].tagName) && !/歳/.test(p.textContent)) p.classList.add('ed-locked');
      });
    }
    const cands = [...root.querySelectorAll(TEXT_SEL)].filter((el) =>
      !el.closest('.ed-locked') &&
      inZone(el) && !el.closest(SKIP_SEL + ',[data-ed-skip],.lp-slider') && !el.querySelector(TEXT_SEL));
    for (const el of cands) {
      el.setAttribute('contenteditable', 'true');
      el.setAttribute('spellcheck', 'false');
      el.dataset.edText = '1';
    }
    // YouTube の動画：ボタンでリンクを貼り替える
    root.querySelectorAll('figure.wp-block-embed-youtube').forEach((fig) => {
      if (!inZone(fig) || fig.querySelector('.ed-video-btn')) return;
      fig.classList.add('ed-video');
      const b = state.doc.createElement('button');
      b.type = 'button'; b.className = 'ed-video-btn'; b.textContent = '動画を差し替える（YouTube のリンク）';
      b.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); changeVideo(fig); });
      fig.querySelector('.wp-block-embed__wrapper, iframe').before(b);
    });
    root.querySelectorAll('img').forEach((img) => {
      if (!inZone(img) || img.closest('[data-ed-skip]') || img.closest('[aria-hidden="true"]')) return;
      img.dataset.edImg = '1';
    });
  }

  /* ---------- 文字 ---------- */
  function onKey(e) {
    if (!e.target.closest('[data-ed-text]')) return;
    if (e.key === ' ' && e.target.closest('summary')) { // summary の中の空白で開閉しない
      e.preventDefault(); state.doc.execCommand('insertText', false, ' '); return;
    }
    if (e.key === 'Enter') { // 段落を分けず、改行（<br>）にする
      e.preventDefault();
      state.doc.execCommand('insertLineBreak');
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'b') {
      e.preventDefault(); state.doc.execCommand('bold');
    }
  }
  function onPaste(e) { // 貼り付けは文字だけ（色や大きさは持ち込まない）
    if (!e.target.closest('[data-ed-text]')) return;
    e.preventDefault();
    const text = (e.clipboardData || window.clipboardData).getData('text/plain');
    const lines = text.replace(/\r\n?/g, '\n').split('\n');
    lines.forEach((ln, i) => {
      if (i) state.doc.execCommand('insertLineBreak');
      if (ln) state.doc.execCommand('insertText', false, ln);
    });
  }

  /* ---------- 写真 ---------- */
  function onImgClick(e) {
    const img = e.target.closest('img[data-ed-img]');
    if (!img) return;
    e.preventDefault();
    state.pickImg = img;
    const f = $('#file'); f.value = ''; f.click();
  }
  $('#file').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    const img = state.pickImg;
    if (!file || !img) return;
    setStatus('写真を準備しています…');
    try {
      const { dataUrl, base64 } = await shrink(file);
      const now = new Date();
      const p2 = (n) => String(n).padStart(2, '0');
      const ym = `${now.getFullYear()}/${p2(now.getMonth() + 1)}`;
      const name = `edit-${now.getFullYear()}${p2(now.getMonth() + 1)}${p2(now.getDate())}-${p2(now.getHours())}${p2(now.getMinutes())}${p2(now.getSeconds())}-${Math.random().toString(36).slice(2, 6)}.jpg`;
      const src = `/wp-content/uploads/${ym}/${name}`;
      state.uploads.set(src, base64);
      snapshot();
      for (const t of mirrors(img)) {
        t.src = dataUrl;
        t.dataset.edNew = src;
        for (const a of ['srcset', 'sizes', 'width', 'height']) t.removeAttribute(a);
      }
      setDirty(true);
      toast('写真を差し替えました。「保存して公開」で反映されます');
    } catch (err) {
      setStatus(''); toast(err.message, true);
    }
  });

  // 流れる写真（スライダー）は2周分あるので、2周目の同じ写真もいっしょに差し替える
  function mirrors(img) {
    const track = img.closest('.lp-slider__track');
    if (!track) return [img];
    const items = [...track.children];
    const half = items.length / 2;
    const i = items.findIndex((c) => c.contains(img));
    const out = [img];
    if (Number.isInteger(half) && i >= 0) {
      const twin = items[i < half ? i + half : i - half];
      const t = twin && twin.querySelector('img');
      if (t) out.push(t);
    }
    return out;
  }

  async function shrink(file) {
    let bmp;
    try { bmp = await createImageBitmap(file, { imageOrientation: 'from-image' }); }
    catch (e) { throw new Error('この写真は読み込めませんでした。JPEG か PNG の写真を選んでください（iPhone の写真は「互換性優先」で保存すると JPEG になります）'); }
    const scale = Math.min(1, MAX_W / bmp.width);
    const c = document.createElement('canvas');
    c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
    const g = c.getContext('2d');
    g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    g.drawImage(bmp, 0, 0, c.width, c.height);
    const dataUrl = c.toDataURL('image/jpeg', QUALITY);
    return { dataUrl, base64: dataUrl.split(',')[1] };
  }

  /* ---------- 項目の複製・並べ替え・削除 ---------- */
  function repOp(item, op) {
    if (item.matches('.lp-slider__item')) return sliderOp(item, op);
    const past = item.closest('.lp-past');
    if (past && item.matches('.lp-cards > .wp-block-column')) return pastOp(past, item, op);
    const sibs = [...item.parentElement.children].filter((c) => c.matches(REP_SEL));
    const i = sibs.indexOf(item);
    if (op === 'dup') item.after(cleanClone(item));
    if (op === 'up' && i > 0) sibs[i - 1].before(item);
    if (op === 'down' && i < sibs.length - 1) sibs[i + 1].after(item);
    if (op === 'del') {
      if (sibs.length <= 1) { toast('最後の1つは削除できません', true); return false; }
      item.remove();
    }
  }

  // 1dayの「過去のレッスン」：4枚ずつの行に並べ直す（3行目からは「もっと見る」で開く行）
  function pastOp(past, item, op) {
    const rows = [...past.querySelectorAll('.lp-cards')];
    const cards = rows.flatMap((r) => [...r.children].filter((c) => !c.classList.contains('lp-card-empty')));
    const i = cards.indexOf(item);
    if (op === 'dup') cards.splice(i + 1, 0, cleanClone(item));
    if (op === 'up' && i > 0) [cards[i - 1], cards[i]] = [cards[i], cards[i - 1]];
    if (op === 'down' && i < cards.length - 1) [cards[i + 1], cards[i]] = [cards[i], cards[i + 1]];
    if (op === 'del') {
      if (cards.length <= 1) { toast('最後の1つは削除できません', true); return false; }
      cards.splice(i, 1);
    }
    const tpl = rows[0];
    const moreTpl = rows.find((r) => r.classList.contains('lp-cards--more'));
    const doc = state.doc;
    const newRows = [];
    for (let k = 0; k < cards.length; k += 4) {
      const n = (k >= 8 && moreTpl ? moreTpl : tpl).cloneNode(false);
      n.removeAttribute('data-sheet-past');
      if (k >= 8) n.classList.add('lp-cards--more'); else n.classList.remove('lp-cards--more');
      const part = cards.slice(k, k + 4);
      n.append(...part);
      while (n.children.length < 4) {
        const e = doc.createElement('div');
        e.className = 'wp-block-column lp-card-empty'; e.setAttribute('aria-hidden', 'true');
        n.append(e);
      }
      newRows.push(n);
    }
    rows[0].before(...newRows);
    rows.forEach((r) => r.remove());
    const more = past.querySelector('.lp-more-wrap');
    if (more) more.hidden = cards.length <= 8; // 8枚以下なら「もっと見る」は不要
  }

  // スライダー：1周目の写真を並べ替え、2周目（aria-hidden）と枚数（--count）を作り直す
  function sliderOp(item, op) {
    const track = item.closest('.lp-slider__track');
    const slider = item.closest('.lp-slider');
    const all = [...track.children];
    const first = all.filter((c) => !c.hasAttribute('aria-hidden'));
    const i = first.indexOf(item);
    if (op === 'dup') first.splice(i + 1, 0, cleanClone(item));
    if (op === 'up' && i > 0) [first[i - 1], first[i]] = [first[i], first[i - 1]];
    if (op === 'down' && i < first.length - 1) [first[i + 1], first[i]] = [first[i], first[i + 1]];
    if (op === 'del') {
      if (first.length <= 3) { toast('スライダーの写真は3枚より少なくできません', true); return false; }
      first.splice(i, 1);
    }
    const twins = first.map((c) => {
      const t = c.cloneNode(true);
      t.setAttribute('aria-hidden', 'true');
      const im = t.querySelector('img');
      if (im) { im.setAttribute('alt', ''); im.removeAttribute('data-ed-img'); }
      return t;
    });
    all.forEach((c) => c.remove());
    track.append(...first, ...twins);
    slider.style.setProperty('--count', String(first.length));
  }

  // YouTube のリンクから動画 ID を取り出して差し替える
  function changeVideo(fig) {
    const url = prompt('差し替える YouTube 動画のリンクを貼ってください\n（例：https://youtu.be/xxxxxxxxxxx）');
    if (!url) return;
    const m = url.trim().match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/);
    if (!m) { toast('YouTube の動画のリンクではないようです。共有ボタンからコピーしたリンクを貼ってください', true); return; }
    const ifr = fig.querySelector('iframe');
    if (!ifr) return;
    snapshot();
    ifr.setAttribute('src', `https://www.youtube.com/embed/${m[1]}?feature=oembed`);
    setDirty(true);
    toast('動画を差し替えました。「保存して公開」で反映されます');
  }

  function cleanClone(el) {
    const c = el.cloneNode(true);
    c.classList.remove('ed-rep-hover');
    return c;
  }

  /* ---------- 元に戻す ---------- */
  function snapshot() {
    const root = pageRoot(state.doc);
    state.undo.push(root.innerHTML);
    if (state.undo.length > 30) state.undo.shift();
    $('#undo').disabled = false;
  }
  $('#undo').addEventListener('click', () => {
    const html = state.undo.pop();
    if (html == null) return;
    const root = pageRoot(state.doc);
    root.innerHTML = html;
    root.querySelectorAll('.ed-rep-hover').forEach((e) => e.classList.remove('ed-rep-hover'));
    bind(root); setDirty(true);
    syncPriceToggle();
    $('#undo').disabled = !state.undo.length;
  });

  /* ---------- 保存 ---------- */
  function serialize() {
    const root = pageRoot(state.doc).cloneNode(true);
    root.querySelectorAll('details').forEach((d) => { if (!d.dataset.edOpen) d.removeAttribute('open'); });
    root.querySelectorAll('img[data-ed-new]').forEach((img) => img.setAttribute('src', img.dataset.edNew));
    root.querySelectorAll('.ed-rep-hover').forEach((e) => e.classList.remove('ed-rep-hover'));
    root.querySelectorAll('.ed-locked').forEach((e) => e.classList.remove('ed-locked'));
    root.querySelectorAll('.ed-sum').forEach((w) => w.replaceWith(...w.childNodes));
    root.querySelectorAll('mark.lp-marker').forEach((m) => { if (!m.textContent.trim()) m.remove(); });
    root.querySelectorAll('.ed-video-btn').forEach((b) => b.remove());
    root.querySelectorAll('.ed-video').forEach((f) => f.classList.remove('ed-video'));
    root.querySelectorAll('[class=""]').forEach((e) => e.removeAttribute('class'));
    root.querySelectorAll('*').forEach((el) => {
      for (const a of [...el.attributes]) {
        if (a.name.startsWith('data-ed') || a.name === 'contenteditable' || a.name === 'spellcheck') el.removeAttribute(a.name);
      }
    });
    return root.innerHTML
      .replace(/<script type="text\/plain" data-lp-off="">/g, '<script>')
      .replace(/\s(open|allowfullscreen|hidden|disabled|checked|async|defer|autoplay|muted|loop|playsinline|controls)=""/g, ' $1')
      .replace(/ style=""/g, ''); // 空の style（ブラウザや確認ツールが付けることがある）は書き出さない
  }

  $('#save').addEventListener('click', async () => {
    const btn = $('#save');
    btn.disabled = true; setStatus('保存しています…');
    try {
      const content = serialize();
      const images = [...state.uploads].filter(([src]) => content.includes(src))
        .map(([src, base64]) => ({ path: 'site' + src, base64 }));
      const r = await api('/api/save', { body: { path: state.path, sha: state.sha, content, images } });
      state.sha = r.sha; state.uploads.clear();
      // 保存した写真は画面上では今の表示のまま（data-ed-new に保存先が残っているので、次の保存でもその場所で書き出される）
      setDirty(false);
      setStatus('保存しました');
      toast('保存しました。1〜2分でサイトに反映されます');
    } catch (e) {
      btn.disabled = false; setStatus('保存できませんでした');
      toast(e.message, true);
    }
  });

  window.__lpEditor = { serialize, state }; // 動作確認用
  start();
})();
