/* 簡報工坊 — 編輯器 */
(() => {
  const $ = s => document.querySelector(s);
  const STORE = 'slide-studio-v1';
  const THEME_MAP = Object.fromEntries(THEMES.map(t => [t.id, t]));
  const TRANSITIONS = { rise: '逐項浮現', fade: '淡入', slide: '滑入', zoom: '縮放', none: '無' };

  // 把投影片樣式注入編輯器頁面
  document.head.insertAdjacentHTML('beforeend', `<style>${SLIDE_CSS}${THEMES.map(styleCSS).join('\n')}${PLAYER_CSS}</style>`);

  const uid = () => Math.random().toString(36).slice(2, 9);
  const makeSlide = (layout, data) => ({ id: uid(), layout, data: { ...LAYOUTS[layout].sample, ...(data || {}) } });
  const deckFrom = dk => ({ title: dk.name, theme: dk.theme, transition: dk.transition || 'rise', slides: dk.slides.map(([l, d]) => makeSlide(l, d)) });

  let state = load() || deckFrom(DECKS[0]);
  let cur = 0, inspTab = 'content', libTab = 'decks', libFilter = '全部';

  /* ---------- 儲存 ---------- */
  function load() {
    try { const s = JSON.parse(localStorage.getItem(STORE)); return s && Array.isArray(s.slides) && s.slides.length ? s : null; } catch { return null; }
  }
  let saveTimer;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try { localStorage.setItem(STORE, JSON.stringify(state)); }
      catch { toast('⚠ 瀏覽器空間不足（圖片可能太大），請用「存檔 JSON」保存'); }
    }, 300);
  }

  /* ---------- 渲染投影片 ---------- */
  const themeVars = t => Object.entries(t.vars).map(([k, v]) => `--${k}:${v}`).join(';');
  function slideHTML(s, themeId) {
    const t = THEME_MAP[themeId] || THEMES[0];
    const L = LAYOUTS[s.layout] || LAYOUTS.bullets;
    return `<div class="slide l-${s.layout} deco-${t.deco} sty-${t.id}" style="${themeVars(t)}">${L.render(s.data)}</div>`;
  }
  const thumb = (s, themeId, w) =>
    `<div class="thumb" style="width:${w}px;height:${w * 9 / 16}px"><div class="scaler" style="transform:scale(${w / 1280})">${slideHTML(s, themeId)}</div></div>`;

  /* ---------- 左側列表 ---------- */
  function renderList() {
    $('#slideList').innerHTML = state.slides.map((s, i) =>
      `<div class="sl-item ${i === cur ? 'on' : ''}" data-i="${i}" draggable="true" title="${esc(LAYOUTS[s.layout].name)}">
        <div class="sl-num">${i + 1}</div>${thumb(s, state.theme, 180)}</div>`).join('');
    $('#slideList .on')?.scrollIntoView({ block: 'nearest' });
  }
  function refreshThumb(i) {
    const el = $(`#slideList [data-i="${i}"] .thumb`);
    if (el) el.outerHTML = thumb(state.slides[i], state.theme, 180);
  }

  /* ---------- 中央舞台 ---------- */
  function renderStage() {
    $('#stageScaler').innerHTML = slideHTML(state.slides[cur], state.theme);
    $('#pageInfo').textContent = `${cur + 1} / ${state.slides.length}`;
    fitStage();
  }
  function fitStage() {
    const st = $('#stage'), k = Math.min(st.clientWidth / 1280, st.clientHeight / 720);
    $('#stageScaler').style.transform = `translate(-50%,-50%) scale(${k})`;
  }
  new ResizeObserver(fitStage).observe($('#stage'));

  /* ---------- 右側檢視器 ---------- */
  function fieldHTML(f, v) {
    v = v ?? '';
    let input;
    if (f.type === 'text') input = `<input data-k="${f.k}" value="${esc(v)}">`;
    else if (f.type === 'select') input = `<select data-k="${f.k}">${f.options.map(o => `<option ${o === v ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
    else if (f.type === 'image') input = `<div class="img-row"><input data-k="${f.k}" value="${v.startsWith('data:') ? '（已上傳本機圖片）' : esc(v)}" placeholder="https://..."><label class="btn sm">上傳<input type="file" accept="image/*" data-img="${f.k}" hidden></label>${v ? `<button class="btn sm" data-clear="${f.k}">清除</button>` : ''}</div>`;
    else input = `<textarea data-k="${f.k}" rows="${f.type === 'lines' ? 6 : 3}">${esc(v)}</textarea>`;
    return `<div class="field"><label>${esc(f.label)}</label>${input}${f.hint ? `<small>${esc(f.hint)}</small>` : ''}</div>`;
  }

  function renderInsp() {
    document.querySelectorAll('#inspTabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === inspTab));
    const s = state.slides[cur], L = LAYOUTS[s.layout], box = $('#insp');
    if (inspTab === 'content') {
      box.innerHTML = `<h4>版型：${esc(L.name)}</h4>${L.fields.map(f => fieldHTML(f, s.data[f.k])).join('')}
        <div class="tip">💡 用 <b>**文字**</b> 讓字變成強調色；條列欄位每行一項，用 <b>|</b> 分隔不同欄位。</div>`;
    } else if (inspTab === 'layout') {
      box.innerHTML = `<h4>換成其他版型（內容會盡量保留）</h4><div class="pick-grid">${Object.entries(LAYOUTS).map(([id, l]) =>
        `<button class="pick ${id === s.layout ? 'on' : ''}" data-layout="${id}">${thumb({ layout: id, data: l.sample }, state.theme, 130)}<div class="cap">${l.icon} ${esc(l.name)}</div></button>`).join('')}</div>`;
    } else {
      box.innerHTML = `<div class="field"><label>換頁效果</label><select id="transSel">${Object.entries(TRANSITIONS).map(([k, n]) =>
        `<option value="${k}" ${k === state.transition ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
        ${STYLE_CATS.map(c => `<h4>${esc(c)}</h4><div class="pick-grid">${THEMES.filter(t => t.cat === c).map(t =>
        `<button class="pick ${t.id === state.theme ? 'on' : ''}" data-theme="${t.id}" title="${esc(t.ref)}">${thumb(s, t.id, 130)}<div class="cap">${esc(t.name)}</div></button>`).join('')}</div>`).join('')}`;
    }
  }

  function renderAll() {
    $('#deckTitle').value = state.title || '';
    cur = Math.max(0, Math.min(cur, state.slides.length - 1));
    renderList(); renderStage(); renderInsp(); save();
  }
  function select(i) {
    if (i < 0 || i >= state.slides.length) return;
    cur = i; renderList(); renderStage(); renderInsp();
  }
  function changed() { renderStage(); refreshThumb(cur); save(); }

  /* 檢視器事件 */
  $('#insp').addEventListener('input', e => {
    const k = e.target.dataset.k; if (!k) return;
    if (e.target.value === '（已上傳本機圖片）') return;
    state.slides[cur].data[k] = e.target.value; changed();
  });
  $('#insp').addEventListener('change', e => {
    if (e.target.id === 'transSel') { state.transition = e.target.value; save(); return; }
    const k = e.target.dataset.img; if (!k || !e.target.files[0]) return;
    const file = e.target.files[0];
    if (file.size > 3 * 1024 * 1024) toast('圖片超過 3MB，建議先壓縮，避免檔案過大');
    const r = new FileReader();
    r.onload = () => { state.slides[cur].data[k] = r.result; changed(); renderInsp(); };
    r.readAsDataURL(file);
  });
  $('#insp').addEventListener('click', e => {
    const c = e.target.closest('[data-clear]');
    if (c) { state.slides[cur].data[c.dataset.clear] = ''; changed(); renderInsp(); return; }
    const lay = e.target.closest('[data-layout]');
    if (lay) { switchLayout(lay.dataset.layout); return; }
    const th = e.target.closest('[data-theme]');
    if (th) { state.theme = th.dataset.theme; renderAll(); }
  });
  $('#inspTabs').addEventListener('click', e => { const t = e.target.dataset.tab; if (t) { inspTab = t; renderInsp(); } });

  function switchLayout(id) {
    const s = state.slides[cur], old = s.data, nl = LAYOUTS[id], data = { ...nl.sample };
    nl.fields.forEach(f => { if (old[f.k]) data[f.k] = old[f.k]; });
    s.layout = id; s.data = data; inspTab = 'content'; renderAll();
  }

  /* ---------- 投影片列表：點選 / 拖曳排序 ---------- */
  const list = $('#slideList');
  let dragFrom = null;
  list.addEventListener('click', e => { const it = e.target.closest('.sl-item'); if (it) select(+it.dataset.i); });
  list.addEventListener('dragstart', e => { const it = e.target.closest('.sl-item'); dragFrom = +it.dataset.i; e.dataTransfer.effectAllowed = 'move'; });
  list.addEventListener('dragover', e => {
    e.preventDefault(); list.querySelectorAll('.drag-over').forEach(x => x.classList.remove('drag-over'));
    e.target.closest('.sl-item')?.classList.add('drag-over');
  });
  list.addEventListener('drop', e => {
    e.preventDefault(); const it = e.target.closest('.sl-item'); if (!it || dragFrom === null) return;
    const to = +it.dataset.i, [m] = state.slides.splice(dragFrom, 1);
    state.slides.splice(to, 0, m); cur = to; dragFrom = null; renderAll();
  });
  list.addEventListener('dragend', () => list.querySelectorAll('.drag-over').forEach(x => x.classList.remove('drag-over')));

  /* ---------- 素材庫 ---------- */
  function libCats() {
    if (libTab === 'layouts') return ['全部', ...new Set(Object.values(LAYOUTS).map(l => l.cat))];
    if (libTab === 'themes') return ['全部', ...STYLE_CATS];
    if (libTab === 'refs') return ['全部', ...REF_CATS];
    return [];
  }
  function renderLib() {
    document.querySelectorAll('#libTabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === libTab));
    $('#libFilter').innerHTML = libCats().map(c => `<button class="chip ${c === libFilter ? 'on' : ''}" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
    const ok = cat => libFilter === '全部' || cat === libFilter;
    let html = '';
    if (libTab === 'decks') {
      html = DECKS.map(d => {
        const sl = d.slides.map(([l, x]) => makeSlide(l, x));
        return `<button class="card" data-deck="${d.id}">${thumb(sl[0], d.theme, 270)}
          <div class="strip">${sl.slice(1, 5).map(s => thumb(s, d.theme, 62)).join('')}</div>
          <h3>${esc(d.name)} <small style="color:var(--ui-muted);font-weight:400">· ${sl.length} 頁 · ${esc(THEME_MAP[d.theme].name)}</small></h3><p>${esc(d.desc)}</p></button>`;
      }).join('');
    } else if (libTab === 'layouts') {
      html = Object.entries(LAYOUTS).filter(([, l]) => ok(l.cat)).map(([id, l]) =>
        `<button class="card" data-addlayout="${id}">${thumb({ layout: id, data: l.sample }, state.theme, 270)}<h3>${l.icon} ${esc(l.name)}</h3><p>${esc(l.cat)} · 點選加入到目前頁面之後</p></button>`).join('');
    } else if (libTab === 'themes') {
      const demo = t => { const l = STYLE_DEMO[t.id] || 'cover'; return { layout: l, data: LAYOUTS[l].sample }; };
      html = THEMES.filter(t => ok(t.cat)).map(t =>
        `<button class="card" data-settheme="${t.id}">${thumb(demo(t), t.id, 270)}
          <div class="strip">${['cover', 'stats', 'cards'].map(l => thumb({ layout: l, data: LAYOUTS[l].sample }, t.id, 84)).join('')}</div>
          <h3>${esc(t.name)}${t.id === state.theme ? ' ✓' : ''}</h3><p>${esc(t.ref)}</p></button>`).join('');
    } else {
      const TN = Object.fromEntries(THEMES.map(t => [t.id, t.name]));
      html = REFS.filter(r => ok(r.cat)).map((r, i) => {
        const host = r.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
        return `<div class="card ref-card"><a class="ref-top" href="${esc(r.url)}" target="_blank" rel="noopener">
          <span class="ref-n">${String(REFS.indexOf(r) + 1).padStart(2, '0')}</span><span class="ref-cat">${esc(r.cat)}</span>
          <h3>${esc(r.name)} ↗</h3><small>${esc(host)}</small></a><p>${esc(r.note)}</p>
          ${r.styles.length ? `<div class="ref-sty">對應風格：${r.styles.map(id => `<button class="chip" data-settheme="${id}">${esc(TN[id] || id)}</button>`).join('')}</div>` : ''}</div>`;
      }).join('');
    }
    $('#libBody').innerHTML = html;
  }
  function openLib(tab) { libTab = tab || libTab; libFilter = '全部'; $('#lib').hidden = false; renderLib(); }
  const closeLib = () => { $('#lib').hidden = true; };
  $('#libTabs').addEventListener('click', e => { const t = e.target.dataset.tab; if (t) { libTab = t; libFilter = '全部'; renderLib(); } });
  $('#libFilter').addEventListener('click', e => { const c = e.target.dataset.cat; if (c) { libFilter = c; renderLib(); } });
  $('#lib').addEventListener('click', e => {
    if (e.target.id === 'lib') return closeLib();
    if (e.target.closest('a')) return;
    const d = e.target.closest('[data-deck]'), a = e.target.closest('[data-addlayout]'), t = e.target.closest('[data-settheme]');
    if (d) {
      if (!confirm('套用此套組會取代目前的簡報內容（建議先存檔 JSON）。確定嗎？')) return;
      state = deckFrom(DECKS.find(x => x.id === d.dataset.deck)); cur = 0; closeLib(); renderAll(); toast('已套用套組');
    } else if (a) {
      state.slides.splice(cur + 1, 0, makeSlide(a.dataset.addlayout)); cur++; closeLib(); inspTab = 'content'; renderAll(); toast('已新增投影片');
    } else if (t) {
      state.theme = t.dataset.settheme; closeLib(); renderAll(); toast('已套用主題');
    }
  });

  /* ---------- 放映 ---------- */
  function playerMarkup(withClose) {
    const frames = state.slides.map(s => `<div class="frame"><div class="scaler">${slideHTML(s, state.theme)}</div></div>`).join('');
    return `<div class="player t-${state.transition || 'fade'}">${frames}<div class="pbar"><i></i></div><div class="pcount"></div>${withClose ? '<button class="pclose">✕ 結束放映 (Esc)</button>' : ''}</div>`;
  }
  function present() {
    const wrap = document.createElement('div');
    wrap.innerHTML = playerMarkup(true);
    const root = wrap.firstElementChild;
    document.body.appendChild(root);
    let destroy;
    const exit = () => { destroy(); if (document.fullscreenElement) document.exitFullscreen(); root.remove(); };
    destroy = playerInit(root, cur, exit);
    root.querySelector('.pclose').onclick = exit;
    root.requestFullscreen?.().catch(() => {});
    document.addEventListener('fullscreenchange', function fc() {
      if (!document.fullscreenElement && root.isConnected) { /* 離開全螢幕仍保留放映，可按 Esc 結束 */ }
      if (!root.isConnected) document.removeEventListener('fullscreenchange', fc);
    });
  }

  /* ---------- 匯出 / 存檔 ---------- */
  function download(name, text, type) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type }));
    a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  const safeName = () => (state.title || '簡報').replace(/[\\/:*?"<>|]/g, '_');
  function exportHTML() {
    const html = `<!doctype html>
<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(state.title || '簡報')}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@300;400;500;700;900&family=Noto+Serif+TC:wght@400;700;900&family=LXGW+WenKai+TC:wght@400;700&family=Huninn&family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,700&family=Space+Grotesk:wght@400;500;700&family=JetBrains+Mono:wght@400;500&family=Bebas+Neue&display=swap">
<style>html,body{margin:0;height:100%;background:#000}${SLIDE_CSS}${styleCSS(THEME_MAP[state.theme] || THEMES[0])}${PLAYER_CSS}</style></head>
<body>${playerMarkup(false)}
<script>${playerInit.toString()}
playerInit(document.querySelector('.player'), (parseInt(location.hash.slice(1)) || 1) - 1, null);
<\/script>
<!-- 操作：← → 或空白鍵換頁、點擊畫面右側下一頁、F 全螢幕、手機可左右滑動 -->
</body></html>`;
    download(safeName() + '.html', html, 'text/html');
    toast('已匯出，可直接用瀏覽器開啟放映');
  }

  /* ---------- 上方按鈕 ---------- */
  const actions = {
    library: () => openLib('decks'),
    add: () => openLib('layouts'),
    closeLib,
    present,
    export: exportHTML,
    save: () => { download(safeName() + '.json', JSON.stringify(state, null, 2), 'application/json'); toast('已下載 JSON 存檔'); },
    open: () => $('#openFile').click(),
    prev: () => select(cur - 1),
    next: () => select(cur + 1),
    dup: () => { const s = state.slides[cur]; state.slides.splice(cur + 1, 0, { id: uid(), layout: s.layout, data: { ...s.data } }); cur++; renderAll(); },
    del: () => {
      if (state.slides.length <= 1) return toast('至少要保留一頁');
      if (!confirm(`刪除第 ${cur + 1} 頁？`)) return;
      state.slides.splice(cur, 1); renderAll();
    },
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) actions[b.dataset.act]?.(); });

  $('#openFile').addEventListener('change', e => {
    const f = e.target.files[0]; if (!f) return;
    f.text().then(t => {
      const s = JSON.parse(t);
      if (!Array.isArray(s.slides)) throw new Error();
      s.slides = s.slides.filter(x => LAYOUTS[x.layout]);
      state = { title: '簡報', theme: 'minimal', transition: 'rise', ...s }; cur = 0; renderAll(); toast('已開啟');
    }).catch(() => toast('檔案格式不正確')).finally(() => { e.target.value = ''; });
  });
  $('#deckTitle').addEventListener('input', e => { state.title = e.target.value; save(); });

  // 編輯器快捷鍵（不在輸入框時）
  document.addEventListener('keydown', e => {
    if (document.querySelector('.player')) return;
    if (e.key === 'Escape' && !$('#lib').hidden) return closeLib();
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); select(cur + 1); }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); select(cur - 1); }
    if (e.key === 'F5' || (e.key === 'Enter' && (e.metaKey || e.ctrlKey))) { e.preventDefault(); present(); }
  });

  let tt;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2200); }

  renderAll();
})();
