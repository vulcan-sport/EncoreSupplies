(function () {
  const DATA = window.ENCORE_DATA;
  if (!DATA) return;

  let activeCategory = 'all';
  let activeCaseIndex = 0;
  let activeScaleIndex = 1;
  let selectedFinishes = new Set(['Hot Copper / Gold Foil', '100% Plastic-Free / Compostable']);
  let attachedFiles = []; // { id, name, size, ext, isImage, previewUrl }

  // DOM References
  const heroSelectorStrip = document.getElementById('hero-selector-strip');
  const catalogFilters = document.getElementById('catalog-filters');
  const catalogGrid = document.getElementById('catalog-grid');
  const scaleTierButtons = document.getElementById('scale-tier-buttons');
  const scaleSlider = document.getElementById('scale-slider');
  const scrubberDisplay = document.getElementById('scrubber-display');
  const scaleSummary = document.getElementById('scale-summary');
  const scalePathway = document.getElementById('scale-pathway');
  const scaleProofing = document.getElementById('scale-proofing');
  const scaleTooling = document.getElementById('scale-tooling');
  const scaleLogistics = document.getElementById('scale-logistics');
  const scaleConfigureBtn = document.getElementById('scale-configure-btn');

  const caseTabs = document.getElementById('case-tabs');
  const caseDossier = document.getElementById('case-dossier');
  const testimonialsGrid = document.getElementById('testimonials-grid');

  // Drawer DOM
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const specDrawer = document.getElementById('spec-drawer');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');
  const drawerCode = document.getElementById('drawer-code');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerImg = document.getElementById('drawer-img');
  const drawerDesc = document.getElementById('drawer-desc');
  const drawerCompliance = document.getElementById('drawer-compliance');
  const drawerSpecsList = document.getElementById('drawer-specs-list');

  const cfgFormat = document.getElementById('cfg-format');
  const cfgVolume = document.getElementById('cfg-volume');
  const cfgFinishes = document.getElementById('cfg-finishes');
  const cfgFilesInput = document.getElementById('cfg-files');
  const uploadDropzone = document.getElementById('upload-dropzone');
  const uploadFileList = document.getElementById('upload-file-list');
  const uploadHintNote = document.getElementById('upload-hint-note');
  const cfgName = document.getElementById('cfg-name');
  const cfgCompany = document.getElementById('cfg-company');
  const cfgNotes = document.getElementById('cfg-notes');
  const cfgSamplePack = document.getElementById('cfg-sample-pack');
  const cfgLiveSummary = document.getElementById('cfg-live-summary');
  const btnSendEmail = document.getElementById('btn-send-email');
  const btnSendWhatsapp = document.getElementById('btn-send-whatsapp');
  const btnCopyBrief = document.getElementById('btn-copy-brief');

  // Mobile Menu
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
    if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  /* ------------------------------------------------------------------------
     1. HERO QUICK-INSPECT SELECTORS
     ------------------------------------------------------------------------ */
  function renderHeroHighlights() {
    heroSelectorStrip.innerHTML = DATA.heroHighlights
      .map(
        (item) => `
        <button type="button" class="hero-selector-item" data-open-drawer="${escapeHtml(item.productId)}">
          <span class="hero-selector-code">${escapeHtml(item.code)}</span>
          <span class="hero-selector-title">${escapeHtml(item.title)}</span>
          <span class="hero-selector-meta">${escapeHtml(item.metric)}</span>
        </button>
      `
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     2. PACKAGING STUDIO CATALOG & FILTERS
     ------------------------------------------------------------------------ */
  function renderCatalogFilters() {
    catalogFilters.innerHTML = DATA.categories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-tab ${cat.id === activeCategory ? 'active' : ''}"
          role="tab"
          aria-selected="${cat.id === activeCategory}"
          data-category="${escapeHtml(cat.id)}"
        >
          ${escapeHtml(cat.label)}
        </button>
      `
      )
      .join('');
  }

  function renderCatalogGrid() {
    const filtered =
      activeCategory === 'all'
        ? DATA.products
        : DATA.products.filter((p) => p.category === activeCategory);

    const catalogCount = document.getElementById('catalog-count');
    if (catalogCount) {
      catalogCount.textContent = `${filtered.length} of ${DATA.products.length} formats`;
    }

    catalogGrid.innerHTML = filtered
      .map(
        (p) => `
        <article class="product-card" tabindex="0" role="button" data-open-drawer="${escapeHtml(p.id)}" aria-label="Inspect ${escapeHtml(p.name)}">
          <div class="product-media">
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" width="800" height="600" />
            <span class="product-code-tag">${escapeHtml(p.code)}</span>
            <span class="product-moq-tag">MOQ ${escapeHtml(p.moq)}</span>
          </div>
          <div class="product-body">
            <span class="product-sector">${escapeHtml(p.sectorTag)}</span>
            <h3 class="product-name">${escapeHtml(p.name)}</h3>
            <p class="product-desc">${escapeHtml(p.shortDesc)}</p>
            <div class="product-footer">
              <span class="product-lead-time">${escapeHtml(p.specHighlight)}</span>
              <span class="product-action-label">Inspect &amp; Configure →</span>
            </div>
          </div>
        </article>
      `
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     3. INTERACTIVE SCALE ENGINE (500 -> 10M+ UNITS)
     ------------------------------------------------------------------------ */
  function renderScaleEngine() {
    scaleTierButtons.innerHTML = DATA.scaleTiers
      .map(
        (tier, idx) => `
        <button
          type="button"
          class="scale-tier-btn ${idx === activeScaleIndex ? 'active' : ''}"
          data-scale-index="${idx}"
        >
          <span class="scale-tier-name">${escapeHtml(tier.label)}</span>
          <span class="scale-tier-range">${escapeHtml(tier.unitsLabel)}</span>
        </button>
      `
      )
      .join('');

    const current = DATA.scaleTiers[activeScaleIndex];
    scaleSlider.value = String(activeScaleIndex);
    scrubberDisplay.textContent = current.unitsLabel;
    scaleSummary.textContent = current.summary;
    scalePathway.textContent = current.pathway;
    if (scaleProofing) scaleProofing.textContent = current.proofing;
    scaleTooling.textContent = current.tooling;
    scaleLogistics.textContent = `${current.qa}. ${current.logistics}.`;
    scaleConfigureBtn.textContent = `Configure a ${current.label} Brief →`;
  }

  /* ------------------------------------------------------------------------
     4. CONFIDENTIAL CASE PROGRAMMES
     ------------------------------------------------------------------------ */
  function renderCaseTabs() {
    caseTabs.innerHTML = DATA.caseStudies
      .map(
        (cs, idx) => `
        <button
          type="button"
          class="case-tab-btn ${idx === activeCaseIndex ? 'active' : ''}"
          role="tab"
          aria-selected="${idx === activeCaseIndex}"
          data-case-index="${idx}"
        >
          <span class="case-tab-num">${escapeHtml(cs.index)} / NDA</span>
          <span class="case-tab-sector">${escapeHtml(cs.sector)}</span>
        </button>
      `
      )
      .join('');
  }

  function renderCaseDossier() {
    const cs = DATA.caseStudies[activeCaseIndex];
    caseDossier.innerHTML = `
      <div class="case-media-col">
        <div class="case-media-wrap">
          <img src="${escapeHtml(cs.image)}" alt="${escapeHtml(cs.title)}" />
          <span class="nda-stamp">${escapeHtml(cs.ndaCode)}</span>
        </div>
        <div class="case-metrics-bar">
          ${cs.metrics
            .map(
              (m) => `
            <div class="case-metric-cell">
              <div class="case-metric-val">${escapeHtml(m.value)}</div>
              <div class="case-metric-lbl">${escapeHtml(m.label)}</div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
      <div class="case-content-col">
        <div>
          <span class="case-client-line">${escapeHtml(cs.clientDescriptor)}</span>
          <h3 class="case-title">${escapeHtml(cs.title)}</h3>
        </div>
        <div>
          <div class="case-block-label">Commercial Brief &amp; Challenge</div>
          <p class="case-text">${escapeHtml(cs.challenge)}</p>
        </div>
        <div>
          <div class="case-block-label">Engineered Packaging Architecture</div>
          <p class="case-text">${escapeHtml(cs.solution)}</p>
        </div>
        <ul class="case-deliverables">
          ${cs.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
        </ul>
        <div class="case-cta-bar">
          <span class="case-scale-note">Programme Scope: ${escapeHtml(cs.scale)}</span>
          <button type="button" class="btn btn-dark btn-sm" data-open-drawer="${escapeHtml(cs.productId)}">
            Request Similar Programme Spec →
          </button>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     5. CLIENT REVIEWS (ANONYMIZED MID-TIER TESTIMONIALS)
     ------------------------------------------------------------------------ */
  function renderTestimonials() {
    testimonialsGrid.innerHTML = DATA.testimonials
      .map(
        (t) => `
        <article class="testimonial-card reveal">
          <div>
            <div class="testimonial-quote-mark" aria-hidden="true">“</div>
            <p class="testimonial-text">${escapeHtml(t.quote)}</p>
          </div>
          <div class="testimonial-meta">
            <span class="testimonial-role">${escapeHtml(t.role)}</span>
            <span class="testimonial-company">${escapeHtml(t.company)}</span>
            <span class="testimonial-programme">${escapeHtml(t.programme)}</span>
          </div>
        </article>
      `
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     6. ARTWORK & DESIGN SPEC FILE UPLOAD MANAGER
     ------------------------------------------------------------------------ */
  function addDesignFiles(fileList) {
    if (!fileList || fileList.length === 0) return;

    Array.from(fileList).forEach((file) => {
      const alreadyAdded = attachedFiles.some(
        (f) => f.name === file.name && f.size === file.size
      );
      if (alreadyAdded) return;

      const ext = (file.name.split('.').pop() || 'FILE').slice(0, 4).toUpperCase();
      const isImage = file.type.startsWith('image/');
      const previewUrl = isImage ? URL.createObjectURL(file) : null;

      attachedFiles.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: file.name,
        size: file.size,
        ext,
        isImage,
        previewUrl,
      });
    });

    renderAttachedFiles();
    updateLiveBriefLinks();
  }

  function removeDesignFile(fileId) {
    const target = attachedFiles.find((f) => f.id === fileId);
    if (target && target.previewUrl) {
      URL.revokeObjectURL(target.previewUrl);
    }
    attachedFiles = attachedFiles.filter((f) => f.id !== fileId);
    renderAttachedFiles();
    updateLiveBriefLinks();
  }

  function renderAttachedFiles() {
    if (!uploadFileList) return;

    uploadFileList.innerHTML = attachedFiles
      .map(
        (f) => `
        <div class="upload-file-chip">
          <div class="upload-file-left">
            ${
              f.isImage && f.previewUrl
                ? `<img class="upload-thumb" src="${f.previewUrl}" alt="${escapeHtml(f.name)}" />`
                : `<span class="upload-file-badge">${escapeHtml(f.ext)}</span>`
            }
            <div class="upload-file-meta">
              <span class="upload-file-name">${escapeHtml(f.name)}</span>
              <span class="upload-file-size">${escapeHtml(formatBytes(f.size))}</span>
            </div>
          </div>
          <button
            type="button"
            class="upload-remove-btn"
            data-remove-file="${escapeHtml(f.id)}"
            aria-label="Remove ${escapeHtml(f.name)}"
          >
            ✕
          </button>
        </div>
      `
      )
      .join('');

    if (uploadHintNote) {
      uploadHintNote.hidden = attachedFiles.length === 0;
    }
  }

  /* ------------------------------------------------------------------------
     7. SLIDE-OVER SPEC INSPECTOR & BRIEF CONFIGURATOR
     ------------------------------------------------------------------------ */
  function populateFormatSelect() {
    const options = DATA.products
      .map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.code)} — ${escapeHtml(p.name)}</option>`)
      .join('');
    cfgFormat.innerHTML =
      options + `<option value="general">Custom / Multi-Format Packaging Programme</option>`;
  }

  function renderFinishChips() {
    cfgFinishes.innerHTML = DATA.finishesOptions
      .map((fin) => {
        const isSelected = selectedFinishes.has(fin);
        return `
          <button
            type="button"
            class="finish-chip ${isSelected ? 'selected' : ''}"
            data-finish="${escapeHtml(fin)}"
          >
            ${escapeHtml(fin)}
          </button>
        `;
      })
      .join('');
  }

  function getSelectedProduct() {
    const val = cfgFormat.value;
    return DATA.products.find((p) => p.id === val) || DATA.products[DATA.products.length - 1];
  }

  function updateDrawerProductDetails(productId) {
    const product =
      DATA.products.find((p) => p.id === productId) || DATA.products[DATA.products.length - 1];

    drawerCode.textContent =
      productId === 'general' ? 'ENCORE SPEC BUILDER · NDA PROTECTED' : `${product.code} · ${product.sectorTag}`;
    drawerTitle.textContent =
      productId === 'general' ? 'Configure Custom Packaging Brief' : product.name;
    drawerImg.src = product.image;
    drawerImg.alt = product.name;
    drawerDesc.textContent = product.shortDesc;
    drawerCompliance.textContent = product.compliance;

    drawerSpecsList.innerHTML = product.specs
      .map(
        (s) => `
        <div class="drawer-spec-box">
          <span>${escapeHtml(s.label)}</span>
          <strong>${escapeHtml(s.value)}</strong>
        </div>
      `
      )
      .join('');
  }

  function buildBriefText() {
    const product = getSelectedProduct();
    const formatLabel =
      cfgFormat.value === 'general'
        ? 'Custom / Multi-Format Packaging Programme'
        : `${product.name} (${product.code})`;
    const volume = cfgVolume.value;
    const finishes =
      selectedFinishes.size > 0 ? Array.from(selectedFinishes).join(', ') : 'Standard Production Finish';
    const name = cfgName.value.trim() || '[Not provided]';
    const company = cfgCompany.value.trim() || '[Confidential / Not provided]';
    const notes = cfgNotes.value.trim() || 'Please advise on structural options, dielines, and unit pricing.';
    const samplePack = cfgSamplePack.checked
      ? 'Yes, please arrange a physical sample & swatch kit'
      : 'No, quote & structural spec only';

    const lines = [
      'ENCORE SUPPLIES - PACKAGING SPECIFICATION BRIEF',
      '--------------------------------------------------',
      `Format: ${formatLabel}`,
      `Target Volume: ${volume}`,
      `Finishes / Compliance: ${finishes}`,
      `Physical Sample Kit: ${samplePack}`,
      `Contact Name: ${name}`,
      `Company / Brand: ${company}`,
      `Project Notes: ${notes}`,
    ];

    if (attachedFiles.length > 0) {
      lines.push('');
      lines.push(`Design Specs / Artwork Files (${attachedFiles.length}):`);
      attachedFiles.forEach((f) => {
        lines.push(`- ${f.name} (${formatBytes(f.size)})`);
      });
      lines.push('[Note: Please attach the design files listed above before sending]');
    }

    lines.push('--------------------------------------------------');
    lines.push('Submitted via Encore Supplies Packaging Studio');

    return lines.join('\n');
  }

  function updateLiveBriefLinks() {
    const product = getSelectedProduct();
    const volume = cfgVolume.value;
    const isEnterprise = volume.includes('1M') || volume.includes('250,000');
    const isBoutique = volume.includes('500');

    const routingTier = isEnterprise
      ? 'Dedicated Mill Allocation & Automated Production Line'
      : isBoutique
      ? 'Short-Run Precision Tooling & Dieline Proofing'
      : 'High-Speed Offset / Rotary Production + Direct Pallet Freight';

    const finishesCount = selectedFinishes.size;
    const filesSegment =
      attachedFiles.length > 0
        ? ` · ${attachedFiles.length} design spec file${attachedFiles.length === 1 ? '' : 's'} queued.`
        : '';

    cfgLiveSummary.textContent = `Format: ${
      cfgFormat.value === 'general' ? 'Custom Multi-Format Programme' : product.name
    } · Volume: ${volume} · Routing: ${routingTier} · ${finishesCount} finish/compliance spec${
      finishesCount === 1 ? '' : 's'
    } selected.${cfgSamplePack.checked ? ' Physical sample pack included.' : ''}${filesSegment}`;

    const briefBody = buildBriefText();
    const subject = `Packaging Brief (${volume}) - ${
      cfgFormat.value === 'general' ? 'Custom Requirement' : product.name
    }`;

    btnSendEmail.href = `mailto:${DATA.contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(briefBody)}`;

    btnSendWhatsapp.href = `https://wa.me/${DATA.contact.whatsappNumber}?text=${encodeURIComponent(
      briefBody
    )}`;
  }

  function openSpecDrawer(productId, presetVolume) {
    const targetId = productId || 'general';
    cfgFormat.value = DATA.products.some((p) => p.id === targetId) ? targetId : 'general';
    if (presetVolume) {
      cfgVolume.value = presetVolume;
    }

    updateDrawerProductDetails(cfgFormat.value);
    updateLiveBriefLinks();

    drawerBackdrop.classList.add('open');
    specDrawer.classList.add('open');
    drawerBackdrop.setAttribute('aria-hidden', 'false');
    specDrawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('drawer-open');
    mobileDrawer.classList.remove('open');
  }

  function closeSpecDrawer() {
    drawerBackdrop.classList.remove('open');
    specDrawer.classList.remove('open');
    drawerBackdrop.setAttribute('aria-hidden', 'true');
    specDrawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('drawer-open');
  }

  /* ------------------------------------------------------------------------
     EVENT LISTENERS
     ------------------------------------------------------------------------ */
  document.addEventListener('click', (e) => {
    // Open Drawer Triggers
    const drawerTrigger = e.target.closest('[data-open-drawer]');
    if (drawerTrigger) {
      e.preventDefault();
      openSpecDrawer(drawerTrigger.getAttribute('data-open-drawer'));
      return;
    }

    // Remove uploaded design file
    const removeFileBtn = e.target.closest('[data-remove-file]');
    if (removeFileBtn) {
      e.preventDefault();
      removeDesignFile(removeFileBtn.getAttribute('data-remove-file'));
      return;
    }

    // Category Filter Tabs
    const filterBtn = e.target.closest('.filter-tab');
    if (filterBtn) {
      activeCategory = filterBtn.getAttribute('data-category');
      renderCatalogFilters();
      renderCatalogGrid();
      return;
    }

    // Footer sector quick-jump
    const jumpLink = e.target.closest('[data-filter-jump]');
    if (jumpLink) {
      activeCategory = jumpLink.getAttribute('data-filter-jump');
      renderCatalogFilters();
      renderCatalogGrid();
      return;
    }

    // Scale Tier Buttons
    const scaleBtn = e.target.closest('.scale-tier-btn');
    if (scaleBtn) {
      activeScaleIndex = Number(scaleBtn.getAttribute('data-scale-index'));
      renderScaleEngine();
      return;
    }

    // Case Study Tabs
    const caseBtn = e.target.closest('.case-tab-btn');
    if (caseBtn) {
      activeCaseIndex = Number(caseBtn.getAttribute('data-case-index'));
      renderCaseTabs();
      renderCaseDossier();
      return;
    }

    // Finish Chips
    const chip = e.target.closest('.finish-chip');
    if (chip) {
      const fin = chip.getAttribute('data-finish');
      if (selectedFinishes.has(fin)) {
        selectedFinishes.delete(fin);
      } else {
        selectedFinishes.add(fin);
      }
      renderFinishChips();
      updateLiveBriefLinks();
      return;
    }
  });

  // Design File Input & Drag-and-Drop
  if (cfgFilesInput) {
    cfgFilesInput.addEventListener('change', (e) => {
      addDesignFiles(e.target.files);
      cfgFilesInput.value = '';
    });
  }

  if (uploadDropzone) {
    ['dragenter', 'dragover'].forEach((evtName) => {
      uploadDropzone.addEventListener(evtName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        uploadDropzone.classList.add('dragover');
      });
    });

    ['dragleave', 'drop'].forEach((evtName) => {
      uploadDropzone.addEventListener(evtName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        uploadDropzone.classList.remove('dragover');
      });
    });

    uploadDropzone.addEventListener('drop', (e) => {
      if (e.dataTransfer && e.dataTransfer.files) {
        addDesignFiles(e.dataTransfer.files);
      }
    });

    uploadDropzone.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && cfgFilesInput) {
        e.preventDefault();
        cfgFilesInput.click();
      }
    });
  }

  // Keyboard support for product cards & Escape to close drawer
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && specDrawer.classList.contains('open')) {
      closeSpecDrawer();
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('product-card')) {
      e.preventDefault();
      openSpecDrawer(e.target.getAttribute('data-open-drawer'));
    }
  });

  scaleSlider.addEventListener('input', (e) => {
    activeScaleIndex = Number(e.target.value);
    renderScaleEngine();
  });

  scaleConfigureBtn.addEventListener('click', () => {
    const tier = DATA.scaleTiers[activeScaleIndex];
    openSpecDrawer('general', tier.volumeOption);
  });

  drawerCloseBtn.addEventListener('click', closeSpecDrawer);
  drawerBackdrop.addEventListener('click', closeSpecDrawer);

  cfgFormat.addEventListener('change', () => {
    updateDrawerProductDetails(cfgFormat.value);
    updateLiveBriefLinks();
  });

  [cfgVolume, cfgName, cfgCompany, cfgNotes, cfgSamplePack].forEach((el) => {
    el.addEventListener('input', updateLiveBriefLinks);
    el.addEventListener('change', updateLiveBriefLinks);
  });

  btnCopyBrief.addEventListener('click', async () => {
    const brief = buildBriefText();
    try {
      await navigator.clipboard.writeText(brief);
      const original = btnCopyBrief.textContent;
      btnCopyBrief.textContent = '✓ Specification brief copied to clipboard';
      setTimeout(() => {
        btnCopyBrief.textContent = original;
      }, 2400);
    } catch {
      btnCopyBrief.textContent = 'Select & copy brief via Email button';
    }
  });

  // Mobile nav toggle
  mobileMenuToggle.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      mobileMenuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ------------------------------------------------------------------------
     SCROLL REVEAL OBSERVER
     ------------------------------------------------------------------------ */
  function initReveals() {
    const revealEls = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px -10px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     SCROLL PROGRESS HAIRLINE & SUBTLE CARD SPOTLIGHT
     ------------------------------------------------------------------------ */
  function initScrollProgress() {
    const bar = document.getElementById('scroll-progress-bar');
    if (!bar) return;
    let ticking = false;
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
      bar.style.width = `${pct.toFixed(1)}%`;
      ticking = false;
    };
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    update();
  }

  function initSpotlight() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    document.addEventListener(
      'pointermove',
      (e) => {
        const card = e.target.closest('.product-card, .contact-channel-card');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     INITIALIZE APPLICATION
     ------------------------------------------------------------------------ */
  [
    renderHeroHighlights,
    renderCatalogFilters,
    renderCatalogGrid,
    renderScaleEngine,
    renderCaseTabs,
    renderCaseDossier,
    renderTestimonials,
    populateFormatSelect,
    renderFinishChips,
    renderAttachedFiles,
    updateLiveBriefLinks,
    initReveals,
    initScrollProgress,
    initSpotlight,
  ].forEach((fn) => {
    try {
      fn();
    } catch (err) {
      console.error('Encore Supplies init error:', err);
    }
  });
})();
