/* ============================================================
 * 簡報工坊 — 素材資料庫
 * 這個檔案就是「資料庫」：主題 THEMES、版型 LAYOUTS、套組 DECKS。
 * 想新增樣式，照著現有格式加一筆即可，不需要改 app.js。
 * ============================================================ */

/* ---------- 小工具 ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// **重點** → 強調色；換行 → <br>
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<mark>$1</mark>').replace(/\n/g, '<br>');
const lines = s => String(s ?? '').split('\n').map(x => x.trim()).filter(Boolean);
const parts = s => s.split('|').map(x => x.trim());

const F = (k, label, hint) => ({ k, label, type: 'text', hint });
const A = (k, label, hint) => ({ k, label, type: 'area', hint });
const L = (k, label, hint) => ({ k, label, type: 'lines', hint });
const S = (k, label, options) => ({ k, label, type: 'select', options });
const IMG = (k, label) => ({ k, label, type: 'image', hint: '貼上圖片網址，或按「上傳」選本機圖片' });

/* ============================================================
 * 主題（配色＋字體＋裝飾）
 * vars 會變成 CSS 變數：--bg --fg --muted --accent --accent2 --surface --onAccent --head --body --radius
 * deco 對應 slide.css 中的 .deco-xxx 裝飾
 * ============================================================ */
const SANS = "'Noto Sans TC', 'PingFang TC', sans-serif";
const SERIF = "'Noto Serif TC', 'Songti TC', serif";

const THEMES = [
  { id: 'minimal', name: '極簡白', cat: '簡約', deco: 'line',
    vars: { bg: '#ffffff', fg: '#1a1a1a', muted: '#6b6b6b', accent: '#2b59ff', accent2: '#e8eeff', surface: '#f4f5f7', onAccent: '#fff', head: SANS, body: SANS, radius: '14px' } },
  { id: 'corporate', name: '企業商務', cat: '商務', deco: 'bar',
    vars: { bg: '#ffffff', fg: '#14213d', muted: '#5c677d', accent: '#f29e0c', accent2: '#14213d', surface: '#eef1f6', onAccent: '#14213d', head: SANS, body: SANS, radius: '8px' } },
  { id: 'midnight', name: '深夜藍', cat: '深色', deco: 'glow',
    vars: { bg: '#0f172a', fg: '#e2e8f0', muted: '#94a3b8', accent: '#38bdf8', accent2: '#1e3a5f', surface: '#1e293b', onAccent: '#0f172a', head: SANS, body: SANS, radius: '16px' } },
  { id: 'neon', name: '科技霓虹', cat: '深色', deco: 'grid',
    vars: { bg: '#0a0a14', fg: '#f0f0ff', muted: '#8a8ab0', accent: '#ff2bd6', accent2: '#00e5ff', surface: '#16162a', onAccent: '#0a0a14', head: SANS, body: SANS, radius: '4px' } },
  { id: 'morandi', name: '莫蘭迪', cat: '文青', deco: 'blob',
    vars: { bg: '#efe9e1', fg: '#4a4440', muted: '#8c8279', accent: '#a77f6b', accent2: '#d9cfc3', surface: '#e4dcd1', onAccent: '#fff', head: SERIF, body: SANS, radius: '20px' } },
  { id: 'forest', name: '自然綠', cat: '清新', deco: 'blob',
    vars: { bg: '#f3f7f0', fg: '#1f3a2b', muted: '#5f7a68', accent: '#2f7d4f', accent2: '#cfe6d6', surface: '#e3eee2', onAccent: '#fff', head: SANS, body: SANS, radius: '18px' } },
  { id: 'paper', name: '復古紙張', cat: '文青', deco: 'paper',
    vars: { bg: '#f5ecd7', fg: '#3b2f22', muted: '#7a6a55', accent: '#b5452c', accent2: '#e8d9b8', surface: '#ece0c4', onAccent: '#fff', head: SERIF, body: SERIF, radius: '2px' } },
  { id: 'pastel', name: '粉彩活潑', cat: '清新', deco: 'dots',
    vars: { bg: '#fff7fb', fg: '#3d2c4e', muted: '#8a7a99', accent: '#ff6f9f', accent2: '#8fd3ff', surface: '#ffe9f2', onAccent: '#fff', head: SANS, body: SANS, radius: '28px' } },
  { id: 'mono', name: '黑白雜誌', cat: '深色', deco: 'frame',
    vars: { bg: '#111111', fg: '#fafafa', muted: '#9a9a9a', accent: '#e63946', accent2: '#2a2a2a', surface: '#1c1c1c', onAccent: '#fff', head: SERIF, body: SANS, radius: '0px' } },
  { id: 'sunset', name: '夕陽漸層', cat: '漸層', deco: 'none',
    vars: { bg: 'linear-gradient(135deg,#ff8a65 0%,#ff5e7e 50%,#a16bff 100%)', fg: '#ffffff', muted: 'rgba(255,255,255,.82)', accent: '#ffe66d', accent2: 'rgba(255,255,255,.22)', surface: 'rgba(255,255,255,.16)', onAccent: '#5a1f3a', head: SANS, body: SANS, radius: '22px' } },
  { id: 'ocean', name: '海洋漸層', cat: '漸層', deco: 'glow',
    vars: { bg: 'linear-gradient(160deg,#0b3d91 0%,#1e88c8 60%,#4dd0e1 100%)', fg: '#ffffff', muted: 'rgba(255,255,255,.8)', accent: '#b2ff59', accent2: 'rgba(255,255,255,.2)', surface: 'rgba(255,255,255,.14)', onAccent: '#0b3d91', head: SANS, body: SANS, radius: '18px' } },
  { id: 'warm', name: '溫暖橘', cat: '清新', deco: 'line',
    vars: { bg: '#fffaf3', fg: '#3a2a1a', muted: '#8a705a', accent: '#e8650a', accent2: '#ffe3c7', surface: '#fdeedd', onAccent: '#fff', head: SANS, body: SANS, radius: '16px' } },
];

