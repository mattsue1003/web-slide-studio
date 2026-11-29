/* ============================================================
 * 簡報工坊 — 素材資料庫
 * 這個檔案就是「資料庫」：版型 LAYOUTS、套組 DECKS（50 種風格在 styles.js、參考網站在 refs.js）。
 * 想新增樣式，照著現有格式加一筆即可，不需要改 app.js。
 * ============================================================ */

/* ---------- 小工具 ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// **重點** → 強調色；*斜體* → 細斜體；換行 → <br>
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<mark>$1</mark>').replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/\n/g, '<br>');
const lines = s => String(s ?? '').split('\n').map(x => x.trim()).filter(Boolean);
const parts = s => s.split('|').map(x => x.trim());

const F = (k, label, hint) => ({ k, label, type: 'text', hint });
const A = (k, label, hint) => ({ k, label, type: 'area', hint });
const L = (k, label, hint) => ({ k, label, type: 'lines', hint });
const S = (k, label, options) => ({ k, label, type: 'select', options });
const IMG = (k, label) => ({ k, label, type: 'image', hint: '貼上圖片網址，或按「上傳」選本機圖片' });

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


/* QR Code：用 qrcode-generator 產生 SVG（匯出後不需外部程式） */
function qrSVG(text) {
  if (!text) return '<div class="qr-ph">輸入網址<br>產生 QR Code</div>';
  if (!window.qrcode) return '<div class="qr-ph">QR 元件載入中…</div>';
  try {
    if (qrcode.stringToBytesFuncs && qrcode.stringToBytesFuncs['UTF-8']) qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];
    const q = qrcode(0, 'M'); q.addData(text); q.make();
    const n = q.getModuleCount(); let p = '';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) p += `M${c} ${r}h1v1h-1z`;
    return `<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges"><path d="${p}" fill="#111"/></svg>`;
  } catch { return '<div class="qr-ph">網址太長</div>'; }
}

/* ============================================================
 * 進階版型（參考你的作品與設計網站）
 * ============================================================ */
