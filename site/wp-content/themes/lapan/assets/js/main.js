(function(){
  var h=document.querySelector('.header'),b=document.querySelector('.menu-btn');
  if(!h||!b){return;}
  function closeMenu(){h.classList.remove('is-open');b.setAttribute('aria-expanded',false);b.setAttribute('aria-label','メニューを開く');}
  b.addEventListener('click',function(){var o=h.classList.toggle('is-open');b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く');});
  document.querySelectorAll('.nav a').forEach(function(a){a.addEventListener('click',closeMenu);});

  // サブメニュー：スマホでは「＋」ボタンで開閉（PCはカーソル／キーボードで自動で開く）
  document.querySelectorAll('.nav .menu-item-has-children').forEach(function(li,i){
    var link=li.querySelector(':scope > a'),sub=li.querySelector(':scope > .sub-menu');
    if(!link||!sub){return;}
    var id='lapan-sub-'+i; sub.id=id;
    var t=document.createElement('button');
    t.type='button'; t.className='sub-toggle';
    t.setAttribute('aria-expanded','false'); t.setAttribute('aria-controls',id);
    t.setAttribute('aria-label',link.textContent.trim()+'のメニューを開く');
    t.addEventListener('click',function(){
      var o=li.classList.toggle('is-sub-open');
      t.setAttribute('aria-expanded',o);
      t.setAttribute('aria-label',link.textContent.trim()+(o?'のメニューを閉じる':'のメニューを開く'));
    });
    link.after(t);
  });

  // Escキーで閉じる
  document.addEventListener('keydown',function(e){
    if(e.key!=='Escape'){return;}
    closeMenu();
    var f=document.activeElement;
    if(f&&f.closest&&f.closest('.sub-menu')){var p=f.closest('.menu-item-has-children');if(p){p.querySelector(':scope > a').focus();}}
  });
})();

// v2.7.0 ふんわり表示：見出し・写真・本文・カードを、画面に入ったときにふわっと出す
(function(){
  var root=document.documentElement;
  if(!root.classList.contains('fx-on')){return;}
  var targets=[];
  function add(el,type,i){
    if(!el||el.classList.contains('fx')){return;}
    el.classList.add('fx',type);
    if(i){el.style.setProperty('--d',Math.min(i,6)*0.12+'s');}
    targets.push(el);
  }
  function split(h){
    var tn=h.firstChild;
    if(!tn||tn.nodeType!==3||!tn.textContent.trim()){add(h,'fx-up');return;}
    var t=tn.textContent,f=document.createDocumentFragment();
    Array.from(t).forEach(function(ch,i){var s=document.createElement('span');s.className='fx-ch';s.style.setProperty('--i',i);s.textContent=ch;s.setAttribute('aria-hidden','true');f.appendChild(s);});
    var sr=document.createElement('span');sr.className='screen-reader-text fx-sr';sr.textContent=t;f.appendChild(sr);
    h.replaceChild(f,tn);
    add(h,'fx-title');
  }
  function mark(c){
    Array.prototype.slice.call(c.children).forEach(function(el){
      if(el.matches('script,style,.wp-block-spacer')){return;}
      if(el.matches('.lp-line')){add(el,'fx-line');return;}
      if(el.matches('p:not(.lp-menu-item),ul,ol')){return;} // 文章は動かさない（メニュー名は動かす）
      if(el.matches('.wp-block-group')&&!el.matches('.lp-band,.lp-step,.lp-panel')){mark(el.querySelector(':scope > .wp-block-group__inner-container')||el);return;}
      if(el.matches('.wp-block-columns')){Array.prototype.slice.call(el.children).forEach(function(col,i){if(el.matches('.lp-prof,.lp-flow-step')&&!col.querySelector('img')){return;}add(col,'fx-up',i);});return;}
      if(el.matches('.lp-panel')&&el.querySelector('.lp-feat')){el.querySelectorAll('.lp-feat').forEach(function(f){add(f,'fx-up');});return;} // 特徴01〜03：帯は動かさず、特徴ごとに動かす
      if(el.matches('figure.wp-block-image')){add(el,'fx-img');return;}
      add(el,'fx-up');
    });
  }
  // 見出し（英字は1文字ずつ）
  document.querySelectorAll('.page-head__en,.ttl').forEach(split);
  document.querySelectorAll('.page-head__ja,.page-head__title').forEach(function(el){add(el,'fx-up',el.matches('.page-head__ja')?4:0);});
  // 流れのページ：STEPをつなぐ縦線（線が伸びる）
  document.querySelectorAll('.lp-flow-step').forEach(function(el){add(el,'fx-flow');});
  // 下層ページの本文（段落は動かさない。読む文章が多いページ＝lp-calm は本文すべてを動かさない）
  if(!document.body.classList.contains('lp-calm')){document.querySelectorAll('.page-content,.entry__body').forEach(mark);}
  // TOPページ
  document.querySelectorAll('.media__img,.course__img').forEach(function(el){
    // コンセプトの写真は講師ページの写真と同じく、下からふわっと表示
    if(el.closest('#concept')){add(el,'fx-up');return;}
    add(el,'fx-img');
  });
  document.querySelectorAll('.course__name,.media__body,.course__body').forEach(function(el){add(el,'fx-up',el.matches('.course__body,.media__body')?1:0);});
  document.querySelectorAll('.info__inner > :not(.ttl),.access__inner > :not(.ttl),.ig__icon').forEach(function(el,i){add(el,'fx-up');});
  // ページ下のご予約
  document.querySelectorAll('.cta__ttl,.cta__txt,.cta__btns,.cta__sub').forEach(function(el,i){add(el,'fx-up',i);});
  root.classList.add('fx-ready');
  function done(el){
    var d=parseFloat(el.style.getPropertyValue('--d'))||0;
    setTimeout(function(){el.classList.remove('fx','fx-up','fx-img','fx-line','is-in');el.style.removeProperty('--d');},(d+1.4)*1000);
  }
  // 画面の下から92%の位置に入ったもの（すでに通り過ぎたものも含む）を表示。監視APIに頼らず、スクロール・定期チェックの両方で確実に出す
  var pending=targets.slice(),ticking=false;
  function check(){
    ticking=false;
    var lim=window.innerHeight*0.92;
    pending=pending.filter(function(el){
      var r=el.getBoundingClientRect();
      if(r.top<lim){el.classList.add('is-in');if(!el.classList.contains('fx-title')&&!el.classList.contains('fx-flow')){done(el);}return false;}
      return true;
    });
    if(!pending.length){window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);clearInterval(timer);}
  }
  function onScroll(){if(!ticking){ticking=true;requestAnimationFrame(check);}}
  var timer;
  function start(){
    var hero=document.querySelector('.hero');if(hero){hero.classList.add('is-zoom');}
    check();
    window.addEventListener('scroll',onScroll,{passive:true});
    window.addEventListener('resize',onScroll);
    timer=setInterval(check,700);
  }
  window.addEventListener('pageshow',function(){if(pending.length){check();}});
  var loading=document.querySelector('.lp-loader')&&!root.classList.contains('lp-no-loader');
  setTimeout(start,0); // ローディングの有無に関係なくすぐ開始（ローディング画面は上に重なるだけ）
})();

// v2.8.0 よくあるご質問・ポリシーのアコーディオン：なめらかに開閉
(function(){
  var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('details.lp-faq,details.lp-acc').forEach(function(d){
    var s=d.querySelector(':scope > summary');
    if(!s||!d.animate||calm){return;}
    s.addEventListener('click',function(e){
      e.preventDefault();
      if(d._anim){d._anim.cancel();d._anim=null;}
      var from=d.offsetHeight,to,closing=d.open;
      d.style.overflow='hidden';
      if(closing){
        d.classList.add('is-closing');
        d.open=false;to=d.offsetHeight;d.open=true;
      }else{
        d.open=true;to=d.offsetHeight;
        d.querySelectorAll(':scope > :not(summary)').forEach(function(c){c.animate({opacity:[0,1],transform:['translateY(-6px)','none']},{duration:500,easing:'ease'});});
      }
      var a=d.animate({height:[from+'px',to+'px']},{duration:closing?380:480,easing:'cubic-bezier(.3,.7,.3,1)'});
      d._anim=a;
      a.onfinish=function(){if(closing){d.open=false;}d.classList.remove('is-closing');d.style.overflow='';d._anim=null;};
      a.oncancel=function(){d.classList.remove('is-closing');d.style.overflow='';};
    });
  });
})();

// v2.8.0 上に戻るボタン
(function(){
  var b=document.querySelector('.totop');
  if(!b){return;}
  var t=false;
  function upd(){t=false;b.classList.toggle('is-show',window.scrollY>600);}
  window.addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(upd);}},{passive:true});
  upd();
  b.addEventListener('click',function(e){
    e.preventDefault();
    var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({top:0,behavior:calm?'auto':'smooth'});
  });
})();

