/* 投影片樣式：編輯器與匯出的 HTML 共用同一份，確保所見即所得 */
const SLIDE_CSS = `
.slide{width:1280px;height:720px;position:relative;overflow:hidden;background:var(--bg);color:var(--fg);font-family:var(--body);box-sizing:border-box;text-align:left;line-height:1.4}
.slide *{box-sizing:border-box}
:where(.slide) :where(h1,h2,h3,p,ul,ol,blockquote,table){margin:0}
.slide mark{background:none;color:var(--accent);font-weight:inherit}
.s-inner{position:relative;z-index:1;width:100%;height:100%;padding:88px 110px;display:flex;flex-direction:column}
.s-title{font-family:var(--head);font-size:54px;font-weight:700;line-height:1.2;margin-bottom:44px;letter-spacing:.01em}

/* ---------- 裝飾 ---------- */
.slide::before{content:'';position:absolute;inset:0;z-index:0;pointer-events:none}
.deco-line::before{inset:auto;left:110px;top:52px;width:72px;height:7px;border-radius:4px;background:var(--accent)}
.deco-bar::before{inset:0 auto 0 0;width:18px;background:var(--accent)}
.deco-glow::before{background:radial-gradient(circle at 88% 12%,color-mix(in srgb,var(--accent) 38%,transparent),transparent 42%),radial-gradient(circle at 5% 100%,color-mix(in srgb,var(--accent) 18%,transparent),transparent 40%)}
.deco-grid::before{background-image:linear-gradient(color-mix(in srgb,var(--accent2) 12%,transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in srgb,var(--accent2) 12%,transparent) 1px,transparent 1px);background-size:48px 48px;box-shadow:inset 0 -6px 0 var(--accent)}
.deco-blob::before{inset:auto -160px -220px auto;width:620px;height:620px;border-radius:46% 54% 42% 58%;background:var(--accent2);opacity:.75}
.deco-paper::before{inset:28px;border:2px solid color-mix(in srgb,var(--fg) 30%,transparent);outline:1px solid color-mix(in srgb,var(--fg) 18%,transparent);outline-offset:6px}
.deco-dots::before{inset:auto 40px 40px auto;width:300px;height:200px;background-image:radial-gradient(var(--accent2) 5px,transparent 6px);background-size:30px 30px;opacity:.85}
.deco-frame::before{inset:auto 0 0 0;height:10px;background:var(--accent)}
.deco-none::before{display:none}

/* ---------- 封面 ---------- */
.l-cover .s-inner{justify-content:center}
.cv-kicker{color:var(--accent);font-weight:700;letter-spacing:.18em;font-size:22px;margin-bottom:22px}
.cv-title{font-family:var(--head);font-size:88px;line-height:1.12;font-weight:900;margin-bottom:28px;max-width:1060px}
.cv-sub{font-size:30px;color:var(--muted);margin-bottom:52px;max-width:900px;line-height:1.5}
.cv-meta{font-size:22px;color:var(--muted);border-top:3px solid var(--accent);padding-top:18px;align-self:flex-start}

/* ---------- 大綱 ---------- */
.ag{list-style:none;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:26px 60px;font-size:34px;font-weight:500}
.ag li{display:flex;align-items:center;gap:24px;padding:22px 0;border-bottom:2px solid color-mix(in srgb,var(--fg) 12%,transparent)}
.ag span{font-family:var(--head);font-weight:800;color:var(--accent);font-size:44px;min-width:70px}

/* ---------- 章節 ---------- */
.l-section .s-inner{justify-content:center}
.sc-num{font-family:var(--head);font-size:190px;font-weight:900;color:var(--accent);line-height:1;margin-bottom:12px}
.sc-title{font-family:var(--head);font-size:72px;font-weight:800;margin-bottom:20px}
.sc-desc{font-size:30px;color:var(--muted)}

/* ---------- 條列 ---------- */
.bl{list-style:none;padding:0;display:flex;flex-direction:column;gap:28px;font-size:34px;line-height:1.45}
.bl li{padding-left:48px;position:relative}
.bl li::before{content:'';position:absolute;left:0;top:.5em;width:18px;height:18px;border-radius:50%;background:var(--accent)}

/* ---------- 金句 ---------- */
.l-statement .s-inner{justify-content:center;align-items:center;text-align:center}
.stm{font-family:var(--head);font-size:84px;font-weight:900;line-height:1.3}
.stm-note{margin-top:36px;font-size:28px;color:var(--muted)}

/* ---------- 雙欄 ---------- */
.tc{display:grid;grid-template-columns:1fr 1fr;gap:44px;flex:1}
.tc>div{background:var(--surface);border-radius:var(--radius);padding:44px}
.tc h3{font-family:var(--head);color:var(--accent);font-size:38px;margin-bottom:22px}
.tc p{font-size:30px;line-height:1.6}

/* ---------- 圖文 ---------- */
.img-ph{display:flex;align-items:center;justify-content:center;background:repeating-linear-gradient(45deg,var(--surface) 0 22px,color-mix(in srgb,var(--surface) 70%,var(--accent2)) 22px 44px)!important}
.img-ph span{font-size:30px;color:var(--muted);font-weight:700}
.l-image .s-inner.it{padding:0;flex-direction:row}
.l-image .s-inner.it.rev{flex-direction:row-reverse}
.it-img{width:50%;height:100%;background-size:cover;background-position:center}
.it-body{width:50%;padding:80px 80px;display:flex;flex-direction:column;justify-content:center}
.it-text{font-size:30px;line-height:1.65;color:var(--muted)}

/* ---------- 滿版圖 ---------- */
.fi-img{position:absolute;inset:0;background-size:cover;background-position:center;z-index:0}
.fi-shade{position:absolute;inset:0;z-index:0;background:linear-gradient(to top,rgba(0,0,0,.72),rgba(0,0,0,.05) 65%)}
.l-fullimage .s-inner{justify-content:flex-end;color:#fff}
.fi-title{font-family:var(--head);font-size:76px;font-weight:900;margin-bottom:14px}
.fi-cap{font-size:30px;opacity:.88}

/* ---------- 數據 ---------- */
.st{display:flex;gap:36px;flex:1;align-items:stretch}
.st>div{flex:1;background:var(--surface);border-radius:var(--radius);padding:44px 36px;display:flex;flex-direction:column;justify-content:center}
.st-num{font-family:var(--head);font-size:84px;white-space:nowrap;font-weight:900;color:var(--accent);line-height:1.05;margin-bottom:14px}
.st-lab{font-size:28px;color:var(--muted)}

/* ---------- 長條圖 ---------- */
.ch{flex:1;display:flex;gap:44px;align-items:flex-end;padding-bottom:50px;border-bottom:3px solid color-mix(in srgb,var(--fg) 25%,transparent);position:relative}
.ch-col{flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;position:relative}
.ch-bar{width:100%;max-width:150px;background:var(--accent);border-radius:var(--radius) var(--radius) 0 0;min-height:4px}
.ch-val{font-size:28px;font-weight:800;margin-bottom:12px;color:var(--fg)}
.ch-name{position:absolute;bottom:-46px;font-size:26px;color:var(--muted)}

/* ---------- 時間軸 ---------- */
.tl{display:flex;align-items:flex-start;position:relative;margin:auto 0;padding-bottom:40px}
.tl::before{content:'';position:absolute;left:0;right:0;top:14px;height:4px;background:color-mix(in srgb,var(--fg) 18%,transparent)}
.tl-it{flex:1;position:relative;padding-right:28px}
.tl-it i{display:block;width:32px;height:32px;border-radius:50%;background:var(--accent);border:7px solid var(--bg);box-sizing:content-box;margin:-7px 0 30px -7px;position:relative}
.tl-it b{font-family:var(--head);color:var(--accent);font-size:40px;display:block;margin-bottom:12px}
.tl-it p{font-size:28px;line-height:1.5}

/* ---------- 步驟 ---------- */
.sp{flex:1;display:flex;align-items:center;gap:20px}
.sp-it{flex:1;background:var(--surface);border-radius:var(--radius);padding:44px 36px;text-align:center;align-self:stretch;display:flex;flex-direction:column;align-items:center;justify-content:center}
.sp-n{width:76px;height:76px;border-radius:50%;background:var(--accent);color:var(--onAccent);font-size:38px;font-weight:900;display:flex;align-items:center;justify-content:center;margin-bottom:24px}
.sp-it h3{font-family:var(--head);font-size:36px;margin-bottom:12px}
.sp-it p{font-size:26px;color:var(--muted)}
.sp-arrow{font-size:46px;color:var(--accent);font-weight:900}

/* ---------- 卡片 ---------- */
.cd{flex:1;display:flex;gap:32px}
.cd-it{flex:1;background:var(--surface);border-radius:var(--radius);padding:48px 40px;border-top:6px solid var(--accent)}
.cd-ic{font-size:60px;margin-bottom:24px;line-height:1}
.cd-it h3{font-family:var(--head);font-size:38px;margin-bottom:14px}
.cd-it p{font-size:27px;color:var(--muted);line-height:1.55}

/* ---------- 比較表 ---------- */
.cp{width:100%;border-collapse:collapse;font-size:30px}
.cp th,.cp td{padding:24px 28px;text-align:left;border-bottom:2px solid color-mix(in srgb,var(--fg) 12%,transparent)}
.cp th{font-family:var(--head);font-size:32px;color:var(--muted)}
.cp td:first-child{font-weight:700}
.cp .hi{background:color-mix(in srgb,var(--accent) 14%,transparent);color:var(--fg)}
.cp th.hi{color:var(--accent);border-radius:var(--radius) var(--radius) 0 0}

/* ---------- 引言 ---------- */
.l-quote .s-inner{justify-content:center;padding:88px 160px}
.qt-mark{font-family:Georgia,serif;font-size:220px;line-height:.6;color:var(--accent);height:110px}
.qt{font-family:var(--head);font-size:56px;font-weight:700;line-height:1.45}
.qt-au{margin-top:40px;font-size:28px;color:var(--muted)}

/* ---------- 團隊 ---------- */
.tm{flex:1;display:flex;gap:32px;align-items:center}
.tm-it{flex:1;text-align:center}
.tm-av{width:170px;height:170px;margin:0 auto 26px;border-radius:50%;background:var(--accent);color:var(--onAccent);font-family:var(--head);font-size:72px;font-weight:900;display:flex;align-items:center;justify-content:center}
.tm-it h3{font-size:34px;margin-bottom:8px}
.tm-it p{font-size:26px;color:var(--muted)}

/* ---------- 結尾 ---------- */
.l-ending .s-inner{justify-content:center;align-items:center;text-align:center}
.ed-title{font-family:var(--head);font-size:110px;font-weight:900;margin-bottom:24px}
.ed-sub{font-size:34px;color:var(--muted);margin-bottom:40px}
.ed-ct{font-size:28px;padding:14px 36px;border-radius:999px;background:var(--accent);color:var(--onAccent);font-weight:700}
`;

