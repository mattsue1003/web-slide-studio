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
.slide em{font-style:italic;font-weight:300}

/* ================= 進階裝飾 ================= */
.deco-ecg::before{inset:auto 0 auto 0;top:18px;height:56px;background:var(--fg);opacity:.85;-webkit-mask:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 60'><path d='M0 40H120L132 40L142 8L154 56L164 26L172 40H320' fill='none' stroke='black' stroke-width='2'/></svg>") repeat-x 0 0/320px 56px;mask:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 60'><path d='M0 40H120L132 40L142 8L154 56L164 26L172 40H320' fill='none' stroke='black' stroke-width='2'/></svg>") repeat-x 0 0/320px 56px}
.deco-island::before{background:radial-gradient(circle at 8% 90%,#ffb3cf 0 60px,transparent 61px),radial-gradient(circle at 94% 12%,#a5e3a0 0 80px,transparent 81px),radial-gradient(circle at 70% 98%,#9fd4ff 0 50px,transparent 51px)}
.deco-burst::before{background:repeating-conic-gradient(from 0deg at 50% 50%,rgba(255,255,255,.08) 0 6deg,transparent 6deg 12deg),radial-gradient(circle at 50% 50%,rgba(90,130,255,.9),transparent 70%)}
.deco-cross::before{inset:44px 52px auto auto;width:84px;height:84px;background:linear-gradient(var(--accent2) 0 0) center/28px 84px no-repeat,linear-gradient(var(--accent2) 0 0) center/84px 28px no-repeat}
.deco-rule::before{inset:30px 56px;border-top:6px double var(--fg);border-bottom:1.5px solid var(--fg)}
.deco-swiss::before{inset:0 0 auto auto;width:200px;height:200px;background:var(--accent)}
.deco-bauhaus::before{inset:auto 0 0 auto;width:360px;height:360px;background:radial-gradient(circle,#f4b400 0 88px,transparent 89px) 0 0/180px 180px no-repeat,linear-gradient(#1f4e9c 0 0) 180px 0/180px 180px no-repeat,conic-gradient(from 270deg at 100% 0,#d7262e 0 90deg,transparent 0) 0 180px/180px 180px no-repeat,linear-gradient(#1b1b1b 0 0) 180px 180px/180px 180px no-repeat;opacity:.9}
.deco-halftone::before{background-image:radial-gradient(var(--accent) 30%,transparent 32%);background-size:16px 16px;opacity:.45;-webkit-mask:radial-gradient(circle at 100% 0,#000,transparent 50%);mask:radial-gradient(circle at 100% 0,#000,transparent 50%)}
.deco-terminal::before{inset:0 0 auto 0;height:44px;background:radial-gradient(circle at 26px 22px,#ff5f57 7px,transparent 8px),radial-gradient(circle at 50px 22px,#febc2e 7px,transparent 8px),radial-gradient(circle at 74px 22px,#28c840 7px,transparent 8px),#161b22}
.deco-shapes::before{background:radial-gradient(circle at 92% 16%,#ffcf3f 0 86px,transparent 87px),radial-gradient(circle at 86% 92%,var(--accent2) 0 130px,transparent 131px),radial-gradient(circle at 3% 98%,#2ec4b6 0 70px,transparent 71px)}
.deco-sparkle::before{background:radial-gradient(circle at 88% 18%,#fff 0 4px,transparent 5px),radial-gradient(circle at 80% 30%,#fff 0 2px,transparent 3px),radial-gradient(circle at 12% 80%,#fff 0 5px,transparent 6px),radial-gradient(circle at 92% 82%,rgba(255,255,255,.8) 0 120px,transparent 121px);filter:drop-shadow(0 0 6px #fff)}
.deco-memphis::before{inset:auto 50px 50px auto;width:280px;height:170px;background:linear-gradient(135deg,#2ec4b6 25%,transparent 25%) 0 0/40px 40px repeat-x,linear-gradient(225deg,#2ec4b6 25%,transparent 25%) 0 0/40px 40px repeat-x,radial-gradient(#ffcf3f 6px,transparent 7px) 0 50px/30px 30px;background-repeat:repeat-x,repeat-x,repeat}
.deco-orbs::before{background:radial-gradient(circle at 82% 18%,#ec4899 0,transparent 30%),radial-gradient(circle at 12% 88%,#06b6d4 0,transparent 32%),radial-gradient(circle at 62% 72%,#8b5cf6 0,transparent 26%);filter:blur(30px);opacity:.85}
.deco-aurora::before{background:radial-gradient(ellipse 60% 45% at 25% 0%,rgba(94,234,212,.45),transparent),radial-gradient(ellipse 55% 45% at 85% 5%,rgba(167,139,250,.5),transparent);filter:blur(8px)}
.deco-hazard::before{inset:auto 0 0 0;height:28px;background:repeating-linear-gradient(-45deg,#ffd400 0 22px,#111 22px 44px)}
.deco-spot::before{background:radial-gradient(ellipse 50% 60% at 50% 0%,rgba(255,255,255,.14),transparent 70%)}
.deco-seal::before{inset:auto 70px 56px auto;width:84px;height:84px;border:5px solid #c0392b;border-radius:6px;transform:rotate(-6deg);background:radial-gradient(#c0392b 0 0) center/34px 34px no-repeat;opacity:.85}
.deco-ink::before{background:radial-gradient(ellipse 42% 34% at 88% 88%,rgba(0,0,0,.2),transparent 70%),radial-gradient(ellipse 28% 18% at 96% 66%,rgba(0,0,0,.12),transparent 70%);filter:blur(6px)}
.deco-wave::before{inset:auto 0 0 0;height:80px;background:var(--accent2);-webkit-mask:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 80'><path d='M0 36 Q60 0 120 36 T240 36 V80 H0Z'/></svg>") repeat-x 0 0/240px 80px;mask:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 80'><path d='M0 36 Q60 0 120 36 T240 36 V80 H0Z'/></svg>") repeat-x 0 0/240px 80px}
.deco-chalk::before{border:18px solid #8b5a2b;box-shadow:inset 0 0 90px rgba(0,0,0,.35)}
.deco-lined::before{background:linear-gradient(90deg,transparent 78px,rgba(224,69,123,.5) 78px 80px,transparent 80px),repeating-linear-gradient(transparent 0 47px,rgba(100,140,200,.25) 47px 48px)}
.deco-film::before{background:repeating-linear-gradient(90deg,transparent 0 18px,rgba(244,233,216,.22) 18px 36px) 0 12px/100% 16px no-repeat,repeating-linear-gradient(90deg,transparent 0 18px,rgba(244,233,216,.22) 18px 36px) 0 calc(100% - 12px)/100% 16px no-repeat}
.deco-leaf::before{inset:-140px -140px auto auto;width:440px;height:440px;border-radius:0 100% 0 100%;background:var(--accent2);transform:rotate(20deg)}
.deco-goldframe::before{inset:26px;border:2px solid rgba(214,178,94,.7);outline:1px solid rgba(214,178,94,.4);outline-offset:-12px}

/* ================= 封面＋數據條 ================= */
.l-kpi .s-inner{padding:56px 70px 60px}
.kp-meta{font-size:22px;color:var(--muted)}
.kp-main{flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}
.kp-title{font-family:var(--head);font-size:80px;font-weight:700;line-height:1.2}
.kp-sub{font-size:26px;color:var(--muted);margin-top:16px}
.kp-row{display:flex;gap:18px}
.kp-box{flex:1;border:1.5px solid color-mix(in srgb,var(--fg) 60%,transparent);padding:18px 22px;display:flex;flex-direction:column;gap:6px;min-height:168px;background:var(--surface);border-radius:var(--radius)}
.kp-box:nth-child(even){background:var(--accent);color:var(--onAccent);border-color:var(--accent)}
.kp-box span{font-size:19px;opacity:.8}
.kp-box b{font-family:var(--head);font-size:56px;font-weight:500;margin-top:auto;line-height:1.05}
.kp-box small{font-size:17px;opacity:.75}

/* ================= 聯名封面 ================= */
.l-versus .s-inner{align-items:center;justify-content:center;text-align:center}
.vs-kick{border:2px solid color-mix(in srgb,var(--fg) 45%,transparent);border-radius:99px;padding:8px 30px;font-size:22px;letter-spacing:.25em;margin-bottom:34px;font-weight:700}
.vs{display:flex;align-items:center;gap:34px;font-family:var(--head);font-size:124px;font-weight:900;line-height:1}
.vs-a{color:var(--accent)}
.vs-x{font-style:normal;width:116px;height:116px;border-radius:50%;background:var(--accent2);border:7px solid color-mix(in srgb,var(--fg) 60%,transparent);display:flex;align-items:center;justify-content:center;font-size:66px;text-shadow:none}
.vs-line{width:900px;height:5px;background:linear-gradient(90deg,transparent,var(--accent),transparent);margin:36px 0 28px}
.vs-sub{font-size:34px;font-weight:700}
.vs-meta{margin-top:56px;font-size:20px;color:var(--muted)}

/* ================= 標語＋人物照 ================= */
.l-hero .s-inner{padding:60px 80px 50px}
.hp-main{flex:1;display:flex;gap:56px;align-items:center}
.hp-text{flex:1}
.hp-title{font-family:var(--head);font-size:82px;font-weight:900;line-height:1.28}
.hp-side{width:330px;flex:none}
.hp-img{width:330px;height:390px;border-radius:var(--radius);background-size:cover;background-position:center;border:6px solid rgba(255,255,255,.9);box-shadow:0 20px 40px rgba(0,0,0,.25)}
.hp-cap{font-size:20px;color:var(--muted);margin-top:14px}
.hp-info{display:flex;gap:36px;border-top:1.5px solid color-mix(in srgb,var(--fg) 25%,transparent);padding-top:20px;margin-top:18px}
.hp-info>div{flex:1}
.hp-info span{display:block;font-size:17px;color:var(--muted);margin-bottom:4px}
.hp-info b{font-size:21px}

/* ================= 打字機 ================= */
.l-typing .s-inner{justify-content:center;align-items:center}
.ty{font-size:40px;line-height:1.9;max-width:960px;width:100%}
.ty .caret{display:inline-block;width:.45em;height:1.05em;background:currentColor;vertical-align:-.15em;margin-left:4px;animation:blink 1s steps(1) infinite}
@keyframes blink{50%{opacity:0}}

/* ================= 日期新聞列 ================= */
.l-news .s-title{margin-bottom:24px}
.nw{flex:1;display:flex;flex-direction:column}
.nw-row{flex:1;display:grid;grid-template-columns:240px 1fr;gap:40px;align-items:center;border-top:1.5px solid var(--fg)}
.nw-row time{font-size:22px;color:var(--muted);letter-spacing:.1em}
.nw-row p{font-size:30px;line-height:1.6}
.nw-note{border-top:1.5px solid var(--fg);padding-top:22px;font-size:28px}
.nw-note b{font-size:18px;letter-spacing:.2em;margin-right:18px;color:var(--accent)}

/* ================= 三段流程卡 ================= */
.l-process .s-title{margin-bottom:28px}
.pc-kick{font-size:20px;color:var(--muted);margin-bottom:10px;align-self:flex-start}
.pc{flex:1;display:flex;gap:16px;align-items:stretch}
.pc-it{flex:1;background:var(--surface);border-radius:var(--radius);padding:36px}
.pc-it:last-child{background:var(--accent);color:var(--onAccent)}
.pc-n{width:62px;height:62px;border-radius:50%;border:3px solid currentColor;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:800;margin-bottom:20px;color:var(--accent)}
.pc-it:last-child .pc-n{color:var(--onAccent)}
.pc-it h3{font-family:var(--head);font-size:44px;margin-bottom:16px}
.pc-it p{font-size:26px;line-height:1.6}
.pc-ar{align-self:center;color:var(--accent);font-size:36px;font-weight:900}
.pc-foot{margin-top:20px;font-size:20px;color:var(--muted);background:var(--surface);padding:14px 22px;border-radius:var(--radius)}

/* ================= 巨大數字 ================= */
.l-bignum .s-inner{flex-direction:row;align-items:center;gap:70px}
.bn-num{font-family:var(--head);font-size:250px;font-weight:900;color:var(--accent);line-height:.9;letter-spacing:-.04em;white-space:nowrap}
.bn-num small{font-size:64px;margin-left:10px;letter-spacing:0}
.bn-body{flex:1}
.bn-body h2{font-family:var(--head);font-size:48px;margin-bottom:20px;line-height:1.3}
.bn-body p{font-size:28px;line-height:1.65;color:var(--muted)}
.bn-body cite{display:block;margin-top:24px;font-size:18px;color:var(--muted);font-style:normal;opacity:.8}

/* ================= 對與錯 ================= */
.dd{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:36px}
.dd>div{border-radius:var(--radius);padding:40px;background:var(--surface)}
.slide .dd-ok{border-top:10px solid #22a06b}
.slide .dd-no{border-top:10px solid #e5484d}
.dd h3{font-family:var(--head);font-size:40px;margin-bottom:22px}
.dd-ok h3{color:#22a06b}
.dd-no h3{color:#e5484d}
.dd ul{padding-left:1.1em;font-size:29px;line-height:1.75}

/* ================= 互動問答 ================= */
.qz{flex:1;display:flex;flex-direction:column;justify-content:center}
.qz-k{color:var(--accent);font-weight:700;font-size:24px;letter-spacing:.1em;margin-bottom:14px}
.qz-q{font-family:var(--head);font-size:56px;font-weight:800;line-height:1.3;margin-bottom:40px}
.qz-ops{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.qz-op{background:var(--surface);border-radius:var(--radius);padding:22px 28px;font-size:30px;display:flex;gap:18px;align-items:center;transition:all .35s}
.qz-op b{width:52px;height:52px;border-radius:50%;background:var(--accent);color:var(--onAccent);display:flex;align-items:center;justify-content:center;flex:none}
.qz-op.ans{outline:4px dashed var(--accent);outline-offset:3px}
.qz-exp{margin-top:26px;font-size:25px;color:var(--muted);transition:opacity .35s}
.player .qz-op.ans{outline:none}
.player .qz:not(.rev) .qz-exp{opacity:0}
.qz.rev .qz-op.ans{background:var(--accent);color:var(--onAccent);transform:scale(1.03)}
.qz.rev .qz-op.ans b{background:var(--onAccent);color:var(--accent)}
.qz.rev .qz-op:not(.ans){opacity:.35}

/* ================= 檢核清單 ================= */
.ck{list-style:none;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:22px 36px;font-size:30px;align-content:center;flex:1}
.ck li{display:flex;gap:18px;align-items:center;background:var(--surface);border-radius:var(--radius);padding:22px 26px}
.ck li::before{content:'✓';flex:none;width:42px;height:42px;border-radius:10px;background:var(--accent);color:var(--onAccent);display:flex;align-items:center;justify-content:center;font-weight:900;font-size:24px}

/* ================= 三圖畫廊 ================= */
.gl{flex:1;display:grid;grid-template-columns:repeat(3,1fr);gap:28px;min-height:0}
.gl figure{margin:0;display:flex;flex-direction:column;min-height:0}
.gl-img{flex:1;border-radius:var(--radius);background-size:cover;background-position:center}
.gl figcaption{font-size:22px;margin-top:14px;color:var(--muted)}

/* ================= QR 資訊卡 ================= */
.l-qr .s-inner{flex-direction:row;align-items:center;gap:80px}
.qr-body{flex:1}
.qr-text{font-size:30px;line-height:1.6;color:var(--muted)}
.qr-url{margin-top:28px;font-size:22px;color:var(--accent);word-break:break-all}
.qr-card{width:360px;flex:none;background:#fff;border-radius:var(--radius);padding:30px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.18);color:#111}
.qr-card svg{width:100%;height:auto;display:block}
.qr-card span{display:block;margin-top:16px;font-size:24px;font-weight:700}
.qr-ph{aspect-ratio:1;display:flex;align-items:center;justify-content:center;background:repeating-linear-gradient(45deg,#f2f2f2 0 14px,#e6e6e6 14px 28px);font-size:22px;color:#777;line-height:1.5}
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
.player.t-rise .frame.on .s-inner>*,.player.t-rise .frame.on :is(.cd,.st,.sp,.pc,.kp-row,.tm,.ck,.gl,.qz-ops,.tl,.ag,.bl,.nw,.dd,.hp-info)>*{animation:pr .7s cubic-bezier(.2,.8,.2,1) both}
.player.t-rise .frame.on .s-inner>:nth-child(2){animation-delay:.12s}
.player.t-rise .frame.on .s-inner>:nth-child(3){animation-delay:.24s}
.player.t-rise .frame.on .s-inner>:nth-child(4){animation-delay:.36s}
.player.t-rise .frame.on .s-inner>:nth-child(n+5){animation-delay:.48s}
.player.t-rise .frame.on :is(.cd,.st,.sp,.pc,.kp-row,.tm,.ck,.gl,.qz-ops,.tl,.ag,.bl,.nw,.dd,.hp-info)>:nth-child(1){animation-delay:.3s}
.player.t-rise .frame.on :is(.cd,.st,.sp,.pc,.kp-row,.tm,.ck,.gl,.qz-ops,.tl,.ag,.bl,.nw,.dd,.hp-info)>:nth-child(2){animation-delay:.42s}
.player.t-rise .frame.on :is(.cd,.st,.sp,.pc,.kp-row,.tm,.ck,.gl,.qz-ops,.tl,.ag,.bl,.nw,.dd,.hp-info)>:nth-child(3){animation-delay:.54s}
.player.t-rise .frame.on :is(.cd,.st,.sp,.pc,.kp-row,.tm,.ck,.gl,.qz-ops,.tl,.ag,.bl,.nw,.dd,.hp-info)>:nth-child(4){animation-delay:.66s}
.player.t-rise .frame.on :is(.cd,.st,.sp,.pc,.kp-row,.tm,.ck,.gl,.qz-ops,.tl,.ag,.bl,.nw,.dd,.hp-info)>:nth-child(n+5){animation-delay:.78s}
@keyframes pr{from{opacity:0;transform:translateY(26px)}}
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
  var typer = null;
  function typeIn(f) {
    clearInterval(typer);
    f.querySelectorAll('.qz').forEach(function (q) { q.classList.remove('rev'); });
    var el = f.querySelector('[data-type]'); if (!el) return;
    if (!el.getAttribute('data-full')) el.setAttribute('data-full', el.innerHTML);
    var tk = el.getAttribute('data-full').match(/<[^>]+>|&[^;]+;|[\s\S]/g) || [], n = 0;
    el.innerHTML = '<span class="caret"></span>';
    typer = setInterval(function () {
      n++; while (n < tk.length && tk[n - 1].charAt(0) === '<') n++;
      el.innerHTML = tk.slice(0, n).join('') + '<span class="caret"></span>';
      if (n >= tk.length) clearInterval(typer);
    }, 75);
  }
  function next() {
    var q = fr[i].querySelector('.qz:not(.rev)');
    if (q && q.querySelector('.ans')) { q.classList.add('rev'); return; }
    go(i + 1);
  }
  function show() {
    fr.forEach(function (f, j) { f.classList.toggle('on', j === i); });
    typeIn(fr[i]);
    if (bar) bar.style.width = ((i + 1) / fr.length * 100) + '%';
    if (cnt) cnt.textContent = (i + 1) + ' / ' + fr.length;
    if (!onExit) try { history.replaceState(null, '', '#' + (i + 1)); } catch (e) {}
  }
  function go(n) { if (n < 0 || n >= fr.length || n === i) return; i = n; show(); }
  function key(e) {
    var k = e.key;
    if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown' || k === ' ' || k === 'Enter') { e.preventDefault(); next(); }
    else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp' || k === 'Backspace') { e.preventDefault(); go(i - 1); }
    else if (k === 'Home') go(0);
    else if (k === 'End') go(fr.length - 1);
    else if (k === 'f' || k === 'F') { if (document.fullscreenElement) document.exitFullscreen(); else if (root.requestFullscreen) root.requestFullscreen(); }
    else if (k === 'Escape' && onExit && !document.fullscreenElement) onExit();
  }
  function click(e) { if (e.target.closest('button,a')) return; if (e.clientX > root.clientWidth / 3) next(); else go(i - 1); }
  function ts(e) { tx = e.touches[0].clientX; }
  function te(e) { if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) { if (dx < 0) next(); else go(i - 1); } tx = null; }
  window.addEventListener('resize', fit); window.addEventListener('keydown', key);
  root.addEventListener('click', click); root.addEventListener('touchstart', ts, { passive: true }); root.addEventListener('touchend', te);
  fit(); show();
  return function () { clearInterval(typer); window.removeEventListener('resize', fit); window.removeEventListener('keydown', key); };
}
