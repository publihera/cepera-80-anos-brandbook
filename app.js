(() => {
  /* --------------------------------------------------------------------------
     1. Hero 3D-Tilt Interaction on Seal Centerpiece
     -------------------------------------------------------------------------- */
  const heroFrame = document.getElementById('heroFrame');
  const heroSealCard = document.querySelector('.hero-seal-card');

  if (heroFrame && heroSealCard) {
    heroFrame.addEventListener('mousemove', (e) => {
      const rect = heroFrame.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      heroSealCard.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 12}deg)`;
    });

    heroFrame.addEventListener('mouseleave', () => {
      heroSealCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }

  /* --------------------------------------------------------------------------
     2. Interactive Seal Anatomy Tabs (Final / Malha & Faca / Mono)
     -------------------------------------------------------------------------- */
  const anatomyTabs = document.querySelectorAll('.anatomy-tab');
  const anatomyStage = document.querySelector('.anatomy-stage');

  anatomyTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const mode = tab.dataset.mode;
      anatomyTabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      if (anatomyStage) {
        anatomyStage.setAttribute('data-mode', mode);
      }
    });
  });

  /* --------------------------------------------------------------------------
     3. Kinetic Brand Pillar Stack (Auto-cycle + click)
     -------------------------------------------------------------------------- */
  const pillarItems = Array.from(document.querySelectorAll('#pillarStack li'));
  let pillarIdx = pillarItems.findIndex((el) => el.classList.contains('is-highlighted'));
  if (pillarIdx < 0) pillarIdx = 0;

  const setActivePillar = (idx) => {
    pillarItems.forEach((el, i) => {
      el.classList.toggle('is-highlighted', i === idx);
    });
    pillarIdx = idx;
  };

  if (pillarItems.length > 0) {
    setInterval(() => {
      setActivePillar((pillarIdx + 1) % pillarItems.length);
    }, 2400);

    pillarItems.forEach((item, idx) => {
      item.addEventListener('click', () => setActivePillar(idx));
    });
  }

  /* --------------------------------------------------------------------------
     4. Live Color System Spec Card (Institucional vs Promocional + Copy HEX)
     -------------------------------------------------------------------------- */
  const palettes = {
    institucional: [
      { name: 'Verde Erva', hex: '#004A00', rgb: '0, 74, 0', hsl: '120, 100%, 15%', lightText: true },
      { name: 'Verde Jardim', hex: '#008200', rgb: '0, 130, 0', hsl: '120, 100%, 25%', lightText: true },
      { name: 'Toque Limão', hex: '#A1D302', rgb: '161, 211, 2', hsl: '74, 98%, 42%', lightText: false },
      { name: 'Creme Receita', hex: '#FEF5A8', rgb: '254, 245, 168', hsl: '54, 98%, 83%', lightText: false },
      { name: 'Papel Quente', hex: '#EFEFE8', rgb: '239, 239, 232', hsl: '60, 18%, 92%', lightText: false }
    ],
    promocional: [
      { name: 'Verde Erva', hex: '#004A00', rgb: '0, 74, 0', hsl: '120, 100%, 15%', lightText: true },
      { name: 'Laranja Páprica', hex: '#FF9A35', rgb: '255, 154, 53', hsl: '30, 100%, 60%', lightText: false },
      { name: 'Vermelho Molho', hex: '#EF3F0F', rgb: '239, 63, 15', hsl: '13, 88%, 50%', lightText: true },
      { name: 'Toque Limão', hex: '#A1D302', rgb: '161, 211, 2', hsl: '74, 98%, 42%', lightText: false },
      { name: 'Creme Receita', hex: '#FEF5A8', rgb: '254, 245, 168', hsl: '54, 98%, 83%', lightText: false }
    ]
  };

  let currentMode = 'institucional';
  const colorBarsEl = document.getElementById('colorBars');
  const paletteToggleBtn = document.getElementById('paletteToggle');
  const copyToast = document.getElementById('copyToast');

  const showToast = (msg) => {
    if (!copyToast) return;
    copyToast.textContent = msg;
    copyToast.classList.add('is-visible');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      copyToast.classList.remove('is-visible');
    }, 1600);
  };

  const renderPalette = (mode) => {
    if (!colorBarsEl) return;
    const swatches = palettes[mode];
    colorBarsEl.innerHTML = '';
    swatches.forEach((swatch) => {
      const bar = document.createElement('div');
      bar.className = 'color-bar';
      bar.style.backgroundColor = swatch.hex;
      bar.style.color = swatch.lightText ? '#FFFFFF' : '#0F0F0F';
      bar.title = `Clique para copiar ${swatch.hex}`;

      bar.innerHTML = `
        <div class="color-meta">
          <div class="color-name">${swatch.name}</div>
          <div>HEX ${swatch.hex}</div>
          <div>RGB ${swatch.rgb}</div>
          <div>HSL ${swatch.hsl}</div>
        </div>
      `;

      bar.addEventListener('click', () => {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(swatch.hex).catch(() => {});
        }
        showToast(`${swatch.hex} copiado`);
      });

      colorBarsEl.appendChild(bar);
    });
  };

  if (paletteToggleBtn) {
    paletteToggleBtn.addEventListener('click', () => {
      currentMode = currentMode === 'institucional' ? 'promocional' : 'institucional';
      paletteToggleBtn.textContent =
        currentMode === 'institucional' ? 'Modo: Institucional' : 'Modo: Promocional';
      renderPalette(currentMode);
    });
  }

  renderPalette(currentMode);

  /* --------------------------------------------------------------------------
     5. Lightbox for High-Res 4K Plates
     -------------------------------------------------------------------------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.zoomable').forEach((el) => {
    el.addEventListener('click', () => {
      const img = el.querySelector('img');
      const src = el.dataset.src || (img && img.getAttribute('src'));
      const caption = el.dataset.caption || (img && img.getAttribute('alt')) || '';
      if (!src || !lightbox || !lightboxImg) return;
      lightboxImg.src = src;
      lightboxImg.alt = caption;
      if (lightboxCaption) lightboxCaption.textContent = caption;
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
  };

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  /* --------------------------------------------------------------------------
     6. Technical Specs Modal
     -------------------------------------------------------------------------- */
  const specsModal = document.getElementById('specsModal');
  const openSpecsBtn = document.getElementById('openSpecsBtn');
  const footerSpecsBtn = document.getElementById('footerSpecsBtn');
  const specsClose = document.getElementById('specsClose');

  const openSpecs = () => {
    if (!specsModal) return;
    specsModal.classList.add('is-open');
    specsModal.setAttribute('aria-hidden', 'false');
  };

  const closeSpecs = () => {
    if (!specsModal) return;
    specsModal.classList.remove('is-open');
    specsModal.setAttribute('aria-hidden', 'true');
  };

  if (openSpecsBtn) openSpecsBtn.addEventListener('click', openSpecs);
  if (footerSpecsBtn) footerSpecsBtn.addEventListener('click', openSpecs);
  if (specsClose) specsClose.addEventListener('click', closeSpecs);
  if (specsModal) {
    specsModal.addEventListener('click', (e) => {
      if (e.target === specsModal) closeSpecs();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeSpecs();
    }
  });
})();
