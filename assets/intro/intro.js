/* トップページのオープニング動画。スキップのボタンは右上(画面下に出る広告と重ならないように)。HP を開くたびに流し、最後にロゴを .hero-logo の位置へ重ねる。
   <body> の直後で読み込む。流さない場合や途中で失敗した場合は、いつもどおりページを出す。
   確かめるとき: URL に ?intro=1 を付けると、設定にかかわらず何度でも流れ、?intro=0 で流れない。 */
(function () {
  'use strict';
  var d = document, root = d.documentElement, q = location.search;
  var force = /[?&]intro=1(&|$)/.test(q);
  // HP の中のほかのページから来たとき(言語の切り替えも)と、「戻る」「進む」で来たとき
  function inside() {
    var n = performance.getEntriesByType && performance.getEntriesByType('navigation')[0], t = n ? n.type : '';
    function own(u) { return !!u && u.indexOf(location.origin + '/') === 0; }
    if (t === 'reload') return false;
    if (t !== 'back_forward') return own(d.referrer);
    // ブラウザを閉じて開き直したタブも back_forward になる。前のページが HP の中と分かるときだけ「戻る」とみなす
    var a = window.navigation && window.navigation.activation, f = a && a.from;
    return !!f && own(f.url);
  }
  var c = navigator.connection || {};
  if (/[?&]intro=0(&|$)/.test(q) || !root.animate) return;
  // HP の中の移動、# つきの URL、通信を節約している人には流さない
  // 「動きを減らす」の設定の人にも流す(2026-12-23 本人の決定。スキップのボタンは出す)
  // (3g は、速いスマホの回線でもそう判定されることがあるので外さない。遅いときは quick() でつなぐ)
  if (!force && (inside() || location.hash || c.saveData || /2g/.test(c.effectiveType || ''))) return;

  var me = d.currentScript ? d.currentScript.src : '/assets/intro/intro.js';
  var base = me.replace(/[^\/]*$/, '');
  var tall = innerHeight > innerWidth;
  // unit: 動画の中でロゴの 100px にあたる大きさ
  var V = tall ? { n: 'sign-opening-tall', w: 1080, h: 1920, unit: 112.968 } : { n: 'sign-opening-wide', w: 1920, h: 1080, unit: 132.096 };
  var LOGO = { x: 20, y: 10, w: 580, h: 526, cx: 310, cy: 275, bx: 28, by: 17, bw: 565, bh: 512 };  // 切り出し・動画の中心・外形
  var ICON = { size: 512, bx: 50, by: 88, bw: 401, bh: 361 };                                       // logo-icon.png の中の外形
  var lang = (root.lang || 'ja').slice(0, 2);
  var label = { ja: 'スキップ', en: 'Skip', zh: '跳过' }[lang] || 'Skip';

  var css = d.createElement('style');
  css.textContent =
    '.intro-on .hero-logo,.intro-on .hero-eyebrow,.intro-on .hero h1,.intro-on .hero-cta,.intro-on .hero-lead,.intro-on .mascot-hero{animation:none!important;opacity:0!important;transform:none!important}' +
    '.intro-fly .hero-logo{visibility:hidden!important}' +   // 動くロゴと二重に見せない
    '.hero-logo.intro-landed{animation:none!important;opacity:1!important}' +
    '#signIntro{position:fixed;inset:0;z-index:2147483000;overflow:hidden;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '#signIntro .intro-bg{position:absolute;inset:0;background:#0b1630}' +
    '#signIntro video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}' +
    '#signIntro img{position:absolute;left:0;top:0;max-width:none;transform-origin:0 0;opacity:0;will-change:transform}' +
    '#signIntro button{position:absolute;right:max(16px,env(safe-area-inset-right));top:calc(16px + env(safe-area-inset-top));min-width:88px;min-height:44px;padding:0 18px;border:1px solid rgba(255,255,255,.55);border-radius:22px;background:rgba(8,16,36,.55);color:#fff;font:600 14px/1 inherit;font-family:inherit;cursor:pointer}' +
    '#signIntro button:focus-visible{outline:3px solid #fda948;outline-offset:2px}';
  d.head.appendChild(css);
  root.classList.add('intro-on');

  var box = d.createElement('div'); box.id = 'signIntro';
  // 読み上げ: 動画そのものは飾りなので隠し、ひとまとまりとして名前だけ付ける(ページの本文は、後ろにそのまま読める)
  box.setAttribute('role', 'group'); box.setAttribute('aria-label', { ja: 'オープニング動画', en: 'Opening video', zh: '开场动画' }[lang] || 'Opening video');
  var bg = d.createElement('div'); bg.className = 'intro-bg';
  var v = d.createElement('video');
  v.muted = true; v.defaultMuted = true; v.playsInline = true; v.preload = 'auto'; v.tabIndex = -1;
  v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true'); v.disableRemotePlayback = true;
  v.poster = base + V.n + '-poster.jpg'; v.src = base + V.n + '.mp4';
  var logo = d.createElement('img'); logo.alt = ''; logo.fetchPriority = 'high'; logo.src = base + 'sign-logo.webp'; logo.width = LOGO.w; logo.height = LOGO.h;
  var btn = d.createElement('button'); btn.type = 'button'; btn.textContent = label;
  box.appendChild(bg); box.appendChild(v); box.appendChild(logo); box.appendChild(btn);
  d.body.appendChild(box);

  var state = 'wait', timers = [];
  function later(f, ms) { timers.push(setTimeout(f, ms)); }
  function clean() {
    timers.forEach(clearTimeout); timers = [];
    root.classList.remove('intro-on', 'intro-fly');   // どこから終わっても、必ずページとロゴを見せる
    ['wheel', 'touchmove', 'keydown'].forEach(function (n) { removeEventListener(n, onUser); });
    removeEventListener('pagehide', gone); removeEventListener('resize', turned);
    if (box.parentNode) box.parentNode.removeChild(box);
    v.removeAttribute('src'); v.load();
  }
  // 途中でやめる(押された・遅い・再生できない)
  function leave() {
    if (state === 'leave' || state === 'done') return;
    state = 'leave'; timers.forEach(clearTimeout); timers = [];   // 着地の途中で押されたとき、残りの手順を動かさない
    root.classList.remove('intro-on', 'intro-fly'); box.style.pointerEvents = 'none'; v.pause();
    var a = box.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease-out', fill: 'forwards' });
    a.onfinish = clean; setTimeout(clean, 600);
  }
  function onUser(e) {
    // Tab は、スキップのボタンに止まる。その次の Tab では、ページを出してから進む
    if (e.type === 'keydown' && (/^(Shift|Control|Alt|Meta)$/.test(e.key) || (e.key === 'Tab' && d.activeElement !== btn))) return;
    leave();
  }
  function m(x, y, z) { return 'translate(' + x + 'px,' + y + 'px) scale(' + z + ')'; }
  // 動画の最後のコマと同じ位置・大きさに、ロゴの画像を置く
  function place() {
    var r = box.getBoundingClientRect(), k = Math.max(r.width / V.w, r.height / V.h) * V.unit / 100;
    var x = r.width / 2 + (LOGO.x - LOGO.cx) * k, y = r.height / 2 + (LOGO.y - LOGO.cy) * k;
    logo.style.transform = m(x, y, k); logo.style.opacity = 1; return { r: r, k: k, x: x, y: y };
  }
  // 白い画面のロゴを、ページのロゴへ重ねる
  function land() {
    if (state !== 'play') return;
    var t = d.querySelector('.hero-logo');
    if (!t || scrollY > 4 || !logo.complete || !logo.naturalWidth) { leave(); return; }
    state = 'land'; btn.style.display = 'none';
    var g = place(), r = g.r, k = g.k, x0 = g.x, y0 = g.y;
    var R = t.getBoundingClientRect(), i = R.width / ICON.size, s = (ICON.bw / LOGO.bw + ICON.bh / LOGO.bh) / 2 * i;
    var x1 = R.left - r.left + (ICON.bx + ICON.bw / 2) * i - (LOGO.bx + LOGO.bw / 2 - LOGO.x) * s;
    var y1 = R.top - r.top + (ICON.by + ICON.bh / 2) * i - (LOGO.by + LOGO.bh / 2 - LOGO.y) * s;
    bg.style.background = '#fafaf8';
    requestAnimationFrame(function () {
      if (state !== 'land') return;   // 別のタブにいる間に片付けが済んだら、戻っても何もしない
      v.style.display = 'none';
      bg.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 430, duration: 420, easing: 'ease-out', fill: 'forwards' });
      later(function () { if (state !== 'land') return; t.classList.add('intro-landed'); root.classList.add('intro-fly'); root.classList.remove('intro-on'); }, 520);
      logo.animate([{ transform: m(x0, y0, k) }, { transform: m(x1, y1, s) }], { duration: 850, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'forwards' }).onfinish = function () {
        if (state !== 'land') return;
        timers.forEach(clearTimeout); timers = [];   // 処理が止まって順番が前後しても、ここから後に隠さない
        t.classList.add('intro-landed'); root.classList.remove('intro-on', 'intro-fly'); box.style.pointerEvents = 'none';
        logo.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'forwards' }).onfinish = function () { state = 'done'; clean(); };
      };
    });
    setTimeout(function () { if (state !== 'done') { state = 'done'; clean(); } }, 2500);
  }
  // 動画が始まらないとき・はじめのほうで止まったとき: 紺から白へ変えながらロゴを出し、そのままページのロゴへ重ねる
  var short = false;
  function quick(stalled) {
    if (state !== 'wait' && !(stalled === true && state === 'play' && !short)) return;
    if (!d.querySelector('.hero-logo') || !logo.complete || !logo.naturalWidth) { leave(); return; }
    timers.forEach(clearTimeout); timers = [];
    v.pause();
    if (state === 'wait') v.style.display = 'none'; else v.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' });
    state = 'play'; short = true; btn.style.display = 'none'; place();
    bg.animate([{ backgroundColor: '#0b1630' }, { backgroundColor: '#fafaf8' }], { duration: 320, easing: 'ease-out', fill: 'forwards' });
    logo.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease-in' });
    later(land, 340);
  }
  function start() {
    if (state !== 'wait') return;
    // 2秒で始まらなければ、ページを出す。ページの組み立てで時計が止まっていたときは、1秒だけ余分に待つ
    var t0 = performance.now();
    later(function () { if (performance.now() - t0 > 2500) later(quick, 1000); else quick(); }, 2000);
    var p = v.play(); if (p && p.catch) p.catch(function () { quick(); });
  }
  v.addEventListener('playing', function () {
    if (state !== 'wait') return;
    state = 'play'; later(function () { if (state === 'play') leave(); }, 6500);   // 始まってから長すぎるときの見張り
  });
  v.addEventListener('ended', land);
  v.addEventListener('error', function () { if (state === 'wait') quick(); else if (state === 'play' && !short) leave(); });
  v.addEventListener('waiting', function () {
    var at = v.currentTime;
    later(function () {
      if (state !== 'play' || short || v.currentTime !== at) return;
      if (at < 2) quick(true); else leave();   // 白く変わる途中で止まったら、そのままページを出す
    }, 900);
  });
  box.addEventListener('click', leave);
  ['wheel', 'touchmove', 'keydown'].forEach(function (n) { addEventListener(n, onUser, { passive: true }); });
  function turned() { if ((state === 'play' || state === 'wait') && (innerHeight > innerWidth) !== tall) leave(); }
  function gone() { if (state !== 'done') { state = 'done'; clean(); } }   // 別のページへ移るとき
  addEventListener('resize', turned); addEventListener('pagehide', gone);
  if (d.visibilityState === 'hidden') d.addEventListener('visibilitychange', function f() { if (d.visibilityState !== 'hidden') { d.removeEventListener('visibilitychange', f); start(); } });
  else start();
})();
