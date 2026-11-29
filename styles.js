/* ============================================================
 * 簡報工坊 — 50 種設計風格資料庫
 * 每一筆 = 配色 vars ＋ 字體 ＋ 裝飾 deco（slide-css.js 的 .deco-xxx）＋ 專屬 css
 * css 裡的「&」會被換成 .sty-風格id，只影響套用該風格的投影片。
 * ============================================================ */
const SANS = "'Noto Sans TC','PingFang TC',sans-serif";
const SERIF = "'Noto Serif TC','Songti TC',serif";
const KAI = "'LXGW WenKai TC','Noto Serif TC',serif";
const ROUND = "'Huninn','Noto Sans TC',sans-serif";
const DISPLAY = "'Playfair Display','Noto Serif TC',serif";
const GROTESK = "'Space Grotesk','Noto Sans TC',sans-serif";
const MONO = "'JetBrains Mono','Noto Sans TC',monospace";
const BEBAS = "'Bebas Neue','Noto Sans TC',sans-serif";

const STYLE_CATS = ['衛教講座', '編輯雜誌', '資料敘事', '大膽創意', '科技感', '簡約商務', '清新童趣', '漸層文青'];

const T = (id, name, cat, ref, deco, vars, css = '') => ({
  id, name, cat, ref, deco, css,
  vars: { radius: '14px', head: SANS, body: SANS, onAccent: '#fff', ...vars },
});