// 見出しだけのメニュー項目（href なし）も Tab キーで選べるように（フォーカスでサブメニューが開く）
(function(){
  document.querySelectorAll('.nav .menu > .menu-item-has-children > a:not([href])').forEach(function(a){ a.tabIndex = 0; });
})();

// v2.9.52 ポリシーのアコーディオン：「すべて開く／すべて閉じる」ボタン（JSで作るので編集画面には出ない）
(function(){
  var items=Array.prototype.slice.call(document.querySelectorAll('details.lp-acc'));
  if(!items.length){return;}
  var first=items[0].closest('.lp-acc-list'),head=first.previousElementSibling;
  var box=document.createElement('div'),b=document.createElement('button');
  box.className='lp-acc-tools';b.type='button';box.appendChild(b);
  (head&&head.matches('.lp-line')?head:first).before(box);
  function allOpen(){return items.every(function(d){return d.open;});}
  function label(){var o=allOpen();b.textContent=o?'すべて閉じる':'すべて開く';b.classList.toggle('is-open',o);b.setAttribute('aria-expanded',o?'true':'false');}
  b.addEventListener('click',function(){
    var o=!allOpen();
    items.forEach(function(d){if(d._anim){d._anim.cancel();d._anim=null;}d.open=o;});
    label();
  });
  items.forEach(function(d){d.addEventListener('toggle',label);});
  label();
})();