/* 放映器樣式（編輯器內放映、匯出檔共用） */
const PLAYER_CSS = `
.player{position:fixed;inset:0;background:#000;overflow:hidden;cursor:pointer;z-index:1000}
.player .frame{position:absolute;inset:0;visibility:hidden}
.player .frame.on{visibility:visible}
.player .scaler{position:absolute;left:50%;top:50%;width:1280px;height:720px;transform-origin:center}
.player.t-fade .frame.on{animation:pf .5s ease}
.player.t-slide .frame.on{animation:ps .5s cubic-bezier(.2,.8,.2,1)}
.player.t-zoom .frame.on{animation:pz .5s cubic-bezier(.2,.8,.2,1)}
@keyframes pf{from{opacity:0}}
@keyframes ps{from{transform:translateX(8%);opacity:0}}
@keyframes pz{from{transform:scale(.92);opacity:0}}
.player .pbar{position:absolute;left:0;right:0;bottom:0;height:4px;background:rgba(255,255,255,.12);z-index:2}
.player .pbar i{display:block;height:100%;width:0;background:rgba(255,255,255,.75);transition:width .3s}
.player .pcount{position:absolute;right:18px;bottom:14px;color:#fff;font:600 14px system-ui;opacity:0;transition:opacity .3s;z-index:2;background:rgba(0,0,0,.45);padding:4px 10px;border-radius:99px}
.player:hover .pcount{opacity:1}
.player .pclose{position:absolute;top:14px;right:14px;z-index:3;border:0;background:rgba(0,0,0,.5);color:#fff;font-size:15px;padding:8px 14px;border-radius:99px;cursor:pointer;opacity:0;transition:opacity .3s}
.player:hover .pclose{opacity:1}
@media print{.player{position:static;background:#fff}.player .frame{position:relative;visibility:visible;width:1280px;height:720px;page-break-after:always;animation:none!important}.player .scaler{transform:none!important;left:0;top:0}.pbar,.pcount,.pclose{display:none}}
`;

