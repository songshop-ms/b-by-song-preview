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
      ...DATA.techniques.map((t) => ({ id: t.id, label: t.name }))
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

  // 4. 메인 콘텐츠(눈썹 4종 + 대표원장 크로스링크 또는 부원장 두피 / 실장 입술)
  function renderContent() {
    const a = getArtist();
    const visibleTechs =
      activeTechFilter === 'all'
        ? DATA.techniques
        : DATA.techniques.filter((t) => t.id === activeTechFilter);

    const browCardsHtml = visibleTechs
      .map((t) => {
        const p = a.prices[t.id];
        return `
        <article class="card ${p.featured ? 'hi' : ''}" id="tech-${t.id}">
          <button
            type="button"
            class="zoom"
            data-zoom="${t.image}"
            data-name="${a.role} ${a.name} · ${t.name}"
            data-desc="${t.short}"
            onclick="openLightbox(this)"
            aria-label="${t.name} 시술 예시 크게 보기"
          >
            <img src="${t.image}" alt="${t.name} 시술 예시 (임시)" loading="lazy" />
          </button>

          <div class="ptag">${t.tag}</div>
          <div class="prow">
            <div class="pname">${t.name}</div>
            <div class="pamt">${p.amount}<span class="w">${p.unit}</span></div>
          </div>
          <p class="pdesc">${t.desc}</p>
          <div class="pskin">추천: ${t.skin}</div>

          <div class="spec">
            <span>리터치 <b>${p.retouch}</b></span>
            <span>유지 <b>${p.keep}</b></span>
            <span>소요 <b>${p.time}</b></span>
          </div>
        </article>
      `;
      })
      .join('');

    let html = `
      <section id="sec-brow">
        <div class="sec-h">
          <span class="n">1</span>
          <h2>눈썹문신</h2>
          <span class="sub-tag">${a.role} ${a.name} 기준 (임시)</span>
        </div>
        ${browCardsHtml}
        <div class="note">
          모든 눈썹 시술에는 <b>1:1 얼굴 골격 맞춤 디자인</b>과 <b>1회 리터치</b>가 포함됩니다.<br />
          피부 타입과 잔흔 유무에 따라 당일 상담 후 가장 적합한 기법으로 변경하실 수 있습니다.
        </div>
      </section>
    `;

    // 대표원장 탭: 두피문신(→부원장) · 입술(→실장) 자동 이동 섹션
    if (a.crossLinks) {
      html += `
        <section id="sec-other-services">
          <div class="sec-h">
            <span class="n">2</span>
            <h2>두피문신 · 입술 문신</h2>
            <span class="sub-tag">전담 아티스트 바로 이동</span>
          </div>
          <div class="route-grid">
            ${a.crossLinks
              .map(
                (link) => `
              <button
                type="button"
                class="route-card"
                onclick="routeToSpecialist('${link.targetArtistId}', '${link.targetSectionId}', '${link.targetArtistLabel}', '${link.title}')"
              >
                <div>
                  <span class="route-card_badge">${link.targetArtistLabel} 전담</span>
                  <div class="route-card_title">${link.title}</div>
                  <div class="route-card_desc">${link.desc}</div>
                </div>
                <div class="route-card_go">
                  <span>탭으로 이동</span>
                  <span>→</span>
                </div>
              </button>
            `
              )
              .join('')}
          </div>
        </section>
      `;
    }

    // 부원장 탭: 두피문신(SMP) 전담 섹션
    if (a.specialSection === 'scalp' && a.scalp) {
      html += `
        <section id="sec-scalp">
          <div class="sec-h">
            <span class="n">2</span>
            <h2>${a.scalp.title}</h2>
            <span class="sub-tag">${a.scalp.subtitle}</span>
          </div>
          ${a.scalp.items
            .map(
              (item) => `
            <div class="card" data-flash-target="sec-scalp">
              <div class="prow" style="align-items:center;">
                <div class="pname" style="font-size:1.08rem;">${item.name}</div>
                ${
                  item.amount
                    ? `<div class="pamt" style="font-size:1.5rem;">${item.amount}<span class="w">${item.unit}</span></div>`
                    : `<div class="pamt-text">${item.amountText}</div>`
                }
              </div>
              ${item.desc ? `<p class="pdesc">${item.desc}</p>` : ''}
              ${item.specs ? `<div class="spec">${item.specs.map((s) => `<span>${s}</span>`).join('')}</div>` : ''}
            </div>
          `
            )
            .join('')}
          <div class="note">${a.scalp.note}</div>
        </section>
      `;
    }

    // 실장 탭: 입술 문신(LIP) 전담 섹션
    if (a.specialSection === 'lip' && a.lip) {
      html += `
        <section id="sec-lip">
          <div class="sec-h">
            <span class="n">2</span>
            <h2>${a.lip.title}</h2>
            <span class="sub-tag">${a.lip.subtitle}</span>
          </div>
          ${a.lip.items
            .map(
              (item) => `
            <div class="card hi" data-flash-target="sec-lip">
              <div class="ptag">LIP TATTOO · 립타투</div>
              <div class="prow" style="align-items:center;">
                <div class="pname" style="font-size:1.12rem;">${item.name}</div>
                <div class="pamt" style="font-size:1.6rem;">${item.amount}<span class="w">${item.unit}</span></div>
              </div>
              <p class="pdesc">${item.desc}</p>
              <div class="spec">${item.specs.map((s) => `<span>${s}</span>`).join('')}</div>
            </div>
          `
            )
            .join('')}
          <div class="note">${a.lip.note}</div>
        </section>
      `;
    }

    document.getElementById('guide-content').innerHTML = html;
  }

  function updateBottomCta() {
    const a = getArtist();
    document.getElementById('kakao-cta-btn').textContent = `${a.role} ${a.name} · 카카오톡으로 날짜 문의하기`;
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
    const a = getArtist();
    showToast(`카카오 채널 연결 예시: [${a.role} ${a.name}] 예약 문의`);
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
