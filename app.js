(function () {
  'use strict';

  const {
    SIZES,
    DOOR_FINISHES,
    BODY_COLORS,
    MATERIALS,
    MIRROR_OPTIONS,
    PARTS_CATALOG
  } = window.AlmirahStudioData;

  const {
    ASSEMBLY_STEPS,
    TROUBLESHOOT_CASES,
    VoiceGuide,
    diagnoseSymptom,
    buildQrSvg
  } = window.AlmirahManualEngine;

  let sceneApp;
  let activeInstallStep = 0;
  let manualLang = 'en';
  let autoVoiceEnabled = false;
  let voiceGuide;

  function $(id) {
    return document.getElementById(id);
  }

  function formatINR(num) {
    return '₹' + Number(num).toLocaleString('en-IN');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatRichText(str) {
    return escapeHtml(str)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/\n/g, '<br>');
  }

  function initTabs() {
    const tabBtns = Array.from(document.querySelectorAll('[role="tab"]'));
    const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

    const activateTab = (btn) => {
      tabBtns.forEach((b) => b.setAttribute('aria-selected', b === btn ? 'true' : 'false'));
      panels.forEach((p) => {
        p.hidden = p.id !== btn.getAttribute('aria-controls');
      });
      if (btn.id !== 'tab-install' && sceneApp && sceneApp.assemblyState.activeStep > 0) {
        sceneApp.exitAssemblyMode();
        if (voiceGuide) voiceGuide.stop();
      }
    };

    tabBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => activateTab(btn));
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          const next = tabBtns[(idx + 1) % tabBtns.length];
          next.focus();
          activateTab(next);
        } else if (e.key === 'ArrowLeft') {
          const prev = tabBtns[(idx - 1 + tabBtns.length) % tabBtns.length];
          prev.focus();
          activateTab(prev);
        }
      });
    });

    window.switchStudioTab = (tabId) => {
      const target = $(tabId);
      if (target) activateTab(target);
    };
  }

  function renderPartsList() {
    const list = $('partsList');
    list.innerHTML = '';
    PARTS_CATALOG.forEach((part, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'part-item-btn';
      btn.dataset.partId = part.id;
      btn.innerHTML = `
        <span class="part-index">${idx + 1}</span>
        <span class="part-info">
          <strong>${escapeHtml(part.name)}</strong>
          <span>${escapeHtml(part.material)}</span>
        </span>
        <span aria-hidden="true" style="color: var(--text-muted);">→</span>
      `;
      btn.addEventListener('click', () => {
        sceneApp.highlightPart(part.id, { applyState: true, focusCamera: true });
      });
      list.appendChild(btn);
    });
  }

  function renderConfigurator() {
    // Door Finishes
    const doorGrid = $('doorSwatchGrid');
    doorGrid.innerHTML = '';
    Object.values(DOOR_FINISHES).forEach((df) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'swatch-btn';
      btn.setAttribute('aria-pressed', sceneApp.config.doorFinish === df.id ? 'true' : 'false');
      btn.innerHTML = `
        <span class="swatch-chip" style="background: ${df.preview};"></span>
        <span class="swatch-name">${escapeHtml(df.name)}</span>
      `;
      btn.addEventListener('click', () => {
        sceneApp.updateConfig({ doorFinish: df.id });
        syncConfigUI();
      });
      doorGrid.appendChild(btn);
    });

    // Body Colors
    const bodyGrid = $('bodyColorGrid');
    bodyGrid.innerHTML = '';
    Object.values(BODY_COLORS).forEach((bc) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.setAttribute('aria-pressed', sceneApp.config.bodyColor === bc.id ? 'true' : 'false');
      btn.innerHTML = `
        <strong style="display:flex;align-items:center;gap:0.4rem;">
          <span style="inline-size:12px;block-size:12px;border-radius:3px;background:${bc.hex};border:1px solid rgba(255,255,255,0.3);display:inline-block;"></span>
          ${escapeHtml(bc.name)}
        </strong>
        <span>Frame &amp; Interior</span>
      `;
      btn.addEventListener('click', () => {
        sceneApp.updateConfig({ bodyColor: bc.id });
        syncConfigUI();
      });
      bodyGrid.appendChild(btn);
    });

    // Materials
    const matGrid = $('materialGrid');
    matGrid.innerHTML = '';
    Object.values(MATERIALS).forEach((mt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.setAttribute('aria-pressed', sceneApp.config.material === mt.id ? 'true' : 'false');
      const delta = mt.priceDelta > 0 ? `+${formatINR(mt.priceDelta)}` : 'Included';
      btn.innerHTML = `
        <strong>${escapeHtml(mt.name)} (${delta})</strong>
        <span>${escapeHtml(mt.desc)}</span>
      `;
      btn.addEventListener('click', () => {
        sceneApp.updateConfig({ material: mt.id });
        syncConfigUI();
      });
      matGrid.appendChild(btn);
    });

    // Sizes
    const sizeGrid = $('sizeGrid');
    sizeGrid.innerHTML = '';
    Object.values(SIZES).forEach((sz) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.setAttribute('aria-pressed', sceneApp.config.size === sz.id ? 'true' : 'false');
      btn.innerHTML = `
        <strong>${escapeHtml(sz.name)}</strong>
        <span>${sz.W}"W × ${sz.D}"D</span>
      `;
      btn.addEventListener('click', () => {
        sceneApp.updateConfig({ size: sz.id });
        syncConfigUI();
      });
      sizeGrid.appendChild(btn);
    });

    // Mirror Options
    const mirrorGrid = $('mirrorGrid');
    mirrorGrid.innerHTML = '';
    Object.values(MIRROR_OPTIONS).forEach((mr) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.setAttribute('aria-pressed', sceneApp.config.mirror === mr.id ? 'true' : 'false');
      btn.innerHTML = `
        <strong>${escapeHtml(mr.name)}</strong>
        <span>${mr.priceDelta < 0 ? formatINR(mr.priceDelta) : 'Standard'}</span>
      `;
      btn.addEventListener('click', () => {
        sceneApp.updateConfig({ mirror: mr.id });
        syncConfigUI();
      });
      mirrorGrid.appendChild(btn);
    });

    // Add-on Checkboxes
    $('chkShowItems').addEventListener('change', (e) => {
      sceneApp.updateConfig({ showItems: e.target.checked });
    });
    $('chkLedStrip').addEventListener('change', (e) => {
      sceneApp.updateConfig({ ledStrip: e.target.checked });
      if (e.target.checked) sceneApp.setDoors(0.95);
    });
    $('chkExtraShelf').addEventListener('change', (e) => {
      sceneApp.updateConfig({ extraShelf: e.target.checked });
      if (e.target.checked) sceneApp.highlightPart('lower_shelves', { applyState: true, focusCamera: true });
    });
    $('chkDigitalLocker').addEventListener('change', (e) => {
      sceneApp.updateConfig({ digitalLocker: e.target.checked });
      if (e.target.checked) sceneApp.highlightPart('locker', { applyState: true, focusCamera: true });
    });
  }

  function syncConfigUI() {
    renderConfiguratorPreservingCheckboxes();
    const summary = sceneApp.getConfigSummary();
    $('hudDims').textContent = summary.dimsText;
    $('hudFinish').textContent = `${summary.doorFinishName} / ${summary.bodyColorName}`;
    $('hudPrice').textContent = formatINR(summary.price);
    const sz = SIZES[sceneApp.config.size];
    $('chkWidth').textContent = `${sz.W + 2}"`;
  }

  function renderConfiguratorPreservingCheckboxes() {
    const updateGroup = (containerId, activeKey, keys) => {
      const buttons = Array.from($(containerId).querySelectorAll('button'));
      buttons.forEach((btn, idx) => {
        btn.setAttribute('aria-pressed', keys[idx] === activeKey ? 'true' : 'false');
      });
    };
    updateGroup('doorSwatchGrid', sceneApp.config.doorFinish, Object.keys(DOOR_FINISHES));
    updateGroup('bodyColorGrid', sceneApp.config.bodyColor, Object.keys(BODY_COLORS));
    updateGroup('materialGrid', sceneApp.config.material, Object.keys(MATERIALS));
    updateGroup('sizeGrid', sceneApp.config.size, Object.keys(SIZES));
    updateGroup('mirrorGrid', sceneApp.config.mirror, Object.keys(MIRROR_OPTIONS));
  }

  function runAssemblyStep(stepNum, speakOverride = false) {
    activeInstallStep = stepNum;
    const st = ASSEMBLY_STEPS.find((s) => s.step === stepNum);
    if (!st) return;

    $('manualExplodeRange').value = '0';
    $('manualExplodeLbl').textContent = '0%';
    $('explodeRange').value = '0';
    $('explodePctLabel').textContent = '0%';
    $('btnHeaderExplode').setAttribute('aria-pressed', 'false');

    sceneApp.setAssemblyStep(stepNum, true);
    renderInstallSteps();
    setHudStatus(`3D Manual Step ${st.step}/${ASSEMBLY_STEPS.length}: ${st.title[manualLang] || st.title.en}`);

    if (autoVoiceEnabled || speakOverride) {
      voiceGuide.speak(st.voice[manualLang] || st.voice.en, manualLang);
    }
  }

  function exitManualAssemblyView() {
    activeInstallStep = 0;
    sceneApp.exitAssemblyMode();
    sceneApp.clearHighlight();
    sceneApp.setCameraPreset('threeQuarter');
    if (voiceGuide) voiceGuide.stop();
    renderInstallSteps();
    setHudStatus('Full Assembled View');
  }

  function renderInstallSteps() {
    const container = $('installStepsList');
    container.innerHTML = '';
    ASSEMBLY_STEPS.forEach((st) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'install-step-card';
      if (activeInstallStep === st.step) btn.classList.add('active');
      btn.dataset.step = String(st.step);
      const titleText = st.title[manualLang] || st.title.en;
      const descText = st.desc[manualLang] || st.desc.en;
      btn.innerHTML = `
        <span class="step-badge">Step ${st.step} of ${ASSEMBLY_STEPS.length}</span>
        <strong>${escapeHtml(titleText)}</strong>
        <p>${escapeHtml(descText)}</p>
        <span class="hardware-tag">${escapeHtml(st.hardware)}</span>
      `;
      btn.addEventListener('click', () => runAssemblyStep(st.step, false));
      container.appendChild(btn);
    });
  }

  function activateTroubleshootCase(tCase) {
    if (!tCase) return;
    sceneApp.exitAssemblyMode();
    if (tCase.action === 'closeDoors') {
      sceneApp.setLocker(0);
      sceneApp.setDrawer(0);
      sceneApp.setDoors(0);
    } else if (tCase.action === 'openDrawer') {
      sceneApp.setDoors(0.95);
      sceneApp.setDrawer(0.95);
    } else if (tCase.action === 'openLocker') {
      sceneApp.setDoors(0.95);
      sceneApp.setLocker(0.95);
    } else if (tCase.action === 'cycleLock') {
      sceneApp.setDoors(0.88);
      sceneApp.setLock(0);
      setTimeout(() => sceneApp.setLock(1), 1000);
    } else if (tCase.action === 'demoShelf') {
      sceneApp.setDoors(0.95);
      sceneApp.setShelfLevel(1);
      setTimeout(() => sceneApp.setShelfLevel(0), 1400);
    }

    sceneApp.highlightPart(tCase.partId, { applyState: false, focusCamera: true });
    const title = tCase.title[manualLang] || tCase.title.en;
    const fix = tCase.fix[manualLang] || tCase.fix.en;
    setHudStatus(`Troubleshoot: ${title}`);

    Array.from($('troubleList').children).forEach((el) => {
      el.classList.toggle('active', el.dataset.troubleId === tCase.id);
    });

    if (autoVoiceEnabled) {
      voiceGuide.speak(`${title}. ${fix}`, manualLang);
    }
  }

  function renderTroubleshootList() {
    const list = $('troubleList');
    list.innerHTML = '';
    TROUBLESHOOT_CASES.forEach((tc) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'trouble-card';
      btn.dataset.troubleId = tc.id;
      btn.innerHTML = `
        <strong>🩺 ${escapeHtml(tc.title[manualLang] || tc.title.en)}</strong>
        <p>${escapeHtml(tc.fix[manualLang] || tc.fix.en)}</p>
      `;
      btn.addEventListener('click', () => activateTroubleshootCase(tc));
      list.appendChild(btn);
    });
  }

  function initManualAndVoice() {
    voiceGuide = new VoiceGuide((isSpeaking) => {
      const btn = $('btnVoiceManual');
      btn.classList.toggle('speaking', isSpeaking);
      btn.textContent = autoVoiceEnabled
        ? (isSpeaking ? '🔊 Speaking...' : '🔊 AI Voice: On')
        : '🔊 AI Voice: Off';
    });

    $('manualLangSelect').addEventListener('change', (e) => {
      manualLang = e.target.value;
      renderInstallSteps();
      renderTroubleshootList();
      if (activeInstallStep > 0 && autoVoiceEnabled) {
        runAssemblyStep(activeInstallStep, true);
      }
    });

    $('btnVoiceManual').addEventListener('click', () => {
      autoVoiceEnabled = !autoVoiceEnabled;
      $('btnVoiceManual').setAttribute('aria-pressed', String(autoVoiceEnabled));
      $('btnVoiceManual').textContent = autoVoiceEnabled ? '🔊 AI Voice: On' : '🔊 AI Voice: Off';
      if (autoVoiceEnabled) {
        const stepToRead = activeInstallStep || 1;
        runAssemblyStep(stepToRead, true);
      } else {
        voiceGuide.stop();
      }
    });

    $('btnManualPrev').addEventListener('click', () => {
      const next = activeInstallStep > 1 ? activeInstallStep - 1 : 1;
      runAssemblyStep(next, false);
    });
    $('btnManualNext').addEventListener('click', () => {
      const next = activeInstallStep < ASSEMBLY_STEPS.length ? activeInstallStep + 1 : 1;
      runAssemblyStep(next, false);
    });
    $('btnManualReplay').addEventListener('click', () => {
      runAssemblyStep(activeInstallStep || 1, autoVoiceEnabled);
    });
    $('btnManualExit').addEventListener('click', exitManualAssemblyView);

    $('manualExplodeRange').addEventListener('input', (e) => {
      const pct = Number(e.target.value);
      if (pct > 0 && sceneApp.assemblyState.activeStep > 0) {
        sceneApp.exitAssemblyMode();
        activeInstallStep = 0;
        renderInstallSteps();
      }
      $('manualExplodeLbl').textContent = `${pct}%`;
      $('explodeRange').value = String(pct);
      $('explodePctLabel').textContent = `${pct}%`;
      $('btnHeaderExplode').setAttribute('aria-pressed', pct > 0 ? 'true' : 'false');
      sceneApp.setExplode(pct / 100);
    });

    $('subtabAssembly').addEventListener('click', () => {
      $('subtabAssembly').setAttribute('aria-pressed', 'true');
      $('subtabTrouble').setAttribute('aria-pressed', 'false');
      $('manualAssemblyPane').hidden = false;
      $('manualTroublePane').hidden = true;
    });

    $('subtabTrouble').addEventListener('click', () => {
      $('subtabAssembly').setAttribute('aria-pressed', 'false');
      $('subtabTrouble').setAttribute('aria-pressed', 'true');
      $('manualAssemblyPane').hidden = true;
      $('manualTroublePane').hidden = false;
      sceneApp.exitAssemblyMode();
    });

    $('troubleForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const q = $('troubleInput').value.trim();
      if (!q) return;
      const match = diagnoseSymptom(q);
      activateTroubleshootCase(match);
    });
  }

  function setHudStatus(text) {
    $('hudStatusPill').innerHTML = `<span>${escapeHtml(text)}</span>`;
  }

  function updateSelectedPartUI(part) {
    const toast = $('partToast');
    const pin = $('calloutPin');
    Array.from($('partsList').children).forEach((el) => {
      el.classList.toggle('selected', part && el.dataset.partId === part.id);
    });

    if (!part) {
      toast.hidden = true;
      pin.hidden = true;
      return;
    }

    $('toastTag').textContent = part.subtitle;
    $('toastTitle').textContent = part.name;
    $('toastDesc').textContent = part.desc;
    $('toastMat').textContent = part.material;
    $('toastCap').textContent = part.capacity;
    toast.hidden = false;

    $('calloutTitle').textContent = part.name;
    $('calloutSub').textContent = part.subtitle;
    pin.hidden = false;
  }

  function initControlsAndMechanisms() {
    // Camera Presets
    document.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-preset]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        sceneApp.setCameraPreset(btn.dataset.preset);
      });
    });

    $('btnAutoRotate').addEventListener('click', () => {
      const next = !sceneApp.animState.autoRotate;
      sceneApp.setAutoRotate(next);
      $('btnAutoRotate').setAttribute('aria-pressed', String(next));
      setHudStatus(next ? '360° Turntable Auto-Spin Active' : '360° Drag • Scroll Zoom • Click Part');
    });

    const syncExplode = (pct) => {
      if (pct > 0 && sceneApp.assemblyState.activeStep > 0) {
        sceneApp.exitAssemblyMode();
        activeInstallStep = 0;
        renderInstallSteps();
      }
      $('explodeRange').value = String(pct);
      $('explodePctLabel').textContent = `${pct}%`;
      $('manualExplodeRange').value = String(pct);
      $('manualExplodeLbl').textContent = `${pct}%`;
      $('btnHeaderExplode').setAttribute('aria-pressed', pct > 0 ? 'true' : 'false');
      sceneApp.setExplode(pct / 100);
    };

    $('btnHeaderExplode').addEventListener('click', () => {
      const isExploded = sceneApp.animState.explodeTarget > 0.1;
      const nextPct = isExploded ? 0 : 85;
      syncExplode(nextPct);
      if (nextPct > 0) {
        sceneApp.clearHighlight();
        sceneApp.setCameraPreset('exploded');
      } else {
        sceneApp.setCameraPreset('threeQuarter');
      }
    });
    $('explodeRange').addEventListener('input', (e) => syncExplode(Number(e.target.value)));
    $('btnResetExplode').addEventListener('click', () => syncExplode(0));

    // Dock & Mechanism sync helpers
    const setDoorsRatio = (r) => {
      sceneApp.setDoors(r);
      const pct = Math.round(r * 100);
      $('rngDoor').value = String(pct);
      $('lblDoorAngle').textContent = `${Math.round(r * 105)}°`;
      $('dockDoors').setAttribute('aria-pressed', r > 0.2 ? 'true' : 'false');
      $('dockDoors').textContent = r > 0.2 ? 'Close Doors' : 'Open Doors';
    };

    const setLockerRatio = (r) => {
      sceneApp.setLocker(r);
      if (r > 0.1 && sceneApp.animState.doorTarget < 0.75) setDoorsRatio(0.95);
      $('rngLocker').value = String(Math.round(r * 100));
      $('lblLockerAngle').textContent = r > 0.2 ? `${Math.round(r * 100)}° Open` : 'Closed';
      $('dockLocker').setAttribute('aria-pressed', r > 0.2 ? 'true' : 'false');
    };

    const setDrawerRatio = (r) => {
      sceneApp.setDrawer(r);
      if (r > 0.1 && sceneApp.animState.doorTarget < 0.75) setDoorsRatio(0.95);
      $('rngDrawer').value = String(Math.round(r * 100));
      $('lblDrawerSlide').textContent = r > 0.1 ? `${Math.round(r * 100)}% Out` : 'Closed';
      $('dockDrawer').setAttribute('aria-pressed', r > 0.1 ? 'true' : 'false');
    };

    const setLockState = (locked) => {
      sceneApp.setLock(locked ? 1 : 0);
      $('lblLockState').textContent = locked ? 'Locked (Rods Extended)' : 'Unlocked (Rods Retracted)';
      $('dockLock').setAttribute('aria-pressed', locked ? 'true' : 'false');
    };

    $('dockDoors').addEventListener('click', () => setDoorsRatio(sceneApp.animState.doorTarget > 0.2 ? 0 : 0.95));
    $('btnToggleDoors').addEventListener('click', () => setDoorsRatio(sceneApp.animState.doorTarget > 0.2 ? 0 : 0.95));
    $('rngDoor').addEventListener('input', (e) => setDoorsRatio(Number(e.target.value) / 100));

    $('dockLock').addEventListener('click', () => {
      const nextLocked = sceneApp.animState.lockTarget < 0.5;
      setLockState(nextLocked);
      sceneApp.highlightPart('lock_mechanism', { applyState: false, focusCamera: true });
      if (sceneApp.animState.doorTarget < 0.5) setDoorsRatio(0.85);
    });
    $('btnLockCycle').addEventListener('click', () => {
      if (sceneApp.animState.doorTarget < 0.5) setDoorsRatio(0.88);
      setLockState(sceneApp.animState.lockTarget < 0.5);
    });
    $('btnInspectLock').addEventListener('click', () => {
      sceneApp.highlightPart('lock_mechanism', { applyState: true, focusCamera: true });
    });

    $('dockLocker').addEventListener('click', () => setLockerRatio(sceneApp.animState.lockerTarget > 0.2 ? 0 : 0.95));
    $('btnToggleLocker').addEventListener('click', () => setLockerRatio(sceneApp.animState.lockerTarget > 0.2 ? 0 : 0.95));
    $('rngLocker').addEventListener('input', (e) => setLockerRatio(Number(e.target.value) / 100));

    $('dockDrawer').addEventListener('click', () => setDrawerRatio(sceneApp.animState.drawerTarget > 0.2 ? 0 : 0.95));
    $('btnToggleDrawer').addEventListener('click', () => setDrawerRatio(sceneApp.animState.drawerTarget > 0.2 ? 0 : 0.95));
    $('rngDrawer').addEventListener('input', (e) => setDrawerRatio(Number(e.target.value) / 100));

    $('dockShelf').addEventListener('click', () => {
      const next = sceneApp.animState.shelfTarget > 0.2 ? -1 : sceneApp.animState.shelfTarget < -0.2 ? 0 : 1;
      sceneApp.setShelfLevel(next);
      setDoorsRatio(0.95);
      $('dockShelf').setAttribute('aria-pressed', next !== 0 ? 'true' : 'false');
      $('lblShelfPos').textContent = next > 0 ? 'Upper' : next < 0 ? 'Lower' : 'Standard';
      sceneApp.highlightPart('lower_shelves', { applyState: false, focusCamera: true });
    });

    document.querySelectorAll('[data-shelf]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = Number(btn.dataset.shelf);
        sceneApp.setShelfLevel(val);
        setDoorsRatio(0.95);
        $('lblShelfPos').textContent = val > 0 ? 'Upper' : val < 0 ? 'Lower' : 'Standard';
      });
    });

    const triggerFullDemo = () => {
      sceneApp.playChoreographedDemo((msg) => setHudStatus(msg));
    };
    $('dockDemo').addEventListener('click', triggerFullDemo);
    $('btnPlayAllMech').addEventListener('click', triggerFullDemo);

    $('btnCloseToast').addEventListener('click', () => sceneApp.clearHighlight());
  }

  function initAIAssistant() {
    const chatStream = $('chatStream');
    const chatInput = $('chatInput');
    const chatForm = $('chatForm');

    const appendMessage = (role, htmlContent, meta = {}) => {
      const art = document.createElement('article');
      art.className = `chat-msg ${role}`;

      if (role === 'assistant') {
        const hdr = document.createElement('div');
        hdr.className = 'chat-msg-header';
        hdr.innerHTML = `<span>SteelVault Visual AI</span><span>${escapeHtml(meta.source || '3D Highlight')}</span>`;
        art.appendChild(hdr);
      }

      const body = document.createElement('div');
      body.innerHTML = htmlContent;
      art.appendChild(body);

      if (role === 'assistant' && meta.highlightPartId) {
        const row = document.createElement('div');
        row.className = 'highlight-action-row';
        const ids = [meta.highlightPartId, ...(meta.relatedParts || [])].filter((v, i, a) => a.indexOf(v) === i).slice(0, 3);
        ids.forEach((pid, idx) => {
          const part = PARTS_CATALOG.find((p) => p.id === pid);
          if (!part) return;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'refocus-btn';
          btn.textContent = idx === 0 ? `🎯 Focus: ${part.name}` : `Inspect: ${part.name}`;
          btn.addEventListener('click', () => {
            sceneApp.highlightPart(part.id, { applyState: true, focusCamera: true });
          });
          row.appendChild(btn);
        });
        art.appendChild(row);
      }

      chatStream.appendChild(art);
      chatStream.scrollTop = chatStream.scrollHeight;
    };

    const executeAIAction = (res) => {
      if (!res) return;
      if (res.action === 'closeDoors') {
        sceneApp.setLocker(0);
        sceneApp.setDrawer(0);
        sceneApp.setDoors(0);
      } else if (res.action === 'openDoors') {
        sceneApp.setDoors(0.95);
      } else if (res.action === 'openLocker') {
        sceneApp.setDoors(0.95);
        sceneApp.setLocker(0.95);
      } else if (res.action === 'openDrawer') {
        sceneApp.setDoors(0.95);
        sceneApp.setDrawer(0.95);
      } else if (res.action === 'cycleLock') {
        sceneApp.setDoors(0.88);
        sceneApp.setLock(0);
        setTimeout(() => sceneApp.setLock(1), 1000);
      } else if (res.action === 'demoShelf') {
        sceneApp.setDoors(0.95);
        sceneApp.setShelfLevel(1);
        setTimeout(() => sceneApp.setShelfLevel(0), 1500);
      } else if (res.action === 'showInstall') {
        window.switchStudioTab('tab-install');
      }

      if (res.highlightPartId) {
        sceneApp.highlightPart(res.highlightPartId, { applyState: false, focusCamera: true });
        const part = PARTS_CATALOG.find((p) => p.id === res.highlightPartId);
        if (part) setHudStatus(`AI Highlighted: ${part.name}`);
      }
    };

    const handleQuestion = async (text) => {
      const q = text.trim();
      if (!q) return;
      appendMessage('user', escapeHtml(q));
      chatInput.value = '';

      const apiKey = sessionStorage.getItem('steelvault_gemini_key') || '';
      const cfgSummary = sceneApp.getConfigSummary();
      const res = await window.AlmirahAIEngine.askAlmirahAI(q, sceneApp.config, cfgSummary, apiKey);

      if (res) {
        executeAIAction(res);
        appendMessage('assistant', formatRichText(res.answer), res);
      }
    };

    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleQuestion(chatInput.value);
    });

    // IME-safe Enter handling per modern-web-guidance forms guide
    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.isComposing && !e.shiftKey) {
        e.preventDefault();
        handleQuestion(chatInput.value);
      }
    });

    document.querySelectorAll('.prompt-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        window.switchStudioTab('tab-ai');
        handleQuestion(chip.dataset.ask);
      });
    });

    // Optional Voice Input (Web Speech API)
    const micBtn = $('btnVoiceAsk');
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      micBtn.hidden = true;
    } else {
      const rec = new SpeechRec();
      rec.lang = 'en-IN';
      rec.interimResults = false;
      micBtn.addEventListener('click', () => {
        micBtn.classList.add('listening');
        rec.start();
      });
      rec.addEventListener('result', (ev) => {
        const transcript = ev.results?.[0]?.[0]?.transcript;
        micBtn.classList.remove('listening');
        if (transcript) handleQuestion(transcript);
      });
      rec.addEventListener('error', () => micBtn.classList.remove('listening'));
      rec.addEventListener('end', () => micBtn.classList.remove('listening'));
    }
  }

  function initDialogs() {
    // Fallback for browsers without <dialog closedby="any"> support (modern-web-guidance requirement)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
        let pressedOutside = false;
        dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e, dialog); });
        dialog.addEventListener('pointerup', (e) => { if (pressedOutside && outside(e, dialog)) dialog.close(); });
      }
    }

    // Quotation Dialog
    const quoteDlg = $('quotationDialog');
    const populateQuoteSummary = () => {
      const s = sceneApp.getConfigSummary();
      const qty = Math.max(1, Number($('qQty').value) || 1);
      const delExtra = $('qDelivery').value === 'stairs' ? 600 : 0;
      const subtotal = s.price * qty + delExtra;
      const gst = Math.round(subtotal * 0.18);
      const total = subtotal + gst;

      $('quoteSummaryGrid').innerHTML = `
        <span>Model &amp; Size:</span><strong>${escapeHtml(s.sizeName)} (${escapeHtml(s.dimsText)})</strong>
        <span>Finish &amp; Body:</span><strong>${escapeHtml(s.doorFinishName)} / ${escapeHtml(s.bodyColorName)}</strong>
        <span>Material &amp; Mirror:</span><strong>${escapeHtml(s.materialName)} • ${escapeHtml(s.mirrorName)}</strong>
        <span>Add-ons:</span><strong>${escapeHtml(s.addons.join(', ') || 'None')}</strong>
        <span>Estimated Total (incl. 18% GST):</span><strong style="color:var(--accent-strong);">${formatINR(total)}</strong>
      `;
    };

    const openQuoteModal = () => {
      $('quoteResultBox').hidden = true;
      populateQuoteSummary();
      quoteDlg.showModal();
    };

    $('btnOpenQuote').addEventListener('click', openQuoteModal);
    $('btnConfigQuote').addEventListener('click', openQuoteModal);
    $('btnCloseQuote').addEventListener('click', () => quoteDlg.close());
    $('btnCancelQuote').addEventListener('click', () => quoteDlg.close());
    $('qQty').addEventListener('input', populateQuoteSummary);
    $('qDelivery').addEventListener('change', populateQuoteSummary);

    $('quoteForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      if (!form.checkValidity()) {
        const firstInvalid = form.querySelector(':invalid');
        if (firstInvalid) firstInvalid.focus();
        form.reportValidity();
        return;
      }

      const data = new FormData(form);
      const s = sceneApp.getConfigSummary();
      const qty = Math.max(1, Number(data.get('qty')) || 1);
      const delExtra = data.get('delivery') === 'stairs' ? 600 : 0;
      const subtotal = s.price * qty + delExtra;
      const gst = Math.round(subtotal * 0.18);
      const total = subtotal + gst;
      const refId = 'SV-' + Math.floor(100000 + Math.random() * 900000);

      const quoteText = [
        'STEELVAULT 3D STUDIO — OFFICIAL QUOTATION SUMMARY',
        `Quote Ref: ${refId}`,
        `Date: ${new Date().toLocaleDateString('en-IN')}`,
        '--------------------------------------------------',
        `Customer: ${data.get('fullName')}`,
        `Phone: ${data.get('phone')}`,
        `Email: ${data.get('email') || 'N/A'}`,
        `Address: ${data.get('address')}`,
        '--------------------------------------------------',
        `Product: CRCA Steel Almirah (${s.sizeName} — ${s.dimsText})`,
        `Door Finish: ${s.doorFinishName}`,
        `Body Colour: ${s.bodyColorName}`,
        `Material: ${s.materialName}`,
        `Mirror: ${s.mirrorName}`,
        `Add-ons: ${s.addons.join(', ') || 'Standard'}`,
        `Quantity: ${qty}`,
        `Subtotal: ${formatINR(subtotal)}`,
        `GST (18%): ${formatINR(gst)}`,
        `Total Estimate: ${formatINR(total)}`,
        `Notes: ${data.get('notes') || 'None'}`
      ].join('\n');

      const resultBox = $('quoteResultBox');
      resultBox.innerHTML = `
        <strong>Quotation Generated! Ref: #${refId}</strong><br>
        Estimated Total: <strong>${formatINR(total)}</strong> (incl. 18% GST) for ${qty} unit(s).<br>
        <button type="button" class="pill-btn" id="btnDownloadQuote" style="margin-block-start:0.55rem;">⬇ Download Quote (.txt)</button>
      `;
      resultBox.hidden = false;

      $('btnDownloadQuote').addEventListener('click', () => {
        const blob = new Blob([quoteText], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `SteelVault-Quote-${refId}.txt`;
        a.click();
        URL.revokeObjectURL(url);
      });
    });

    // Optional AI Key Dialog
    const aiDlg = $('aiKeyDialog');
    const syncKeyIndicator = () => {
      const hasKey = Boolean(sessionStorage.getItem('steelvault_gemini_key'));
      $('aiModeDot').style.color = hasKey ? 'var(--success)' : 'var(--accent-strong)';
    };
    syncKeyIndicator();

    $('btnOpenAiKey').addEventListener('click', () => {
      $('geminiKeyInput').value = sessionStorage.getItem('steelvault_gemini_key') || '';
      aiDlg.showModal();
    });
    $('btnCloseAiKey').addEventListener('click', () => aiDlg.close());
    $('btnClearKey').addEventListener('click', () => {
      sessionStorage.removeItem('steelvault_gemini_key');
      syncKeyIndicator();
      aiDlg.close();
    });
    $('aiKeyForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = $('geminiKeyInput').value.trim();
      if (val) sessionStorage.setItem('steelvault_gemini_key', val);
      else sessionStorage.removeItem('steelvault_gemini_key');
      syncKeyIndicator();
      aiDlg.close();
    });

    // QR-Based 3D Manual Dialog
    const qrDlg = $('qrManualDialog');
    const buildManualUrl = () => {
      const base = window.location.href.split('?')[0].split('#')[0];
      const step = activeInstallStep || 1;
      return `${base}?mode=manual&step=${step}&lang=${manualLang}`;
    };

    const renderQr = (urlStr) => {
      $('qrSvgContainer').innerHTML = buildQrSvg(urlStr);
    };

    const openQrModal = () => {
      const url = buildManualUrl();
      $('qrUrlInput').value = url;
      renderQr(url);
      qrDlg.showModal();
    };

    $('btnOpenQrManual').addEventListener('click', openQrModal);
    $('btnShowQrFromTab').addEventListener('click', openQrModal);
    $('btnCloseQr').addEventListener('click', () => qrDlg.close());
    $('qrUrlInput').addEventListener('input', (e) => renderQr(e.target.value.trim() || buildManualUrl()));

    $('btnTestMobileManual').addEventListener('click', () => {
      qrDlg.close();
      window.switchStudioTab('tab-install');
      $('subtabAssembly').click();
      runAssemblyStep(activeInstallStep || 1, autoVoiceEnabled);
    });

    $('btnDownloadQrCard').addEventListener('click', () => {
      const url = $('qrUrlInput').value.trim() || buildManualUrl();
      const svgMarkup = buildQrSvg(url);
      const s = sceneApp.getConfigSummary();
      const htmlCard = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>SteelVault 3D QR Manual</title>
<style>body{font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;background:#f4f5f7;}
.card{background:#fff;border:2px solid #181c24;border-radius:16px;padding:28px;max-width:360px;text-align:center;box-shadow:0 12px 30px rgba(0,0,0,.1);}
h1{font-size:20px;margin:0 0 6px;}p{color:#4b5563;font-size:13px;margin:0 0 16px;}.qr svg{width:200px;height:200px;}
.meta{margin-top:14px;padding-top:12px;border-top:1px dashed #d1d5db;font-size:12px;color:#374151;}</style></head>
<body><div class="card"><h1>SteelVault 3D Assembly Manual</h1><p>Scan with your phone camera for animated 3D instructions &amp; AI voice guidance (EN / HI / ES / FR)</p>
<div class="qr">${svgMarkup}</div><div class="meta"><strong>${escapeHtml(s.sizeName)} (${escapeHtml(s.dimsText)})</strong><br>${escapeHtml(s.doorFinishName)} / ${escapeHtml(s.bodyColorName)}</div></div></body></html>`;
      const blob = new Blob([htmlCard], { type: 'text/html;charset=utf-8' });
      const dlUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = dlUrl;
      a.download = 'SteelVault-3D-QR-Manual-Card.html';
      a.click();
      URL.revokeObjectURL(dlUrl);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const canvas = $('three-canvas');
    const pin = $('calloutPin');

    sceneApp = new window.AlmirahScene(canvas, {
      onPartSelect: (part) => updateSelectedPartUI(part),
      onConfigChange: () => syncConfigUI(),
      onFrame: () => {
        if (!pin.hidden) {
          const pos = sceneApp.getCalloutScreenPosition();
          if (pos) {
            const rect = canvas.getBoundingClientRect();
            const cx = Math.max(95, Math.min(rect.width - 95, pos.x));
            const cy = Math.max(68, Math.min(rect.height - 70, pos.y));
            pin.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -115%)`;
          }
        }
      }
    });

    initTabs();
    renderPartsList();
    renderConfigurator();
    syncConfigUI();
    initManualAndVoice();
    renderInstallSteps();
    renderTroubleshootList();
    initControlsAndMechanisms();
    initAIAssistant();
    initDialogs();

    // QR Deep-link launch support (?mode=manual&step=1&lang=en)
    const params = new URLSearchParams(window.location.search);
    if (params.get('mode') === 'manual') {
      const langParam = params.get('lang');
      if (langParam && window.AlmirahManualEngine.LANGUAGES[langParam]) {
        manualLang = langParam;
        $('manualLangSelect').value = langParam;
        renderInstallSteps();
        renderTroubleshootList();
      }
      const stepParam = Math.max(1, Math.min(ASSEMBLY_STEPS.length, Number(params.get('step')) || 1));
      window.switchStudioTab('tab-install');
      runAssemblyStep(stepParam, false);
    }
  });
})();