/* 放映器邏輯：會被 toString() 嵌入匯出的 HTML，所以不能引用外部變數 */
function playerInit(root, start, onExit) {
  var fr = Array.prototype.slice.call(root.querySelectorAll('.frame'));
  var bar = root.querySelector('.pbar i'), cnt = root.querySelector('.pcount');
  var i = Math.max(0, Math.min(fr.length - 1, start || 0)), tx = null;
  function fit() {
    var k = Math.min(root.clientWidth / 1280, root.clientHeight / 720);
    root.querySelectorAll('.scaler').forEach(function (s) { s.style.transform = 'translate(-50%,-50%) scale(' + k + ')'; });
  }
  function show() {
    fr.forEach(function (f, j) { f.classList.toggle('on', j === i); });
    if (bar) bar.style.width = ((i + 1) / fr.length * 100) + '%';
    if (cnt) cnt.textContent = (i + 1) + ' / ' + fr.length;
    if (!onExit) try { history.replaceState(null, '', '#' + (i + 1)); } catch (e) {}
  }
  function go(n) { if (n < 0 || n >= fr.length || n === i) return; i = n; show(); }
  function key(e) {
    var k = e.key;
    if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown' || k === ' ' || k === 'Enter') { e.preventDefault(); go(i + 1); }
    else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp' || k === 'Backspace') { e.preventDefault(); go(i - 1); }
    else if (k === 'Home') go(0);
    else if (k === 'End') go(fr.length - 1);
    else if (k === 'f' || k === 'F') { if (document.fullscreenElement) document.exitFullscreen(); else if (root.requestFullscreen) root.requestFullscreen(); }
    else if (k === 'Escape' && onExit && !document.fullscreenElement) onExit();
  }
  function click(e) { if (e.target.closest('button,a')) return; go(e.clientX > root.clientWidth / 3 ? i + 1 : i - 1); }
  function ts(e) { tx = e.touches[0].clientX; }
  function te(e) { if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1); tx = null; }
  window.addEventListener('resize', fit); window.addEventListener('keydown', key);
  root.addEventListener('click', click); root.addEventListener('touchstart', ts, { passive: true }); root.addEventListener('touchend', te);
  fit(); show();
  return function () { window.removeEventListener('resize', fit); window.removeEventListener('keydown', key); };
}
