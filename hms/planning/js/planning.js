/* 화면계획서 공통 스크립트 (planning/index.html, planning/menu/{메뉴}/{버전}.html)
   - 메뉴 · 버전 데이터 : js/versions.js (window.PLANNING_MENUS)
   - index.html : 왼쪽 헤더 메뉴(그룹 > 메뉴) + 메뉴를 누르면 그 메뉴의 버전 목록 (#{slug})
   - 버전 문서 : 목차(이 버전의 화면) + 버전 표시
   - 와이어프레임 : .wf-app[data-menu] 왼쪽 메뉴·상단 헤더, .wf-table[data-rows] 빈 행 자동 생성 */
(() => {
  const MENUS = window.PLANNING_MENUS || [];
  // planning 폴더 경로 (js/planning.js 기준 한 단계 위) — 어느 깊이의 페이지에서 불러도, 하위 경로로 배포돼도 동작
  const BASE = new URL('../', document.currentScript.src).href;
  const latest = (m) => m.versions[m.versions.length - 1] || null;
  const esc = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // 서비스 왼쪽 메뉴 (와이어프레임용) — versions.js 의 그룹 · 메뉴 순서 그대로
  // common: true 인 문서(공통 정책)는 실제 서비스 메뉴가 아니라서 와이어프레임 메뉴에서 뺌
  const SERVICE_MENU = [];
  MENUS.filter((m) => !m.common).forEach((m) => {
    let g = SERVICE_MENU.find((x) => x[0] === m.group);
    if (!g) { g = [m.group, []]; SERVICE_MENU.push(g); }
    g[1].push(m.name);
  });

  /* ---------- 1) 와이어프레임 공통부 ---------- */
  document.querySelectorAll('.wf-app[data-menu]').forEach((app) => {
    const active = app.dataset.menu;
    const side = document.createElement('div');
    side.className = 'wf-side';
    side.innerHTML = '<div class="wf-side-logo"></div>' + SERVICE_MENU.map(([grp, items]) =>
      `<div class="wf-side-grp">${grp}</div>` +
      items.map((it) => `<div class="wf-side-item${it === active ? ' is-active' : ''}">${it}</div>`).join('')).join('');
    app.prepend(side);
    const main = app.querySelector('.wf-main');
    if (main && !main.querySelector('.wf-top')) {
      const top = document.createElement('div');
      top.className = 'wf-top';
      top.innerHTML = '<span class="wf-t is-strong">홍길동 ▾</span><span class="wf-t">60:00 ⏱</span><span class="wf-btn">로그인 연장</span><span class="wf-ico">🔔</span>';
      main.prepend(top);
    }
  });
  document.querySelectorAll('.wf-table[data-rows]').forEach((tbl) => {
    const cols = tbl.querySelectorAll('.wf-th').length;
    tbl.style.setProperty('--cols', cols);
    const frag = document.createDocumentFragment();
    for (let r = 0; r < (Number(tbl.dataset.rows) || 3) * cols; r++) {
      const cell = document.createElement('span');
      cell.innerHTML = '<i class="wf-line" style="width:' + (50 + ((r * 37) % 45)) + '%"></i>';
      frag.appendChild(cell);
    }
    tbl.appendChild(frag);
  });

  /* ---------- 2) 버전 문서 : 목차 + 버전 표시 ---------- */
  const doc = document.querySelector('.pl[data-menu-slug]');
  if (doc) {
    const m = MENUS.find((x) => x.slug === doc.dataset.menuSlug);
    const v = m && m.versions.find((x) => x.version === doc.dataset.version);
    const badge = document.querySelector('[data-doc="version-badge"]');
    if (badge && v) {
      const isLatest = latest(m) === v;
      badge.innerHTML = `${esc(v.version)} · ${esc(v.date)}${isLatest ? ' <span class="is-latest">최신</span>' : ' <span class="is-old">이전 버전</span>'}`;
    }
    const toc = document.getElementById('pl-toc-list');
    document.querySelectorAll('.pl-screen').forEach((s) => {
      const a = document.createElement('a');
      a.className = 'pl-toc-link';
      a.href = '#' + s.id;
      a.innerHTML = `${esc(s.dataset.name)}<small>${esc(s.dataset.code)}</small>`;
      toc.appendChild(a);
    });
    // 스크롤 위치 표시
    const links = [...document.querySelectorAll('#pl-toc-list .pl-toc-link')];
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) links.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === '#' + en.target.id));
    }), { rootMargin: '-30% 0px -60% 0px' });
    document.querySelectorAll('.pl-screen').forEach((s) => io.observe(s));
  }

  /* ---------- 3) index : 헤더 메뉴 + 버전 목록 ---------- */
  const nav = document.getElementById('pl-menu');
  const view = document.getElementById('pl-view');
  if (!nav || !view) return;

  // 왼쪽 메뉴 : 그룹 > 메뉴 (현재 버전 표시) — 공통 정책 문서도 포함
  [...new Set(MENUS.map((m) => m.group))].forEach((grp) => {
    const g = document.createElement('p');
    g.className = 'pl-toc-group';
    g.textContent = grp;
    nav.appendChild(g);
    MENUS.filter((m) => m.group === grp).forEach((m) => {
      const v = latest(m);
      const a = document.createElement('a');
      a.className = 'pl-toc-link';
      a.href = '#' + m.slug;
      a.dataset.route = m.slug;
      a.innerHTML = `${esc(m.name)}<small>${v ? esc(v.version) + ' · ' + esc(v.date) : '작성 예정'}</small>`;
      nav.appendChild(a);
    });
  });

  const fileUrl = (f) => BASE + f;
  const versionRows = (m, min = 10) => {
    const rows = [...m.versions].reverse().map((v, i) => `
      <tr${i === 0 ? ' class="is-latest"' : ''}><td>${esc(v.version)}</td><td>${esc(v.date)}</td><td class="is-left">${esc(v.desc)}</td><td>${esc(v.author)}</td><td>${esc(v.reviewer)}</td>
      <td><a class="pl-link" href="${fileUrl(v.file)}">보기</a></td></tr>`);
    for (let i = rows.length; i < min; i++) rows.push('<tr><td></td><td></td><td class="is-left"></td><td></td><td></td><td></td></tr>');
    return rows.join('');
  };

  // 메뉴 1개 : 버전관리 (문서 정보 + 버전 이력)
  const renderMenu = (m) => {
    const v = latest(m);
    view.innerHTML = `
      <p class="pl-doc-path">${esc(m.group)} &gt; ${esc(m.name)}</p>
      <h1 class="pl-doc-tit">${esc(m.name)} · 버전관리</h1>
      <table class="pl-doc-info">
        <tr><td colspan="2" class="is-big">쏙케어 HMS</td><td colspan="4" class="is-big">Storyboard</td></tr>
        <tr><th>SYSTEM</th><td>HMS (기업 보건관리)</td><th>문서명</th><td>${esc(m.group)} &gt; ${esc(m.name)}</td><th>작성일</th><td>${v ? esc(v.date) : '-'}</td></tr>
        <tr><th>TASK</th><td>설계 &amp; 기획</td><th>포함 화면</th><td>${m.screens.length ? esc(m.screens.join(', ')) : '-'}</td><th>현재 버전</th><td>${v ? esc(v.version) : '-'}</td></tr>
      </table>
      ${v ? `<div class="pl-doc-actions"><a class="pl-btn" href="${fileUrl(v.file)}">최신 버전 보기 (${esc(v.version)})</a></div>` : '<p class="pl-note">아직 작성된 화면계획서가 없습니다. 작성하면 js/versions.js 에 첫 버전을 등록하세요.</p>'}
      <table class="pl-ver">
        <colgroup><col style="width:90px"><col style="width:130px"><col><col style="width:100px"><col style="width:110px"><col style="width:80px"></colgroup>
        <thead><tr><th>버전</th><th>제/개정일자</th><th>제/개정내용</th><th>작성자</th><th>검토/승인자</th><th>문서</th></tr></thead>
        <tbody>${versionRows(m)}</tbody>
      </table>
      ${v ? renderCompareShell(m) : ''}`;
    if (v) initCompare(m);
  };

  /* ---------- 4) 버전 비교 (git에서 두 커밋 비교하듯) ----------
     기본 : 바로 이전 버전 ↔ 최신 버전 (versions.js에 새 버전을 추가하면 자동으로 최신 기준)
     두 버전 문서를 읽어 화면 단위로 정보 · Description · Check Point · 와이어프레임 요소를 비교 */
  const renderCompareShell = (m) => {
    const opts = (sel) => m.versions.map((x) => `<option value="${esc(x.version)}"${x.version === sel ? ' selected' : ''}>${esc(x.version)} (${esc(x.date)})</option>`).join('');
    const n = m.versions.length;
    const base = n > 1 ? m.versions[n - 2].version : m.versions[0].version;
    const head = m.versions[n - 1].version;
    return `
      <div class="pl-cmp">
        <div class="pl-cmp-head">
          <h2 class="pl-cmp-tit">버전 비교</h2>
          <div class="pl-cmp-pick">
            <label>기준 <select data-cmp="base">${opts(base)}</select></label>
            <span class="pl-cmp-arrow">→</span>
            <label>비교 <select data-cmp="head">${opts(head)}</select></label>
          </div>
        </div>
        <div class="pl-cmp-body" data-cmp="body"></div>
      </div>`;
  };

  const docCache = {};
  const loadDoc = (file) => (docCache[file] ||= fetch(fileUrl(file)).then((r) => r.text()).then((t) => new DOMParser().parseFromString(t, 'text/html')));
  const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();

  // 버전 문서 1개 → 화면별 비교용 데이터
  const parseDoc = (d) => {
    const out = {};
    d.querySelectorAll('.pl-screen').forEach((s) => {
      const info = {};
      s.querySelectorAll('.sd-head th').forEach((th) => { info[clean(th.textContent)] = clean(th.nextElementSibling && th.nextElementSibling.textContent); });
      const desc = {};
      s.querySelectorAll('.sd-desc li').forEach((li) => {
        const no = clean(li.querySelector('.sd-no').textContent);
        const t = clean(li.querySelector('p').textContent);
        if (t) desc[no] = t;
      });
      const cp = [...s.querySelectorAll('.sd-cp p')].map((p) => clean(p.textContent)).filter(Boolean);
      // 와이어프레임 요소 : 글자가 있는 맨 안쪽 요소 (자동 생성되는 왼쪽 메뉴·상단 헤더·번호 마커 제외)
      const wf = new Set();
      s.querySelectorAll('.sd-wf *').forEach((el) => {
        if (el.children.length || el.closest('.wf-side, .wf-top') || el.classList.contains('wf-mk')) return;
        const t = clean(el.textContent);
        if (t) wf.add(t);
      });
      out[s.dataset.code] = { name: s.dataset.name, info, desc, cp, wf };
    });
    return out;
  };

  const diffScreens = (a, b) => {
    const rows = [];
    const codes = [...new Set([...Object.keys(a), ...Object.keys(b)])];
    codes.forEach((code) => {
      const A = a[code], B = b[code];
      const name = (B || A).name;
      if (!A) { rows.push({ code, name, part: '화면', key: '', type: 'add', before: '', after: '화면 추가' }); return; }
      if (!B) { rows.push({ code, name, part: '화면', key: '', type: 'del', before: '화면 삭제', after: '' }); return; }
      ['Page Title', 'Screen Path', 'Related ID'].forEach((k) => {
        if ((A.info[k] || '') !== (B.info[k] || '')) rows.push({ code, name, part: '화면 정보', key: k, type: 'mod', before: A.info[k], after: B.info[k] });
      });
      const nos = [...new Set([...Object.keys(A.desc), ...Object.keys(B.desc)])].sort((x, y) => x - y);
      nos.forEach((no) => {
        const x = A.desc[no], y = B.desc[no];
        if (x === y) return;
        rows.push({ code, name, part: 'Description', key: no, type: !x ? 'add' : !y ? 'del' : 'mod', before: x || '', after: y || '' });
      });
      A.cp.filter((t) => !B.cp.includes(t)).forEach((t) => rows.push({ code, name, part: 'Check Point', key: '', type: 'del', before: t, after: '' }));
      B.cp.filter((t) => !A.cp.includes(t)).forEach((t) => rows.push({ code, name, part: 'Check Point', key: '', type: 'add', before: '', after: t }));
      const wfDel = [...A.wf].filter((t) => !B.wf.has(t));
      const wfAdd = [...B.wf].filter((t) => !A.wf.has(t));
      if (wfDel.length || wfAdd.length) rows.push({ code, name, part: '와이어프레임', key: '', type: 'mod', before: wfDel.join(', '), after: wfAdd.join(', '), isWf: true });
    });
    return rows;
  };

  const TYPE = { add: '추가', del: '삭제', mod: '변경' };
  const initCompare = (m) => {
    const box = view.querySelector('.pl-cmp');
    const body = box.querySelector('[data-cmp="body"]');
    const selBase = box.querySelector('[data-cmp="base"]');
    const selHead = box.querySelector('[data-cmp="head"]');
    const run = () => {
      const va = m.versions.find((x) => x.version === selBase.value);
      const vb = m.versions.find((x) => x.version === selHead.value);
      if (m.versions.length < 2) {
        body.innerHTML = '<p class="pl-cmp-empty">비교할 이전 버전이 없습니다. 새 버전을 등록하면 "바로 이전 버전 → 최신 버전" 변경 내역이 여기에 자동으로 나옵니다.</p>';
        return;
      }
      if (va === vb) { body.innerHTML = '<p class="pl-cmp-empty">같은 버전입니다. 서로 다른 두 버전을 고르세요.</p>'; return; }
      body.innerHTML = '<p class="pl-cmp-empty">비교 중…</p>';
      Promise.all([loadDoc(va.file), loadDoc(vb.file)]).then(([da, db]) => {
        const rows = diffScreens(parseDoc(da), parseDoc(db));
        const sum = { add: 0, del: 0, mod: 0 };
        rows.forEach((r) => { sum[r.type]++; });
        body.innerHTML = `
          <div class="pl-cmp-sum">
            <span><b>${esc(va.version)}</b> (${esc(va.date)}) → <b>${esc(vb.version)}</b> (${esc(vb.date)})</span>
            <span class="pl-cmp-tag is-add">추가 ${sum.add}</span><span class="pl-cmp-tag is-del">삭제 ${sum.del}</span><span class="pl-cmp-tag is-mod">변경 ${sum.mod}</span>
            <span class="pl-cmp-links"><a class="pl-link" href="${fileUrl(va.file)}" target="_blank">${esc(va.version)} 문서</a> · <a class="pl-link" href="${fileUrl(vb.file)}" target="_blank">${esc(vb.version)} 문서</a></span>
          </div>
          <p class="pl-cmp-note">${esc(vb.version)} 개정내용 : ${esc(vb.desc)}</p>
          ${rows.length ? `
          <table class="pl-ver pl-cmp-tbl">
            <colgroup><col style="width:170px"><col style="width:120px"><col style="width:70px"><col style="width:70px"><col><col></colgroup>
            <thead><tr><th>화면</th><th>구분</th><th>No</th><th>상태</th><th>${esc(va.version)} (이전)</th><th>${esc(vb.version)} (변경 후)</th></tr></thead>
            <tbody>${rows.map((r) => `
              <tr><td class="is-left">${esc(r.code)}<br><small>${esc(r.name)}</small></td><td>${esc(r.part)}</td><td>${esc(r.key)}</td>
              <td><span class="pl-cmp-tag is-${r.type}">${TYPE[r.type]}</span></td>
              <td class="is-left pl-cmp-before">${r.isWf && r.before ? '빠진 요소 : ' : ''}${esc(r.before)}</td>
              <td class="is-left pl-cmp-after">${r.isWf && r.after ? '새 요소 : ' : ''}${esc(r.after)}</td></tr>`).join('')}
            </tbody>
          </table>` : '<p class="pl-cmp-empty">두 버전의 화면 내용이 같습니다.</p>'}`;
      }).catch(() => { body.innerHTML = '<p class="pl-cmp-empty">버전 문서를 불러오지 못했습니다. 파일 경로(versions.js의 file)를 확인하세요.</p>'; });
    };
    selBase.addEventListener('change', run);
    selHead.addEventListener('change', run);
    run();
  };

  // 전체 메뉴 현황
  const renderHome = () => {
    view.innerHTML = `
      <h1 class="pl-doc-tit">쏙케어 HMS 화면계획서</h1>
      <p class="pl-doc-desc">서비스 헤더 메뉴 기준으로 메뉴마다 버전을 관리합니다. 왼쪽 메뉴를 누르면 그 메뉴의 버전 목록이 나오고, 버전을 누르면 그 버전의 화면계획서가 열립니다.</p>
      <table class="pl-ver">
        <colgroup><col style="width:110px"><col style="width:170px"><col><col style="width:100px"><col style="width:130px"></colgroup>
        <thead><tr><th>그룹</th><th>메뉴</th><th>최종 개정내용</th><th>현재 버전</th><th>최종 개정일</th></tr></thead>
        <tbody>${MENUS.map((m) => { const v = latest(m); return `
          <tr><td>${esc(m.group)}</td><td class="is-left"><a class="pl-link" href="#${m.slug}">${esc(m.name)}</a></td><td class="is-left">${v ? esc(v.desc) : '작성 예정'}</td><td>${v ? esc(v.version) : '-'}</td><td>${v ? esc(v.date) : '-'}</td></tr>`; }).join('')}
        </tbody>
      </table>
      <p class="pl-note">공통 : 모든 화면은 상단 헤더(프로필, 로그아웃, 세션 타이머 60:00, 로그인 연장, 알림)와 왼쪽 메뉴를 같이 씁니다. 기준 해상도 FHD 1920, 브라우저 화면 폭 2560px 이상에서는 크게 세트(본문 16px · 버튼 48px).</p>`;
  };

  const route = () => {
    const slug = decodeURIComponent(location.hash.slice(1));
    const m = MENUS.find((x) => x.slug === slug);
    if (m) renderMenu(m); else renderHome();
    nav.parentElement.querySelectorAll('.pl-toc-link').forEach((a) => a.classList.toggle('is-active', (a.dataset.route || '') === (m ? m.slug : '')));
    window.scrollTo(0, 0);
  };
  window.addEventListener('hashchange', route);
  route();
})();