const THEMES = [
  /* ---------------- 衛教講座 ---------------- */
  T('ecg', '心電報紙', '衛教講座', '參考：心肌梗塞實證衛教 — 黑白襯線、心電圖線、數據方格', 'ecg',
    { bg: '#ffffff', fg: '#111111', muted: '#666666', accent: '#111111', accent2: '#e9e9e6', surface: '#efefec', head: SERIF, body: SERIF, radius: '0px' },
    `& .s-title{font-weight:400;border-bottom:1.5px solid #111;padding-bottom:22px}
     & .cd-it,& .st>div,& .tc>div,& .sp-it,& .pc-it,& .qz-op,& .ck li,& .dd>div{border:1.5px solid #111;background:#fff}
     & .st>div:nth-child(even){background:#111;color:#fff} & .st>div:nth-child(even) .st-num{color:#fff}
     & .st-num,& .cv-title,& .sc-title,& .stm,& .ed-title,& .kp-title,& .bn-num{font-weight:400}
     & mark{color:inherit;background:linear-gradient(transparent 62%,#ffd84d 0)}
     &.l-kpi .s-inner{padding-top:86px}`),
  T('island', '安心小島', '衛教講座', '參考：職業安全與衛生（安心小島）— 遊戲地圖底、白色圓角面板、粉紅重點卡', 'island',
    { bg: 'linear-gradient(160deg,#bfe6ff,#d9f5d0 55%,#fde2ea)', fg: '#222222', muted: '#555555', accent: '#e94e86', accent2: '#ffd6e5', surface: '#fff0f5', head: ROUND, radius: '26px' },
    `&:not(.l-fullimage) .s-inner{position:absolute;inset:34px 40px;width:auto;height:auto;background:#fffdf8;border-radius:34px;box-shadow:0 10px 0 rgba(0,0,0,.05),0 20px 50px rgba(60,90,120,.18);padding:60px 80px;overflow:hidden}
     &.l-image .s-inner{padding:0}
     & .cd-it,& .sp-it,& .st>div,& .tc>div,& .pc-it{background:#fff0f5;border:0}
     & .cd-it:last-child,& .pc-it:last-child{background:var(--accent);color:#fff} & .cd-it:last-child p,& .pc-it:last-child p{color:#fff}
     & .cv-kicker,& .pc-kick{background:var(--accent2);color:var(--accent);padding:8px 22px;border-radius:99px;align-self:flex-start;letter-spacing:.05em}`),
  T('burst', '放射舞台', '衛教講座', '參考：愛迪樂×喜樂園封面 — 放射光芒、黃白立體大字', 'burst',
    { bg: '#1f3fbf', fg: '#ffffff', muted: 'rgba(255,255,255,.8)', accent: '#ffcc33', accent2: 'rgba(255,255,255,.14)', surface: 'rgba(255,255,255,.12)', onAccent: '#1f3fbf', radius: '18px' },
    `& .cv-title,& .sc-title,& .ed-title,& .stm,& .s-title,& .vs,& .kp-title{text-shadow:0 5px 0 #0d1f78,0 10px 24px rgba(0,0,0,.25);font-weight:900}
     &.l-cover .s-inner{align-items:center;text-align:center}
     & .cv-kicker{border:2px solid rgba(255,255,255,.5);border-radius:99px;padding:6px 26px;color:#fff;align-self:center}
     & .cv-meta{align-self:center}`),
  T('violet', '紫夜溫情', '衛教講座', '參考：喜樂園課程頁 — 藍紫漸層、粗黑體配細斜體、人物照片', 'glow',
    { bg: 'linear-gradient(120deg,#2340c8,#5a2bd6 60%,#8a3ee0)', fg: '#ffffff', muted: 'rgba(255,255,255,.78)', accent: '#ffd25a', accent2: 'rgba(255,255,255,.18)', surface: 'rgba(255,255,255,.12)', onAccent: '#2a1a7a', radius: '22px' },
    `& em{font-family:'Noto Serif TC',serif;font-weight:400;opacity:.92}
     & .cd-it,& .st>div,& .tc>div,& .pc-it{border:1px solid rgba(255,255,255,.25)}`),
  T('typewriter', '打字敘事', '衛教講座', '參考：AI 媒介翻轉失智據點 — 純白留白、打字機逐字出現', 'none',
    { bg: '#ffffff', fg: '#1a1a1a', muted: '#777777', accent: '#1a1a1a', accent2: '#eeeeee', surface: '#f5f5f5', head: MONO, body: MONO, radius: '0px' },
    `& .s-title{font-size:40px;font-weight:500} & .s-title::before{content:'> ';color:#bbb}
     & mark{background:#1a1a1a;color:#fff;padding:0 .15em} & .cv-title{font-size:64px;font-weight:500}`),
  T('clinic', '醫療清新', '衛教講座', '靈感：醫院衛教單張 — 薄荷綠、十字標記、柔和陰影卡片', 'cross',
    { bg: '#f4fbfb', fg: '#0d3b40', muted: '#557a7e', accent: '#10a3a3', accent2: '#c8eeee', surface: '#ffffff', radius: '18px' },
    `& .cd-it,& .st>div,& .tc>div,& .sp-it,& .pc-it,& .qz-op,& .ck li{box-shadow:0 8px 30px rgba(16,163,163,.13)}
     & .s-title::after{content:'';display:block;width:56px;height:6px;border-radius:3px;background:var(--accent);margin-top:18px}`),
  T('warmcare', '暖心照護', '衛教講座', '靈感：長照據點海報 — 奶油底、圓體字、橘色溫度', 'blob',
    { bg: '#fff8ef', fg: '#4a2f1d', muted: '#8d6e57', accent: '#f08a24', accent2: '#ffe2c2', surface: '#fff0dd', head: ROUND, body: ROUND, radius: '30px' },
    `& .cv-title,& .s-title{letter-spacing:.04em} & .cd-it{border:3px dashed var(--accent2)}`),

  /* ---------------- 編輯雜誌 ---------------- */
  T('newspaper', '報紙頭版', '編輯雜誌', '靈感：傳統報紙 — 雙線報頭、襯線粗標、米色紙', 'rule',
    { bg: '#f6f3ea', fg: '#111111', muted: '#555555', accent: '#b3261e', accent2: '#e4dfd0', surface: '#ece7d8', head: SERIF, body: SERIF, radius: '0px' },
    `& .s-title{font-weight:900;font-size:60px} & .bl li::before{border-radius:0;width:12px;height:12px}
     & .cv-kicker{color:var(--fg);border-bottom:1.5px solid;padding-bottom:10px;align-self:flex-start}`),
  T('vogue', '時尚大刊', '編輯雜誌', '靈感：時尚雜誌封面 — 超大襯線字、紅色點睛', 'none',
    { bg: '#ffffff', fg: '#0a0a0a', muted: '#666666', accent: '#c8102e', accent2: '#f1f1f1', surface: '#f4f4f4', head: DISPLAY, radius: '0px' },
    `& .cv-title{font-size:118px;font-weight:900;letter-spacing:-.02em;line-height:1}
     & .s-title{font-size:64px;font-style:italic} & .cv-kicker{color:var(--fg);letter-spacing:.5em}`),
  T('swiss', '瑞士網格', '編輯雜誌', '靈感：國際主義平面設計 — 紅方塊、無襯線、嚴謹網格', 'swiss',
    { bg: '#ffffff', fg: '#111111', muted: '#555555', accent: '#e3000f', accent2: '#111111', surface: '#f2f2f2', head: GROTESK, radius: '0px' },
    `& .s-title{letter-spacing:-.02em} & .st-num,& .sc-num,& .bn-num{letter-spacing:-.04em}
     & .cd-it{border-top-width:12px}`),
  T('kinfolk', '留白生活', '編輯雜誌', '靈感：生活風格雜誌 — 大量留白、細襯線、大地色', 'none',
    { bg: '#f3efe8', fg: '#2b2824', muted: '#8b847a', accent: '#8a6f4e', accent2: '#e2dbcf', surface: '#ebe5db', head: SERIF, body: SERIF, radius: '0px' },
    `& .s-inner{padding:110px 150px} & .s-title,& .cv-title,& .sc-title,& .stm{font-weight:400;letter-spacing:.06em}
     & .cv-title{font-size:70px} & .bl li::before{width:24px;height:1.5px;border-radius:0;top:.75em}`),
  T('bauhaus', '包浩斯', '編輯雜誌', '靈感：包浩斯海報 — 紅黃藍幾何、粗黑字', 'bauhaus',
    { bg: '#f2ead8', fg: '#1b1b1b', muted: '#555555', accent: '#d7262e', accent2: '#1f4e9c', surface: '#ffffff', head: GROTESK, radius: '0px' },
    `& .cd-it{border-top:0;border-left:10px solid var(--accent)} & .cd-it:nth-child(2){border-color:#1f4e9c} & .cd-it:nth-child(3){border-color:#f4b400}`),
  T('riso', '孔版印刷', '編輯雜誌', '靈感：Risograph 印刷 — 螢光粉＋藍、網點、錯版陰影', 'halftone',
    { bg: '#f7f1e3', fg: '#1e3a8a', muted: '#4b5fa8', accent: '#ff4f9a', accent2: '#ffd4e6', surface: '#ffffff', radius: '8px' },
    `& .cv-title,& .s-title,& .sc-num,& .bn-num,& .stm{text-shadow:4px 4px 0 rgba(255,79,154,.5)}`),

  /* ---------------- 資料敘事 ---------------- */
  T('pudding', '布丁敘事', '資料敘事', '參考：The Pudding — 暖白底、黃色螢光筆、俏皮圖表', 'none',
    { bg: '#fffdf6', fg: '#222222', muted: '#6e6e6e', accent: '#ff533d', accent2: '#ffe36e', surface: '#fff6d8', head: GROTESK, radius: '4px' },
    `& mark{color:inherit;background:var(--accent2);padding:0 .12em}
     & .ch-bar{background:repeating-linear-gradient(-45deg,var(--accent) 0 10px,#ff7a66 10px 20px)}
     & .st-num{color:var(--fg)} & .st>div,& .cd-it,& .qz-op{border:2px solid var(--fg);box-shadow:6px 6px 0 var(--accent2)}`),
  T('datanight', '資料夜', '資料敘事', '靈感：數據儀表板 — 深藍底、漸層數字、網格', 'grid',
    { bg: '#0b1020', fg: '#e8ecff', muted: '#8892b8', accent: '#7cf7c3', accent2: '#5b8cff', surface: '#141b33', onAccent: '#0b1020', head: GROTESK, radius: '10px' },
    `& .ch-bar{background:linear-gradient(to top,var(--accent2),var(--accent))}
     & .st-num,& .bn-num{background:linear-gradient(90deg,var(--accent),var(--accent2));-webkit-background-clip:text;background-clip:text;color:transparent}`),
  T('report', '政策報告', '資料敘事', '靈感：政府白皮書 — 穩重藍、清楚層級', 'bar',
    { bg: '#ffffff', fg: '#0b2545', muted: '#5a6b85', accent: '#1d5fd1', accent2: '#dce8fb', surface: '#f1f5fb', radius: '6px' },
    `& .s-title{font-size:48px} & .cp th.hi{background:var(--accent);color:#fff}`),
  T('terminal', '終端機', '資料敘事', '靈感：程式終端機 — 黑底綠字、等寬字', 'terminal',
    { bg: '#0d1117', fg: '#c9f7c9', muted: '#6a9a6a', accent: '#39ff88', accent2: '#1f3a24', surface: '#111a14', onAccent: '#0d1117', head: MONO, body: MONO, radius: '6px' },
    `& .s-title::before{content:'$ ';color:var(--accent)}
     & .bl li::before{content:'>';background:none;color:var(--accent);width:auto;height:auto;top:0;border-radius:0}`),
  T('blueprint', '工程藍圖', '資料敘事', '靈感：建築藍圖 — 藍底白線、虛線框', 'grid',
    { bg: '#0f3d8c', fg: '#eaf2ff', muted: '#a9c4f0', accent: '#ffffff', accent2: '#ffffff', surface: 'rgba(255,255,255,.07)', onAccent: '#0f3d8c', head: MONO, radius: '0px' },
    `& .cd-it,& .st>div,& .tc>div,& .sp-it,& .pc-it,& .qz-op,& .ck li,& .dd>div{border:1.5px dashed rgba(255,255,255,.6);background:transparent}
     & mark{color:#ffe27a}`),

  /* ---------------- 大膽創意 ---------------- */
  T('humaan', '大膽玩色', '大膽創意', '參考：Humaan 創意代理商 — 超大字距緊排、彩色幾何', 'shapes',
    { bg: '#f5f0e6', fg: '#141414', muted: '#5a5a5a', accent: '#ff5b2e', accent2: '#7b61ff', surface: '#ffffff', head: GROTESK, radius: '40px' },
    `& .cv-title{font-size:108px;letter-spacing:-.03em;line-height:1} & .s-title{font-size:64px;letter-spacing:-.02em}`),
  T('brutal', '新粗獷', '大膽創意', '靈感：Neo-brutalism — 粗黑框、硬陰影、螢光黃', 'none',
    { bg: '#fff36b', fg: '#000000', muted: '#222222', accent: '#000000', accent2: '#ff6bd6', surface: '#ffffff', onAccent: '#fff36b', head: GROTESK, radius: '0px' },
    `& .cd-it,& .st>div,& .tc>div,& .sp-it,& .pc-it,& .qz-op,& .ck li,& .dd>div,& .kp-box{border:4px solid #000;box-shadow:10px 10px 0 #000}
     & mark{background:var(--accent2);color:#000;padding:0 .1em}
     & .s-title{align-self:flex-start;background:#fff;border:4px solid #000;padding:6px 22px;box-shadow:8px 8px 0 #000}
     & .cv-meta{padding:12px 22px;background:#fff;border:4px solid #000}`),
  T('acid', '酸性螢光', '大膽創意', '靈感：街頭潮牌 — 黑底螢光綠、窄長大寫字', 'none',
    { bg: '#0a0a0a', fg: '#f2f2f2', muted: '#8c8c8c', accent: '#c6ff00', accent2: '#262626', surface: '#161616', onAccent: '#0a0a0a', head: BEBAS, radius: '0px' },
    `& .cv-title{font-size:140px;line-height:.95;text-transform:uppercase} & .s-title{font-size:72px;text-transform:uppercase;letter-spacing:.02em}
     & .st-num{font-size:110px}`),
  T('y2k', '千禧鉻光', '大膽創意', '靈感：Y2K 美學 — 粉藍漸層、彩虹字、毛玻璃', 'sparkle',
    { bg: 'linear-gradient(135deg,#e0e7ff,#fbcfe8 45%,#c7f9ff 85%)', fg: '#2d1b69', muted: '#6b5ca5', accent: '#ff3ea5', accent2: '#ffffff', surface: 'rgba(255,255,255,.55)', head: GROTESK, radius: '32px' },
    `& .cv-title,& .s-title,& .stm{background:linear-gradient(90deg,#ff3ea5,#7b5cff,#00a2ff);-webkit-background-clip:text;background-clip:text;color:transparent}
     & .cd-it,& .st>div,& .sp-it,& .pc-it{border:2px solid #fff;backdrop-filter:blur(10px)}`),
  T('memphis', '孟菲斯', '大膽創意', '靈感：80 年代孟菲斯 — 鋸齒、圓點、撞色', 'memphis',
    { bg: '#ffffff', fg: '#1d1d1d', muted: '#555555', accent: '#ff4f81', accent2: '#2ec4b6', surface: '#fff7d6', head: GROTESK, radius: '0px' },
    `& .cd-it,& .qz-op{border:3px solid #1d1d1d;box-shadow:8px 8px 0 var(--accent2)}
     & .s-title mark,& .cv-title mark{color:inherit;background:linear-gradient(transparent 55%,#ffcf3f 0)}`),
  T('poster', '海報大字', '大膽創意', '靈感：活動海報 — 滿版橘、巨型標題', 'none',
    { bg: '#ff5a1f', fg: '#1a0f0a', muted: '#4a2a1a', accent: '#ffffff', accent2: '#ff7d4d', surface: 'rgba(255,255,255,.18)', onAccent: '#ff5a1f', head: BEBAS, radius: '0px' },
    `& .cv-title{font-size:150px;line-height:.9;font-weight:900;letter-spacing:-.02em} & .sc-num{font-size:260px;color:#fff}`),

  /* ---------------- 科技感 ---------------- */
  T('neon', '科技霓虹', '科技感', '靈感：賽博龐克 — 黑底桃紅青光、網格', 'grid',
    { bg: '#0a0a14', fg: '#f0f0ff', muted: '#8a8ab0', accent: '#ff2bd6', accent2: '#00e5ff', surface: '#16162a', onAccent: '#0a0a14', radius: '4px' },
    `& .cv-title,& .s-title{text-shadow:0 0 24px rgba(255,43,214,.45)}`),
  T('midnight', '深夜藍', '科技感', '靈感：SaaS 產品頁 — 深藍底、天藍光暈', 'glow',
    { bg: '#0f172a', fg: '#e2e8f0', muted: '#94a3b8', accent: '#38bdf8', accent2: '#1e3a5f', surface: '#1e293b', onAccent: '#0f172a', radius: '16px' }),
  T('glass', '毛玻璃', '科技感', '靈感：Glassmorphism — 彩色光球、半透明卡片', 'orbs',
    { bg: 'linear-gradient(135deg,#1e1b4b,#312e81)', fg: '#ffffff', muted: 'rgba(255,255,255,.75)', accent: '#a5b4fc', accent2: 'rgba(255,255,255,.2)', surface: 'rgba(255,255,255,.1)', onAccent: '#1e1b4b', radius: '24px' },
    `& .cd-it,& .st>div,& .tc>div,& .sp-it,& .pc-it,& .qz-op,& .ck li,& .dd>div{backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,.25);box-shadow:0 10px 40px rgba(0,0,0,.25)}`),
  T('aurora', '極光夜空', '科技感', '靈感：Linear / Stripe 首頁 — 暗底極光漸層', 'aurora',
    { bg: '#050816', fg: '#eef2ff', muted: '#a3acd6', accent: '#5eead4', accent2: '#a78bfa', surface: 'rgba(255,255,255,.06)', onAccent: '#050816', radius: '20px' }),
  T('hazard', '警示黃黑', '科技感', '靈感：工安標示 — 黃黑斜紋、強烈警示（適合職安課程）', 'hazard',
    { bg: '#111111', fg: '#ffffff', muted: '#bbbbbb', accent: '#ffd400', accent2: '#333333', surface: '#1c1c1c', onAccent: '#111111', head: GROTESK, radius: '0px' }),
  T('keynote', '發表會', '科技感', '靈感：Apple 發表會 — 純黑、聚光燈、漸層標題', 'spot',
    { bg: '#000000', fg: '#f5f5f7', muted: '#86868b', accent: '#2997ff', accent2: '#1d1d1f', surface: '#111111', radius: '22px' },
    `& .cv-title,& .stm,& .ed-title,& .bn-num{background:linear-gradient(90deg,#2997ff,#bf5af2 50%,#ff375f);-webkit-background-clip:text;background-clip:text;color:transparent}
     &.l-cover .s-inner{align-items:center;text-align:center} & .cv-meta{align-self:center;border:0} & .cv-kicker{color:var(--muted);letter-spacing:.05em}`),

  /* ---------------- 簡約商務 ---------------- */
  T('minimal', '極簡白', '簡約商務', '靈感：極簡主義 — 白底、單一藍色', 'line',
    { bg: '#ffffff', fg: '#1a1a1a', muted: '#6b6b6b', accent: '#2b59ff', accent2: '#e8eeff', surface: '#f4f5f7' }),
  T('corporate', '企業商務', '簡約商務', '靈感：企業簡報 — 海軍藍＋金橘側條', 'bar',
    { bg: '#ffffff', fg: '#14213d', muted: '#5c677d', accent: '#f29e0c', accent2: '#14213d', surface: '#eef1f6', onAccent: '#14213d', radius: '8px' }),
  T('mono', '黑白雜誌', '簡約商務', '靈感：黑白攝影集 — 黑底白字、紅色底線', 'frame',
    { bg: '#111111', fg: '#fafafa', muted: '#9a9a9a', accent: '#e63946', accent2: '#2a2a2a', surface: '#1c1c1c', head: SERIF, radius: '0px' }),
  T('nordic', '北歐霧藍', '簡約商務', '靈感：北歐家居 — 霧藍灰、柔和白卡', 'none',
    { bg: '#eef2f5', fg: '#243447', muted: '#6b7c8f', accent: '#5b7fa6', accent2: '#d6e0ea', surface: '#ffffff', radius: '16px' },
    `& .cd-it,& .st>div,& .tc>div,& .sp-it,& .pc-it{border:0;box-shadow:0 2px 0 rgba(36,52,71,.06)}`),
  T('zen', '和風印章', '簡約商務', '靈感：日式包裝 — 和紙米、朱紅印章', 'seal',
    { bg: '#f5f0e4', fg: '#2a2622', muted: '#7d7468', accent: '#c0392b', accent2: '#e7dfcd', surface: '#efe8d8', head: SERIF, body: SERIF, radius: '2px' },
    `& .s-title{letter-spacing:.12em} & .cv-title{letter-spacing:.1em}`),
  T('ink', '水墨意境', '簡約商務', '靈感：水墨畫 — 楷體、墨暈、留白', 'ink',
    { bg: '#f7f5f0', fg: '#1c1c1c', muted: '#6d6a64', accent: '#3b3b3b', accent2: '#dcd8cf', surface: '#eeebe4', head: KAI, body: KAI, radius: '0px' },
    `& mark{color:#a52a2a}`),

  /* ---------------- 清新童趣 ---------------- */
  T('pastel', '粉彩活潑', '清新童趣', '靈感：兒童繪本 — 粉紅粉藍、圓點', 'dots',
    { bg: '#fff7fb', fg: '#3d2c4e', muted: '#8a7a99', accent: '#ff6f9f', accent2: '#8fd3ff', surface: '#ffe9f2', radius: '28px' }),
  T('forest', '自然綠', '清新童趣', '靈感：戶外教育 — 森林綠、柔和色塊', 'blob',
    { bg: '#f3f7f0', fg: '#1f3a2b', muted: '#5f7a68', accent: '#2f7d4f', accent2: '#cfe6d6', surface: '#e3eee2', radius: '18px' }),
  T('candy', '糖果汽水', '清新童趣', '靈感：甜點品牌 — 桃紅＋薄荷、厚底陰影', 'dots',
    { bg: '#fef6ff', fg: '#3b1f5e', muted: '#8a6fae', accent: '#ff5fa2', accent2: '#6ee7f9', surface: '#ffffff', head: ROUND, body: ROUND, radius: '30px' },
    `& .cd-it,& .st>div,& .sp-it,& .pc-it,& .qz-op{border:0;box-shadow:0 8px 0 var(--accent2)}
     & .cv-title{color:var(--accent)} & .cv-title mark{color:#7c5cff}`),
  T('crayon', '童趣蠟筆', '清新童趣', '靈感：幼兒園佈告欄 — 圓體字、波浪草地', 'wave',
    { bg: '#fffdf2', fg: '#2f2f2f', muted: '#707070', accent: '#ff8a00', accent2: '#7fd16b', surface: '#fff4d6', head: ROUND, body: ROUND, radius: '22px' },
    `& .cd-it{border:3px solid var(--fg);border-radius:30px 8px 30px 8px} & .s-title{transform:rotate(-1deg);transform-origin:left}`),
  T('chalk', '黑板教室', '清新童趣', '靈感：教室黑板 — 木框、粉筆楷體、波浪底線', 'chalk',
    { bg: '#26402f', fg: '#f3f3ea', muted: '#c7d1c2', accent: '#ffe58a', accent2: '#3a5a44', surface: 'rgba(255,255,255,.06)', onAccent: '#26402f', head: KAI, body: KAI, radius: '4px' },
    `& .cd-it,& .st>div,& .tc>div,& .sp-it,& .pc-it,& .qz-op,& .ck li,& .dd>div{border:2px dashed rgba(255,255,255,.45);background:transparent}
     & .s-title{text-decoration:underline wavy var(--accent) 3px;text-underline-offset:14px}`),
  T('notebook', '筆記本', '清新童趣', '靈感：手帳筆記 — 橫線紙、便利貼、螢光筆', 'lined',
    { bg: '#fffef8', fg: '#2a3a5a', muted: '#6b7a99', accent: '#e0457b', accent2: '#fde68a', surface: '#fff9c4', head: KAI, body: KAI, radius: '4px' },
    `& mark{color:inherit;background:linear-gradient(transparent 50%,var(--accent2) 0)}
     & .cd-it,& .st>div,& .sp-it{transform:rotate(-1.2deg);box-shadow:0 6px 14px rgba(0,0,0,.08);border-top:0}
     & .cd-it:nth-child(2),& .st>div:nth-child(2){transform:rotate(1deg)}`),

  /* ---------------- 漸層文青 ---------------- */
  T('sunset', '夕陽漸層', '漸層文青', '靈感：音樂祭海報 — 橘粉紫漸層', 'none',
    { bg: 'linear-gradient(135deg,#ff8a65 0%,#ff5e7e 50%,#a16bff 100%)', fg: '#ffffff', muted: 'rgba(255,255,255,.82)', accent: '#ffe66d', accent2: 'rgba(255,255,255,.22)', surface: 'rgba(255,255,255,.16)', onAccent: '#5a1f3a', radius: '22px' }),
  T('ocean', '海洋漸層', '漸層文青', '靈感：海洋保育 — 深藍到青綠', 'glow',
    { bg: 'linear-gradient(160deg,#0b3d91 0%,#1e88c8 60%,#4dd0e1 100%)', fg: '#ffffff', muted: 'rgba(255,255,255,.8)', accent: '#b2ff59', accent2: 'rgba(255,255,255,.2)', surface: 'rgba(255,255,255,.14)', onAccent: '#0b3d91', radius: '18px' }),
  T('morandi', '莫蘭迪', '漸層文青', '靈感：莫蘭迪色系 — 低彩度大地色', 'blob',
    { bg: '#efe9e1', fg: '#4a4440', muted: '#8c8279', accent: '#a77f6b', accent2: '#d9cfc3', surface: '#e4dcd1', head: SERIF, radius: '20px' }),
  T('paper', '復古紙張', '漸層文青', '靈感：舊書扉頁 — 牛皮紙、雙框線', 'paper',
    { bg: '#f5ecd7', fg: '#3b2f22', muted: '#7a6a55', accent: '#b5452c', accent2: '#e8d9b8', surface: '#ece0c4', head: SERIF, body: SERIF, radius: '2px' }),
  T('warm', '溫暖橘', '漸層文青', '靈感：咖啡館菜單 — 暖白、焦橘', 'line',
    { bg: '#fffaf3', fg: '#3a2a1a', muted: '#8a705a', accent: '#e8650a', accent2: '#ffe3c7', surface: '#fdeedd', radius: '16px' }),
  T('film', '電影底片', '漸層文青', '靈感：膠卷底片 — 深棕底、齒孔、金黃字', 'film',
    { bg: '#1b1512', fg: '#f4e9d8', muted: '#b5a48c', accent: '#e8b04b', accent2: '#2c231e', surface: '#261e1a', onAccent: '#1b1512', head: SERIF, radius: '2px' },
    `& .cv-title{letter-spacing:.08em}`),
  T('botanical', '植物園', '漸層文青', '靈感：植物圖鑑 — 墨綠、燙金、花飾', 'leaf',
    { bg: '#10302a', fg: '#f1ead8', muted: '#b9c4b0', accent: '#d4af37', accent2: '#1d4a40', surface: 'rgba(255,255,255,.05)', onAccent: '#10302a', head: DISPLAY, body: SERIF, radius: '0px' },
    `& .cd-it,& .st>div,& .tc>div,& .pc-it{border:1px solid rgba(212,175,55,.5);background:transparent}
     & .s-title::after{content:'❦';display:block;color:var(--accent);font-size:28px;margin-top:10px}`),
  T('royal', '典雅金獎', '漸層文青', '靈感：頒獎典禮 — 午夜藍、金框、置中襯線', 'goldframe',
    { bg: '#0e1a33', fg: '#f5efe0', muted: '#b8b2a0', accent: '#d6b25e', accent2: '#1b2a4a', surface: 'rgba(214,178,94,.08)', onAccent: '#0e1a33', head: DISPLAY, body: SERIF, radius: '0px' },
    `&.l-cover .s-inner,&.l-ending .s-inner{align-items:center;text-align:center} & .cv-meta{align-self:center}`),
];