Object.assign(LAYOUTS, {
  kpi: {
    name: '封面＋數據條', cat: '開場', icon: '▭',
    fields: [F('meta', '講者 / 單位'), F('title', '主標題'), F('subtitle', '副標題'), L('items', '數據格（每行：標籤|數值|註解）')],
    sample: { meta: '講師 王小明 · 社區健康講座', title: '心肌梗塞，離我們多遠？', subtitle: '用實證醫學看懂成因、預防與急救', items: '國人死因排名|No. 2|心臟疾病\n可改變的危險因子|9 個|解釋約九成風險\n每週運動|150 分|中等強度\n打通血管黃金時間|90 分|越快越好' },
    render: d => `<div class="s-inner"><div class="kp-meta">${fmt(d.meta)}</div>
      <div class="kp-main"><h1 class="kp-title">${fmt(d.title)}</h1>${d.subtitle ? `<p class="kp-sub">${fmt(d.subtitle)}</p>` : ''}</div>
      <div class="kp-row">${lines(d.items).map(l => { const [a, b, c] = parts(l); return `<div class="kp-box"><span>${fmt(a)}</span><b>${fmt(b || '')}</b><small>${fmt(c || '')}</small></div>`; }).join('')}</div></div>`,
  },
  versus: {
    name: '聯名封面 A×B', cat: '開場', icon: '✕',
    fields: [F('kicker', '上方標籤'), F('a', '左側名稱'), F('b', '右側名稱'), F('sub', '標語'), F('meta', '下方小字')],
    sample: { kicker: '長照積分課 · 115 / 11 / 22', a: '愛迪樂', b: '喜樂園', sub: '有事做，才有好日子 **動得了，才走得遠**', meta: '點一下開始' },
    render: d => `<div class="s-inner">${d.kicker ? `<div class="vs-kick">${fmt(d.kicker)}</div>` : ''}
      <div class="vs"><span class="vs-a">${fmt(d.a)}</span><i class="vs-x">×</i><span class="vs-b">${fmt(d.b)}</span></div>
      <div class="vs-line"></div>${d.sub ? `<p class="vs-sub">${fmt(d.sub)}</p>` : ''}${d.meta ? `<div class="vs-meta">${fmt(d.meta)}</div>` : ''}</div>`,
  },
  hero: {
    name: '標語＋人物照', cat: '圖片', icon: '◩',
    fields: [F('kicker', '小標'), A('text', '大標語', '**黃字強調**、*細斜體*，換行分段'), IMG('img', '人物 / 主視覺照片'), F('caption', '照片說明'), L('info', '底部資訊（每行：標籤|內容）')],
    sample: { kicker: '長照積分課 115/11/22', text: '有事做，\n*才有* **好日子**\n動得了，\n*才走得* **遠**', img: '', caption: '掃描帶走線上簡報', info: '課程一|日常活動安排\n課程二|肌力訓練\n地點|社區活動中心\n講師|王小明 職能治療師' },
    render: d => `<div class="s-inner"><div class="hp-main"><div class="hp-text">${d.kicker ? `<div class="cv-kicker">${fmt(d.kicker)}</div>` : ''}<h1 class="hp-title">${fmt(d.text)}</h1></div>
      <div class="hp-side">${imgBox(d.img, 'hp-img')}${d.caption ? `<p class="hp-cap">${fmt(d.caption)}</p>` : ''}</div></div>
      ${lines(d.info).length ? `<div class="hp-info">${lines(d.info).map(l => { const [a, b] = parts(l); return `<div><span>${fmt(a)}</span><b>${fmt(b || '')}</b></div>`; }).join('')}</div>` : ''}</div>`,
  },
  typing: {
    name: '打字機敘事', cat: '內容', icon: '⌨',
    fields: [A('text', '文字（放映時會逐字打出）', '適合開場說故事')],
    sample: { text: '在失智據點裡，每週都有一堂認知促進活動。\n著色、拼圖、學習單，長輩安靜地完成，然後下課。\n\n**這樣就夠了嗎？**' },
    render: d => `<div class="s-inner"><p class="ty" data-type>${fmt(d.text)}</p></div>`,
  },
  news: {
    name: '日期新聞列', cat: '內容', icon: '≡',
    fields: [F('title', '標題'), L('items', '列（每行：日期|內容）'), F('note', '結語 NOTE')],
    sample: { title: '它常常來得很突然', items: '2026 年 9 月|藝人在球場觀賽時胸悶、背痛，送醫診斷為急性心肌梗塞。\n2016 年 10 月|歌手在舞台上演唱時倒下，送醫不治。', note: '新聞會過去，風險一直都在。' },
    render: d => `<div class="s-inner"><h2 class="s-title">${fmt(d.title)}</h2><div class="nw">${lines(d.items).map(l => { const [a, b] = parts(l); return `<div class="nw-row"><time>${fmt(a)}</time><p>${fmt(b || '')}</p></div>`; }).join('')}</div>
      ${d.note ? `<div class="nw-note"><b>NOTE</b>${fmt(d.note)}</div>` : ''}</div>`,
  },
  process: {
    name: '三段流程卡', cat: '流程', icon: '⇉',
    fields: [F('kicker', '小標'), F('title', '標題'), L('items', '階段（每行：標題|說明）', '最後一張會自動強調'), F('foot', '底部說明')],
    sample: { kicker: '開場 · 今天怎麼上', title: '每一站都是：先猜 → 學 → 檢核', items: '先猜猜看|進站前先回答 2–3 題，猜錯沒關係。\n上內容|法規、技術、流程，中途有小檢核。\n闖關測驗|答對 6 成蓋一個印章，集滿完成學習。', foot: '右上角的「學習護照」會記錄你的分數。' },
    render: d => `<div class="s-inner">${d.kicker ? `<div class="pc-kick">${fmt(d.kicker)}</div>` : ''}<h2 class="s-title">${fmt(d.title)}</h2>
      <div class="pc">${lines(d.items).map((l, i) => { const [a, b] = parts(l); return `<div class="pc-it"><div class="pc-n">${i + 1}</div><h3>${fmt(a)}</h3><p>${fmt(b || '')}</p></div>`; }).join('<div class="pc-ar">→</div>')}</div>
      ${d.foot ? `<div class="pc-foot">${fmt(d.foot)}</div>` : ''}</div>`,
  },
  bignum: {
    name: '巨大數字', cat: '數據', icon: '9',
    fields: [F('num', '數字'), F('unit', '單位'), F('title', '標題'), A('text', '說明'), F('source', '資料來源')],
    sample: { num: '90', unit: '分鐘', title: '打通血管的黃金時間', text: '從進急診到血管打通，越快越好。\n每延誤 30 分鐘，死亡風險就上升。', source: '資料來源：心臟學會治療指引' },
    render: d => `<div class="s-inner"><div class="bn-num">${fmt(d.num)}${d.unit ? `<small>${fmt(d.unit)}</small>` : ''}</div>
      <div class="bn-body"><h2>${fmt(d.title)}</h2><p>${fmt(d.text)}</p>${d.source ? `<cite>${fmt(d.source)}</cite>` : ''}</div></div>`,
  },
  dodont: {
    name: '對與錯', cat: '內容', icon: '✓',
    fields: [F('title', '標題'), F('la', '正確欄標題'), L('lt', '正確做法（每行一項）'), F('lb', '錯誤欄標題'), L('rt', '錯誤做法（每行一項）')],
    sample: { title: '胸痛時該怎麼做？', la: '這樣做', lt: '立刻撥打 119\n停止活動、坐下休息\n記下發作時間', lb: '不要這樣', rt: '自己開車去醫院\n忍一忍等它過去\n亂吃別人的藥' },
    render: d => `<div class="s-inner"><h2 class="s-title">${fmt(d.title)}</h2><div class="dd">
      <div class="dd-ok"><h3>✓ ${fmt(d.la)}</h3><ul>${lines(d.lt).map(l => `<li>${fmt(l)}</li>`).join('')}</ul></div>
      <div class="dd-no"><h3>✕ ${fmt(d.lb)}</h3><ul>${lines(d.rt).map(l => `<li>${fmt(l)}</li>`).join('')}</ul></div></div></div>`,
  },
  quiz: {
    name: '互動問答', cat: '內容', icon: '?',
    fields: [F('kicker', '題號'), A('q', '題目'), L('options', '選項（每行一個）'), F('ans', '正確答案（A / B / C / D）'), A('exp', '解說')],
    sample: { kicker: '第 1 題', q: '心肌梗塞最典型的症狀是？', options: '頭暈想吐\n胸悶、冒冷汗\n手腳發麻\n喉嚨痛', ans: 'B', exp: '胸口壓迫感、冒冷汗是典型警訊，請立即撥打 119。' },
    render: d => {
      const ans = String(d.ans || '').trim().toUpperCase();
      return `<div class="s-inner"><div class="qz">${d.kicker ? `<div class="qz-k">${fmt(d.kicker)}</div>` : ''}<h2 class="qz-q">${fmt(d.q)}</h2>
        <div class="qz-ops">${lines(d.options).map((o, i) => { const L = 'ABCDEF'[i]; return `<div class="qz-op ${L === ans ? 'ans' : ''}"><b>${L}</b><span>${fmt(o)}</span></div>`; }).join('')}</div>
        ${d.exp ? `<p class="qz-exp">💡 ${fmt(d.exp)}</p>` : ''}</div></div>`;
    },
  },
  checklist: {
    name: '檢核清單', cat: '內容', icon: '☑',
    fields: [F('title', '標題'), L('items', '項目（每行一項）')],
    sample: { title: '回家自我檢核', items: '每週運動 150 分鐘\n血壓控制在目標內\n戒菸、少喝酒\n飲食少油少鹽\n定期健康檢查\n認識胸痛警訊' },
    render: d => `<div class="s-inner"><h2 class="s-title">${fmt(d.title)}</h2><ul class="ck">${lines(d.items).map(l => `<li>${fmt(l)}</li>`).join('')}</ul></div>`,
  },
  gallery: {
    name: '三圖畫廊', cat: '圖片', icon: '▥',
    fields: [F('title', '標題'), IMG('img1', '圖片 1'), F('cap1', '說明 1'), IMG('img2', '圖片 2'), F('cap2', '說明 2'), IMG('img3', '圖片 3'), F('cap3', '說明 3')],
    sample: { title: '活動花絮', img1: '', cap1: '暖身操', img2: '', cap2: '手作時間', img3: '', cap3: '成果分享' },
    render: d => `<div class="s-inner"><h2 class="s-title">${fmt(d.title)}</h2><div class="gl">
      ${[1, 2, 3].map(i => `<figure>${imgBox(d['img' + i], 'gl-img')}${d['cap' + i] ? `<figcaption>${fmt(d['cap' + i])}</figcaption>` : ''}</figure>`).join('')}</div></div>`,
  },
  qr: {
    name: 'QR 資訊卡', cat: '結尾', icon: '⌗',
    fields: [F('title', '標題'), A('text', '說明'), F('url', '網址（自動產生 QR Code）'), F('label', 'QR 下方文字')],
    sample: { title: '掃描帶走整份簡報', text: '影片、講義與參考資料\n都整理在線上簡報裡。', url: 'https://example.com', label: '線上簡報' },
    render: d => `<div class="s-inner"><div class="qr-body"><h2 class="s-title">${fmt(d.title)}</h2><p class="qr-text">${fmt(d.text)}</p>${d.url ? `<div class="qr-url">${esc(d.url)}</div>` : ''}</div>
      <div class="qr-card">${qrSVG(d.url)}${d.label ? `<span>${fmt(d.label)}</span>` : ''}</div></div>`,
  },
});

