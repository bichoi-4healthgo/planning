// 사이드바 현재 위치 표시
(() => {
  const links = [...document.querySelectorAll('aside a[href^="#"]')];
  const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver(es => {
    es.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(l => l.classList.remove('on'));
      map.get(e.target.id)?.classList.add('on');
    });
  }, { rootMargin: '-80px 0px -70% 0px' });
  map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
})();

// 각주 (나무위키식): 본문 [1]에 마우스를 올리면 내용이 뜨고, 누르면 맨 아래 각주로 이동해요.
(() => {
  const refs = document.querySelectorAll('sup.fn a[href^="#"]');
  if (!refs.length) return;
  const pop = Object.assign(document.createElement('div'), { className:'fn-pop', role:'tooltip' });
  document.body.append(pop);
  let hideT;
  const hide = () => { hideT = setTimeout(() => pop.classList.remove('on'), 150); };
  const keep = () => clearTimeout(hideT);
  refs.forEach(a => {
    const show = () => {
      const li = document.getElementById(a.getAttribute('href').slice(1));
      if (!li) return;
      keep();
      pop.innerHTML = `<span class="num">${a.textContent.replace(/[\[\]]/g, '')}</span>` + li.querySelector('.fn-body').innerHTML;
      pop.classList.add('on');
      const vw = document.documentElement.clientWidth, r = a.getBoundingClientRect(), w = Math.min(380, vw - 24);
      pop.style.width = w + 'px';
      pop.style.left = Math.max(12, Math.min(r.left + scrollX - 20, scrollX + vw - w - 12)) + 'px';
      pop.style.top = (r.bottom + scrollY + 8) + 'px';
    };
    a.addEventListener('mouseenter', show);
    a.addEventListener('focus', show);
    a.addEventListener('mouseleave', hide);
    a.addEventListener('blur', hide);
  });
  pop.addEventListener('mouseenter', keep);
  pop.addEventListener('mouseleave', hide);
})();

// 팝업: data-dialog="아이디" 버튼으로 열고, data-close 버튼, 바깥 클릭, Esc로 닫아요.
(() => {
  document.querySelectorAll('[data-dialog]').forEach(b => b.addEventListener('click', () => {
    document.getElementById(b.dataset.dialog)?.showModal();
  }));
  document.querySelectorAll('dialog.modal').forEach(d => {
    d.querySelectorAll('[data-close]').forEach(c => c.addEventListener('click', () => d.close()));
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
  });
})();