/* ============================================================
 * 版型（每一頁的排版結構）
 * fields：右側編輯面板要顯示的欄位
 * sample：預設示範內容
 * render(d)：輸出投影片 HTML
 * ============================================================ */
const LAYOUTS = {
  cover: {
    name: '封面', cat: '開場', icon: '★',
    fields: [F('kicker', '小標'), F('title', '主標題', '用 **文字** 標示強調色'), A('subtitle', '副標題'), F('meta', '講者 / 日期')],
    sample: { kicker: '2026 年度提案', title: '打造**更好**的未來', subtitle: '用一句話說明這份簡報的核心價值', meta: '王小明 · 2026.11.29' },
    render: d => `<div class="s-inner">
      ${d.kicker ? `<div class="cv-kicker">${fmt(d.kicker)}</div>` : ''}
      <h1 class="cv-title">${fmt(d.title)}</h1>
      ${d.subtitle ? `<p class="cv-sub">${fmt(d.subtitle)}</p>` : ''}
      ${d.meta ? `<div class="cv-meta">${fmt(d.meta)}</div>` : ''}</div>`,
  },
  agenda: {
    name: '大綱目錄', cat: '開場', icon: '☰',
    fields: [F('title', '標題'), L('items', '章節（每行一項）')],
    sample: { title: '今天的內容', items: '現況與挑戰\n我們的解法\n成果與數據\n下一步計畫' },
    render: d => `<div class="s-inner"><h2 class="s-title">${fmt(d.title)}</h2>
      <ol class="ag">${lines(d.items).map((l, i) => `<li><span>${String(i + 1).padStart(2, '0')}</span>${fmt(l)}</li>`).join('')}</ol></div>`,
  },
  section: {
    name: '章節分隔', cat: '開場', icon: '§',
    fields: [F('num', '章節編號'), F('title', '章節標題'), A('desc', '說明')],
    sample: { num: '01', title: '現況與挑戰', desc: '先了解我們正在面對的問題' },
    render: d => `<div class="s-inner"><div class="sc-num">${esc(d.num)}</div>
      <h2 class="sc-title">${fmt(d.title)}</h2>${d.desc ? `<p class="sc-desc">${fmt(d.desc)}</p>` : ''}</div>`,
  },
  bullets: {
    name: '標題＋條列', cat: '內容', icon: '•',
    fields: [F('title', '標題'), L('items', '條列（每行一點）', '用 **文字** 標示重點')],
    sample: { title: '我們觀察到的三個問題', items: '流程繁瑣，平均需要 **5 個步驟**\n資料分散在不同系統\n新人上手時間過長' },
    render: d => `<div class="s-inner"><h2 class="s-title">${fmt(d.title)}</h2>
      <ul class="bl">${lines(d.items).map(l => `<li>${fmt(l)}</li>`).join('')}</ul></div>`,
  },
  statement: {
    name: '金句大字', cat: '內容', icon: 'A',
    fields: [A('text', '一句話', '用 **文字** 標示強調'), F('note', '補充小字')],
    sample: { text: '好的簡報，\n只說**一件事**。', note: '— 把複雜的事情說簡單' },
    render: d => `<div class="s-inner"><p class="stm">${fmt(d.text)}</p>${d.note ? `<p class="stm-note">${fmt(d.note)}</p>` : ''}</div>`,
  },
  twocol: {
    name: '雙欄對照', cat: '內容', icon: '‖',
    fields: [F('title', '標題'), F('lh', '左欄標題'), A('lt', '左欄內容'), F('rh', '右欄標題'), A('rt', '右欄內容')],
    sample: { title: '過去 vs 現在', lh: '過去', lt: '人工整理報表\n每週耗時 6 小時', rh: '現在', rt: '自動產出報表\n**一鍵**完成' },
    render: d => `<div class="s-inner"><h2 class="s-title">${fmt(d.title)}</h2><div class="tc">
      <div><h3>${fmt(d.lh)}</h3><p>${fmt(d.lt)}</p></div>
      <div><h3>${fmt(d.rh)}</h3><p>${fmt(d.rt)}</p></div></div></div>`,
  },
  image: {
    name: '圖文半版', cat: '圖片', icon: '▣',
    fields: [F('title', '標題'), A('text', '內文'), IMG('img', '圖片'), S('pos', '圖片位置', ['左', '右'])],
    sample: { title: '我們的解法', text: '一個整合的平台，\n讓團隊在同一個地方完成所有工作。', img: '', pos: '左' },
    render: d => `<div class="s-inner it ${d.pos === '右' ? 'rev' : ''}">
      ${imgBox(d.img, 'it-img')}
      <div class="it-body"><h2 class="s-title">${fmt(d.title)}</h2><p class="it-text">${fmt(d.text)}</p></div></div>`,
  },
  fullimage: {
    name: '滿版圖片', cat: '圖片', icon: '▤',
    fields: [IMG('img', '背景圖片'), F('title', '標題'), F('caption', '說明文字')],
    sample: { img: '', title: '讓畫面說話', caption: '滿版圖片適合用來營造氣氛' },
    render: d => `${imgBox(d.img, 'fi-img')}<div class="fi-shade"></div>
      <div class="s-inner"><h2 class="fi-title">${fmt(d.title)}</h2>${d.caption ? `<p class="fi-cap">${fmt(d.caption)}</p>` : ''}</div>`,
  },
  stats: {
    name: '數據亮點', cat: '數據', icon: '#',
    fields: [F('title', '標題'), L('items', '數據（每行：數字|說明）')],
    sample: { title: '一年來的成果', items: '120%|營收成長\n3.2 萬|活躍用戶\n98%|客戶滿意度' },
    render: d => `<div class="s-inner"><h2 class="s-title">${fmt(d.title)}</h2>
      <div class="st">${lines(d.items).map(l => { const [n, t] = parts(l); return `<div><div class="st-num">${fmt(n)}</div><div class="st-lab">${fmt(t || '')}</div></div>`; }).join('')}</div></div>`,
  },
  chart: {
    name: '長條圖', cat: '數據', icon: '▥',
    fields: [F('title', '標題'), L('items', '資料（每行：名稱|數值）'), F('unit', '單位')],
    sample: { title: '各季營收（百萬）', items: 'Q1|42\nQ2|58\nQ3|71\nQ4|96', unit: 'M' },
    render: d => {
      const rows = lines(d.items).map(l => { const [n, v] = parts(l); return [n, parseFloat(v) || 0]; });
      const max = Math.max(1, ...rows.map(r => r[1]));
      return `<div class="s-inner"><h2 class="s-title">${fmt(d.title)}</h2><div class="ch">
        ${rows.map(([n, v]) => `<div class="ch-col"><div class="ch-val">${esc(v)}${esc(d.unit || '')}</div>
          <div class="ch-bar" style="height:${(v / max) * 100}%"></div><div class="ch-name">${esc(n)}</div></div>`).join('')}</div></div>`;
    },
  },
  timeline: {
    name: '時間軸', cat: '流程', icon: '⟶',
    fields: [F('title', '標題'), L('items', '事件（每行：時間|事件）')],
    sample: { title: '專案時程', items: '1 月|需求訪談\n3 月|原型測試\n6 月|正式上線\n9 月|全面推廣' },
    render: d => `<div class="s-inner"><h2 class="s-title">${fmt(d.title)}</h2>
      <div class="tl">${lines(d.items).map(l => { const [t, e] = parts(l); return `<div class="tl-it"><i></i><b>${fmt(t)}</b><p>${fmt(e || '')}</p></div>`; }).join('')}</div></div>`,
  },
  steps: {
    name: '步驟流程', cat: '流程', icon: '➜',
    fields: [F('title', '標題'), L('items', '步驟（每行：步驟名稱|說明）')],
    sample: { title: '三步驟開始使用', items: '註冊|30 秒建立帳號\n匯入|一鍵匯入既有資料\n上線|立即與團隊協作' },
    render: d => `<div class="s-inner"><h2 class="s-title">${fmt(d.title)}</h2>
      <div class="sp">${lines(d.items).map((l, i) => { const [t, e] = parts(l); return `<div class="sp-it"><div class="sp-n">${i + 1}</div><h3>${fmt(t)}</h3><p>${fmt(e || '')}</p></div>`; }).join('<div class="sp-arrow">→</div>')}</div></div>`,
  },
  cards: {
    name: '三欄卡片', cat: '內容', icon: '▦',
    fields: [F('title', '標題'), L('items', '卡片（每行：圖示|標題|說明）', '圖示可用 emoji')],
    sample: { title: '核心功能', items: '⚡|快速|三秒內完成載入\n🔒|安全|全程加密保護\n🤝|協作|多人即時編輯' },
    render: d => `<div class="s-inner"><h2 class="s-title">${fmt(d.title)}</h2>
      <div class="cd">${lines(d.items).map(l => { const [ic, t, e] = parts(l); return `<div class="cd-it"><div class="cd-ic">${esc(ic)}</div><h3>${fmt(t || '')}</h3><p>${fmt(e || '')}</p></div>`; }).join('')}</div></div>`,
  },
  compare: {
    name: '比較表格', cat: '數據', icon: '⊞',
    fields: [F('title', '標題'), F('la', 'A 欄名稱'), F('lb', 'B 欄名稱'), L('rows', '列（每行：項目|A|B）')],
    sample: { title: '方案比較', la: '傳統做法', lb: '新方案', rows: '建置時間|3 個月|**2 週**\n維護成本|高|低\n擴充性|有限|彈性' },
    render: d => `<div class="s-inner"><h2 class="s-title">${fmt(d.title)}</h2><table class="cp">
      <thead><tr><th></th><th>${fmt(d.la)}</th><th class="hi">${fmt(d.lb)}</th></tr></thead>
      <tbody>${lines(d.rows).map(l => { const [a, b, c] = parts(l); return `<tr><td>${fmt(a)}</td><td>${fmt(b || '')}</td><td class="hi">${fmt(c || '')}</td></tr>`; }).join('')}</tbody></table></div>`,
  },
  quote: {
    name: '引言', cat: '內容', icon: '“',
    fields: [A('quote', '引言內容'), F('author', '出處 / 人名')],
    sample: { quote: '簡單是終極的複雜。', author: '李奧納多．達文西' },
    render: d => `<div class="s-inner"><div class="qt-mark">“</div><blockquote class="qt">${fmt(d.quote)}</blockquote>
      ${d.author ? `<div class="qt-au">— ${fmt(d.author)}</div>` : ''}</div>`,
  },
  team: {
    name: '團隊介紹', cat: '內容', icon: '☺',
    fields: [F('title', '標題'), L('items', '成員（每行：姓名|職稱）')],
    sample: { title: '我們的團隊', items: '陳大文|產品經理\n林小美|設計師\n張志明|工程師\n李雅婷|行銷' },
    render: d => `<div class="s-inner"><h2 class="s-title">${fmt(d.title)}</h2>
      <div class="tm">${lines(d.items).map(l => { const [n, r] = parts(l); return `<div class="tm-it"><div class="tm-av">${esc((n || '?').slice(0, 1))}</div><h3>${fmt(n)}</h3><p>${fmt(r || '')}</p></div>`; }).join('')}</div></div>`,
  },
  ending: {
    name: '結尾致謝', cat: '結尾', icon: '♥',
    fields: [F('title', '標題'), A('subtitle', '副標'), F('contact', '聯絡方式')],
    sample: { title: '謝謝聆聽', subtitle: '歡迎提問與交流', contact: 'hello@example.com' },
    render: d => `<div class="s-inner"><h1 class="ed-title">${fmt(d.title)}</h1>
      ${d.subtitle ? `<p class="ed-sub">${fmt(d.subtitle)}</p>` : ''}${d.contact ? `<div class="ed-ct">${fmt(d.contact)}</div>` : ''}</div>`,
  },
};

