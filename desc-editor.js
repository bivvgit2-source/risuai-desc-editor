//@name desc_editor_popup
//@display-name 팝업 편집기
//@api 3.0
//@version 2.0.1
//@update-url https://raw.githubusercontent.com/bivvgit2-source/risuai-desc-editor/main/desc-editor.js

(async () => {
  const FIELDS = [
    { key: 'desc', label: '설명' },
    { key: 'firstMessage', label: '첫 메시지' },
  ];

  const css = `
    html,body{margin:0;height:100%;background:rgba(0,0,0,.6);font-family:sans-serif;color:#e5e7eb}
    .wrap{box-sizing:border-box;height:100%;padding:3vh 3vw;display:flex;justify-content:center}
    .box{position:relative;width:min(1200px,100%);height:100%;display:flex;box-sizing:border-box;gap:12px}
    .bots,.content,.picker{background:#1f2430;border-radius:10px;padding:14px;box-sizing:border-box}
    .content{flex:1;min-width:0;display:flex;flex-direction:column;gap:10px}
    .bots{width:clamp(190px,calc(100vw - 880px),300px);flex-shrink:0;display:flex;flex-direction:column;gap:6px;min-height:0}
    .botlist{flex:1;min-height:0;overflow-y:auto;scrollbar-gutter:stable;display:flex;flex-direction:column;gap:4px}
    .bot{flex-shrink:0;display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:6px;background:#2d3444;cursor:pointer;font-size:13px}
    .bot .av{flex:0 0 auto;width:52px;height:52px;border-radius:8px;object-fit:cover;background:#151922;display:flex;align-items:center;justify-content:center;font-size:13px;opacity:.9}
    .bot .bn{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .bots .head{font-size:12px;opacity:.6;padding:2px 2px 0}
    .bot.on{background:#4f6bed}
    .bots .msg{opacity:.6;font-size:13px;padding:6px}
    .bot-toggle{display:none}
    *{scrollbar-width:thin;scrollbar-color:#3a4256 transparent}
    ::-webkit-scrollbar{width:8px;height:8px}
    ::-webkit-scrollbar-track{background:transparent}
    ::-webkit-scrollbar-thumb{background:#3a4256;border-radius:4px}
    ::-webkit-scrollbar-thumb:hover{background:#4f6bed}
    ::-webkit-scrollbar-corner{background:transparent}
    .tabs{display:flex;gap:6px;flex-wrap:nowrap;overflow-x:auto;flex:0 0 auto;-webkit-overflow-scrolling:touch}
    .tabs .tab{flex:0 0 auto;white-space:nowrap}
    .tab{padding:6px 12px;border-radius:6px;background:#2d3444;cursor:pointer;border:0;color:inherit}
    .tab.on{background:#4f6bed}
    .tabsep{flex:0 0 1px;align-self:stretch;margin:4px 2px;background:#3a4256}
    .alt{flex:1;display:flex;flex-direction:column;gap:8px;min-height:0}
    .alt textarea{font-size:15px;padding:10px}
    .alt>.hlw{flex:1}
    .chips{display:flex;gap:6px;flex-wrap:nowrap;overflow-x:auto;align-items:center;flex:0 0 auto}
    .chip{flex:0 0 auto;min-width:34px;padding:6px 10px;border:0;border-radius:6px;background:#2d3444;color:inherit;cursor:pointer;font-size:13px}
    .chip.on{background:#4f6bed}
    .chip.add{background:#3b8a5a;color:#fff}
    textarea,input[type=text],input[type=number]{background:#151922;color:inherit;border:1px solid #3a4256;border-radius:6px;padding:8px;font-size:14px;font-family:inherit;box-sizing:border-box}
    textarea{resize:none;line-height:1.5}
    .main{flex:1;min-height:0;display:flex}
    .main textarea{font-size:15px;padding:10px}
    .main>.hlw{flex:1}
    .hlw{position:relative;min-height:0;background:#151922;border-radius:6px}
    .hlw>textarea,.hlw>.hl{position:absolute;inset:0;width:100%;height:100%;margin:0;scrollbar-gutter:stable}
    .hlw>textarea{background:transparent;color:transparent;caret-color:#e5e7eb;overflow-y:auto}
    .hlw>textarea::selection{background:rgba(79,107,237,.45);color:transparent}
    .hl{box-sizing:border-box;overflow:hidden;white-space:pre-wrap;overflow-wrap:break-word;word-break:normal;border-style:solid;border-color:transparent;pointer-events:none;color:#e5e7eb}
    .hl .m{color:#ff9e64}
    .hl .t{color:#c39bff}
    .hl .h{color:#7dcfff}
    .hl .hr{color:#c39bff}
    .hl .b{color:#f7d67a}
    .hl .c{color:#9ece6a;background:rgba(255,255,255,.06);border-radius:3px}
    .hl .bq{color:#9ece6a}
    .lore{position:relative;flex:1;display:flex;gap:10px;min-height:0;height:100%;width:100%}
    .list{width:270px;flex-shrink:0;scrollbar-gutter:stable;min-height:0;max-height:100%;overflow-y:auto;display:flex;flex-direction:column;gap:4px}
    .list>*{flex-shrink:0}
    .addbar{position:sticky;top:0;z-index:2;display:flex;flex-direction:column;gap:4px;padding-bottom:4px;background:#1f2430}
    .sub{margin-left:16px}
    .item{display:flex;align-items:center;gap:6px;padding:6px 8px;border-radius:6px;background:#2d3444;cursor:pointer;font-size:13px;border-top:2px solid transparent;border-bottom:2px solid transparent}
    .item .name{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
    .item .ficon,.item .sun{flex:0 0 auto;display:flex;align-items:center}
    .item .ficon svg,.item .sun svg{width:16px;height:16px}
    .item .sun{padding:3px;margin:-3px 0;cursor:pointer;opacity:.3}
    .item .sun.on{opacity:1;color:#f5c542}
    .picker{flex:1;display:flex;flex-direction:column;gap:10px;min-height:0}
    .picker h3{margin:0;font-size:16px}
    .picker .botlist{width:min(420px,100%)}
    .item .count{flex:0 0 auto;font-size:11px;opacity:.7}
    .finner{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:4px}
    .item .fold{flex:0 0 auto;width:16px;font-size:18px;line-height:1;text-align:center;opacity:.8;user-select:none;-webkit-user-select:none;padding:2px 4px;margin:-2px -4px -2px -2px;cursor:pointer}
    .item .grip{flex:0 0 auto;display:flex;align-items:center;justify-content:center;width:26px;height:26px;margin:-4px 0;color:#e5e7eb;opacity:.7;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}
    .item .grip svg{width:16px;height:16px;pointer-events:none}
    .item.on{background:#4f6bed}
    .item.dragging{opacity:.35}
    .item.drop-before{border-top-color:#f5c542}
    .item.drop-after{border-bottom-color:#f5c542}
    .item.drop-into{outline:2px solid #f5c542}
    .form{flex:1;display:flex;flex-direction:column;gap:6px;min-height:0}
    .form .hlw{flex:1}
    .form label{font-size:12px;opacity:.7}
    .row{display:flex;gap:8px;align-items:center}
    .bar{display:flex;justify-content:space-between;align-items:center;gap:8px}
    .cnt{font-size:13px;opacity:.7}
    .macros{display:flex;gap:6px;flex-wrap:nowrap;overflow-x:auto;align-items:center;flex:0 0 auto;-webkit-overflow-scrolling:touch}
    .macros button{flex:0 0 auto;white-space:nowrap;padding:4px 9px;border:0;border-radius:5px;background:#2d3444;color:inherit;font-size:12px;cursor:pointer}
    .macros button:active{background:#4f6bed}
    .form{min-width:0}
    .row{flex-wrap:wrap}
    .list-toggle{display:none}
    .keys-toggle{padding:6px;border:0;border-radius:6px;background:#2d3444;color:inherit;font-size:13px;cursor:pointer;text-align:left}
    .keys{display:flex;flex-direction:column;gap:6px}
    @media (max-width:700px){
      .bot-toggle{display:block;flex:0 0 auto;padding:6px;border:0;border-radius:6px;background:#2d3444;color:inherit;font-size:13px;cursor:pointer;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .bots{position:absolute;top:46px;left:10px;z-index:6;width:min(320px,calc(100% - 20px));max-height:70vh;padding:8px;box-sizing:border-box;background:rgba(31,36,48,.9);border:1px solid #3a4256;border-radius:8px;box-shadow:0 6px 16px rgba(0,0,0,.5)}
      .bots.hidden{display:none}
      .addbar{top:-8px;margin-top:-8px;padding-top:8px}
      .list-toggle{display:block;padding:6px;border:0;border-radius:6px;background:#2d3444;color:inherit;font-size:13px;cursor:pointer}
      .lore.list-hidden .list{display:none}
      .wrap{padding:0}
      .box{background:#1f2430;border-radius:0;padding:10px}
      .content,.picker{background:none;border-radius:0;padding:0}
      .lore{flex-direction:column}
      .list{position:absolute;top:38px;left:0;z-index:5;width:min(320px,100%);max-height:70vh;padding:8px;background:rgba(31,36,48,.9);border:1px solid #3a4256;border-radius:8px;box-shadow:0 6px 16px rgba(0,0,0,.5)}
      .form{overflow-y:auto;flex:1}
      .form .hlw{flex:1 0 auto;min-height:400px}
      .form input[type=text],.form input[type=number]{width:100%}
    }
    .pop{position:fixed;inset:0;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;z-index:10}
    .pop .pbox{background:#1f2430;border:1px solid #3a4256;border-radius:8px;padding:16px;width:min(360px,90vw);display:flex;flex-direction:column;gap:14px}
    button.act{padding:8px 18px;border:0;border-radius:6px;color:#fff;cursor:pointer;font-size:14px}
    .save{background:#4f6bed}.close{background:#4b5263}.del{background:#b3433f}.add{background:#3b8a5a}
  `;

  const ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';

  const GRIP = '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="6" r="1.8"/><circle cx="15" cy="6" r="1.8"/><circle cx="9" cy="12" r="1.8"/><circle cx="15" cy="12" r="1.8"/><circle cx="9" cy="18" r="1.8"/><circle cx="15" cy="18" r="1.8"/></svg>';

  // RisuAI가 쓰는 lucide 아이콘 (Folder / FolderOpen / Sun)
  const LUCIDE = (inner) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
  const FOLDER = LUCIDE('<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>');
  const FOLDER_OPEN = LUCIDE('<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>');
  const SUN = LUCIDE('<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>');

  // 마크다운 강조: 입력칸 뒤에 같은 글자를 색칠한 층을 겹침 (글자 폭이 바뀌지 않도록 색만 사용)
  const HL_RE = /(^@@[^\n]*)|(\{\{)|(<\/?[A-Za-z][^<>\n]*>)|(^#{1,6} [^\n]*)|(\*\*[^*\n]+?\*\*)|(-{3,})|([*()[\]-])|(`[^`\n]+`)|(^>)/gm;
  const HL_CLS = ['m', 'm', 't', 'h', 'b', 'hr', 'b', 'c', 'bq'];
  function highlight(text) {
    let out = '';
    let pos = 0;
    HL_RE.lastIndex = 0;
    for (let mt; (mt = HL_RE.exec(text));) {
      if (!mt[0]) { HL_RE.lastIndex++; continue; }
      const k = mt.slice(1).findIndex((g) => g !== undefined);
      let end = mt.index + mt[0].length;
      if (k === 1) {
        // 중첩된 {{ }}까지 짝을 맞춰 매크로 전체를 칠함
        let depth = 1;
        let i = end;
        while (i < text.length && depth) {
          if (text.startsWith('{{', i)) { depth++; i += 2; } else if (text.startsWith('}}', i)) { depth--; i += 2; } else i++;
        }
        if (depth) continue;
        end = i;
        HL_RE.lastIndex = end;
      }
      out += esc(text.slice(pos, mt.index)) + `<span class="${HL_CLS[k]}">${esc(text.slice(mt.index, end))}</span>`;
      pos = end;
    }
    return out + esc(text.slice(pos));
  }
  function attachHl(ta) {
    const w = document.createElement('div');
    w.className = 'hlw';
    ta.replaceWith(w);
    const pre = document.createElement('pre');
    pre.className = 'hl';
    pre.setAttribute('aria-hidden', 'true');
    w.append(pre, ta);
    const cs = getComputedStyle(ta);
    for (const k of ['fontSize', 'fontFamily', 'lineHeight', 'letterSpacing', 'tabSize', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth', 'borderRadius']) pre.style[k] = cs[k];
    let last = null;
    // 매크로 삽입·되돌리기 등 input 이벤트 없이 값이 바뀌는 경우도 따라가도록 매 프레임 확인
    const loop = () => {
      if (!w.isConnected) return;
      if (ta.value !== last) { last = ta.value; pre.innerHTML = highlight(last) + (last.endsWith('\n') ? ' ' : ''); }
      if (pre.scrollTop !== ta.scrollTop) pre.scrollTop = ta.scrollTop;
      requestAnimationFrame(loop);
    };
    ta.addEventListener('scroll', () => { pre.scrollTop = ta.scrollTop; });
    loop();
  }

  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

  let opening = false;
  let shown = false;
  let switching = false;
  // 봇 선택 패널 상태 (편집기를 다시 그려도 유지)
  const RECENT_KEY = 'descEditorRecentBots';
  const RECENT_MAX = 10;
  let recent = [];
  let botCache = null;
  let botsOpen = false;
  let botScroll = 0;
  const imgCache = new Map();
  // 현재 편집 중인 봇
  let editor = null;

  function renderBots() {
    const panel = document.getElementById('bots');
    const listEl = document.getElementById('botList');
    if (!panel || !listEl || !editor) return;
    panel.classList.toggle('hidden', !botsOpen);
    const tg = document.getElementById('botToggle');
    tg.textContent = `${botsOpen ? '▾' : '▸'} 봇: ${editor.name || '(이름 없음)'}`;
    if (!botCache) { listEl.innerHTML = '<div class="msg">불러오는 중…</div>'; return; }
    listEl.innerHTML = botCache.map((b) => botRow(b, b.idx === editor.charIdx)).join('') || '<div class="msg">기록 없음</div>';
    listEl.scrollTop = botScroll;
    listEl.querySelectorAll('.bot').forEach((el) => { el.onclick = () => switchBot(Number(el.dataset.b)); });
  }

  async function loadRecent() {
    try {
      const v = await risuai.pluginStorage.getItem(RECENT_KEY);
      const arr = typeof v === 'string' ? JSON.parse(v) : v;
      if (Array.isArray(arr)) recent = arr.filter((x) => x && typeof x.id === 'string' && Number.isInteger(x.idx));
    } catch { recent = []; }
  }

  // RisuAI에서 선택한 봇을 최근 목록 맨 앞에 기록
  async function recordBot(idx) {
    if (!(idx >= 0)) return;
    const c = await risuai.getCharacterFromIndex(idx);
    if (!c || c.type === 'group' || c.trashTime || !c.chaId) return;
    if (recent[0]?.id === c.chaId && recent[0].idx === idx) return;
    recent = [{ id: c.chaId, idx }, ...recent.filter((x) => x.id !== c.chaId)].slice(0, RECENT_MAX);
    await risuai.pluginStorage.setItem(RECENT_KEY, JSON.stringify(recent));
  }

  async function recentEntries() {
    const list = [];
    for (const r of recent) {
      const c = await risuai.getCharacterFromIndex(r.idx);
      // 봇이 삭제되거나 순서가 바뀌어 다른 봇이 된 경우 제외
      if (!c || c.chaId !== r.id || c.trashTime) continue;
      list.push({ idx: r.idx, name: c.name ?? '', image: c.image || '' });
    }
    return list;
  }

  async function allEntries() {
    const list = [];
    for (let i = 0; ; i++) {
      const c = await risuai.getCharacterFromIndex(i);
      if (!c) break;
      if (c.type !== 'group' && !c.trashTime) list.push({ idx: i, name: c.name ?? '', image: c.image || '' });
    }
    return list;
  }

  async function loadImages(list) {
    for (const b of list) {
      if (!b.image || imgCache.has(b.image)) continue;
      try {
        const data = await risuai.readImage(b.image);
        if (data) imgCache.set(b.image, URL.createObjectURL(new Blob([data])));
      } catch { /* 이미지 없으면 첫 글자로 표시 */ }
    }
  }

  const botRow = (b, on) => {
    const url = imgCache.get(b.image);
    const av = url ? `<img class="av" src="${url}" alt="">` : `<span class="av">${esc((b.name || '?').slice(0, 1))}</span>`;
    return `<div class="bot ${on ? 'on' : ''}" data-b="${b.idx}">${av}<span class="bn">${esc(b.name || '(이름 없음)')}</span></div>`;
  };

  async function loadBots() {
    const list = await recentEntries();
    botCache = list;
    renderBots();
    await loadImages(list);
    renderBots();
  }

  // 선택된 봇이 없을 때 보여주는 봇 선택 화면
  async function showPicker() {
    ac?.abort();
    ac = null;
    editor = null;
    document.head.innerHTML = `<style>${css}</style>`;
    document.body.innerHTML = `<div class="wrap"><div class="box"><div class="picker">
      <h3>편집할 봇을 선택하세요</h3>
      <div class="botlist" id="pickList"><div class="msg">불러오는 중…</div></div>
      <div class="bar"><span></span><button class="act close" id="close">닫기</button></div>
    </div></div></div>`;
    document.getElementById('close').onclick = () => { shown = false; return risuai.hideContainer(); };
    const listEl = document.getElementById('pickList');
    let list = await recentEntries();
    if (!list.length) list = await allEntries();
    const draw = () => {
      listEl.innerHTML = list.map((b) => botRow(b, false)).join('') || '<div class="msg">봇이 없습니다.</div>';
      listEl.querySelectorAll('.bot').forEach((el) => {
        el.onclick = async () => {
          const idx = Number(el.dataset.b);
          const c = await risuai.getCharacterFromIndex(idx);
          if (!c) return;
          await recordBot(idx).catch(() => {});
          if (await buildEditor(idx, c.chatPage ?? 0, null)) loadBots().catch(() => {});
        };
      });
    };
    draw();
    await loadImages(list);
    if (listEl.isConnected) draw();
  }

  async function switchBot(idx) {
    if (switching || !editor || idx === editor.charIdx) return;
    switching = true;
    try {
      const tab = editor.tab();
      await editor.flush();
      const c = await risuai.getCharacterFromIndex(idx);
      if (!c) return;
      await buildEditor(idx, c.chatPage ?? 0, tab);
    } finally {
      switching = false;
    }
  }

  async function openEditor() {
    if (opening) return;
    opening = true;
    try {
      const charIdx = await risuai.getCurrentCharacterIndex();
      botCache = null;
      const char = charIdx >= 0 ? await risuai.getCharacterFromIndex(charIdx) : null;
      if (!char) {
        const picking = showPicker();
        await risuai.showContainer('fullscreen');
        shown = true;
        window.focus();
        await picking;
        return;
      }
      const chatIdx = await risuai.getCurrentChatIndex();
      await recordBot(charIdx).catch(() => {});
      if (!(await buildEditor(charIdx, chatIdx, null))) return;
      await risuai.showContainer('fullscreen');
      shown = true;
      window.focus();
      loadBots().catch((err) => risuai.log('봇 목록 불러오기 실패: ' + err));
    } finally {
      opening = false;
    }
  }

  let ac = null;

  async function buildEditor(charIdx, chatIdx, startTab) {
    {
      const char = await risuai.getCharacterFromIndex(charIdx);
      if (!char) { await risuai.log('캐릭터가 선택되지 않았습니다.'); return false; }
      const chat = await risuai.getChatFromIndex(charIdx, chatIdx);
      // 이전 편집기 화면에 걸린 이벤트 정리
      ac?.abort();
      ac = new AbortController();
      const sig = { signal: ac.signal };

      const values = {};
      FIELDS.forEach((f) => { values[f.key] = char[f.key] ?? ''; });
      values.note = chat?.note ?? '';
      const clone = (x) => JSON.parse(JSON.stringify(x));
      const alts = clone(char.alternateGreetings ?? []);
      let altSel = 0;
      const folderKeys = (arr) => new Set(arr.filter((l) => l.mode === 'folder').map((l) => l.key));
      const firstTop = (arr) => arr.findIndex((l) => l.mode !== 'folder' && !l.folder);
      // 로어북 탭별 상태 (캐릭터 로어북 / 챗 로어북)
      const books = {};
      for (const [k, arr] of [['lore', char.globalLore], ['clore', chat?.localLore]]) {
        const a = clone(arr ?? []);
        books[k] = { arr: a, collapsed: folderKeys(a), sel: firstTop(a), scroll: 0 };
      }
      const initial = { values: { ...values }, lore: clone(books.lore.arr), clore: clone(books.clore.arr), alts: clone(alts) };

      const tabList = [
        { key: 'desc', label: '설명' },
        { key: 'lore', label: '로어북' },
        { key: 'firstMessage', label: '첫 메시지' },
        { key: 'alt', label: '추가 첫 메시지' },
        { sep: true },
        { key: 'note', label: '작가의 노트' },
        { key: 'clore', label: '챗 로어북' },
      ];
      const isBook = (k) => k === 'lore' || k === 'clore';
      let cur = startTab && tabList.some((t) => t.key === startTab) ? startTab : tabList[0].key;
      // 아래 변수들은 현재 선택된 로어북 탭의 상태를 가리킴
      let { arr: lore, collapsed, sel: loreSel } = books[isBook(cur) ? cur : 'lore'];
      let listScroll = 0;
      const firstVisible = () => firstTop(lore);
      const switchBook = (k) => {
        const b = isBook(cur) ? books[cur] : null;
        if (b) { b.sel = loreSel; b.scroll = main.querySelector('.list')?.scrollTop ?? listScroll; }
        if (!isBook(k)) return;
        ({ arr: lore, collapsed, sel: loreSel, scroll: listScroll } = books[k]);
      };
      let listHidden = true;
      let keysOpen = false;

      document.head.innerHTML = `<style>${css}</style>`;
      document.body.innerHTML = `
        <div class="wrap"><div class="box">
          <div class="bots hidden" id="bots"><div class="head">최근 선택한 봇</div><div class="botlist" id="botList"></div></div>
          <div class="content">
          <button class="bot-toggle" id="botToggle"></button>
          <div class="tabs" id="tabs"></div>
          <div class="main" id="main"></div>
          <div class="macros" id="tools"></div>
          <div class="macros" id="macros"></div>
          <div class="bar">
            <span class="cnt"><span id="cnt"></span> · 자동 저장 · v2.0.1</span>
            <span>
              <button class="act close" id="close">닫기</button>
            </span>
          </div>
          </div>
        </div></div>`;

      const main = document.getElementById('main');
      const cnt = document.getElementById('cnt');
      const tabs = document.getElementById('tabs');
      let ta = null;
      let lastField = null;

      document.body.addEventListener('focusin', (ev) => {
        const t = ev.target;
        if (t.tagName === 'TEXTAREA' || (t.tagName === 'INPUT' && t.type === 'text')) lastField = t;
      }, sig);

      const MACROS = ['{{user}}', '{{char}}', '{{#when {{? {{getglobalvar::toggle_토글이름}}=1}} }}', '{{#when {{getglobalvar::toggle_토글이름}} }}', '{{/when}}', '@@depth 0', '@@position pt_summary'];
      const macrosEl = document.getElementById('macros');
      const toolsEl = document.getElementById('tools');
      toolsEl.innerHTML = '<button data-a="reset">⟲ 처음으로 되돌리기</button><button data-a="undo">↶ 되돌리기</button><button data-a="redo">↷ 다시하기</button>';
      macrosEl.innerHTML = MACROS.map((m, i) => `<button data-m="${i}">${esc(m)}</button>`).join('');
      // mousedown/pointerdown을 막아서 입력칸의 포커스와 커서 위치가 유지되게 함
      for (const el of [toolsEl, macrosEl]) {
        el.onpointerdown = (ev) => ev.preventDefault();
        el.onmousedown = (ev) => ev.preventDefault();
        el.onclick = onMacroClick;
      }

      function insertText(f, text) {
        f.focus();
        if (!document.execCommand('insertText', false, text)) {
          f.setRangeText(text, f.selectionStart, f.selectionEnd, 'end');
          f.dispatchEvent(new Event('input', { bubbles: true }));
        }
      }

      function confirmReset(f) {
        const isLore = isBook(cur);
        const isAlt = cur === 'alt';
        const pop = document.createElement('div');
        pop.className = 'pop';
        pop.innerHTML = `<div class="pbox"><div>${isLore ? `${cur === 'clore' ? '챗 로어북' : '로어북'} 전체를` : isAlt ? '추가 첫 메시지 전체를' : '현재 탭의 내용을'} 편집기를 연 시점의 상태로 되돌릴까요?</div><div class="row" style="justify-content:flex-end"><button class="act close">취소</button><button class="act del">되돌리기</button></div></div>`;
        document.body.appendChild(pop);
        pop.querySelector('.close').onclick = () => pop.remove();
        pop.onclick = (ev) => { if (ev.target === pop) pop.remove(); };
        pop.querySelector('.del').onclick = () => {
          pop.remove();
          if (isLore) {
            lore.splice(0, lore.length, ...clone(initial[cur]));
            collapsed.clear();
            lore.forEach((l) => { if (l.mode === 'folder') collapsed.add(l.key); });
            loreSel = firstVisible();
            renderLore();
          } else if (isAlt) {
            alts.splice(0, alts.length, ...clone(initial.alts));
            altSel = 0;
            render();
          } else if (ta && ta.isConnected) {
            // 전체 선택 후 삽입하면 되돌리기 기록이 유지됨
            ta.focus();
            ta.select();
            insertText(ta, initial.values[cur]);
          }
          scheduleSave();
        };
      }

      function onMacroClick(ev) {
        const b = ev.target.closest('button');
        if (!b) return;
        const f = lastField && lastField.isConnected ? lastField : (ta && ta.isConnected ? ta : null);
        if (!f) return;
        f.focus();
        if (b.dataset.a === 'reset') { confirmReset(f); return; }
        if (b.dataset.a) { document.execCommand(b.dataset.a); return; }
        // execCommand는 브라우저의 되돌리기 기록을 유지함
        insertText(f, MACROS[Number(b.dataset.m)]);
      }

      // 마우스 휠을 가로 스크롤로 변환
      for (const el of [tabs, toolsEl, macrosEl]) {
        el.addEventListener('wheel', (ev) => {
          if (el.scrollWidth <= el.clientWidth || ev.deltaX) return;
          el.scrollLeft += ev.deltaY;
          ev.preventDefault();
        }, { passive: false });
      }

      const commitText = () => { if (ta && cur in values) values[cur] = ta.value; };

      function renderTabs() {
        const n = { lore: books.lore.arr.length, clore: books.clore.arr.length, alt: alts.length };
        tabs.innerHTML = tabList.map((t) => (t.sep ? '<span class="tabsep"></span>' :
          `<button class="tab ${t.key === cur ? 'on' : ''}" data-k="${t.key}">${esc(t.label)}${t.key in n ? ` (${n[t.key]})` : ''}</button>`)).join('');
        tabs.querySelectorAll('.tab').forEach((b) => {
          b.onclick = () => { commitText(); switchBook(b.dataset.k); cur = b.dataset.k; render(); };
        });
      }

      function renderText() {
        main.innerHTML = '<textarea id="ta" spellcheck="false"></textarea>';
        ta = document.getElementById('ta');
        ta.value = values[cur];
        attachHl(ta);
        const upd = () => { cnt.textContent = `${ta.value.length.toLocaleString()}자`; };
        ta.oninput = upd;
        upd();
      }

      function renderAlt() {
        if (altSel >= alts.length) altSel = alts.length - 1;
        main.innerHTML = `<div class="alt">
          <div class="chips">${alts.map((_, i) => `<button class="chip ${i === altSel ? 'on' : ''}" data-i="${i}">${i + 1}</button>`).join('')}<button class="chip add" id="altAdd">+ 추가</button></div>
          ${alts.length ? '<textarea id="ta" spellcheck="false"></textarea><div class="row"><span style="flex:1"></span><button class="act del" id="altDel">삭제</button></div>' : '<div style="opacity:.6;padding:10px">추가 첫 메시지가 없습니다.</div>'}
        </div>`;
        main.querySelectorAll('.chip[data-i]').forEach((b) => { b.onclick = () => { altSel = Number(b.dataset.i); renderAlt(); }; });
        document.getElementById('altAdd').onclick = () => { alts.push(''); altSel = alts.length - 1; render(); document.getElementById('ta').focus(); };
        ta = document.getElementById('ta');
        if (!ta) { cnt.textContent = '0개'; return; }
        ta.value = alts[altSel];
        attachHl(ta);
        const upd = () => { alts[altSel] = ta.value; cnt.textContent = `${altSel + 1}/${alts.length} · ${ta.value.length.toLocaleString()}자`; };
        ta.oninput = upd;
        upd();
        document.getElementById('altDel').onclick = () => {
          const pop = document.createElement('div');
          pop.className = 'pop';
          pop.innerHTML = `<div class="pbox"><div>${altSel + 1}번 추가 첫 메시지를 삭제할까요?</div><div class="row" style="justify-content:flex-end"><button class="act close">취소</button><button class="act del">삭제</button></div></div>`;
          document.body.appendChild(pop);
          pop.querySelector('.close').onclick = () => pop.remove();
          pop.onclick = (ev) => { if (ev.target === pop) pop.remove(); };
          pop.querySelector('.del').onclick = () => {
            pop.remove();
            alts.splice(altSel, 1);
            if (altSel > 0 && altSel >= alts.length) altSel--;
            render();
            scheduleSave();
          };
        };
      }

      const folderKeySet = () => folderKeys(lore);
      const inFolder = (l) => l.mode !== 'folder' && !!l.folder && folderKeySet().has(l.folder);

      // 배열 순서대로, 폴더 바로 뒤에 그 폴더의 항목을 붙여서 표시
      function displayOrder() {
        const fk = folderKeySet();
        const order = [];
        lore.forEach((l, i) => {
          if (l.mode === 'folder') {
            order.push(i);
            lore.forEach((c, j) => { if (c.mode !== 'folder' && c.folder === l.key) order.push(j); });
          } else if (!(l.folder && fk.has(l.folder))) order.push(i);
        });
        return order;
      }

      function blockOf(i) {
        const l = lore[i];
        if (l.mode !== 'folder') return [i];
        return [i, ...lore.map((c, j) => (c.mode !== 'folder' && c.folder === l.key ? j : -1)).filter((j) => j >= 0)];
      }

      function moveLore(from, to, pos) {
        if (from === to) return;
        const selObj = lore[loreSel];
        const src = lore[from];
        let tgt = lore[to];
        const srcIsFolder = src.mode === 'folder';
        let newFolder = null;

        if (srcIsFolder) {
          // 폴더는 폴더 안으로 들어갈 수 없음: 대상이 폴더 안 항목이면 그 폴더 기준으로
          if (inFolder(tgt)) { to = lore.findIndex((l) => l.mode === 'folder' && l.key === tgt.folder); tgt = lore[to]; pos = 'after'; }
          if (pos === 'into') pos = 'after';
          if (to === from) return;
        } else if (pos === 'into') {
          newFolder = tgt.key;
        } else if (tgt.mode === 'folder') {
          newFolder = pos === 'after' ? tgt.key : '';
        } else {
          newFolder = inFolder(tgt) ? tgt.folder : '';
        }

        const order = displayOrder();
        const block = blockOf(from);
        const rest = order.filter((i) => !block.includes(i));
        let at;
        if (pos === 'into' || (!srcIsFolder && tgt.mode === 'folder' && pos === 'after')) {
          at = rest.indexOf(to) + 1;
        } else if (pos === 'before') {
          at = rest.indexOf(to);
        } else {
          const tb = tgt.mode === 'folder' ? blockOf(to) : [to];
          at = Math.max(...tb.map((i) => rest.indexOf(i))) + 1;
        }
        rest.splice(at, 0, ...block);

        if (!srcIsFolder) {
          if (newFolder) src.folder = newFolder; else delete src.folder;
        }
        const next = rest.map((i) => lore[i]);
        lore.splice(0, lore.length, ...next);
        loreSel = selObj ? Math.max(0, lore.indexOf(selObj)) : -1;
        renderLore();
      }

      function startDrag(ev, el) {
        ev.preventDefault();
        ev.stopPropagation();
        const list = main.querySelector('.list');
        const from = Number(el.dataset.i);
        let target = null;
        let pos = null;
        el.classList.add('dragging');
        const clear = () => list.querySelectorAll('.item').forEach((x) => x.classList.remove('drop-before', 'drop-after', 'drop-into'));

        const onMove = (e) => {
          const r = list.getBoundingClientRect();
          if (e.clientY < r.top + 30) list.scrollTop -= 8;
          else if (e.clientY > r.bottom - 30) list.scrollTop += 8;
          clear();
          target = null;
          const hit = document.elementFromPoint(e.clientX, e.clientY)?.closest('.list .item');
          if (!hit || hit === el) return;
          const hr = hit.getBoundingClientRect();
          const y = (e.clientY - hr.top) / hr.height;
          const hl = lore[Number(hit.dataset.i)];
          if (hl.mode === 'folder' && lore[from].mode !== 'folder' && y > 0.25 && y < 0.75) pos = 'into';
          else pos = y < 0.5 ? 'before' : 'after';
          target = Number(hit.dataset.i);
          hit.classList.add('drop-' + pos);
        };
        const onUp = () => {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          window.removeEventListener('pointercancel', onUp);
          clear();
          el.classList.remove('dragging');
          if (target !== null) moveLore(from, target, pos);
        };
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
        window.addEventListener('pointercancel', onUp);
      }

      function renderLore() {
        ta = null;
        const nf = lore.filter((l) => l.mode === 'folder').length;
        cnt.textContent = `폴더 ${nf}개 · 로어북 ${lore.length - nf}개`;
        if (loreSel >= lore.length) loreSel = lore.length - 1;
        const e = lore[loreSel];
        const isFolder = e?.mode === 'folder';
        const prevList = main.querySelector('.list');
        if (prevList) listScroll = prevList.scrollTop;
        const order = displayOrder().filter((i) => !(inFolder(lore[i]) && collapsed.has(lore[i].folder)));
        main.innerHTML = `
          <div class="lore ${listHidden ? 'list-hidden' : ''}">
            <button class="list-toggle" id="listToggle">${listHidden ? '▸ 목록 펼치기' : '▾ 목록 닫기'}</button>
            <div class="list">
              <div class="addbar"><button class="act add" id="addLore">+ 새 항목</button>
              <button class="act add" id="addFolder">+ 새 폴더</button></div>
              ${order.map((i) => { const l = lore[i]; const f = l.mode === 'folder';
                return `<div class="item ${i === loreSel ? 'on' : ''} ${inFolder(l) ? 'sub' : ''}" data-i="${i}"><span class="grip" title="드래그해서 이동">${GRIP}</span>${f ? `<span class="ficon">${collapsed.has(l.key) ? FOLDER : FOLDER_OPEN}</span>` : ''}<span class="name">${esc(l.comment || l.key || '(제목 없음)')}</span><span class="sun ${l.alwaysActive ? 'on' : ''}" title="항상 활성화">${SUN}</span>${f ? `<span class="count">${lore.filter((c) => c.mode !== 'folder' && c.folder === l.key).length}</span><span class="fold" data-f="${esc(l.key)}">${collapsed.has(l.key) ? '▸' : '▾'}</span>` : ''}</div>`; }).join('')}
            </div>
            <div class="form">
              ${e && isFolder ? `<label>폴더 이름</label><input type="text" id="lComment" value="${esc(e.comment)}">
              <label>폴더 안 로어북</label>
              <div class="finner">${lore.map((c, j) => (c.mode !== 'folder' && c.folder === e.key ? `<div class="item" data-j="${j}"><span class="name">${esc(c.comment || c.key || '(제목 없음)')}</span></div>` : '')).join('') || '<div style="opacity:.6;padding:6px">비어 있습니다.</div>'}</div>
              <div class="row"><span style="flex:1"></span><button class="act del" id="delLore">폴더 삭제 (안의 항목 포함)</button></div>` : e ? `
              <label>제목(메모)</label><input type="text" id="lComment" value="${esc(e.comment)}">
              <button class="keys-toggle" id="keysToggle">${keysOpen ? '▾' : '▸'} 활성화 키 / 보조 키</button>
              ${keysOpen ? `<div class="keys"><label>활성화 키 (쉼표로 구분)</label><input type="text" id="lKey" value="${esc(e.key)}">
              <label>보조 키 (멀티플 키 사용 시)</label><input type="text" id="lSecond" value="${esc(e.secondkey)}"></div>` : ''}
              <label>배치 순서</label><input type="number" id="lOrder" value="${Number(e.insertorder ?? 100)}">
              <div class="row">
                <label><input type="checkbox" id="lAlways" ${e.alwaysActive ? 'checked' : ''}> 항상 활성화</label>
                <label><input type="checkbox" id="lSel" ${e.selective ? 'checked' : ''}> 멀티플 키</label>
              </div>
              <label>내용</label><textarea id="lContent" spellcheck="false"></textarea>
              <div class="row"><span style="flex:1"></span><button class="act del" id="delLore">삭제</button></div>` : '<div style="opacity:.6;padding:10px">선택된 항목이 없습니다.</div>'}
            </div>
          </div>`;

        document.getElementById('addLore').onclick = () => {
          const cf = e ? (isFolder ? e.key : e.folder) : '';
          lore.push({
            ...(cf ? { folder: cf } : {}),
            key: '', comment: '새 항목', content: '', mode: 'normal',
            insertorder: 100, alwaysActive: false, secondkey: '', selective: false,
          });
          loreSel = lore.length - 1;
          render();
        };
        document.getElementById('addFolder').onclick = () => {
          lore.push({ key: 'folder:' + crypto.randomUUID(), comment: '새 폴더', content: '', mode: 'folder', insertorder: 100, alwaysActive: false, secondkey: '', selective: false });
          loreSel = lore.length - 1;
          render();
        };
        main.querySelector('.list').scrollTop = listScroll;
        document.getElementById('listToggle').onclick = () => { listHidden = !listHidden; renderLore(); };
        main.querySelectorAll('.list .item').forEach((el) => {
          el.onclick = () => {
            const it = lore[Number(el.dataset.i)];
            loreSel = Number(el.dataset.i);
            renderLore();
          };
          const fd = el.querySelector('.fold');
          if (fd) {
            fd.onclick = (ev) => {
              ev.stopPropagation();
              const k = lore[Number(el.dataset.i)].key;
              if (collapsed.has(k)) collapsed.delete(k); else collapsed.add(k);
              renderLore();
            };
          }
          el.querySelector('.grip').onpointerdown = (ev) => startDrag(ev, el);
          const sun = el.querySelector('.sun');
          if (sun) {
            sun.onclick = (ev) => {
              ev.stopPropagation();
              const l = lore[Number(el.dataset.i)];
              l.alwaysActive = !l.alwaysActive;
              // RisuAI와 동일: 폴더를 토글하면 안의 로어북도 같이 바뀜
              if (l.mode === 'folder') lore.forEach((c) => { if (c.folder === l.key) c.alwaysActive = l.alwaysActive; });
              renderLore();
            };
          }
          el.querySelector('.grip').onclick = (ev) => ev.stopPropagation();
        });
        main.querySelectorAll('.finner .item').forEach((el) => {
          el.onclick = () => { loreSel = Number(el.dataset.j); renderLore(); };
        });
        if (!e) return;
        if (!isFolder) {
          const content = document.getElementById('lContent');
          content.value = e.content ?? '';
          attachHl(content);
          content.oninput = () => { e.content = content.value; };
        }
        document.getElementById('lComment').oninput = (x) => {
          e.comment = x.target.value;
          const it = main.querySelector('.list .item.on .name');
          if (it) it.textContent = e.comment || e.key || '(제목 없음)';
        };
        document.getElementById('delLore').onclick = () => {
          const pop = document.createElement('div');
          pop.className = 'pop';
          pop.innerHTML = `<div class="pbox"><div>${isFolder ? '폴더와 안의 항목을 모두' : '이 항목을'} 삭제할까요?</div><div class="row" style="justify-content:flex-end"><button class="act close">취소</button><button class="act del">삭제</button></div></div>`;
          document.body.appendChild(pop);
          pop.querySelector('.close').onclick = () => pop.remove();
          pop.onclick = (ev) => { if (ev.target === pop) pop.remove(); };
          pop.querySelector('.del').onclick = () => {
            pop.remove();
            if (isFolder) {
              const k = e.key;
              for (let i = lore.length - 1; i >= 0; i--) if (i === loreSel || lore[i].folder === k) lore.splice(i, 1);
            } else lore.splice(loreSel, 1);
            render();
          };
        };
        if (isFolder) return;
        document.getElementById('keysToggle').onclick = () => { keysOpen = !keysOpen; renderLore(); };
        if (keysOpen) {
          document.getElementById('lKey').oninput = (x) => { e.key = x.target.value; };
          document.getElementById('lSecond').oninput = (x) => { e.secondkey = x.target.value; };
        }
        document.getElementById('lOrder').oninput = (x) => { e.insertorder = Number(x.target.value) || 0; };
        document.getElementById('lAlways').onchange = (x) => { e.alwaysActive = x.target.checked; };
        document.getElementById('lSel').onchange = (x) => { e.selective = x.target.checked; };
      }

      function render() {
        renderTabs();
        if (isBook(cur)) renderLore(); else if (cur === 'alt') renderAlt(); else renderText();
      }
      render();

      // 변경 즉시 자동 저장 (입력 후 0.5초 뒤, 내용이 바뀐 경우에만)
      const snapshot = () => JSON.stringify([values, books.lore.arr, books.clore.arr, alts]);
      let savedSnap = snapshot();
      let timer = null;
      let chain = Promise.resolve();

      const saveNow = () => {
        commitText();
        const snap = snapshot();
        if (snap === savedSnap) return chain;
        savedSnap = snap;
        const data = JSON.parse(snap);
        chain = chain.then(async () => {
          try {
            const latest = await risuai.getCharacterFromIndex(charIdx);
            FIELDS.forEach((f) => { latest[f.key] = data[0][f.key]; });
            latest.globalLore = data[1];
            latest.alternateGreetings = data[3];
            await risuai.setCharacterToIndex(charIdx, latest);
            const latestChat = await risuai.getChatFromIndex(charIdx, chatIdx);
            if (latestChat) {
              latestChat.note = data[0].note;
              latestChat.localLore = data[2];
              await risuai.setChatToIndex(charIdx, chatIdx, latestChat);
            }
          } catch (err) {
            savedSnap = '';
            await risuai.log('자동 저장 실패: ' + err);
          }
        });
        return chain;
      };
      const scheduleSave = () => { clearTimeout(timer); timer = setTimeout(saveNow, 500); };
      for (const t of ['input', 'change', 'click', 'pointerup']) document.body.addEventListener(t, scheduleSave, sig);
      const flush = async () => { clearTimeout(timer); await saveNow(); };

      document.getElementById('close').onclick = async () => {
        await flush();
        shown = false;
        await risuai.hideContainer();
      };

      editor = { charIdx, name: char.name ?? '', flush, tab: () => cur };
      document.getElementById('botList').onscroll = (ev) => { botScroll = ev.target.scrollTop; };
      document.getElementById('botToggle').onclick = () => { botsOpen = !botsOpen; renderBots(); };
      renderBots();
      return true;
    }
  }

  await risuai.registerButton(
    { name: '팝업 편집기', icon: ICON, iconType: 'html', location: 'hamburger', id: 'desc-editor-hamburger' },
    openEditor
  );

  await risuai.registerButton(
    { name: '팝업 편집기', icon: ICON, iconType: 'html', location: 'chat', id: 'desc-editor-chat' },
    openEditor
  );

  // 단축키: Ctrl+Shift+A (포커스된 입력칸 정보를 API가 주지 않아 전역 단축키로 동작)
  const rootDoc = await risuai.getRootDocument();
  await rootDoc.addEventListener('keydown', (e) => {
    if (e.ctrlKey && !e.altKey && !e.metaKey && e.shiftKey && e.code === 'KeyA') openEditor();
    // 포커스가 RisuAI 본 화면에 있을 때 누른 Esc
    if (e.key === 'Escape' && shown) onEsc();
  });

  // Esc: 확인 창이 떠 있으면 취소, 아니면 편집기 닫기(저장 후)
  function onEsc() {
    const pop = document.querySelector('.pop');
    if (pop) { pop.remove(); return; }
    document.getElementById('close')?.click();
  }
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || e.isComposing) return;
    onEsc();
  });

  await risuai.registerSetting('팝업 편집기', openEditor, ICON, 'html', 'desc-editor-setting');

  // 편집기가 닫혀 있는 동안에도 RisuAI에서 선택한 봇을 기록
  await loadRecent();
  let lastIdx = null;
  const poll = async () => {
    try {
      const idx = await risuai.getCurrentCharacterIndex();
      if (idx !== lastIdx) { lastIdx = idx; await recordBot(idx); }
    } catch { /* 다음 주기에 다시 시도 */ }
  };
  await poll();
  setInterval(poll, 1500);
})();
