/* =========================================================
   공통 Alert(얼럿) 모달 — 바닐라 JS 클래스 (jQuery 불필요)

   사용법:
     Alert.confirm({ title, desc, cancelText, confirmText, onConfirm, onCancel });
     Alert.info({ title, desc, confirmText, onConfirm });
     Alert.open({ ... });   // 저수준 직접 호출

   필요 스타일 : /css/alert.css
   참고 퍼블리싱: /common/componets/alert.html
========================================================= */
(() => {
  'use strict';

  class AlertModal {
    // 기본 안내 아이콘 (info 용)
    static INFO_ICON =
      '<svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<circle cx="18" cy="18" r="18" fill="#f1f1f5"/>' +
      '<path d="M18 11.25V20.25" stroke="#95959c" stroke-width="4.5" stroke-linecap="round"/>' +
      '<circle cx="18" cy="27" r="2.25" fill="#95959c"/>' +
      '</svg>';

    // 문자열을 \n 기준으로 안전하게(textContent) 줄바꿈 처리해 엘리먼트에 추가
    #appendMultiline(el, str) {
      const text = str == null ? '' : String(str);
      text.split('\n').forEach((line, i) => {
        if (i > 0) el.appendChild(document.createElement('br'));
        el.appendChild(document.createTextNode(line));
      });
    }

    #createButton(label, variant, onClick) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `c-alert-btn c-alert-btn--${variant}`;
      btn.textContent = label;
      btn.addEventListener('click', onClick);
      return btn;
    }

    // Lottie 아이콘 생성 (lottie-web 미로드 시 기본 SVG 아이콘으로 폴백)
    #createLottie(opts) {
      const size = opts.lottieSize || 36;

      if (!window.lottie) {
        console.warn('[Alert] lottie-web 가 로드되지 않아 기본 아이콘으로 대체합니다. (https://cdnjs.com/libraries/lottie-web)');
        const fallback = document.createElement('span');
        fallback.className = 'c-alert-icon';
        fallback.innerHTML = AlertModal.INFO_ICON;
        return fallback;
      }

      const box = document.createElement('div');
      box.className = 'c-alert-lottie';
      box.style.width = `${size}px`;
      box.style.height = `${size}px`;

      window.lottie.loadAnimation({
        container: box,
        renderer: 'svg',
        loop: opts.lottieLoop !== false,
        autoplay: true,
        path: opts.lottie
      });
      return box;
    }

    /**
     * 공통 Alert 생성
     * @param {Object} opts
     * @param {string} opts.title          메인 메시지 (필수, \n 줄바꿈 지원)
     * @param {string} [opts.desc]         보조 설명(미들 타이틀)
     * @param {boolean|string} [opts.icon] true = 기본 안내 아이콘, 직접 SVG 문자열 전달 가능
     * @param {string} [opts.lottie]       Lottie JSON 경로. 지정 시 아이콘 대신 애니메이션 노출 (lottie-web 필요)
     * @param {number} [opts.lottieSize=36] Lottie 아이콘 크기(px)
     * @param {boolean} [opts.lottieLoop=true] Lottie 반복 재생 여부
     * @param {string} [opts.confirmText='확인']
     * @param {string} [opts.cancelText]   지정 시 취소 버튼 노출 (2버튼)
     * @param {Function} [opts.onConfirm]
     * @param {Function} [opts.onCancel]
     * @returns {HTMLElement} overlay 엘리먼트
     */
    open(opts = {}) {
      const overlay = document.createElement('div');
      overlay.className = 'c-alert-overlay';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');

      const box = document.createElement('div');
      box.className = 'c-alert';

      // 본문 (아이콘/Lottie + 타이틀 + 설명)
      const body = document.createElement('div');
      body.className = 'c-alert-body';

      if (opts.lottie) {
        body.appendChild(this.#createLottie(opts));
      } else if (opts.icon) {
        const icon = document.createElement('span');
        icon.className = 'c-alert-icon';
        icon.innerHTML = opts.icon === true ? AlertModal.INFO_ICON : opts.icon;
        body.appendChild(icon);
      }

      const title = document.createElement('p');
      title.className = 'c-alert-title';
      this.#appendMultiline(title, opts.title);
      body.appendChild(title);

      if (opts.desc) {
        const desc = document.createElement('p');
        desc.className = 'c-alert-desc';
        this.#appendMultiline(desc, opts.desc);
        body.appendChild(desc);
      }

      // 버튼
      const btns = document.createElement('div');
      btns.className = 'c-alert-btns';

      if (typeof opts.cancelText === 'string' && opts.cancelText.length > 0) {
        btns.appendChild(this.#createButton(opts.cancelText, 'cancel',
          () => this.close(overlay, opts.onCancel)));
      }
      btns.appendChild(this.#createButton(opts.confirmText || '확인', 'confirm',
        () => this.close(overlay, opts.onConfirm)));

      box.append(body, btns);
      overlay.appendChild(box);
      document.body.appendChild(overlay);

      // 딤(오버레이) 클릭 시 닫기 = 취소
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) this.close(overlay, opts.onCancel);
      });

      // ESC 닫기 = 취소
      const onKeydown = (e) => {
        if (e.key === 'Escape') this.close(overlay, opts.onCancel);
      };
      overlay._onKeydown = onKeydown;
      document.addEventListener('keydown', onKeydown);

      // 트랜지션을 위해 다음 프레임에 is-open 부여
      requestAnimationFrame(() => overlay.classList.add('is-open'));

      return overlay;
    }

    close(overlay, cb) {
      if (!overlay || overlay._closing) return;
      overlay._closing = true;

      if (overlay._onKeydown) {
        document.removeEventListener('keydown', overlay._onKeydown);
      }
      overlay.classList.remove('is-open');
      setTimeout(() => {
        overlay.remove();
        if (typeof cb === 'function') cb();
      }, 200);
    }

    // 취소/확인 2버튼 컨펌
    confirm(opts = {}) {
      return this.open({cancelText: '취소', confirmText: '확인', ...opts});
    }

    // 확인 1버튼 안내 (아이콘 기본 노출)
    info(opts = {}) {
      return this.open({icon: true, confirmText: '확인', ...opts});
    }
  }

  // 전역 싱글턴 인스턴스 + 클래스 노출
  window.Alert = new AlertModal();
  window.AlertModal = AlertModal;
})();