/* 把每個風格的 css 轉成實際選擇器 */
const styleCSS = t => (t.css || '').replace(/&/g, '.sty-' + t.id);

/* 素材庫預覽時，每個風格用最能代表它的版型展示 */
const STYLE_DEMO = {
  ecg: 'kpi', island: 'process', burst: 'versus', violet: 'hero', typewriter: 'typing', clinic: 'dodont', warmcare: 'checklist',
  newspaper: 'news', vogue: 'cover', swiss: 'bignum', kinfolk: 'statement', bauhaus: 'cards', riso: 'statement',
  pudding: 'bignum', datanight: 'chart', report: 'compare', terminal: 'bullets', blueprint: 'steps',
  humaan: 'cover', brutal: 'cards', acid: 'cover', y2k: 'statement', memphis: 'cards', poster: 'cover',
  neon: 'cover', midnight: 'stats', glass: 'cards', aurora: 'cover', hazard: 'checklist', keynote: 'statement',
  minimal: 'cover', corporate: 'agenda', mono: 'quote', nordic: 'stats', zen: 'quote', ink: 'quote',
  pastel: 'cards', forest: 'steps', candy: 'quiz', crayon: 'cards', chalk: 'bullets', notebook: 'checklist',
  sunset: 'cover', ocean: 'bignum', morandi: 'quote', paper: 'quote', warm: 'timeline', film: 'section', botanical: 'cover', royal: 'ending',
};