function imgBox(url, cls) {
  if (url) return `<div class="${cls}" style="background-image:url(&quot;${esc(url)}&quot;)"></div>`;
  return `<div class="${cls} img-ph"><span>🖼 圖片</span></div>`;
}

/* ============================================================
 * 簡報套組（一整份範本：主題＋多頁版型＋內容）
 * slides: [版型id, 覆寫內容]
 * ============================================================ */
const DECKS = [
  { id: 'pitch', name: '產品提案', desc: '向客戶或主管提出新方案', theme: 'corporate', slides: [
    ['cover', { kicker: 'PRODUCT PITCH', title: '讓工作**更簡單**的平台', subtitle: '整合流程、資料與團隊協作', meta: '產品部 · 2026' }],
    ['agenda'], ['bullets'], ['image'], ['stats'], ['compare'], ['timeline'], ['ending'] ] },
  { id: 'course', name: '課程教學', desc: '課堂、工作坊、教育訓練', theme: 'pastel', slides: [
    ['cover', { kicker: '第 3 堂課', title: '認識**色彩**的力量', subtitle: '從生活中學會配色', meta: '講師：林老師' }],
    ['agenda', { title: '本堂課大綱', items: '色彩的基本概念\n冷色與暖色\n實作練習\n分享與回饋' }],
    ['section', { num: '01', title: '色彩的基本概念', desc: '色相、明度、彩度' }],
    ['cards', { title: '色彩三要素', items: '🎨|色相|顏色的種類\n☀️|明度|顏色的明暗\n💧|彩度|顏色的鮮豔程度' }],
    ['steps', { title: '練習步驟', items: '觀察|找一張喜歡的照片\n挑色|選出三個主色\n分享|說說你的感受' }],
    ['quote', { quote: '色彩是一種能直接影響靈魂的力量。', author: '康丁斯基' }],
    ['ending', { title: '下課囉！', subtitle: '回家作業：拍一張你覺得配色最美的照片', contact: '' }] ] },
  { id: 'report', name: '年度報告', desc: '成果回顧與數據呈現', theme: 'midnight', slides: [
    ['cover', { kicker: 'ANNUAL REPORT', title: '2026 年度成果報告', subtitle: '回顧、成長與展望', meta: '營運團隊' }],
    ['stats'], ['chart'], ['timeline', { title: '年度里程碑', items: 'Q1|新產品上線\nQ2|用戶破萬\nQ3|拓展海外\nQ4|獲利轉正' }],
    ['twocol', { title: '亮點與挑戰', lh: '亮點', lt: '營收成長 120%\n客戶續約率 92%', rh: '挑戰', rt: '人力吃緊\n競爭加劇' }],
    ['cards', { title: '明年三大目標', items: '🚀|成長|營收再翻倍\n🌏|擴張|進入 3 個新市場\n💡|創新|推出 AI 功能' }],
    ['ending', { title: '感謝大家的努力', subtitle: '一起迎接 2027', contact: '' }] ] },
  { id: 'portfolio', name: '個人作品集', desc: '求職、自我介紹', theme: 'mono', slides: [
    ['cover', { kicker: 'PORTFOLIO', title: '你好，我是**小明**', subtitle: '視覺設計師 · 專注品牌與介面', meta: '2026' }],
    ['statement', { text: '我相信設計\n應該**解決問題**。', note: '' }],
    ['image', { title: '專案一：品牌重塑', text: '為在地咖啡品牌重新設計識別系統，\n上線後來客數提升 35%。', pos: '右' }],
    ['fullimage', { title: '專案二：App 介面', caption: '從使用者訪談到上線的完整流程' }],
    ['cards', { title: '我的專長', items: '✏️|品牌設計|Logo、識別系統\n📱|介面設計|App、網站\n🎬|動態設計|動畫、影片' }],
    ['ending', { title: '期待與你合作', subtitle: '', contact: 'xiaoming@example.com' }] ] },
  { id: 'talk', name: '演講分享', desc: '研討會、讀書會、社群分享', theme: 'paper', slides: [
    ['cover', { kicker: '讀書會分享', title: '原子習慣', subtitle: '微小改變帶來巨大成就', meta: '分享人：阿哲' }],
    ['statement', { text: '每天進步 **1%**，\n一年後強大 37 倍。', note: '— 本書核心概念' }],
    ['steps', { title: '建立習慣的四法則', items: '提示|讓它顯而易見\n渴望|讓它有吸引力\n回應|讓它簡便易行' }],
    ['quote', { quote: '你不會提升到目標的高度，而是會跌落到系統的水準。', author: '詹姆斯．克利爾' }],
    ['bullets', { title: '我的實踐心得', items: '從**兩分鐘**的小行動開始\n把新習慣接在舊習慣之後\n用月曆記錄，不中斷' }],
    ['ending', { title: '謝謝大家', subtitle: '一起來討論吧', contact: '' }] ] },
  { id: 'blank', name: '空白簡報', desc: '從一張封面開始', theme: 'minimal', slides: [
    ['cover', { kicker: '', title: '簡報標題', subtitle: '副標題', meta: '' }] ] },
];