// v2.9.57 横スクロールする表：案内の文字・右端の影・矢印ボタンを付ける（JSで作るので編集画面には出ない）
(function(){
  function svg(d,v){return '<svg viewBox="'+v+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';}
  document.querySelectorAll('figure.lp-table-plans3').forEach(function(t){
    var w=document.createElement('div'),v=document.createElement('div'),h=document.createElement('p');
    w.className='lp-table lp-scroll is-start';v.className='lp-scroll-view';h.className='lp-scroll-hint';
    h.innerHTML=svg('M8 3 2 9l6 6M2 9h30M26 3l6 6-6 6','0 0 34 18')+'<span>表は横にスクロールできます</span>';
    t.before(w);w.appendChild(h);w.appendChild(v);v.appendChild(t);
    function btn(k,label,d,dir){
      var b=document.createElement('button');b.type='button';b.className='lp-scroll-btn lp-scroll-btn--'+k;b.setAttribute('aria-label',label);
      b.innerHTML=svg(d,'0 0 18 18');b.addEventListener('click',function(){t.scrollBy({left:dir*186,behavior:'smooth'});});v.appendChild(b);
    }
    btn('prev','表を左へ動かす','M11 3 5 9l6 6',-1);btn('next','表を右へ動かす','M7 3l6 6-6 6',1);
    function upd(){
      var max=t.scrollWidth-t.clientWidth;
      w.classList.toggle('is-scroll',max>4);w.classList.toggle('is-start',t.scrollLeft<=4);w.classList.toggle('is-end',t.scrollLeft>=max-4);
    }
    t.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);window.addEventListener('load',upd);upd();
  });
})();
