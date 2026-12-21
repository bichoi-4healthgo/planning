(() => {
  const deck = document.querySelector('#report-deck');
  const opener = document.querySelector('#deck-open');
  const slides = [...deck.querySelectorAll('.deck-slide')];
  const previous = document.querySelector('#deck-prev');
  const next = document.querySelector('#deck-next');
  const count = document.querySelector('#deck-count');
  const progress = document.querySelector('#deck-progress');
  let current = 0;

  // 슬라이드마다 머리(로고, 목차 탭)와 꼬리(쪽 번호)를 붙여요. 탭을 누르면 그 묶음의 첫 슬라이드로 가요
  const tabs = [...new Set(slides.map(slide => slide.dataset.tab))];
  slides.forEach((slide, position) => {
    const box = slide.querySelector('.s-in');
    const head = document.createElement('header');
    head.className = 's-head';
    head.innerHTML = '<span class="s-logo">외국인 건강검진 의료관광</span><nav class="s-tabs" aria-label="발표 목차">' +
      tabs.map(name => `<button type="button" data-go="${slides.findIndex(s => s.dataset.tab === name)}"${name === slide.dataset.tab ? ' class="on" aria-current="true"' : ''}>${name}</button>`).join('') +
      '</nav>';
    const foot = document.createElement('footer');
    foot.className = 's-foot';
    foot.innerHTML = `<span>외국인 건강검진 의료관광 사업 기획 보고 | 2026년 12월</span><span>Page ${String(position + 1).padStart(2, '0')}</span>`;
    box.prepend(head);
    box.append(foot);
  });
  deck.addEventListener('click', event => {
    const tab = event.target.closest('[data-go]');
    if (tab) show(Number(tab.dataset.go));
  });

  function show(index) {
    current = Math.max(0, Math.min(index, slides.length - 1));
    slides.forEach((slide, position) => { slide.hidden = position !== current; });
    count.textContent = `${current + 1} / ${slides.length}`;
    progress.max = slides.length;
    progress.value = current + 1;
    previous.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    deck.scrollTop = 0;
  }

  opener.addEventListener('click', () => {
    show(0);
    document.documentElement.style.overflow = 'hidden'; // 미리보기가 열려 있는 동안 뒤 페이지는 스크롤되지 않게 막아요
    deck.showModal();
    // Keep the modal presentation available even if fullscreen is denied.
    document.documentElement.requestFullscreen?.().catch(() => {});
  });

  document.querySelector('#deck-close').addEventListener('click', () => deck.close());
  previous.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  deck.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
    if (document.fullscreenElement === document.documentElement) document.exitFullscreen().catch(() => {});
    opener.focus();
  });
  document.addEventListener('fullscreenchange', () => {
    if (deck.open && !document.fullscreenElement) deck.close();
  });

  document.addEventListener('keydown', event => {
    if (!deck.open || event.altKey || event.ctrlKey || event.metaKey) return;
    switch (event.key) {
      case 'ArrowRight':
      case 'PageDown': show(current + 1); break;
      case 'ArrowLeft':
      case 'PageUp': show(current - 1); break;
      case 'Home': show(0); break;
      case 'End': show(slides.length - 1); break;
      case 'Escape': deck.close(); break;
      default: return;
    }
    event.preventDefault();
  });
})();