/* ============================================================
 * 簡報套組（一整份範本：風格＋多頁版型＋內容）
 * slides: [版型id, 覆寫內容]
 * ============================================================ */
const DECKS = [
  { id: 'health', name: '實證衛教講座', desc: '報紙式黑白、心電圖線，適合社區健康講座', theme: 'ecg', slides: [
    ['kpi'], ['news'], ['bignum'], ['dodont'], ['quiz'], ['checklist'], ['qr'], ['ending', { title: '謝謝聆聽', subtitle: '把健康帶回家', contact: '' }] ] },
  { id: 'island', name: '闖關式課程', desc: '遊戲化學習：先猜 → 學 → 檢核', theme: 'island', slides: [
    ['cover', { kicker: '照顧服務訓練課程 · 3 小時', title: '職業安全**與衛生**', subtitle: '照顧服務人員的自我保護與勞動權益', meta: '講師：王小明 職能治療師' }],
    ['process'], ['quiz', { kicker: '先猜猜看', q: '移位長輩時，最重要的是？', options: '動作越快越好\n先評估、再溝通\n一個人硬撐\n憑感覺', ans: 'B', exp: '先評估長輩能力並說明步驟，能降低雙方受傷風險。' }],
    ['cards', { title: '四大危害', items: '🦴|人因危害|搬抬、移位\n🦠|生物危害|感染、針扎\n🔥|化學危害|清潔劑、藥品\n😰|心理危害|壓力、暴力' }],
    ['checklist', { title: '上工前檢核', items: '確認長輩狀況\n調整床高\n準備輔具\n清出動線' }],
    ['ending', { title: '恭喜過關！', subtitle: '集滿四個印章，完成今天的學習', contact: '' }] ] },
  { id: 'longcare', name: '長照活動課', desc: '放射舞台＋大字，熱鬧有活力', theme: 'burst', slides: [
    ['versus'], ['hero'], ['process', { kicker: '今日流程', title: '三個階段，動起來', items: '暖身|伸展關節，喚醒身體\n活動|分組遊戲與肌力訓練\n分享|說說今天的收穫', foot: '' }],
    ['cards', { title: '活動設計三原則', items: '🎯|有目標|每個活動都有功能目的\n😊|有樂趣|讓長輩願意參與\n🤝|有互動|促進人際連結' }],
    ['quiz', { kicker: '小測驗', q: '每週建議中等強度運動多久？', options: '30 分鐘\n60 分鐘\n150 分鐘\n300 分鐘', ans: 'C', exp: '世界衛生組織建議每週至少 150 分鐘中等強度身體活動。' }],
    ['ending', { title: '謝謝大家', subtitle: '動得了，才走得遠', contact: '' }] ] },
  { id: 'story', name: '打字機故事', desc: '用逐字出現的文字開場，引人入勝', theme: 'typewriter', slides: [
    ['typing'], ['typing', { text: '後來我們試著換一種方式：\n讓 **AI** 成為媒介，\n讓長輩成為主角。' }],
    ['statement', { text: '從「被照顧」\n到「**一起創造**」', note: '' }],
    ['bignum', { num: '12', unit: '週', title: '我們的實驗', text: '每週一次，與長輩共同完成 AI 創作。', source: '' }],
    ['quote', { quote: '原來我還可以學新東西。', author: '據點長輩' }], ['ending', { title: '謝謝', subtitle: '', contact: '' }] ] },
  { id: 'data', name: '資料新聞', desc: 'The Pudding 風格的數據故事', theme: 'pudding', slides: [
    ['cover', { kicker: 'DATA STORY', title: '我們**每天**都在滑什麼？', subtitle: '用數據看一天的手機時間', meta: '資料敘事 · 2026' }],
    ['bignum', { num: '4.5', unit: '小時', title: '平均每日螢幕時間', text: '相當於醒著的時間有四分之一都在手機上。', source: '示意數據' }],
    ['chart', { title: '各類 App 使用時間（分鐘）', items: '社群|95\n影音|80\n訊息|45\n遊戲|30\n新聞|15', unit: '' }],
    ['compare', { title: '平日 vs 假日', la: '平日', lb: '假日', rows: '螢幕時間|3.8 小時|**5.6 小時**\n解鎖次數|96 次|120 次\n最常用|訊息|影音' }],
    ['news', { title: '大家怎麼說', items: '上班族|通勤時一定要滑，不然很無聊。\n大學生|睡前一滑就一小時。', note: '數據背後，是每個人的生活。' }],
    ['ending', { title: '放下手機', subtitle: '抬頭看看身邊的人', contact: '' }] ] },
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
  { id: 'report', name: '年度報告', desc: '成果回顧與數據呈現', theme: 'aurora', slides: [
    ['cover', { kicker: 'ANNUAL REPORT', title: '2026 年度成果報告', subtitle: '回顧、成長與展望', meta: '營運團隊' }],
    ['stats'], ['chart'], ['timeline', { title: '年度里程碑', items: 'Q1|新產品上線\nQ2|用戶破萬\nQ3|拓展海外\nQ4|獲利轉正' }],
    ['twocol', { title: '亮點與挑戰', lh: '亮點', lt: '營收成長 120%\n客戶續約率 92%', rh: '挑戰', rt: '人力吃緊\n競爭加劇' }],
    ['cards', { title: '明年三大目標', items: '🚀|成長|營收再翻倍\n🌏|擴張|進入 3 個新市場\n💡|創新|推出 AI 功能' }],
    ['ending', { title: '感謝大家的努力', subtitle: '一起迎接 2027', contact: '' }] ] },
  { id: 'portfolio', name: '個人作品集', desc: '求職、自我介紹', theme: 'humaan', slides: [
    ['cover', { kicker: 'PORTFOLIO', title: '你好，我是**小明**', subtitle: '視覺設計師 · 專注品牌與介面', meta: '2026' }],
    ['statement', { text: '我相信設計\n應該**解決問題**。', note: '' }],
    ['image', { title: '專案一：品牌重塑', text: '為在地咖啡品牌重新設計識別系統，\n上線後來客數提升 35%。', pos: '右' }],
    ['gallery', { title: '近期作品' }],
    ['cards', { title: '我的專長', items: '✏️|品牌設計|Logo、識別系統\n📱|介面設計|App、網站\n🎬|動態設計|動畫、影片' }],
    ['ending', { title: '期待與你合作', subtitle: '', contact: 'xiaoming@example.com' }] ] },
  { id: 'talk', name: '讀書會分享', desc: '研討會、讀書會、社群分享', theme: 'notebook', slides: [
    ['cover', { kicker: '讀書會分享', title: '原子習慣', subtitle: '微小改變帶來巨大成就', meta: '分享人：阿哲' }],
    ['statement', { text: '每天進步 **1%**，\n一年後強大 37 倍。', note: '— 本書核心概念' }],
    ['steps', { title: '建立習慣的四法則', items: '提示|讓它顯而易見\n渴望|讓它有吸引力\n回應|讓它簡便易行' }],
    ['quote', { quote: '你不會提升到目標的高度，而是會跌落到系統的水準。', author: '詹姆斯．克利爾' }],
    ['checklist', { title: '我的實踐清單', items: '從兩分鐘的小行動開始\n把新習慣接在舊習慣之後\n用月曆記錄，不中斷\n找一個夥伴互相提醒' }],
    ['ending', { title: '謝謝大家', subtitle: '一起來討論吧', contact: '' }] ] },
  { id: 'blank', name: '空白簡報', desc: '從一張封面開始', theme: 'minimal', slides: [
    ['cover', { kicker: '', title: '簡報標題', subtitle: '副標題', meta: '' }] ] },
];
