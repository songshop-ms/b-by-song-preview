// b by song (비바이송) — 직관형 아티스트 탭 & 크로스-탭 자동 이동 컨트롤러

(function () {
  const DATA = window.BBYSONG_GUIDE;
  let activeArtistId = 'jiyeon'; // 기본: 대표원장 송지연
  let activeTechFilter = 'all';  // 'all' | 'embo' | 'combo' | 'ombre' | 'hairstroke'

  function getArtist(id = activeArtistId) {
    return DATA.artists.find((a) => a.id === id) || DATA.artists[0];
  }

  // 1. 아티스트 3인 프로필 탭 렌더링
  function renderArtistTabs() {
    const el = document.getElementById('artist-tabs');
    el.innerHTML = DATA.artists
      .map((a) => {
        const active = a.id === activeArtistId;
        return `
        <button
          type="button"
          role="tab"
          aria-selected="${active}"
          class="artist-tab ${active ? 'is-active' : ''}"
          onclick="switchArtist('${a.id}')"
        >
          <img class="artist-tab_avatar" src="${a.avatar}" alt="${a.role} ${a.name} 인스타그램 프로필" />
          <span class="artist-tab_role">${a.role}</span>
          <span class="artist-tab_name">${a.name}</span>
        </button>
      `;
      })
      .join('');
  }

  // 2. 선택된 아티스트 미니 배너
  function renderArtistBanner() {
    const a = getArtist();
    document.getElementById('artist-banner').innerHTML = `
      <div class="artist-banner_left">
        <div class="artist-banner_title">${a.role} ${a.name}</div>
        <div class="artist-banner_desc">${a.summary}</div>
      </div>
      <a class="artist-banner_ig" href="${a.instaUrl}" target="_blank" rel="noopener">${a.handle} ↗</a>
    `;
  }

  // 3. 프로필 하단 시술 기법 칩 (엠보/콤보/옴브레/헤어스트록 + 대표원장 탭의 두피/입술 자동이동 칩)
  function renderTechChips() {
    const a = getArtist();
    const browChips = [
      { id: 'all', label: '전체' },
      ...DATA.techniques.filter((t) => a.prices[t.id]).map((t) => ({ id: t.id, label: t.name }))
    ]
      .map(
        (c) => `
      <button
        type="button"
        class="tech-chip ${activeTechFilter === c.id ? 'is-active' : ''}"
        onclick="selectTechFilter('${c.id}')"
      >${c.label}</button>
    `
      )
      .join('');

    let extraChips = '';
    if (a.crossLinks) {
      // 대표원장 탭: 두피문신 → 부원장 탭, 입술 → 실장 탭 자동 이동
      extraChips = a.crossLinks
        .map(
          (link) => `
        <button
          type="button"
          class="tech-chip tech-chip--route"
          onclick="routeToSpecialist('${link.targetArtistId}', '${link.targetSectionId}', '${link.targetArtistLabel}', '${link.title}')"
        >${link.id === 'scalp' ? '두피문신' : '입술'} ↗</button>
      `
        )
        .join('');
    } else if (a.specialSection === 'scalp') {
      extraChips = `<button type="button" class="tech-chip tech-chip--route" onclick="scrollToEl('sec-scalp')">두피문신 ↓</button>`;
    } else if (a.specialSection === 'lip') {
      extraChips = `<button type="button" class="tech-chip tech-chip--route" onclick="scrollToEl('sec-lip')">입술 문신 ↓</button>`;
    }

    document.getElementById('tech-chips').innerHTML = browChips + extraChips;
  }

  // 4. 메인 콘텐츠
  function mediaHtml(a, t) {
    const m = a.media && a.media[t.id];
    if (!m) return '';
    if (m.video) {
      return `<video class="media-video" src="${m.video}" poster="${m.poster}" autoplay muted loop playsinline preload="metadata" onclick="this.paused ? this.play() : this.pause()" aria-label="${t.name} 시술 영상"></video>`;
    }
    return `<button type="button" class="zoom" data-zoom="${m.image}" data-name="${a.role} ${a.name} · ${t.name}" data-desc="${t.short}" onclick="openLightbox(this)" aria-label="${t.name} 시술 사진 크게 보기"><img src="${m.image}" alt="${t.name} 시술 사진" loading="lazy" /></button>`;
  }

  function rowsHtml(items) {
    return `<div class="card"><ul class="plain-list">${items
      .map((i) => `<li><span>${i.name}</span><b>${i.amount}만원</b></li>`)
      .join('')}</ul></div>`;
  }

  function head(n, title, tag, id) {
    return `<div class="sec-h"><span class="n">${n}</span><h2>${title}</h2><span class="sub-tag">${tag}</span></div>`;
  }

  function renderContent() {
    const a = getArtist();
    const visibleTechs = DATA.techniques.filter(
      (t) => a.prices[t.id] && (activeTechFilter === 'all' || activeTechFilter === t.id)
    );

    const browCardsHtml = visibleTechs
      .map((t) => {
        const p = a.prices[t.id];
        return `
        <article class="card ${t.id === 'hairstroke' ? 'hi' : ''}" id="tech-${t.id}">
          ${mediaHtml(a, t)}
          <div class="ptag">${t.tag}</div>
          <div class="prow">
            <div class="pname">${t.name}</div>
            <div class="pamt">${p.amount}<span class="w">만원</span></div>
          </div>
          ${t.desc ? `<p class="pdesc">${t.desc}</p>` : ''}
          ${t.skin ? `<div class="pskin">추천: ${t.skin}</div>` : ''}
          <div class="spec"><span>리터치 <b>두 달 이내 1회 무료</b></span></div>
        </article>`;
      })
      .join('');

    const photo =
      a.photo && activeTechFilter === 'all'
        ? `<div class="card"><button type="button" class="zoom" style="margin:0" data-zoom="${a.photo}" data-name="${a.role} ${a.name}" data-desc="시술 사진" onclick="openLightbox(this)" aria-label="시술 사진 크게 보기"><img src="${a.photo}" alt="${a.role} ${a.name} 시술 사진" loading="lazy" /></button></div>`
        : '';

    let html = `
      <section id="sec-brow">
        ${head(1, '눈썹 · 아이라인', `${a.role} ${a.name}`)}
        ${browCardsHtml}
        ${photo}
      </section>`;

    if (a.extras) {
      html += `<section>${head(2, '속눈썹펌 · 잔흔제거', `${a.role} ${a.name}`)}${rowsHtml(a.extras)}</section>`;
    }

    if (a.crossLinks) {
      html += `
        <section id="sec-other-services">
          ${head(2, '두피문신 · 입술 문신', '전담 아티스트 바로 이동')}
          <div class="route-grid">
            ${a.crossLinks
              .map(
                (link) => `
              <button type="button" class="route-card"
                onclick="routeToSpecialist('${link.targetArtistId}', '${link.targetSectionId}', '${link.targetArtistLabel}', '${link.title}')">
                <div>
                  <span class="route-card_badge">${link.targetArtistLabel} 전담</span>
                  <div class="route-card_title">${link.title}</div>
                  <div class="route-card_desc">${link.desc}</div>
                </div>
                <div class="route-card_go"><span>탭으로 이동</span><span>→</span></div>
              </button>`
              )
              .join('')}
          </div>
        </section>`;
    }

    if (a.specialSection === 'scalp') {
      html += `
        <section id="sec-scalp">
          ${head(3, a.scalp.title, a.scalp.subtitle)}
          ${a.scalp.items
            .map(
              (item) => `
            <div class="card" data-flash-target="sec-scalp">
              <div class="prow" style="align-items:center;">
                <div class="pname" style="font-size:1.08rem;">${item.name}</div>
                ${item.amount
                  ? `<div class="pamt" style="font-size:1.5rem;">${item.amount}<span class="w">${item.unit}</span></div>`
                  : `<div class="pamt-text">${item.amountText}</div>`}
              </div>
              ${item.desc ? `<p class="pdesc">${item.desc}</p>` : ''}
              ${item.specs ? `<div class="spec">${item.specs.map((x) => `<span>${x}</span>`).join('')}</div>` : ''}
            </div>`
            )
            .join('')}
          <div class="note">${a.scalp.note}</div>
        </section>`;
    }

    if (a.specialSection === 'lip') {
      html += `
        <section id="sec-lip">
          ${head(3, a.lip.title, a.lip.subtitle)}
          ${rowsHtml(a.lip.items)}
          <div class="note">${a.lip.note}</div>
        </section>`;
    }

    document.getElementById('guide-content').innerHTML = html;
    document.querySelectorAll('#guide-content video').forEach((v) => {
      v.muted = true;
      v.play().catch(() => {});
    });
  }

  function updateBottomCta() {
    const a = getArtist();
    const btn = document.getElementById('kakao-cta-btn');
    btn.classList.toggle('is-ig', !DATA.kakaoUrl);
    btn.textContent = `${a.role} ${a.name} · ${DATA.kakaoUrl ? '카카오톡' : '인스타그램'}으로 날짜 문의하기`;
  }

  function renderAll() {
    renderArtistTabs();
    renderArtistBanner();
    renderTechChips();
    renderContent();
    updateBottomCta();
  }

  // 탭 전환
  window.switchArtist = function (artistId) {
    activeArtistId = artistId;
    activeTechFilter = 'all';
    renderAll();
  };

  // 눈썹 기법 필터
  window.selectTechFilter = function (techId) {
    activeTechFilter = techId;
    renderTechChips();
    renderContent();
  };

  // 스크롤 유틸
  window.scrollToEl = function (elId, flash = false) {
    const target = document.getElementById(elId);
    if (!target) return;
    const stickyOffset = 128;
    const top = target.getBoundingClientRect().top + window.scrollY - stickyOffset;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });

    if (flash) {
      const cards = target.querySelectorAll('.card');
      cards.forEach((c) => {
        c.classList.remove('is-flash');
        void c.offsetWidth;
        c.classList.add('is-flash');
      });
    }
  };

  // 대표원장 탭 → 두피(부원장) / 입술(실장) 자동 이동
  window.routeToSpecialist = function (targetArtistId, targetSectionId, artistLabel, serviceTitle) {
    activeArtistId = targetArtistId;
    activeTechFilter = 'all';
    renderAll();

    showToast(`${artistLabel} 탭 · ${serviceTitle} 안내로 이동했습니다`);
    requestAnimationFrame(() => {
      setTimeout(() => {
        window.scrollToEl(targetSectionId, true);
      }, 60);
    });
  };

  // 토스트
  let toastTimer;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2600);
  }

  // 카카오 상담 버튼
  window.openKakaoConsult = function () {
    window.open(DATA.kakaoUrl || DATA.instaUrl, '_blank', 'noopener');
  };

  // 라이트박스 (guide.html 동일)
  const lb = document.getElementById('lb');
  const lbImg = document.getElementById('lbImg');
  const lbName = document.getElementById('lbName');
  const lbDesc = document.getElementById('lbDesc');
  let hideT = null;

  window.openLightbox = function (btn) {
    if (hideT) {
      clearTimeout(hideT);
      hideT = null;
    }
    lbImg.src = btn.getAttribute('data-zoom');
    lbImg.alt = btn.getAttribute('data-name');
    lbName.textContent = btn.getAttribute('data-name');
    lbDesc.textContent = btn.getAttribute('data-desc');
    lb.hidden = false;
    requestAnimationFrame(() => lb.classList.add('on'));
    document.body.style.overflow = 'hidden';
  };

  function closeLightbox() {
    lb.classList.remove('on');
    document.body.style.overflow = '';
    hideT = setTimeout(() => {
      lb.hidden = true;
      hideT = null;
    }, 180);
  }

  lb.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lb.hidden) closeLightbox();
  });

  renderAll();
})();

