/* La・Pan × note 連携：トップの「お知らせ」と 1dayページの「次回のメニュー」を note から表示する
   - データは /note/feed.json（Cloudflare Worker：src/worker.js）から取得
   - 取得できなかったときは、HTML に書いてある元の内容をそのまま残す */
(function () {
  var FEED_URL = '/note/feed.json';
  var ARROW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M2 8h11M9 4l4 4-4 4"></path></svg>';

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  function outLink(a, url) {
    a.href = url; a.target = '_blank'; a.rel = 'noopener';
    return a;
  }

  // トップ「お知らせ」：サイトの .info__list と同じ形で並べる
  function renderNews(list, items) {
    if (!items.length) return;
    list.innerHTML = '';
    items.forEach(function (it) {
      var li = el('li');
      var time = el('time', 'info__date', it.date);
      time.setAttribute('datetime', it.date.replace(/\./g, '-'));
      li.appendChild(time);
      li.appendChild(outLink(el('a', 'info__txt', it.title), it.url));
      list.appendChild(li);
    });
  }

  // 1dayページ「次回のメニュー」：サイトの PICKUP（.lp-feat）と同じ形で差し替える
  function renderLesson(box, it) {
    if (!it) return;
    var cols = box.querySelector('.lp-feat');
    if (!cols) return;
    var img = cols.querySelector('.wp-block-image img');
    if (img) {
      // note に見出し画像がないときは、メニューを選ばない共通の写真（data-default-img）を使う
      var src = it.thumb || box.getAttribute('data-default-img');
      if (src) {
        img.removeAttribute('srcset'); img.removeAttribute('sizes');
        img.src = src;
      }
      img.alt = it.title;
    }
    var ttl = cols.querySelector('.lp-feat-ttl');
    if (ttl) ttl.textContent = it.title;
    var p = ttl && ttl.nextElementSibling && ttl.nextElementSibling.tagName === 'P' ? ttl.nextElementSibling : null;
    if (p) p.textContent = it.excerpt || '';
    var more = cols.querySelector('.note-more');
    if (!more) {
      more = el('a', 'more note-more');
      (p || ttl).insertAdjacentElement('afterend', more);
    }
    more.innerHTML = '';
    more.appendChild(document.createTextNode('くわしくはnoteで見る'));
    var icon = el('span', 'more__icon'); icon.innerHTML = ARROW;
    more.appendChild(icon);
    outLink(more, it.url);
  }

  function start() {
    var newsList = document.getElementById('note-news');
    var boxes = { 'next-lesson-bread': 'bread', 'next-lesson-sweets': 'sweets' };
    var found = Object.keys(boxes).filter(function (id) { return document.getElementById(id); });
    if (!newsList && !found.length) return;

    fetch(FEED_URL, { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (data) {
        if (newsList) renderNews(newsList, data.news || []);
        found.forEach(function (id) { renderLesson(document.getElementById(id), data[boxes[id]]); });
      })
      .catch(function () { /* 失敗時は元の内容のまま */ });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
