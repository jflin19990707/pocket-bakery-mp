/**
 * 小美面包坊 · 1:1 手机端 H5 应用引擎
 * 支持 8 款主流面包真实实拍图、清爽杂志感排版、沉浸式光效/拖尾/浮字操作台
 */
(function () {
  const { breads: breadsMod, failures: failuresMod, creative, evaluator, renderer } = window.BakeryCore;
  const getAllBreads = breadsMod.getAllBreads;
  const getBreadById = breadsMod.getBreadById;
  const getBreadsByCategory = breadsMod.getBreadsByCategory;
  const getCategories = breadsMod.getCategories;
  const getAllFailures = failuresMod.getAllFailures;

  let activeCustomBread = null;
  let labDraft = {
    customName: '',
    ingredients: creative.LAB_PRESETS[0].ingredients.map((i) => ({ ...i })),
    steps: creative.LAB_PRESETS[0].steps.map((s) => ({ ...s }))
  };

  function resolveBread(id) {
    if (id === 'custom' && activeCustomBread) return activeCustomBread;
    return getBreadById(id);
  }

  function photoUrl(bread) {
    return `./assets/images/breads/${bread.id}.jpg?v=3`;
  }

  /* ==================== 本地存储 ==================== */
  const KEYS = {
    BADGES: 'pb_badges_v1',
    FAIL_DEX: 'pb_fail_dex_v1',
    HISTORY: 'pb_history_v1',
    SOUND: 'pb_sound_v1',
    CHECKLIST: 'pb_checklist_v1',
    CREATIONS: 'pb_creations_v1'
  };

  function safeGet(k, fb) {
    try {
      const raw = localStorage.getItem(k);
      return raw !== null ? JSON.parse(raw) : fb;
    } catch (e) {
      return fb;
    }
  }

  function safeSet(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  }

  const Storage = {
    getUnlockedBadges: () => safeGet(KEYS.BADGES, {}),
    unlockBadge(breadId, badgeInfo, score) {
      const badges = this.getUnlockedBadges();
      const existing = badges[breadId];
      const isNew = !existing;
      const now = new Date();
      const dateStr = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}`;
      badges[breadId] = {
        breadId,
        badgeId: badgeInfo.id,
        name: badgeInfo.name,
        unlockedAt: existing ? existing.unlockedAt : dateStr,
        bestScore: existing ? Math.max(existing.bestScore || 0, score) : score,
        perfectCount: (existing ? existing.perfectCount || 0 : 0) + 1
      };
      safeSet(KEYS.BADGES, badges);
      return { isNew, record: badges[breadId] };
    },
    getFailDex: () => safeGet(KEYS.FAIL_DEX, {}),
    recordFailure(failureId, breadName) {
      const dex = this.getFailDex();
      const isNew = !dex[failureId];
      const now = new Date();
      const dateStr = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}`;
      dex[failureId] = {
        failureId,
        count: (dex[failureId] ? dex[failureId].count : 0) + 1,
        lastBread: breadName,
        lastAt: dateStr
      };
      safeSet(KEYS.FAIL_DEX, dex);
      return { isNew, record: dex[failureId] };
    },
    getHistory: () => safeGet(KEYS.HISTORY, []),
    addHistory(entry) {
      const hist = this.getHistory();
      const now = new Date();
      const timeStr = `${String(now.getMonth() + 1).padStart(2, '0')}/${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      hist.unshift({ ...entry, timeStr });
      safeSet(KEYS.HISTORY, hist.slice(0, 30));
    },
    getSoundEnabled: () => safeGet(KEYS.SOUND, true),
    setSoundEnabled: (v) => safeSet(KEYS.SOUND, !!v),
    getChecklist: (breadId) => (safeGet(KEYS.CHECKLIST, {})[breadId] || {}),
    toggleChecklistItem(breadId, index) {
      const all = safeGet(KEYS.CHECKLIST, {});
      if (!all[breadId]) all[breadId] = {};
      all[breadId][index] = !all[breadId][index];
      safeSet(KEYS.CHECKLIST, all);
      return all[breadId];
    },
    getCreations: () => safeGet(KEYS.CREATIONS, []),
    saveCreation(creation) {
      const list = this.getCreations();
      const now = new Date();
      const savedAt = `${String(now.getMonth() + 1).padStart(2, '0')}/${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      list.unshift({ ...creation, savedAt });
      safeSet(KEYS.CREATIONS, list.slice(0, 20));
    },
    getBakerRank(badgeCount) {
      if (badgeCount >= 26) return { title: '传奇烘焙大满贯', icon: '👑', level: 5 };
      if (badgeCount >= 18) return { title: '暖炉明星主厨', icon: '👨‍🍳', level: 4 };
      if (badgeCount >= 10) return { title: '全能烘焙匠人', icon: '🍰', level: 3 };
      if (badgeCount >= 5) return { title: '揉面打发能手', icon: '🥐', level: 2 };
      if (badgeCount >= 1) return { title: '甜香学徒', icon: '🌾', level: 1 };
      return { title: '见习烘焙师', icon: '🌱', level: 0 };
    }
  };

  /* ==================== 音效与震动 ==================== */
  const SOUND_FILES = {
    tap: './assets/audio/tap.wav',
    squish: './assets/audio/squish.wav',
    roll: './assets/audio/roll.wav',
    sprinkle: './assets/audio/sprinkle.wav',
    slice: './assets/audio/slice.wav',
    ding: './assets/audio/ding.wav',
    success: './assets/audio/success.wav',
    fail: './assets/audio/fail.wav'
  };
  const audioPool = {};
  const lastSoundTs = {};

  const Sound = {
    isEnabled: () => Storage.getSoundEnabled(),
    setEnabled: (v) => Storage.setSoundEnabled(v),
    play(name, throttleMs = 120) {
      if (!this.isEnabled()) return;
      const src = SOUND_FILES[name];
      if (!src) return;
      const now = Date.now();
      if (lastSoundTs[name] && now - lastSoundTs[name] < throttleMs) return;
      lastSoundTs[name] = now;
      try {
        let el = audioPool[name];
        if (!el) {
          el = new Audio(src);
          el.volume = 0.65;
          audioPool[name] = el;
        }
        el.currentTime = 0;
        const p = el.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } catch (e) {}
    },
    vibrate(ms = 12) {
      try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {}
    }
  };

  /* ==================== 导航与画布工具 ==================== */
  const appEl = document.getElementById('app');
  const topbarEl = document.getElementById('topbar');
  const navTitleEl = document.getElementById('navTitle');
  const toastEl = document.getElementById('globalToast');
  let toastTimer = null;
  let activeCleanups = [];
  let lastBakeResult = null;
  let activeCategory = 'all';
  const navStack = [];

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 1700);
  }

  function cleanupView() {
    activeCleanups.forEach((fn) => { try { fn(); } catch (e) {} });
    activeCleanups = [];
  }

  function mountArtCanvas(canvas, opts) {
    const dpr = Math.min(window.devicePixelRatio || 2, 3);
    const w = opts.width || 110;
    const h = opts.height || 92;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    const bread = getBreadById(opts.breadId);
    const start = performance.now();

    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      if (opts.mode === 'badge') {
        renderer.drawBadge(ctx, w / 2, h * 0.44, Math.min(w, h) * 0.34, bread, opts.unlocked !== false, t);
      } else if (opts.mode === 'fail') {
        const s = Math.min(w / 145, h / 118);
        renderer.drawFailedBread(ctx, w / 2, h * 0.54, s, opts.breadId, opts.failureArtType || 'burnt', t);
      } else {
        const s = Math.min(w / 140, h / 112);
        renderer.drawBreadIcon(ctx, w / 2, h * 0.56, s, opts.breadId, { brownness: 1, steam: !!opts.steam, t });
      }
    }

    if (opts.animate) {
      let rafId = 0;
      const loop = (now) => {
        draw((now - start) / 1000);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
      activeCleanups.push(() => cancelAnimationFrame(rafId));
    } else {
      draw(0.4);
    }
  }

  function navigate(route, params = {}, replace = false) {
    if (!replace) navStack.push({ route, params });
    else if (navStack.length) navStack[navStack.length - 1] = { route, params };
    else navStack.push({ route, params });
    renderRoute(route, params);
    window.scrollTo(0, 0);
  }

  document.getElementById('navBack').addEventListener('click', () => {
    Sound.play('tap', 0);
    if (navStack.length > 1) {
      navStack.pop();
      const prev = navStack[navStack.length - 1];
      renderRoute(prev.route, prev.params);
      window.scrollTo(0, 0);
    } else {
      navigate('home', {}, true);
    }
  });

  document.getElementById('navHome').addEventListener('click', () => {
    Sound.play('tap', 0);
    navStack.length = 0;
    navigate('home', {}, false);
  });

  function renderRoute(route, params) {
    cleanupView();
    if (route === 'home') {
      topbarEl.hidden = true;
      renderHome();
    } else {
      topbarEl.hidden = false;
      if (route === 'bake') renderBake(params.breadId || 'shio-pan');
      else if (route === 'result') renderResult(params.breadId || 'shio-pan');
      else if (route === 'recipe') renderRecipe(params.breadId || 'shio-pan');
      else if (route === 'badges') renderBadges();
      else if (route === 'lab') renderLab();
    }
  }

  /* ==================== 1. 杂志风实拍橱窗首页 ==================== */
  function renderHome() {
    const badges = Storage.getUnlockedBadges();
    const failDex = Storage.getFailDex();
    const allBreads = getAllBreads();
    const categories = getCategories();
    const filtered = getBreadsByCategory(activeCategory);
    const badgeCount = Object.keys(badges).length;
    const failCount = Object.keys(failDex).length;
    const rank = Storage.getBakerRank(badgeCount);
    const soundOn = Sound.isEnabled();

    appEl.innerHTML = `
      <div class="home-page safe-bottom">
        <div class="awning">
          <div class="awning-scallops">${'<div class="scallop"></div>'.repeat(8)}</div>
        </div>
        <div class="hero-card card">
          <div class="hero-top">
            <div class="shop-brand">
              <span class="shop-badge">🥐 手作烘焙体验馆</span>
              <span class="shop-title">小美面包坊</span>
              <span class="shop-sub">20 款人气面包 + 6 款经典蛋糕 · 权威配方亲手揉烤</span>
            </div>
            <button class="sound-btn" id="toggleSoundBtn" type="button">
              <span class="sound-icon">${soundOn ? '🔊' : '🔇'}</span>
              <span class="sound-label">${soundOn ? '音效开' : '静音'}</span>
            </button>
          </div>
          <div class="baker-bar" id="openBadgesBtn">
            <div class="baker-left">
              <span class="rank-icon">${rank.icon}</span>
              <div>
                <span class="rank-title">${rank.title}</span>
                <span class="rank-meta">完美勋章 ${badgeCount}/${allBreads.length} · 翻车收集 ${failCount} 种</span>
              </div>
            </div>
            <div class="badge-entry">勋章馆 ›</div>
          </div>
        </div>

        <div class="lab-banner" id="openLabBtn">
          <div class="lab-banner-left">
            <div class="lab-banner-icon">🧪</div>
            <div>
              <span class="lab-banner-title">创意探索实验室</span>
              <span class="lab-banner-sub">16 种原料自由混搭 · 自选步骤与火候</span>
            </div>
          </div>
          <span class="lab-banner-cta">自由研发 →</span>
        </div>

        <div class="section-head">
          <div class="section-title-wrap">
            <span class="section-title">今日出炉菜单</span>
            <span class="section-tag">真实工艺 · 亲手互动</span>
          </div>
          <span class="section-hint">火候与手法不到位真的会翻车哦</span>
        </div>

        <div class="cat-row">
          ${categories.map((c) => `
            <button class="cat-pill ${activeCategory === c.id ? 'active' : ''}" data-cat="${c.id}" type="button">${c.name}</button>
          `).join('')}
        </div>

        <div class="bread-list">
          ${filtered.map((b) => {
            const unlocked = !!badges[b.id];
            const stars = '★'.repeat(b.difficulty) + '☆'.repeat(3 - b.difficulty);
            return `
              <div class="bread-card card" style="border-color:${unlocked ? '#EBC066' : '#F0DFC8'}">
                <div class="photo-hero" data-start="${b.id}">
                  <img class="bread-photo" src="${photoUrl(b)}" alt="${b.name}" loading="lazy" />
                  <div class="photo-vignette"></div>
                  ${unlocked ? '<div class="earned-tag">🏅 已获勋章</div>' : ''}
                  <div class="diff-float">${b.difficultyText} · ${stars}</div>
                  <div class="photo-caption">
                    <span class="photo-name">${b.name}</span>
                    <span class="photo-tagline">${b.tagline}</span>
                  </div>
                </div>
                <div class="card-body">
                  <p class="bread-intro">${b.intro}</p>
                  <div class="meta-line">
                    <span class="meta-chip">共 ${b.steps.length} 道工序</span>
                    <span class="meta-chip">${b.estTime}</span>
                    <span class="meta-chip">${b.enName}</span>
                  </div>
                  <div class="card-actions">
                    <button class="btn-secondary recipe-btn" data-recipe="${b.id}" type="button">📖 指南</button>
                    <button class="btn-primary bake-btn" data-start="${b.id}" type="button">👩‍🍳 开始手作</button>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="footer-note">✨ 集齐全部 ${allBreads.length} 枚珐琅勋章，晋升「金牌面包大满贯」 ✨</div>
      </div>
    `;

    document.getElementById('toggleSoundBtn').addEventListener('click', () => {
      const next = !Sound.isEnabled();
      Sound.setEnabled(next);
      if (next) Sound.play('tap', 0);
      showToast(next ? '已开启手作音效' : '已切换静音');
      renderHome();
    });

    document.getElementById('openBadgesBtn').addEventListener('click', () => {
      Sound.play('tap', 0);
      navigate('badges');
    });

    document.getElementById('openLabBtn').addEventListener('click', () => {
      Sound.play('tap', 0);
      navigate('lab');
    });

    appEl.querySelectorAll('[data-cat]').forEach((el) => {
      el.addEventListener('click', () => {
        activeCategory = el.dataset.cat;
        Sound.play('tap', 0);
        renderHome();
      });
    });

    appEl.querySelectorAll('[data-start]').forEach((el) => {
      el.addEventListener('click', () => {
        Sound.play('tap', 0);
        Sound.vibrate(10);
        navigate('bake', { breadId: el.dataset.start });
      });
    });

    appEl.querySelectorAll('[data-recipe]').forEach((el) => {
      el.addEventListener('click', () => {
        Sound.play('tap', 0);
        navigate('recipe', { breadId: el.dataset.recipe });
      });
    });
  }

  /* ==================== 2. 沉浸式触控烘焙工坊 ==================== */
  function renderBake(breadId) {
    const bread = resolveBread(breadId);
    navTitleEl.textContent = `制作 · ${bread.name}`;

    let stepIndex = 0;
    let showTip = false; // 默认折叠，让主操作台焦点更纯净
    const metrics = {};
    let state = emptyStageState();
    let ingredientList = [];
    let feedbackText = '';
    let statusTone = 'normal';
    let fermentTimer = null;
    let bakeTimer = null;
    let rafId = null;
    const startTs = performance.now();

    function emptyStageState() {
      return {
        particles: [],
        trail: [],
        floaters: [],
        inIdealZone: false,
        pointer: null,
        isTouching: false,
        lastPoint: null,
        lastTime: 0,
        addedIngredients: [],
        lastIngredientType: null,
        saltOnYeast: false,
        stirProgress: 0,
        stirAngle: 0,
        progress: 0,
        squishX: 0,
        squishY: 0,
        temp: 26,
        pokeAlpha: 0,
        pokeDepth: 0,
        butterAdded: false,
        pinAngle: 0,
        rollAngle: 0,
        roughStrokes: 0,
        totalStrokes: 0,
        roughRatio: 0,
        coreAdded: false,
        cutsDone: 0,
        sliceAccum: 0,
        sprayed: false,
        saltPoints: [],
        brushStrokes: [],
        dusted: false,
        boiled: false,
        scoreProgress: 0,
        time: 15,
        steamOn: false,
        isBaking: false,
        bakeProgress: 0
      };
    }

    function clearTimers() {
      if (fermentTimer) { clearInterval(fermentTimer); fermentTimer = null; }
      if (bakeTimer) { clearInterval(bakeTimer); bakeTimer = null; }
    }

    activeCleanups.push(() => {
      clearTimers();
      if (rafId) cancelAnimationFrame(rafId);
    });

    function spawnParticles(x, y, count, color = '#FFFFFF', spread = 2.6) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = (0.4 + Math.random()) * spread;
        state.particles.push({
          x, y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 0.8,
          r: 1.8 + Math.random() * 2.4,
          color,
          life: 0.9,
          decay: 0.03 + Math.random() * 0.02
        });
      }
      if (state.particles.length > 90) state.particles.splice(0, state.particles.length - 90);
    }

    function spawnFloater(x, y, text, color = '#B85D1E') {
      state.floaters.push({ x, y, text, color, life: 1.15 });
      if (state.floaters.length > 8) state.floaters.shift();
    }

    function enterStep(idx) {
      clearTimers();
      stepIndex = idx;
      const step = bread.steps[stepIndex];
      state = emptyStageState();
      feedbackText = '';
      statusTone = 'normal';

      if (step.type === 'mix') {
        ingredientList = step.ingredients.map((ing) => ({ ...ing, added: false }));
      } else if (step.type === 'ferment') {
        state.temp = step.defaultTemp;
      } else if (step.type === 'bake') {
        state.temp = step.defaultTemp;
        state.time = step.defaultTime;
        state.steamOn = false;
      }
      renderStepDOM();
    }

    function computeMeter(step) {
      let label = '完成度';
      let valueText = '0%';
      let percent = 0;
      let idealLeft = 0;
      let idealWidth = 0;
      let hint = '';
      let tone = 'normal';

      if (step.type === 'mix') {
        const p = Math.round(Math.min(100, state.stirProgress));
        label = '面团拌匀度';
        valueText = `${p}%`;
        percent = p;
        idealLeft = 78;
        idealWidth = 22;
        hint = state.addedIngredients.length < step.ingredients.length
          ? '先将下方全部食材倒入陶盆，再画圈搅拌'
          : p >= 85 ? '✨ 已经充分水合无干粉，可以进入揉面啦！' : '用手指在陶盆里画圈搅拌至无干粉';
        tone = p >= 80 ? 'good' : 'normal';
      } else if (step.type === 'knead') {
        const maxScale = 120;
        const p = Math.round(state.progress);
        label = step.mode === 'stretch-fold' ? '折叠筋度状态' : '面筋扩展状态';
        percent = Math.min(100, (p / maxScale) * 100);
        idealLeft = (step.idealMin / maxScale) * 100;
        idealWidth = ((step.idealMax - step.idealMin) / maxScale) * 100;
        if (p < step.idealMin * 0.55) valueText = `粗糙碎团 (${p}%)`;
        else if (p < step.idealMin) valueText = `粗膜阶段 (${p}%)`;
        else if (p <= step.idealMax) {
          valueText = step.mode === 'smooth' ? `✨ 完美粗膜 (${p}%)` : `✨ 完美手套膜 (${p}%)`;
          tone = 'good';
          feedbackText = '✨ 手感光滑有弹性！现在收手最完美';
        } else if (p <= step.overLimit) {
          valueText = `偏紧边界 (${p}%)`;
          feedbackText = '快揉过头啦，赶紧点击下一步！';
        } else {
          valueText = `⚠️ 断筋出油 (${p}%)`;
          tone = 'warn';
          feedbackText = '⚠️ 揉过头升温断筋啦！面团开始发黏出油';
        }
        hint = `绿色区间（${step.idealMin}%–${step.idealMax}%）为最佳收手点`;
      } else if (step.type === 'whip') {
        const maxScale = 120;
        const p = Math.round(state.progress);
        label = step.mode === 'egg-sugar-ribbon' ? '全蛋砂糖乳化度' : '蛋白霜打发状态';
        percent = Math.min(100, (p / maxScale) * 100);
        idealLeft = (step.idealMin / maxScale) * 100;
        idealWidth = ((step.idealMax - step.idealMin) / maxScale) * 100;
        if (p < step.idealMin * 0.6) valueText = `粗泡发白 (${p}%)`;
        else if (p < step.idealMin) valueText = `细腻湿发 (${p}%)`;
        else if (p <= step.idealMax) {
          valueText = step.mode === 'soft-peak'
            ? `✨ 丝滑大弯钩 (${p}%)`
            : step.mode === 'stiff-peak'
              ? `✨ 挺立小尖角 (${p}%)`
              : `✨ 缎带乳化完成 (${p}%)`;
          tone = 'good';
          feedbackText = '✨ 状态晶莹有光泽！现在收手最完美';
        } else if (!step.overLimit || p <= step.overLimit) {
          valueText = `接近边界 (${p}%)`;
          feedbackText = '马上要打过头啦，快点击下一步！';
        } else {
          valueText = `⚠️ 打过头变渣 (${p}%)`;
          tone = 'warn';
          feedbackText = '⚠️ 打发过头呈棉絮水油分离啦！';
        }
        hint = `快速画圈打发至绿色黄金区间（${step.idealMin}%–${step.idealMax}%）`;
      } else if (step.type === 'fold') {
        const maxScale = 105;
        const p = Math.round(Math.min(105, state.progress));
        label = 'J 字轻柔翻拌度';
        percent = Math.min(100, (p / maxScale) * 100);
        idealLeft = ((step.idealMin || 76) / maxScale) * 100;
        idealWidth = ((100 - (step.idealMin || 76)) / maxScale) * 100;
        if (state.roughRatio > 0.36) {
          valueText = '⚠️ 手法太快在消泡！';
          tone = 'warn';
          feedbackText = '⚠️ 放慢节奏画 J 字轻翻，太急会把蛋白霜消泡！';
        } else if (p >= (step.idealMin || 76)) {
          valueText = `✨ 蓬松丝滑 (${p}%)`;
          tone = 'good';
          feedbackText = '✨ 细腻无结块又保住了蓬松气泡！';
        } else valueText = `轻柔翻拌中 (${p}%)`;
        hint = '慢速画 J 字从盆底兜起翻拌，切忌狂转画圈！';
      } else if (step.type === 'ferment') {
        const maxScale = 120;
        const p = Math.round(state.progress);
        label = '发酵膨胀体积';
        percent = Math.min(100, (p / maxScale) * 100);
        idealLeft = (step.idealProgressMin / maxScale) * 100;
        idealWidth = ((step.idealProgressMax - step.idealProgressMin) / maxScale) * 100;
        const melted = step.meltTemp && state.temp >= step.meltTemp;
        if (melted) {
          valueText = '🧈 黄油融化中！';
          tone = 'warn';
          feedbackText = `⚠️ 温度 ≥ ${step.meltTemp}°C，开酥黄油正在融化流油！`;
        } else if (p < step.idealProgressMin) valueText = `发酵中 (${p}%)`;
        else if (p <= step.idealProgressMax) {
          valueText = `✨ 完美 2 倍大 (${p}%)`;
          tone = 'good';
          feedbackText = '✨ 体积膨大饱满，可以结束发酵啦！';
        } else {
          valueText = `⚠️ 发酵过头 (${p}%)`;
          tone = 'warn';
          feedbackText = '⚠️ 发酵过度啦！面团开始塌陷发酸';
        }
        hint = `推荐温度 ${step.idealTempMin}°C–${step.idealTempMax}°C，发酵至绿色区间`;
      } else if (step.type === 'roll') {
        const maxScale = 115;
        const p = Math.round(state.progress);
        label = step.mode === 'laminate' ? '三折开酥进度' : '面片延展度';
        percent = Math.min(100, (p / maxScale) * 100);
        idealLeft = (step.idealMin / maxScale) * 100;
        idealWidth = ((step.idealMax - step.idealMin) / maxScale) * 100;
        if (step.mode === 'laminate' && state.roughRatio > 0.35) {
          valueText = '⚠️ 混酥漏油！';
          tone = 'warn';
        } else if (p < step.idealMin) valueText = `继续擀展 (${p}%)`;
        else if (p <= step.idealMax) {
          valueText = `✨ 厚薄均匀 (${p}%)`;
          tone = 'good';
          feedbackText = '✨ 延展均匀漂亮，可以进入造型啦！';
        } else {
          valueText = `略微偏薄 (${p}%)`;
          tone = 'warn';
        }
        hint = step.mode === 'laminate'
          ? '请轻柔上下滑动，太急会压破黄油层！'
          : '用手指上下拖拽擀面杖，延展至绿色理想区间';
      } else if (step.type === 'shape') {
        if (step.mode === 'tiramisu-dip') {
          const maxScale = 118;
          const p = Math.round(state.progress);
          label = '手指饼干蘸咖啡度';
          percent = Math.min(100, (p / maxScale) * 100);
          idealLeft = (68 / maxScale) * 100;
          idealWidth = ((100 - 68) / maxScale) * 100;
          if (p > 102) {
            valueText = `⚠️ 泡烂成泥 (${p}%)`;
            tone = 'warn';
            feedbackText = '⚠️ 蘸太久啦！手指饼干吸透咖啡液要软烂塌掉！';
          } else if (p >= 68) {
            valueText = `✨ 秒蘸恰到好处 (${p}%)`;
            tone = 'good';
            feedbackText = '✨ 外润内脆刚好到位，铺好马斯卡彭就可以下一步啦！';
          } else valueText = `组装蘸液中 (${p}%)`;
          hint = '轻滑秒蘸浓缩咖啡与铺芝士糊，进入绿色区间立刻收手！';
        } else {
          const p = Math.round(Math.min(100, state.progress));
          label = step.mode === 'batter-pour' ? '入模振泡进度' : '整形完成度';
          valueText = p >= 90 ? '✨ 造型完美！' : `${p}%`;
          percent = p;
          idealLeft = 80;
          idealWidth = 20;
          tone = p >= 82 ? 'good' : 'normal';
          hint = step.mode === 'spiral-slice'
            ? (p < 55 ? '先向上滚动卷成长筒，再沿虚线切出 4 个肉桂卷' : `已切 ${state.cutsDone}/3 刀`)
            : step.mode === 'batter-pour'
              ? '倒入丝滑面糊并轻震模具消除大气泡'
              : step.mode === 'pretzel-twist'
                ? '按提示交叠双臂翻折成经典巴伐利亚碱水结'
                : step.mode === 'pizza-stretch'
                  ? '从中心向外轻柔按压推开，留出一圈蓬松气边'
                  : '顺着画面指引方向轻轻滑动即可';
        }
      } else if (step.type === 'topping') {
        if (step.mode === 'water-salt') {
          const c = state.saltPoints.length;
          label = '海盐用量';
          percent = Math.min(100, (c / 15) * 100);
          idealLeft = (step.idealMinCount / 15) * 100;
          idealWidth = ((step.idealMaxCount - step.idealMinCount) / 15) * 100;
          if (c >= step.tooManyCount) {
            valueText = `⚠️ ${c} 粒（太咸啦！）`;
            tone = 'warn';
            feedbackText = '⚠️ 海盐撒太多啦！要变成海盐刺客了';
          } else if (c >= step.idealMinCount) {
            valueText = `✨ ${c} 粒（恰到好处）`;
            tone = 'good';
          } else valueText = `${c} 粒`;
          hint = '轻点画布上的生海盐卷即可撒盐，4–9 粒最佳';
        } else if (step.mode === 'bagel-boil') {
          const c = state.saltPoints.length;
          label = state.boiled ? '白芝麻点缀' : '待糖水烫煮';
          percent = state.boiled ? Math.min(100, 45 + (c / 14) * 55) : 15;
          idealLeft = 50;
          idealWidth = 42;
          if (!state.boiled) valueText = '请先糖水烫煮 30 秒';
          else if (c >= step.tooManyCount) { valueText = `⚠️ ${c} 撮（太多啦）`; tone = 'warn'; }
          else { valueText = `✨ 已烫煮 · ${c} 撮芝麻`; tone = 'good'; }
          hint = '先点“糖水烫煮”，再轻点贝果撒上白芝麻';
        } else if (step.mode === 'lye-bath') {
          const c = state.saltPoints.length;
          label = state.boiled ? '粗粒岩盐点缀' : '待浸 4% 冰碱水';
          percent = state.boiled ? Math.min(100, 48 + (c / 14) * 52) : 15;
          idealLeft = 50;
          idealWidth = 42;
          if (!state.boiled) valueText = '请先浸 4% 冰碱水 20 秒';
          else if (c >= (step.tooManyCount || 13)) { valueText = `⚠️ ${c} 粒（太咸啦！）`; tone = 'warn'; feedbackText = '⚠️ 粗岩盐撒太多会咸到皱眉哦！'; }
          else { valueText = `✨ 已浸碱 · ${c} 粒岩盐`; tone = 'good'; }
          hint = '先点“浸 4% 碱水”，再轻点碱水结撒 4–9 粒粗岩盐';
        } else if (step.mode === 'dust-score' || step.mode === 'baguette-score') {
          const sp = Math.round(Math.min(100, state.scoreProgress));
          label = step.mode === 'baguette-score' ? '法棍斜割口进度' : '割包切口完整度';
          valueText = sp >= 85 ? '✨ 利落一刀！' : `${sp}%`;
          percent = sp;
          idealLeft = 75;
          idealWidth = 25;
          tone = sp >= 78 ? 'good' : 'normal';
          hint = step.mode === 'baguette-score'
            ? '先刷蒜蓉黄油，再沿斜向虚线划开 4 道经典割口'
            : '先筛粉，再用手指沿弯曲虚线一刀划过欧包表面';
        } else {
          const maxScale = 120;
          const p = Math.round(state.progress);
          label = step.mode === 'egg-wash'
            ? '蛋液涂抹均匀度'
            : step.mode === 'coffee-pipe'
              ? '咖啡墨西哥酱螺旋覆盖度'
              : step.mode === 'pizza-top'
                ? '番茄酱与马苏里拉铺料度'
                : step.mode === 'cocoa-dust'
                  ? '丝绒防潮可可粉过筛度'
                  : '肉桂红糖覆盖度';
          percent = Math.min(100, (p / maxScale) * 100);
          idealLeft = (step.idealMin / maxScale) * 100;
          idealWidth = ((step.idealMax - step.idealMin) / maxScale) * 100;
          if (p > step.overLimit) {
            valueText = `⚠️ 铺太厚了 (${p}%)`;
            tone = 'warn';
            feedbackText = step.mode === 'egg-wash'
              ? '⚠️ 蛋液太多积在缝隙里啦！'
              : step.mode === 'coffee-pipe'
                ? '⚠️ 咖啡酱挤太多烤时会流满烤盘焦底！'
                : step.mode === 'pizza-top'
                  ? '⚠️ 酱汁铺太厚烤出来会出水软底！'
                  : step.mode === 'cocoa-dust'
                    ? '⚠️ 可可粉堆成山啦，吃的时候会呛到！'
                    : '⚠️ 肉桂糖堆太厚会齁甜焦底！';
          } else if (p >= step.idealMin) {
            valueText = `✨ 均匀完美 (${p}%)`;
            tone = 'good';
            feedbackText = '✨ 铺抹均匀漂亮，可以下一步啦！';
          } else valueText = `${p}%`;
          hint = '来回轻滑至绿色黄金区间后即可收手';
        }
      }
      statusTone = tone;
      return { label, valueText, percent, idealLeft, idealWidth, hint, tone };
    }

    function updateHUD() {
      const step = bread.steps[stepIndex];
      const shell = document.getElementById('canvasShell');
      const pill = document.getElementById('stageFeedback');
      if (step.type !== 'bake') {
        const m = computeMeter(step);
        const prevIdeal = !!state.inIdealZone;
        state.inIdealZone = m.tone === 'good';
        if (!prevIdeal && state.inIdealZone) {
          const c = document.getElementById('stageCanvas');
          if (c) {
            spawnParticles(c.clientWidth / 2, c.clientHeight / 2 - 20, 14, '#F7D269', 3.4);
            spawnFloater(c.clientWidth / 2, c.clientHeight * 0.24, '✨ 完美黄金状态!', '#4A8242');
          }
        }
        const valEl = document.getElementById('meterValue');
        const fillEl = document.getElementById('meterFill');
        const hintEl = document.getElementById('meterHint');
        if (valEl) { valEl.textContent = m.valueText; valEl.className = `meter-value ${m.tone}`; }
        if (fillEl) { fillEl.style.width = m.percent + '%'; fillEl.className = `meter-fill ${m.tone}`; }
        if (hintEl) hintEl.textContent = m.hint;
      }
      if (shell) {
        shell.className = `canvas-shell card ${statusTone === 'good' ? 'glow-good' : statusTone === 'warn' ? 'glow-warn' : ''}`;
      }
      if (pill) {
        if (feedbackText) {
          pill.hidden = false;
          pill.className = `toast-pill ${statusTone}`;
          pill.textContent = feedbackText;
        } else {
          pill.hidden = true;
        }
      }
    }

    function resolveCoreVisual(name) {
      const n = name || '';
      if (/黄油/.test(n)) return { img: './assets/images/ingredients/butter.png', emoji: '🧈' };
      if (/奶酪|芝士/.test(n)) return { img: './assets/images/ingredients/creamcheese.png', emoji: '🧀' };
      if (/奶油|卡仕达/.test(n)) return { img: './assets/images/ingredients/cream.png', emoji: '🍦' };
      if (/抹茶/.test(n)) return { img: './assets/images/ingredients/matcha.png', emoji: '🍵' };
      if (/咖啡/.test(n)) return { img: './assets/images/ingredients/coffee.png', emoji: '☕' };
      if (/巧克|可可/.test(n)) return { img: './assets/images/ingredients/chocolate.png', emoji: '🍫' };
      if (/油纸|模具/.test(n)) return { img: '', emoji: '📄' };
      if (/菠萝|酥皮/.test(n)) return { img: '', emoji: '🍪' };
      if (/红豆|芋泥/.test(n)) return { img: '', emoji: '🫘' };
      if (/火腿/.test(n)) return { img: '', emoji: '🥓' };
      return { img: './assets/images/ingredients/butter.png', emoji: '🧈' };
    }

    function renderStepDOM() {
      const step = bread.steps[stepIndex];
      const m = step.type !== 'bake' ? computeMeter(step) : null;
      const pct = Math.round(((stepIndex + 1) / bread.steps.length) * 100);
      const nextLabels = {
        mix: '下一步 →',
        knead: '下一步 →',
        whip: '下一步 →',
        fold: '下一步 →',
        ferment: '下一步 →',
        roll: '下一步 →',
        shape: '下一步 →',
        topping: '准备入炉 →'
      };

      let tabletopHTML = '';
      let panelHTML = '';
      const hasBottomPanel = step.type === 'ferment';

      function calcKnobDeg(val, min, max) {
        const ratio = Math.max(0, Math.min(1, (val - min) / Math.max(1, max - min)));
        return Math.round(-135 + ratio * 270);
      }

      if (step.type === 'mix') {
        const half = Math.ceil(ingredientList.length / 2);
        const leftList = ingredientList.map((ing, i) => ({ ing, i })).slice(0, half);
        const rightList = ingredientList.map((ing, i) => ({ ing, i })).slice(half);
        const renderDish = ({ ing, i }) => `
          <button class="table-dish ${ing.added ? 'added' : ''}" data-ing-idx="${i}" type="button">
            <div class="dish-plate">
              <img src="./assets/images/ingredients/${ing.id}.png" alt="${ing.name}" draggable="false" />
            </div>
            <span class="dish-tag">${ing.name} ${ing.amount}</span>
          </button>
        `;
        tabletopHTML = `
          <div class="table-ing-col left">${leftList.map(renderDish).join('')}</div>
          <div class="table-ing-col right">${rightList.map(renderDish).join('')}</div>
        `;
      } else if (step.type === 'ferment') {
        const danger = !!(step.meltTemp && state.temp >= step.meltTemp);
        panelHTML = `
          <div class="panel card">
            <div class="dial-pod" style="margin-bottom:8px;">
              <div class="dial-top">
                <span class="dial-icon">🌡 发酵箱</span>
                <span class="dial-val ${danger ? 'danger' : ''}" id="fTempNum">${state.temp}°C</span>
              </div>
              <div class="dial-ctrl">
                <button class="dial-btn" id="fTempMinus" type="button">−</button>
                <input class="bakery-range" id="fTempRange" type="range" min="${step.minTemp}" max="${step.maxTemp}" value="${state.temp}" />
                <button class="dial-btn" id="fTempPlus" type="button">+</button>
              </div>
            </div>
            <div class="ferment-actions">
              <button class="btn-primary hold-btn" id="fermentHoldBtn" type="button">⏱ 长按发酵</button>
              <button class="btn-secondary poke-btn" id="pokeBtn" type="button">👆 戳洞</button>
            </div>
          </div>
        `;
      } else if (step.type === 'roll' && step.needsButterSlab) {
        tabletopHTML = `
          <div class="table-prop-dock">
            <button class="table-prop-obj ${state.butterAdded ? 'done-prop' : ''}" id="butterToolCard" type="button">
              <div class="table-prop-plate"><img src="./assets/images/ingredients/butter.png" alt="片状黄油" draggable="false" /></div>
              <span class="table-prop-label">↖ 片状黄油 125g</span>
            </button>
          </div>
        `;
      } else if (step.type === 'shape' && step.needsCore) {
        const cv = resolveCoreVisual(step.coreName);
        tabletopHTML = `
          <div class="table-prop-dock">
            <button class="table-prop-obj ${state.coreAdded ? 'done-prop' : ''}" id="coreToolCard" type="button">
              <div class="table-prop-plate">${cv.img ? `<img src="${cv.img}" alt="${step.coreName}" draggable="false" />` : `<span class="prop-emoji">${cv.emoji}</span>`}</div>
              <span class="table-prop-label">↖ ${step.coreName}</span>
            </button>
          </div>
        `;
      } else if (step.type === 'topping' && step.mode === 'water-salt') {
        tabletopHTML = `
          <div class="table-prop-dock">
            <button class="table-prop-obj ${state.sprayed ? 'done-prop' : ''}" id="sprayToolCard" type="button">
              <div class="table-prop-plate"><span class="prop-emoji">💧</span></div>
              <span class="table-prop-label">↖ 清水喷雾</span>
            </button>
          </div>
        `;
      } else if (step.type === 'topping' && step.mode === 'dust-score') {
        tabletopHTML = `
          <div class="table-prop-dock">
            <button class="table-prop-obj ${state.dusted ? 'done-prop' : ''}" id="dustToolCard" type="button">
              <div class="table-prop-plate"><img src="./assets/images/ingredients/flour.png" alt="手粉" draggable="false" /></div>
              <span class="table-prop-label">↖ 筛雪白粉</span>
            </button>
          </div>
        `;
      } else if (step.type === 'topping' && step.mode === 'bagel-boil') {
        tabletopHTML = `
          <div class="table-prop-dock">
            <button class="table-prop-obj ${state.boiled ? 'done-prop' : ''}" id="boilToolCard" type="button">
              <div class="table-prop-plate"><span class="prop-emoji">🥯</span></div>
              <span class="table-prop-label">↖ 下锅烫煮 30s</span>
            </button>
          </div>
        `;
      } else if (step.type === 'topping' && step.mode === 'lye-bath') {
        tabletopHTML = `
          <div class="table-prop-dock">
            <button class="table-prop-obj ${state.boiled ? 'done-prop' : ''}" id="lyeToolCard" type="button">
              <div class="table-prop-plate"><span class="prop-emoji">🥨</span></div>
              <span class="table-prop-label">↖ 入盆浸 4% 碱水</span>
            </button>
          </div>
        `;
      } else if (step.type === 'topping' && step.mode === 'baguette-score') {
        tabletopHTML = `
          <div class="table-prop-dock">
            <button class="table-prop-obj ${state.dusted ? 'done-prop' : ''}" id="garlicToolCard" type="button">
              <div class="table-prop-plate"><span class="prop-emoji">🧄</span></div>
              <span class="table-prop-label">↖ 蒜蓉黄油</span>
            </button>
          </div>
        `;
      } else if (step.type === 'bake') {
        const unit = step.isChillSet ? '时' : '分';
        const tempDeg = calcKnobDeg(state.temp, step.minTemp, step.maxTemp);
        const timeDeg = calcKnobDeg(state.time, step.minTime, step.maxTime);
        tabletopHTML = `
          <div class="oven-knob-panel">
            <div class="rotary-unit">
              <span class="rotary-title">${step.isChillSet ? '❄️ 温度' : step.isFry ? '🍳 油温' : '🔥 温度'}</span>
              <div class="knob-ring" id="tempKnob" role="slider" aria-label="温度旋钮">
                <div class="knob-cap" id="tempKnobCap" style="transform:rotate(${tempDeg}deg)"></div>
              </div>
              <div class="rotary-readout">
                <button class="rotary-nudge" id="oTempMinus" type="button">−</button>
                <span class="rotary-val" id="oTempNum">${state.temp}°C</span>
                <button class="rotary-nudge" id="oTempPlus" type="button">+</button>
              </div>
            </div>

            <div class="rotary-unit">
              <span class="rotary-title">⏰ 时间</span>
              <div class="knob-ring" id="timeKnob" role="slider" aria-label="时间旋钮">
                <div class="knob-cap" id="timeKnobCap" style="transform:rotate(${timeDeg}deg)"></div>
              </div>
              <div class="rotary-readout">
                <button class="rotary-nudge" id="oTimeMinus" type="button">−</button>
                <span class="rotary-val" id="oTimeNum">${state.time}${unit}</span>
                <button class="rotary-nudge" id="oTimePlus" type="button">+</button>
              </div>
            </div>

            ${step.needsSteam ? `
              <button class="oven-led-btn ${state.steamOn ? 'on' : ''}" id="steamBtn" type="button">
                <span class="led-dot"></span><span>💨 蒸汽</span>
              </button>
            ` : ''}
            ${step.needsWaterBath ? `
              <button class="oven-led-btn ${state.steamOn ? 'on' : ''}" id="steamBtn" type="button">
                <span class="led-dot"></span><span>♨️ 水浴</span>
              </button>
            ` : ''}
          </div>
        `;
      }

      appEl.innerHTML = `
        <div class="bake-page safe-bottom">
          <div class="top-focus card-cream">
            <div class="progress-head">
              <div class="head-left">
                <span class="step-badge">${stepIndex + 1}/${bread.steps.length}</span>
                <span class="focus-title">${step.title}</span>
              </div>
              <button class="tip-pill ${showTip ? 'open' : ''}" id="tipToggleBtn" type="button">${showTip ? '收起' : '💡 攻略'}</button>
            </div>
            <div class="slim-progress"><div class="slim-fill" style="width:${pct}%"></div></div>
            <div class="pro-tip" id="proTipBox" ${showTip ? '' : 'hidden'}>
              <span class="focus-desc">${step.instruction}</span>
              <div class="pro-tip-row">
                <span class="tip-badge">👩‍🍳</span>
                <span class="tip-text">${step.proTip}</span>
              </div>
            </div>
          </div>

          <div class="canvas-shell card" id="canvasShell">
            <canvas id="stageCanvas" class="stage-canvas ${step.type === 'bake' ? 'oven' : (hasBottomPanel ? '' : 'tall')}"></canvas>
            <div class="center-drop-ring" id="dropOverlay" hidden><span class="drop-badge" id="dropBadge">松手放入</span></div>
            ${tabletopHTML}
            <div class="toast-pill ${statusTone}" id="stageFeedback" ${feedbackText ? '' : 'hidden'}>${feedbackText}</div>
          </div>
          <div class="drag-ghost" id="dragGhost" hidden></div>

          ${step.type !== 'bake' ? `
            <div class="meter-card card-cream">
              <div class="meter-inline">
                <span class="meter-label">${m.label}</span>
                <div class="meter-track">
                  ${m.idealWidth > 0 ? `<div class="ideal-zone" style="left:${m.idealLeft}%;width:${m.idealWidth}%"></div>` : ''}
                  <div class="meter-fill ${m.tone}" id="meterFill" style="width:${m.percent}%"></div>
                </div>
                <span class="meter-value ${m.tone}" id="meterValue">${m.valueText}</span>
              </div>
            </div>
          ` : ''}

          ${panelHTML}

          <div>
            ${step.type !== 'bake'
              ? `<button class="btn-primary next-btn" id="nextStepBtn" type="button">${nextLabels[step.type] || '下一步 →'}</button>`
              : `<button class="btn-primary next-btn" id="startOvenBtn" type="button">${step.isChillSet ? '❄️ 放入冷藏' : step.isFry ? '🍳 开始油炸' : '🔥 开始烘烤'}</button>`
            }
          </div>
        </div>
      `;

      bindStepEvents(step);
      initStageCanvas(step);
    }

    function attachDragToCanvas(el, opts) {
      if (!el) return;
      let pointerId = null;
      let startX = 0;
      let startY = 0;
      let isDragging = false;
      let isOver = false;

      const getDropCheck = (cx, cy) => {
        const c = document.getElementById('stageCanvas');
        if (!c) return { over: false, x: 160, y: 180 };
        const r = c.getBoundingClientRect();
        const x = Math.max(24, Math.min(r.width - 24, cx - r.left));
        const y = Math.max(24, Math.min(r.height - 24, cy - r.top));
        const centerDist = Math.hypot(x - r.width / 2, y - r.height / 2);
        const dropRadius = Math.min(r.width, r.height) * 0.44;
        const over = centerDist <= dropRadius;
        return { over, x, y, w: r.width, h: r.height };
      };

      const cleanup = () => {
        el.classList.remove('dragging');
        const ghost = document.getElementById('dragGhost');
        const overlay = document.getElementById('dropOverlay');
        const shell = document.getElementById('canvasShell');
        if (ghost) { ghost.hidden = true; ghost.classList.remove('over-target'); }
        if (overlay) { overlay.hidden = true; overlay.classList.remove('ready'); }
        if (shell) { shell.classList.remove('drop-active', 'drop-ready'); }
        pointerId = null;
        isDragging = false;
        isOver = false;
      };

      el.addEventListener('pointerdown', (e) => {
        if (opts.isDone && opts.isDone()) return;
        e.preventDefault();
        pointerId = e.pointerId;
        startX = e.clientX;
        startY = e.clientY;
        isDragging = false;
        isOver = false;
        try { el.setPointerCapture(e.pointerId); } catch (_) {}
      });

      el.addEventListener('pointermove', (e) => {
        if (pointerId !== e.pointerId) return;
        const dist = Math.hypot(e.clientX - startX, e.clientY - startY);
        if (!isDragging && dist > 8) {
          isDragging = true;
          el.classList.add('dragging');
          const ghost = document.getElementById('dragGhost');
          const overlay = document.getElementById('dropOverlay');
          const shell = document.getElementById('canvasShell');
          if (ghost) {
            ghost.innerHTML = (opts.imgSrc
              ? `<img class="drag-ghost-img" src="${opts.imgSrc}" alt="" />`
              : `<span class="drag-ghost-emoji">${opts.emoji || '🧈'}</span>`)
              + `<span class="drag-ghost-label">${opts.label}</span>`;
            ghost.hidden = false;
          }
          if (overlay) overlay.hidden = false;
          if (shell) shell.classList.add('drop-active');
          Sound.vibrate(6);
        }
        if (isDragging) {
          const ghost = document.getElementById('dragGhost');
          const overlay = document.getElementById('dropOverlay');
          const badge = document.getElementById('dropBadge');
          const shell = document.getElementById('canvasShell');
          if (ghost) {
            ghost.style.left = `${e.clientX}px`;
            ghost.style.top = `${e.clientY}px`;
          }
          const check = getDropCheck(e.clientX, e.clientY);
          isOver = check.over;
          if (ghost) ghost.classList.toggle('over-target', isOver);
          if (overlay) overlay.classList.toggle('ready', isOver);
          if (shell) shell.classList.toggle('drop-ready', isOver);
          if (badge) {
            badge.textContent = isOver
              ? `✨ 松手放入`
              : `拖入中央`;
          }
        }
      });

      el.addEventListener('pointerup', (e) => {
        if (pointerId !== e.pointerId) return;
        const wasDragging = isDragging;
        const check = getDropCheck(e.clientX, e.clientY);
        cleanup();
        if (opts.isDone && opts.isDone()) return;
        if (wasDragging) {
          if (check.over) {
            opts.onTrigger({ x: check.x, y: check.y, dragged: true });
          } else {
            showToast('拖到中央松手即可放入，或轻点放入');
          }
        } else {
          opts.onTrigger({ x: (check.w || 320) / 2, y: (check.h || 240) / 2 - 12, dragged: false });
        }
      });

      el.addEventListener('pointercancel', cleanup);
    }

    function bindStepEvents(step) {
      document.getElementById('tipToggleBtn').addEventListener('click', (ev) => {
        showTip = !showTip;
        Sound.play('tap', 0);
        document.getElementById('proTipBox').hidden = !showTip;
        ev.currentTarget.textContent = showTip ? '收起' : '💡 攻略';
        ev.currentTarget.classList.toggle('open', showTip);
      });

      if (step.type === 'mix') {
        appEl.querySelectorAll('[data-ing-idx]').forEach((btn) => {
          const idx = Number(btn.dataset.ingIdx);
          const ing0 = ingredientList[idx];
          attachDragToCanvas(btn, {
            label: `${ing0.name} ${ing0.amount}`,
            imgSrc: `./assets/images/ingredients/${ing0.id}.png`,
            isDone: () => !ingredientList[idx] || ingredientList[idx].added,
            onTrigger: (drop) => {
              const ing = ingredientList[idx];
              if (!ing || ing.added) return;
              if (ing.type === 'salt' && state.lastIngredientType === 'yeast') {
                state.saltOnYeast = true;
                feedbackText = '💡 哎呀！盐直接压在酵母上了，下次中间隔开粉类更好哦';
                statusTone = 'warn';
              } else {
                feedbackText = `${drop.dragged ? '🥣 拖入' : '倒入了'} ${ing.name} ${ing.amount}`;
                statusTone = 'normal';
              }
              state.lastIngredientType = ing.type;
              state.addedIngredients.push({ ...ing });
              ingredientList[idx] = { ...ing, added: true };

              btn.classList.add('added');
              const wrap = btn.querySelector('.ing-thumb-wrap');
              if (wrap && !wrap.querySelector('.ing-done-mask')) {
                const mask = document.createElement('div');
                mask.className = 'ing-done-mask';
                mask.textContent = '✓';
                wrap.appendChild(mask);
              }
              const cnt = document.getElementById('addedCnt');
              if (cnt) cnt.textContent = String(state.addedIngredients.length);

              Sound.play('sprinkle', 60);
              Sound.vibrate(10);
              const pCol = ing.id === 'wholewheat' ? '#B78852' : ing.id === 'egg' ? '#F6B22B' : ing.id === 'water' ? '#BCE2F8' : ing.color;
              spawnParticles(drop.x, drop.y, 20, pCol, 3.6);
              spawnFloater(drop.x, Math.max(36, drop.y - 16), `+ ${ing.name}`, '#9C5A22');
              updateHUD();
            }
          });
        });
      }

      if (step.type === 'ferment') {
        const range = document.getElementById('fTempRange');
        const num = document.getElementById('fTempNum');
        const setTemp = (v) => {
          state.temp = Math.max(step.minTemp, Math.min(step.maxTemp, v));
          range.value = state.temp;
          num.textContent = `${state.temp}°C`;
          num.className = `ctrl-num ${step.meltTemp && state.temp >= step.meltTemp ? 'danger' : ''}`;
          Sound.play('tap', 80);
          updateHUD();
        };
        document.getElementById('fTempMinus').addEventListener('click', () => setTemp(state.temp - 1));
        document.getElementById('fTempPlus').addEventListener('click', () => setTemp(state.temp + 1));
        range.addEventListener('input', () => setTemp(Number(range.value)));

        const boost = (amt) => {
          const tf = Math.max(0.45, (state.temp - 14) / 14);
          state.progress = Math.min(125, state.progress + amt * tf);
          updateHUD();
        };
        const holdBtn = document.getElementById('fermentHoldBtn');
        const stopHold = () => { if (fermentTimer) { clearInterval(fermentTimer); fermentTimer = null; } };
        holdBtn.addEventListener('pointerdown', () => {
          stopHold();
          Sound.play('squish', 140);
          fermentTimer = setInterval(() => boost(3.2), 90);
        });
        holdBtn.addEventListener('pointerup', stopHold);
        holdBtn.addEventListener('pointerleave', stopHold);
        holdBtn.addEventListener('pointercancel', stopHold);
        holdBtn.addEventListener('click', () => { Sound.play('squish', 100); boost(10); });
        document.getElementById('pokeBtn').addEventListener('click', () => doPokeTest(step));
      }

      if (step.type === 'roll' && step.needsButterSlab) {
        attachDragToCanvas(document.getElementById('butterToolCard'), {
          label: '片状黄油 125g',
          imgSrc: './assets/images/ingredients/butter.png',
          isDone: () => state.butterAdded,
          onTrigger: (drop) => {
            state.butterAdded = true;
            Sound.play('tap', 0);
            Sound.vibrate(14);
            const btn = document.getElementById('placeButterBtn');
            const card = document.getElementById('butterToolCard');
            if (btn) btn.textContent = '✓ 已裹入';
            if (card) card.classList.add('done-prop');
            spawnParticles(drop.x, drop.y, 18, '#F6D365', 3.4);
            spawnFloater(drop.x, Math.max(36, drop.y - 14), '🧈 冰黄油就位!', '#C48418');
            feedbackText = '🧈 轻柔上下擀开三折';
            statusTone = 'good';
            updateHUD();
          }
        });
      }

      if (step.type === 'shape' && step.needsCore) {
        const cv = resolveCoreVisual(step.coreName);
        attachDragToCanvas(document.getElementById('coreToolCard'), {
          label: step.coreName || '核心配料',
          imgSrc: cv.img || '',
          emoji: cv.emoji || '🧈',
          isDone: () => state.coreAdded,
          onTrigger: (drop) => {
            state.coreAdded = true;
            Sound.play('tap', 0);
            Sound.vibrate(14);
            const btn = document.getElementById('placeCoreBtn');
            const card = document.getElementById('coreToolCard');
            if (btn) btn.textContent = '✓ 已就位';
            if (card) card.classList.add('done-prop');
            spawnParticles(drop.x, drop.y, 18, '#F7D36A', 3.4);
            spawnFloater(drop.x, Math.max(36, drop.y - 14), `✨ ${step.coreName}就位!`, '#C48418');
            feedbackText = '✨ 已就位，滑动整形吧';
            statusTone = 'good';
            updateHUD();
          }
        });
      }

      if (step.type === 'topping' && step.mode === 'water-salt') {
        attachDragToCanvas(document.getElementById('sprayToolCard'), {
          label: '清水喷雾壶',
          emoji: '💧',
          isDone: () => state.sprayed,
          onTrigger: (drop) => {
            state.sprayed = true;
            Sound.play('sprinkle', 0);
            Sound.vibrate(10);
            const btn = document.getElementById('sprayBtn');
            const card = document.getElementById('sprayToolCard');
            if (btn) btn.textContent = '✓ 已喷雾 · 点画面撒盐';
            if (card) card.classList.add('done-prop');
            spawnParticles(drop.x, drop.y, 20, 'rgba(135,206,250,0.88)', 3.8);
            spawnFloater(drop.x, Math.max(36, drop.y - 14), '💧 细密水雾!', '#3B82B6');
            feedbackText = '💧 轻点面包撒 4–9 粒海盐';
            statusTone = 'good';
            updateHUD();
          }
        });
      }

      if (step.type === 'topping' && step.mode === 'dust-score') {
        attachDragToCanvas(document.getElementById('dustToolCard'), {
          label: '雪白手粉筛',
          imgSrc: './assets/images/ingredients/flour.png',
          isDone: () => state.dusted,
          onTrigger: (drop) => {
            state.dusted = true;
            Sound.play('sprinkle', 0);
            Sound.vibrate(10);
            const btn = document.getElementById('dustBtn');
            const card = document.getElementById('dustToolCard');
            if (btn) btn.textContent = '✓ 已筛粉 · 划开割口';
            if (card) card.classList.add('done-prop');
            spawnParticles(drop.x, drop.y, 24, '#FFFFFF', 4.2);
            spawnFloater(drop.x, Math.max(36, drop.y - 14), '❄️ 雪白筛粉!', '#8A6238');
            feedbackText = '❄️ 沿弧线一刀划出耳朵';
            statusTone = 'good';
            updateHUD();
          }
        });
      }

      if (step.type === 'topping' && step.mode === 'bagel-boil') {
        attachDragToCanvas(document.getElementById('boilToolCard'), {
          label: '生贝果下锅烫 30s',
          emoji: '🥯',
          isDone: () => state.boiled,
          onTrigger: (drop) => {
            state.boiled = true;
            Sound.play('sprinkle', 0);
            Sound.vibrate(18);
            const card = document.getElementById('boilToolCard');
            if (card) card.classList.add('done-prop');
            spawnParticles(drop.x, drop.y, 24, '#FFF3C4', 3.8);
            spawnFloater(drop.x, Math.max(36, drop.y - 14), '🫧 90°C 烫煮 30s 完成!', '#B8641C');
            feedbackText = '✨ 烫煮发亮！现在轻点贝果表面撒白芝麻';
            statusTone = 'good';
            updateHUD();
          }
        });
      }

      if (step.type === 'topping' && step.mode === 'lye-bath') {
        attachDragToCanvas(document.getElementById('lyeToolCard'), {
          label: '生碱水结浸碱 20s',
          emoji: '🥨',
          isDone: () => state.boiled,
          onTrigger: (drop) => {
            state.boiled = true;
            Sound.play('sprinkle', 0);
            Sound.vibrate(18);
            const card = document.getElementById('lyeToolCard');
            if (card) card.classList.add('done-prop');
            spawnParticles(drop.x, drop.y, 24, '#E5F2FF', 3.8);
            spawnFloater(drop.x, Math.max(36, drop.y - 14), '🧪 4% 冰碱水浴 20s 完成!', '#3C6E9C');
            feedbackText = '✨ 浸碱完成！现在轻点表面撒粗岩盐';
            statusTone = 'good';
            updateHUD();
          }
        });
      }

      if (step.type === 'topping' && step.mode === 'baguette-score') {
        attachDragToCanvas(document.getElementById('garlicToolCard'), {
          label: '蒜蓉欧芹黄油',
          emoji: '🧄',
          isDone: () => state.dusted,
          onTrigger: (drop) => {
            state.dusted = true;
            Sound.play('roll', 0);
            Sound.vibrate(10);
            const btn = document.getElementById('garlicBtn');
            const card = document.getElementById('garlicToolCard');
            if (btn) btn.textContent = '✓ 已刷油 · 斜划割口';
            if (card) card.classList.add('done-prop');
            spawnParticles(drop.x, drop.y, 18, '#FCE482', 3.2);
            spawnFloater(drop.x, Math.max(36, drop.y - 14), '🧄 蒜蓉欧芹黄油!', '#5B8442');
            feedbackText = '🧄 沿斜虚线划出法棍割口';
            statusTone = 'good';
            updateHUD();
          }
        });
      }

      if (step.type === 'bake') {
        const oTempN = document.getElementById('oTempNum');
        const oTimeN = document.getElementById('oTimeNum');
        const tempCap = document.getElementById('tempKnobCap');
        const timeCap = document.getElementById('timeKnobCap');
        const tempStep = step.isChillSet ? 1 : 5;
        const unit = step.isChillSet ? '时' : '分';

        const degFor = (val, min, max) => Math.round(-135 + Math.max(0, Math.min(1, (val - min) / Math.max(1, max - min))) * 270);

        const setOTemp = (v) => {
          if (state.isBaking) return;
          const snapped = Math.round(v / tempStep) * tempStep;
          const next = Math.max(step.minTemp, Math.min(step.maxTemp, snapped));
          if (next === state.temp) return;
          state.temp = next;
          if (oTempN) oTempN.textContent = `${state.temp}°C`;
          if (tempCap) tempCap.style.transform = `rotate(${degFor(state.temp, step.minTemp, step.maxTemp)}deg)`;
          Sound.play('tap', 45);
          Sound.vibrate(6);
        };
        const setOTime = (v) => {
          if (state.isBaking) return;
          const next = Math.max(step.minTime, Math.min(step.maxTime, Math.round(v)));
          if (next === state.time) return;
          state.time = next;
          if (oTimeN) oTimeN.textContent = `${state.time}${unit}`;
          if (timeCap) timeCap.style.transform = `rotate(${degFor(state.time, step.minTime, step.maxTime)}deg)`;
          Sound.play('tap', 45);
          Sound.vibrate(6);
        };

        const bindRotaryKnob = (knobEl, getVal, min, max, stepSize, setVal) => {
          if (!knobEl) return;
          let pid = null;
          let lastAngle = 0;
          let lastX = 0;
          let lastY = 0;
          let accumSteps = 0;
          let moved = false;

          knobEl.addEventListener('pointerdown', (e) => {
            if (state.isBaking) return;
            e.preventDefault();
            pid = e.pointerId;
            moved = false;
            accumSteps = 0;
            lastX = e.clientX;
            lastY = e.clientY;
            const r = knobEl.getBoundingClientRect();
            lastAngle = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2));
            knobEl.classList.add('turning');
            try { knobEl.setPointerCapture(e.pointerId); } catch (_) {}
          });

          knobEl.addEventListener('pointermove', (e) => {
            if (pid !== e.pointerId || state.isBaking) return;
            const r = knobEl.getBoundingClientRect();
            const cx = r.left + r.width / 2;
            const cy = r.top + r.height / 2;
            const dx = e.clientX - lastX;
            const dy = e.clientY - lastY;
            if (Math.hypot(dx, dy) > 2) moved = true;
            const distFromCenter = Math.hypot(e.clientX - cx, e.clientY - cy);
            const curAngle = Math.atan2(e.clientY - cy, e.clientX - cx);
            let delta = 0;
            if (distFromCenter >= 20) {
              let da = curAngle - lastAngle;
              if (da > Math.PI) da -= Math.PI * 2;
              if (da < -Math.PI) da += Math.PI * 2;
              delta = da * 5.2;
            } else {
              delta = (dx - dy) * 0.11;
            }
            lastAngle = curAngle;
            lastX = e.clientX;
            lastY = e.clientY;
            accumSteps += delta;
            if (Math.abs(accumSteps) >= 1) {
              const stepCount = accumSteps > 0 ? Math.floor(accumSteps) : Math.ceil(accumSteps);
              accumSteps -= stepCount;
              setVal(getVal() + stepCount * stepSize);
            }
          });

          const endKnob = (e) => {
            if (pid !== e.pointerId) return;
            knobEl.classList.remove('turning');
            pid = null;
            if (!moved && !state.isBaking) {
              const r = knobEl.getBoundingClientRect();
              const dir = e.clientX >= r.left + r.width / 2 ? 1 : -1;
              setVal(getVal() + dir * stepSize);
            }
          };
          knobEl.addEventListener('pointerup', endKnob);
          knobEl.addEventListener('pointercancel', endKnob);
        };

        bindRotaryKnob(document.getElementById('tempKnob'), () => state.temp, step.minTemp, step.maxTemp, tempStep, setOTemp);
        bindRotaryKnob(document.getElementById('timeKnob'), () => state.time, step.minTime, step.maxTime, 1, setOTime);

        document.getElementById('oTempMinus').addEventListener('click', () => setOTemp(state.temp - tempStep));
        document.getElementById('oTempPlus').addEventListener('click', () => setOTemp(state.temp + tempStep));
        document.getElementById('oTimeMinus').addEventListener('click', () => setOTime(state.time - 1));
        document.getElementById('oTimePlus').addEventListener('click', () => setOTime(state.time + 1));

        const steamBtn = document.getElementById('steamBtn');
        if (steamBtn) {
          steamBtn.addEventListener('click', () => {
            if (state.isBaking) return;
            state.steamOn = !state.steamOn;
            Sound.play('sprinkle', 0);
            Sound.vibrate(10);
            steamBtn.classList.toggle('on', state.steamOn);
          });
        }

        document.getElementById('startOvenBtn').addEventListener('click', (ev) => {
          if (state.isBaking) return;
          saveStepMetrics(step);
          state.isBaking = true;
          state.bakeProgress = 0;
          ev.currentTarget.classList.add('disabled');
          ev.currentTarget.textContent = step.isChillSet
            ? '❄️ 正在冷藏定型中，请稍候...'
            : step.isFry
              ? '🍳 正在恒温油炸中，请稍候...'
              : '🔥 正在炉中滋滋烘烤，请稍候...';
          feedbackText = step.isChillSet
            ? '❄️ 冷藏柜嗡嗡运转！马斯卡彭正在慢慢凝固定型...'
            : step.isFry
              ? '🍳 热油滋滋冒出细密小泡！多拿滋正在膨起金黄白腰线...'
              : '🔥 炉灯亮起！美味正在烤箱里慢慢膨胀上色...';
          statusTone = 'normal';
          Sound.play('tap', 0);
          Sound.vibrate(20);
          updateHUD();

          const totalMs = 3600;
          const t0 = performance.now();
          bakeTimer = setInterval(() => {
            const p = Math.min(1, (performance.now() - t0) / totalMs);
            state.bakeProgress = p;
            if (p >= 1) {
              clearInterval(bakeTimer);
              bakeTimer = null;
              finishBake();
            }
          }, 45);
        });
      } else {
        document.getElementById('nextStepBtn').addEventListener('click', () => {
          if (step.type === 'mix' && state.addedIngredients.length < step.ingredients.length) {
            showToast('还有食材没放进陶盆哦');
            return;
          }
          saveStepMetrics(step);
          Sound.play('tap', 0);
          Sound.vibrate(10);
          if (stepIndex + 1 < bread.steps.length) enterStep(stepIndex + 1);
        });
      }
    }

    function doPokeTest(step) {
      state.pokeAlpha = 1;
      Sound.play('squish', 0);
      Sound.vibrate(12);
      if (step.meltTemp && state.temp >= step.meltTemp) {
        state.pokeDepth = 1.3;
        feedbackText = '🧈 表面油汪汪的！温度太高黄油化掉了！';
        statusTone = 'warn';
      } else if (state.progress < step.idealProgressMin) {
        state.pokeDepth = 0.55;
        feedbackText = '👆 戳洞立刻弹回来了，还没发酵到位哦！';
        statusTone = 'normal';
      } else if (state.progress <= step.idealProgressMax) {
        state.pokeDepth = 1.0;
        feedbackText = '✨ 洞口缓慢微缩不塌陷，发酵非常完美！';
        statusTone = 'good';
      } else {
        state.pokeDepth = 1.5;
        feedbackText = '🫠 戳一下面团直接泄气塌了，发酵过头啦！';
        statusTone = 'warn';
      }
      updateHUD();
    }

    function initStageCanvas(step) {
      if (rafId) cancelAnimationFrame(rafId);
      const canvas = document.getElementById('stageCanvas');
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 2, 3);
      const w = canvas.clientWidth || 340;
      const h = canvas.clientHeight || 256;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);

      function getPt(e) {
        const rect = canvas.getBoundingClientRect();
        return { x: e.clientX - rect.left, y: e.clientY - rect.top };
      }

      canvas.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
        const pt = getPt(e);
        state.isTouching = true;
        state.pointer = pt;
        state.lastPoint = pt;
        state.lastTime = performance.now();

        if (step.type === 'ferment') {
          doPokeTest(step);
        } else if (step.type === 'topping' && (step.mode === 'water-salt' || step.mode === 'bagel-boil' || step.mode === 'lye-bath')) {
          if ((step.mode === 'bagel-boil' || step.mode === 'lye-bath') && !state.boiled) {
            feedbackText = step.mode === 'bagel-boil'
              ? '① 请先把右下角「生贝果」拖进 90°C 糖水锅烫煮 🥯'
              : '① 请先把右下角「生碱水结」拖进 4% 冰碱水盆 🥨';
            statusTone = 'warn';
            updateHUD();
            return;
          }
          state.saltPoints.push({
            x: pt.x + (Math.random() - 0.5) * 8,
            y: pt.y + (Math.random() - 0.5) * 8,
            rot: Math.random() * Math.PI
          });
          spawnParticles(pt.x, pt.y, 6, step.mode === 'bagel-boil' ? '#FFF5D6' : '#FFFFFF', 2.0);
          Sound.play('sprinkle', 60);
          Sound.vibrate(8);
          updateHUD();
        }
      });

      canvas.addEventListener('pointermove', (e) => {
        if (!state.isTouching) return;
        e.preventDefault();
        const pt = getPt(e);
        const prev = state.lastPoint || pt;
        const dx = pt.x - prev.x;
        const dy = pt.y - prev.y;
        const dist = Math.hypot(dx, dy);
        const now = performance.now();
        const dt = Math.max(12, now - (state.lastTime || now));
        const speed = dist / dt;

        state.pointer = pt;
        state.lastPoint = pt;
        state.lastTime = now;
        state.trail.push({ x: pt.x, y: pt.y, life: 1 });
        if (state.trail.length > 16) state.trail.shift();
        if (dist < 1.5) return;

        if (step.type === 'mix') {
          if (state.addedIngredients.length === 0) {
            feedbackText = '请先点击下方食材倒入陶盆哦 ↓';
            statusTone = 'warn';
            updateHUD();
            return;
          }
          state.stirProgress = Math.min(100, state.stirProgress + dist * 0.14);
          state.stirAngle += dist * 0.015;
          if (Math.random() < 0.35) spawnParticles(pt.x, pt.y, 2, '#FFFDF5', 1.8);
          Sound.play('squish', 220);
          updateHUD();
        } else if (step.type === 'knead') {
          state.progress = Math.min(122, state.progress + dist * 0.085);
          state.squishX = Math.max(-0.22, Math.min(0.22, dx * 0.018));
          state.squishY = Math.max(-0.22, Math.min(0.22, dy * 0.018));
          if (Math.random() < 0.4) spawnParticles(pt.x, pt.y, 3, '#FFFDF8', 2.2);
          Sound.play('squish', 190);
          updateHUD();
        } else if (step.type === 'whip') {
          state.progress = Math.min(122, state.progress + dist * 0.095);
          state.stirAngle += dist * 0.048;
          if (Math.random() < 0.42) spawnParticles(pt.x, pt.y, 3, '#FFFDF7', 2.4);
          Sound.play('roll', 170);
          updateHUD();
        } else if (step.type === 'fold') {
          state.progress = Math.min(105, state.progress + dist * 0.095);
          state.stirAngle += dist * 0.016;
          state.totalStrokes += 1;
          if (speed > 1.38) {
            state.roughStrokes += 1;
            feedbackText = '⚠️ 慢一点画 J 字！翻得太猛蛋白霜会消泡哦';
            statusTone = 'warn';
          }
          state.roughRatio = state.roughStrokes / Math.max(10, state.totalStrokes);
          if (Math.random() < 0.3) spawnParticles(pt.x, pt.y, 2, '#FFF9EB', 1.8);
          Sound.play('squish', 220);
          updateHUD();
        } else if (step.type === 'roll') {
          if (step.needsButterSlab && !state.butterAdded) {
            feedbackText = '请先点击下方“放入黄油”再开酥哦 🧈';
            statusTone = 'warn';
            updateHUD();
            return;
          }
          const effDist = Math.abs(dy) * 0.85 + Math.abs(dx) * 0.4;
          state.progress = Math.min(116, state.progress + effDist * 0.09);
          state.pinAngle += dy * 0.11;
          if (step.mode === 'laminate') {
            state.totalStrokes += 1;
            if (speed > 1.45) {
              state.roughStrokes += 1;
              feedbackText = '⚠️ 慢一点！擀得太猛太急，黄油层要被压破啦！';
              statusTone = 'warn';
            }
            state.roughRatio = state.roughStrokes / Math.max(10, state.totalStrokes);
          }
          if (Math.random() < 0.35) spawnParticles(pt.x, pt.y, 2, '#FFFDF6', 2.0);
          Sound.play('roll', 200);
          updateHUD();
        } else if (step.type === 'shape') {
          if (step.needsCore && !state.coreAdded) {
            feedbackText = '请先点击下方放上核心配料哦 🧈';
            statusTone = 'warn';
            updateHUD();
            return;
          }
          if (step.mode === 'shio-roll') {
            if (dy > 0) {
              state.progress = Math.min(100, state.progress + dy * 0.34);
              state.rollAngle += dy * 0.11;
              if (Math.random() < 0.25) spawnParticles(pt.x, pt.y, 2, '#FFFDF7', 1.6);
              Sound.play('roll', 180);
            }
          } else if (step.mode === 'croissant-roll' || step.mode === 'shokupan-roll') {
            if (dy < 0) {
              state.progress = Math.min(100, state.progress + (-dy) * 0.34);
              state.rollAngle += (-dy) * 0.11;
              if (Math.random() < 0.25) spawnParticles(pt.x, pt.y, 2, '#FFFDF7', 1.6);
              Sound.play('roll', 180);
            }
          } else if (step.mode === 'baguette-roll') {
            state.progress = Math.min(100, state.progress + Math.abs(dx) * 0.22 + dist * 0.05);
            if (Math.random() < 0.25) spawnParticles(pt.x, pt.y, 2, '#FFFDF7', 1.6);
            Sound.play('roll', 190);
          } else if (step.mode === 'pineapple-crust') {
            state.progress = Math.min(100, state.progress + dist * 0.16);
            if (Math.random() < 0.28) spawnParticles(pt.x, pt.y, 2, '#FCE288', 1.8);
            Sound.play('slice', 180);
          } else if (step.mode === 'spiral-slice') {
            if (state.progress < 55) {
              if (dy < 0) {
                state.progress = Math.min(55, state.progress + (-dy) * 0.28);
                state.rollAngle += (-dy) * 0.11;
                Sound.play('roll', 180);
              }
            } else if (Math.abs(dy) > 4 && state.cutsDone < 3) {
              state.sliceAccum += Math.abs(dy);
              if (state.sliceAccum >= 52) {
                state.sliceAccum = 0;
                state.cutsDone += 1;
                state.progress = 55 + state.cutsDone * 15;
                Sound.play('slice', 80);
                Sound.vibrate(18);
                spawnParticles(pt.x, pt.y, 10, '#E8A860', 2.5);
                spawnFloater(pt.x, pt.y - 16, `✂️ 第 ${state.cutsDone} 刀!`, '#B85D1E');
              }
            }
          } else if (step.mode === 'tiramisu-dip') {
            state.progress = Math.min(118, state.progress + dist * 0.11);
            if (Math.random() < 0.28) spawnParticles(pt.x, pt.y, 2, '#8B5A2B', 1.8);
            Sound.play('sprinkle', 200);
          } else {
            state.progress = Math.min(100, state.progress + dist * 0.13);
            state.rollAngle += dist * 0.055;
            if (Math.random() < 0.22) spawnParticles(pt.x, pt.y, 2, '#FFFDF7', 1.5);
            Sound.play('squish', 220);
          }
          updateHUD();
        } else if (step.type === 'topping') {
          if (step.mode === 'egg-wash' || step.mode === 'cinnamon-spread' || step.mode === 'coffee-pipe' || step.mode === 'pizza-top' || step.mode === 'cocoa-dust') {
            state.progress = Math.min(122, state.progress + dist * 0.11);
            state.brushStrokes.push({ x: pt.x, y: pt.y });
            if (state.brushStrokes.length > 75) state.brushStrokes.shift();
            Sound.play('roll', 240);
            updateHUD();
          } else if (step.mode === 'dust-score' || step.mode === 'baguette-score') {
            state.scoreProgress = Math.min(100, state.scoreProgress + Math.abs(dx) * 0.45 + dist * 0.14);
            if (Math.random() < 0.4) spawnParticles(pt.x, pt.y, 3, '#FFF8EB', 2.4);
            Sound.play('slice', 180);
            updateHUD();
          }
        }
      });

      const endTouch = () => {
        state.isTouching = false;
        state.pointer = null;
        state.lastPoint = null;
      };
      canvas.addEventListener('pointerup', endTouch);
      canvas.addEventListener('pointercancel', endTouch);

      const loop = (now) => {
        const t = (now - startTs) / 1000;
        state.squishX *= 0.84;
        state.squishY *= 0.84;
        if (state.pokeAlpha > 0) state.pokeAlpha *= 0.94;
        for (let i = state.particles.length - 1; i >= 0; i--) {
          const p = state.particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vy += p.g || 0.04;
          p.life -= p.decay || 0.035;
          if (p.life <= 0) state.particles.splice(i, 1);
        }
        for (let i = state.trail.length - 1; i >= 0; i--) {
          state.trail[i].life -= 0.06;
          if (state.trail[i].life <= 0) state.trail.splice(i, 1);
        }
        for (let i = state.floaters.length - 1; i >= 0; i--) {
          state.floaters[i].y -= 0.7;
          state.floaters[i].life -= 0.024;
          if (state.floaters[i].life <= 0) state.floaters.splice(i, 1);
        }
        renderer.drawBakeStage(ctx, w, h, bread, step, state, t);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    function saveStepMetrics(step) {
      if (step.type === 'mix') {
        metrics[step.id] = {
          addedCount: state.addedIngredients.length,
          stirProgress: state.stirProgress,
          saltOnYeast: state.saltOnYeast
        };
      } else if (step.type === 'knead') {
        metrics[step.id] = { progress: state.progress };
      } else if (step.type === 'whip') {
        metrics[step.id] = { progress: state.progress };
      } else if (step.type === 'fold') {
        metrics[step.id] = { progress: state.progress, roughRatio: state.roughRatio };
      } else if (step.type === 'ferment') {
        metrics[step.id] = { temp: state.temp, progress: state.progress };
      } else if (step.type === 'roll') {
        metrics[step.id] = {
          progress: state.progress,
          butterAdded: state.butterAdded,
          roughRatio: state.roughRatio
        };
      } else if (step.type === 'shape') {
        metrics[step.id] = { progress: state.progress, coreAdded: state.coreAdded };
      } else if (step.type === 'topping') {
        metrics[step.id] = {
          sprayed: state.sprayed,
          saltCount: state.saltPoints.length,
          progress: state.progress,
          dusted: state.dusted,
          boiled: state.boiled,
          scoreProgress: state.scoreProgress
        };
      } else if (step.type === 'bake') {
        metrics[step.id] = { temp: state.temp, time: state.time, steamOn: state.steamOn };
      }
    }

    function finishBake() {
      Sound.play('ding', 0);
      Sound.vibrate(35);

      const res = evaluator.evaluateBake(bread, metrics);
      let badgeEvent = { unlocked: false, isNew: false };
      let failEvent = { isNew: false };

      if (res.success && bread.isCustom) {
        Storage.saveCreation({
          name: bread.name,
          visualId: bread.id,
          score: res.score,
          labConfig: bread.labConfig
        });
        badgeEvent = { unlocked: true, isNew: true, badge: bread.badge };
      } else if (res.success && (res.perfect || res.score >= 82)) {
        const u = Storage.unlockBadge(bread.id, bread.badge, res.score);
        badgeEvent = { unlocked: true, isNew: u.isNew, badge: bread.badge };
      } else if (!res.success && res.failureId) {
        failEvent = Storage.recordFailure(res.failureId, bread.name);
      }

      Storage.addHistory({
        breadId: bread.id,
        breadName: bread.name,
        success: res.success,
        score: res.score,
        failureTitle: res.failure ? res.failure.title : '',
        headline: res.headline
      });

      lastBakeResult = { ...res, badgeEvent, failEvent };
      setTimeout(() => navigate('result', { breadId: bread.isCustom ? 'custom' : bread.id }, true), 420);
    }

    enterStep(0);
  }

  /* ==================== 3. 出炉结算页 ==================== */
  function renderResult(breadId) {
    navTitleEl.textContent = '出炉时刻';
    const bread = breadId === 'custom' && activeCustomBread
      ? activeCustomBread
      : resolveBread((lastBakeResult && lastBakeResult.breadId) || breadId);
    const result = lastBakeResult || {
      success: true,
      perfect: true,
      breadId: bread.id,
      breadName: bread.name,
      score: 98,
      stars: 3,
      headline: `完美出炉！${bread.name}`,
      subline: '整间小美面包坊都飘满了刚出炉的幸福香气！',
      stageReports: bread.steps.map((s) => ({ id: s.id, name: s.shortTitle, score: 98, status: 'perfect', note: '火候与手法拿捏得恰到好处！' })),
      badgeEvent: { unlocked: true, isNew: false, badge: bread.badge }
    };

    const stars = '★'.repeat(Math.max(1, Math.min(3, result.stars || 1))) + '☆'.repeat(3 - Math.max(1, Math.min(3, result.stars || 1)));
    setTimeout(() => Sound.play(result.success ? 'success' : 'fail', 0), 160);

    appEl.innerHTML = `
      <div class="result-page safe-bottom">
        <div class="hero-stage card ${result.success ? 'hero-success' : 'hero-fail'}">
          <span class="ribbon-tag ${result.success ? 'pill-gold' : 'pill-rose'}">
            ${result.success ? '✨ 叮！热腾腾出炉啦 ✨' : '💨 叮！好像有点小状况...'}
          </span>
          ${result.success
            ? `<div class="result-photo-frame"><img src="${photoUrl(bread)}" alt="${bread.name}" /></div>`
            : '<canvas id="resultFailCanvas" style="margin:10px 0 4px;"></canvas>'
          }
          <div class="score-row">
            <span class="result-stars">${stars}</span>
            <span class="score-num">${result.score} 分</span>
          </div>
          <div class="headline">${result.headline}</div>
          <div class="subline">${result.subline}</div>
        </div>

        ${result.badgeEvent && result.badgeEvent.unlocked ? `
          <div class="badge-card card">
            <span class="badge-ceremony-tag">${result.badgeEvent.isNew ? '🎉 新解锁专属珐琅勋章！' : '🏅 再次点亮专属勋章'}</span>
            <div class="badge-row">
              <canvas id="resultBadgeCanvas"></canvas>
              <div>
                <span class="badge-name">${bread.badge.name}</span>
                <span class="badge-sub">${bread.badge.subtitle}</span>
                <span class="badge-desc">代表你已经完美掌握「${bread.name}」的核心手作工艺！</span>
                <button class="badge-link" id="resOpenBadges" type="button">去勋章馆看看 →</button>
              </div>
            </div>
          </div>
        ` : ''}

        ${!result.success && result.failure ? `
          <div class="fail-card card">
            <div class="fail-head">
              <span class="fail-title">${result.failure.emoji} 翻车图鉴：${result.failure.title}</span>
              ${result.failEvent && result.failEvent.isNew ? '<span class="ribbon-tag pill-rose">新收录!</span>' : ''}
            </div>
            <span class="fail-summary">${result.failure.summary}</span>
            <div class="fix-box">
              <span class="fix-label">💡 真实厨房避坑建议</span>
              <span class="fix-text">${result.failure.tip}</span>
            </div>
          </div>
        ` : ''}

        <div class="guide-promo card-dashed" id="resOpenRecipe">
          <div>
            <span class="guide-promo-title">📖 ${bread.name} · 完整制作指南</span>
            <span class="guide-promo-sub">含精准克重配料表、家庭烤箱温控与分步实操秘籍，可直接照着在厨房复刻！</span>
          </div>
          <div class="guide-promo-btn">查看指南</div>
        </div>

        <div class="share-bar">
          <button class="btn-secondary share-btn" id="copyShareBtn" type="button">📤 复制本炉战绩分享给微信好友</button>
        </div>

        <div class="report-card card">
          <div class="report-head">
            <span class="report-title">📋 本炉烘焙体检单</span>
            <span class="report-count">共 ${result.stageReports.length} 项工序</span>
          </div>
          <div class="stage-list">
            ${result.stageReports.map((st) => `
              <div class="stage-item">
                <div class="stage-top">
                  <div class="stage-name-row">
                    <span class="status-dot ${st.status}"></span>
                    <span class="stage-name">${st.name}</span>
                  </div>
                  <span class="stage-score ${st.status}">${st.score} 分</span>
                </div>
                <span class="stage-note">${st.note}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="actions-bar">
          <button class="btn-secondary action-half" id="resHomeBtn" type="button">🏠 选其他面包</button>
          <button class="btn-primary action-half" id="resAgainBtn" type="button">${result.success ? '🥐 再烤一炉' : '🔥 复仇重烤'}</button>
        </div>
      </div>
    `;

    const failCanvas = document.getElementById('resultFailCanvas');
    if (failCanvas) {
      mountArtCanvas(failCanvas, {
        mode: 'fail',
        breadId: bread.id,
        failureArtType: result.failure ? result.failure.artType : 'burnt',
        animate: true,
        width: 185,
        height: 140
      });
    }

    const badgeCanvas = document.getElementById('resultBadgeCanvas');
    if (badgeCanvas) {
      mountArtCanvas(badgeCanvas, { mode: 'badge', breadId: bread.id, unlocked: true, animate: true, width: 96, height: 106 });
      document.getElementById('resOpenBadges').addEventListener('click', () => {
        Sound.play('tap', 0);
        navigate('badges');
      });
    }

    document.getElementById('resOpenRecipe').addEventListener('click', () => {
      Sound.play('tap', 0);
      navigate('recipe', { breadId: bread.isCustom ? 'custom' : bread.id });
    });

    document.getElementById('copyShareBtn').addEventListener('click', () => {
      Sound.play('tap', 0);
      const url = window.location.href.split('#')[0];
      const text = result.success
        ? `🥐 我在「小美面包坊」以 ${result.score} 分完美烤出了【${bread.name}】，解锁了「${bread.badge.name}」！你也来亲手揉面烤面包吧：${url}`
        : `🤣 我在「小美面包坊」做【${bread.name}】翻车了，烤出了「${result.failure.title}」（${result.score} 分）！快来看看你能烤成什么样：${url}`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast('✨ 战绩文案已复制，快去微信粘贴分享！')).catch(() => showToast('请直接复制浏览器地址分享给好友'));
      } else {
        showToast('请直接复制当前链接分享给微信好友');
      }
    });

    document.getElementById('resHomeBtn').addEventListener('click', () => {
      Sound.play('tap', 0);
      navStack.length = 0;
      navigate('home');
    });

    document.getElementById('resAgainBtn').addEventListener('click', () => {
      Sound.play('tap', 0);
      navigate('bake', { breadId: bread.isCustom ? 'custom' : bread.id }, true);
    });
  }

  /* ==================== 4. 完整制作指南 ==================== */
  function renderRecipe(breadId, scale = 1) {
    const allBreads = activeCustomBread ? [activeCustomBread, ...getAllBreads()] : getAllBreads();
    const bread = resolveBread(breadId);
    navTitleEl.textContent = `${bread.name} · 指南`;
    const checked = Storage.getChecklist(bread.customId || bread.id);

    appEl.innerHTML = `
      <div class="recipe-page safe-bottom">
        <div class="tabs-row">
          ${allBreads.map((b) => `<button class="tab-pill ${b.id === bread.id ? 'active' : ''}" data-sw="${b.id}" type="button">${b.name}</button>`).join('')}
        </div>

        <div class="cover-card card">
          <div class="cover-top">
            <div class="cover-art"><img src="${photoUrl(bread)}" alt="${bread.name}" /></div>
            <div>
              <span class="cover-title">${bread.name}</span>
              <span class="cover-en">${bread.enName}</span>
              <span class="cover-tagline">${bread.tagline}</span>
              <span class="yield-chip">📦 成品量：${bread.yieldText}</span>
            </div>
          </div>
          <div class="spec-grid">
            <div class="spec-item"><span class="spec-k">⏱ 准备与手法</span><span class="spec-v">${bread.guide.prepTime}</span></div>
            <div class="spec-item"><span class="spec-k">🌡 发酵/静置</span><span class="spec-v">${bread.guide.proofTime}</span></div>
            <div class="spec-item full"><span class="spec-k">🔥 烤制/冷藏参考</span><span class="spec-v highlight">${bread.guide.bakeSpec}</span></div>
          </div>
          ${bread.source ? `<div class="source-banner"><span class="source-tag">📚 权威考据</span><span class="source-text">${bread.source}</span></div>` : ''}
        </div>

        <div class="section-card card">
          <div class="sec-head">
            <div>
              <span class="sec-title">⚖️ 精准配料清单</span>
              <span class="sec-sub">轻点任意食材可打勾备料</span>
            </div>
            <div class="scale-switch">
              <span class="scale-opt ${scale === 1 ? 'active' : ''}" data-sc="1">1× 标准</span>
              <span class="scale-opt ${scale === 2 ? 'active' : ''}" data-sc="2">2× 双倍</span>
            </div>
          </div>
          <div class="ing-list">
            ${bread.guide.ingredients.map((item, idx) => `
              <div class="ing-row ${checked[idx] ? 'checked' : ''}" data-chk="${idx}">
                <div class="checkbox ${checked[idx] ? 'on' : ''}">${checked[idx] ? '✓' : ''}</div>
                <div class="ing-main">
                  <span class="ing-label">${item.name}</span>
                  <span class="ing-note">${item.note}</span>
                </div>
                <span class="ing-grams">${Math.round(item.grams * scale * 10) / 10}g</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="section-card card">
          <div class="sec-head">
            <div>
              <span class="sec-title">👩‍🍳 完整实操步骤</span>
              <span class="sec-sub">照着每一步温度与手法，在家也能完美出炉</span>
            </div>
          </div>
          <div class="step-cards">
            ${bread.guide.instructions.map((ins) => `
              <div class="step-item">
                <span class="step-item-title">${ins.title}</span>
                <span class="step-item-detail">${ins.detail}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="tips-card card-dashed">
          <span class="tips-title">💡 小美面包坊 · 主厨私房贴士</span>
          ${bread.guide.tips.map((tip) => `<div class="tip-row"><span class="tip-bullet">✦</span><span>${tip}</span></div>`).join('')}
        </div>

        <button class="btn-primary next-btn" id="practiceNowBtn" type="button">🥐 去工坊亲手体验制作</button>
      </div>
    `;

    appEl.querySelectorAll('[data-sw]').forEach((el) => {
      el.addEventListener('click', () => {
        Sound.play('tap', 0);
        const swId = el.dataset.sw;
        renderRecipe(activeCustomBread && swId === activeCustomBread.customId ? 'custom' : swId, scale);
      });
    });

    appEl.querySelectorAll('[data-sc]').forEach((el) => {
      el.addEventListener('click', () => {
        Sound.play('tap', 0);
        renderRecipe(bread.isCustom ? 'custom' : bread.id, Number(el.dataset.sc));
      });
    });

    appEl.querySelectorAll('[data-chk]').forEach((el) => {
      el.addEventListener('click', () => {
        Sound.play('tap', 0);
        Storage.toggleChecklistItem(bread.customId || bread.id, Number(el.dataset.chk));
        renderRecipe(bread.isCustom ? 'custom' : bread.id, scale);
      });
    });

    document.getElementById('practiceNowBtn').addEventListener('click', () => {
      Sound.play('tap', 0);
      navigate('bake', { breadId: bread.isCustom ? 'custom' : bread.id });
    });
  }

  /* ==================== 6. 创意探索实验室 ==================== */
  function renderLab() {
    navTitleEl.textContent = '🧪 创意探索实验室';
    const selMap = {};
    labDraft.ingredients.forEach((it) => { selMap[it.id] = it.grams; });
    const stepKeys = new Set(labDraft.steps.map((s) => s.key));
    const analysis = creative.analyzeLabFormula(labDraft.ingredients, labDraft.steps);
    const preview = creative.inferCreativeIdentity(labDraft.ingredients, labDraft.steps, labDraft.customName);
    const creations = Storage.getCreations();

    appEl.innerHTML = `
      <div class="lab-page safe-bottom">
        <div class="lab-card card">
          <div class="lab-sec-head">
            <span class="lab-sec-title">✨ 研发新品命名 & 灵感</span>
            <span class="lab-sec-meta">${preview.finalName}</span>
          </div>
          <div class="lab-name-row">
            <input class="lab-name-input" id="labNameInput" type="text" maxlength="16" placeholder="输入新品名字（留空自动取名）" value="${labDraft.customName}" />
            <button class="lab-rand-btn" id="labRandBtn" type="button">🎲 随机灵感</button>
          </div>
          <div class="preset-row">
            ${creative.LAB_PRESETS.map((p) => `
              <button class="preset-pill" data-preset="${p.id}" type="button">${p.emoji} ${p.name}</button>
            `).join('')}
          </div>
        </div>

        <div class="lab-card card">
          <div class="lab-sec-head">
            <span class="lab-sec-title">🥣 ① 自选原材料（16 种可选）</span>
            <span class="lab-sec-meta">已选 ${labDraft.ingredients.length} 种</span>
          </div>
          <div class="lab-ing-grid">
            ${creative.LAB_INGREDIENTS.map((ing) => {
              const on = selMap[ing.id] !== undefined;
              return `
                <button class="lab-ing-tile ${on ? 'on' : ''}" data-lab-ing="${ing.id}" type="button">
                  ${on ? '<span class="lab-ing-chk">✓</span>' : ''}
                  <img class="lab-ing-img" src="./assets/images/ingredients/${ing.id}.png" alt="${ing.name}" />
                  <span class="lab-ing-name">${ing.name}</span>
                </button>
              `;
            }).join('')}
          </div>

          ${labDraft.ingredients.length ? `
            <div class="lab-gram-list">
              ${labDraft.ingredients.map((it) => {
                const meta = creative.getIngredientMeta(it.id);
                return `
                  <div class="lab-gram-pill">
                    <span>${meta.name}</span>
                    <button class="gram-btn" data-g-id="${it.id}" data-g-delta="${-meta.stepG}" type="button">−</button>
                    <span>${it.grams}g</span>
                    <button class="gram-btn" data-g-id="${it.id}" data-g-delta="${meta.stepG}" type="button">+</button>
                  </div>
                `;
              }).join('')}
            </div>
          ` : ''}

          <div class="lab-diag">
            <div class="lab-diag-stats">
              <span>⚖️ 总重 ${analysis.totalG}g</span>
              <span>💧 含水 ${analysis.hydration}%</span>
              <span>${analysis.isCakeLike ? '🍰 偏向蛋糕甜点' : '🥖 偏向手作面包'}</span>
            </div>
            <div class="lab-diag-hint">${analysis.hints.join(' · ')}</div>
          </div>
        </div>

        <div class="lab-card card">
          <div class="lab-sec-head">
            <span class="lab-sec-title">🧩 ② 自由编排步骤与手法</span>
            <span class="lab-sec-meta">共 ${labDraft.steps.length} 道工序</span>
          </div>
          <div class="step-toggle-row">
            ${creative.LAB_STEP_TEMPLATES.filter((t) => !t.locked).map((tpl) => {
              const on = stepKeys.has(tpl.key);
              return `
                <button class="step-toggle-pill ${on ? 'on' : ''}" data-toggle-step="${tpl.key}" type="button">
                  ${tpl.emoji} ${tpl.shortTitle} ${on ? '✓' : '+'}
                </button>
              `;
            }).join('')}
          </div>

          <div class="lab-step-list">
            ${labDraft.steps.map((st, idx) => {
              const tpl = creative.getStepTemplate(st.key);
              const canUp = !tpl.locked && idx > 1;
              const canDown = !tpl.locked && idx < labDraft.steps.length - 2;
              return `
                <div class="lab-step-item">
                  <div class="lab-step-top">
                    <span class="lab-step-title">${idx + 1}. ${tpl.emoji} ${tpl.shortTitle}</span>
                    ${!tpl.locked ? `
                      <div class="lab-step-order">
                        <button class="order-btn" data-move="${idx}" data-dir="-1" type="button" ${canUp ? '' : 'disabled'}>↑</button>
                        <button class="order-btn" data-move="${idx}" data-dir="1" type="button" ${canDown ? '' : 'disabled'}>↓</button>
                      </div>
                    ` : '<span class="lab-sec-meta">必选</span>'}
                  </div>
                  ${tpl.modes.length > 1 ? `
                    <div class="lab-mode-row">
                      ${tpl.modes.map((md) => `
                        <button class="lab-mode-pill ${st.mode === md.id ? 'active' : ''}" data-step-idx="${idx}" data-mode="${md.id}" type="button">${md.label}</button>
                      `).join('')}
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <button class="btn-primary next-btn" id="startLabBakeBtn" type="button">🚀 进入工坊 · 亲手试做「${preview.finalName}」</button>

        ${creations.length ? `
          <div class="lab-card card" style="margin-top:12px;">
            <div class="lab-sec-head">
              <span class="lab-sec-title">🏆 我的研发新品档案</span>
              <span class="lab-sec-meta">已成功 ${creations.length} 款</span>
            </div>
            <div class="creation-list">
              ${creations.slice(0, 6).map((c, ci) => `
                <div class="creation-row" data-replay-creation="${ci}">
                  <div>
                    <span class="creation-name">🧪 ${c.name}</span>
                    <span class="creation-meta">${c.savedAt} · 点击载入重做</span>
                  </div>
                  <span class="creation-score">${c.score} 分</span>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;

    document.getElementById('labNameInput').addEventListener('input', (e) => {
      labDraft.customName = e.target.value;
    });

    document.getElementById('labRandBtn').addEventListener('click', () => {
      Sound.play('tap', 0);
      labDraft = creative.createRandomLabConfig();
      renderLab();
    });

    appEl.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = creative.LAB_PRESETS.find((x) => x.id === btn.dataset.preset);
        if (!p) return;
        Sound.play('tap', 0);
        labDraft = {
          customName: p.name,
          ingredients: p.ingredients.map((i) => ({ ...i })),
          steps: p.steps.map((s) => ({ ...s }))
        };
        renderLab();
      });
    });

    appEl.querySelectorAll('[data-lab-ing]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.labIng;
        Sound.play('tap', 0);
        const exists = labDraft.ingredients.findIndex((i) => i.id === id);
        if (exists >= 0) {
          labDraft.ingredients.splice(exists, 1);
        } else {
          if (labDraft.ingredients.length >= 8) {
            showToast('桌面最多同时摆 8 种原料，先取消一种再加哦');
            return;
          }
          const meta = creative.getIngredientMeta(id);
          labDraft.ingredients.push({ id, grams: meta.defaultG });
        }
        renderLab();
      });
    });

    appEl.querySelectorAll('[data-g-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.gId;
        const delta = Number(btn.dataset.gDelta);
        const meta = creative.getIngredientMeta(id);
        const item = labDraft.ingredients.find((i) => i.id === id);
        if (!item) return;
        item.grams = Math.max(meta.minG, Math.min(meta.maxG, item.grams + delta));
        Sound.play('tap', 40);
        renderLab();
      });
    });

    appEl.querySelectorAll('[data-toggle-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.toggleStep;
        Sound.play('tap', 0);
        const idx = labDraft.steps.findIndex((s) => s.key === key);
        if (idx >= 0) {
          labDraft.steps.splice(idx, 1);
        } else {
          const tpl = creative.getStepTemplate(key);
          // 插入在最后一步 bake 之前
          labDraft.steps.splice(labDraft.steps.length - 1, 0, { key, mode: tpl.modes[0].id });
        }
        renderLab();
      });
    });

    appEl.querySelectorAll('[data-move]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.move);
        const dir = Number(btn.dataset.dir);
        const target = idx + dir;
        if (target <= 0 || target >= labDraft.steps.length - 1) return;
        Sound.play('tap', 0);
        const tmp = labDraft.steps[idx];
        labDraft.steps[idx] = labDraft.steps[target];
        labDraft.steps[target] = tmp;
        renderLab();
      });
    });

    appEl.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.stepIdx);
        if (labDraft.steps[idx]) {
          labDraft.steps[idx].mode = btn.dataset.mode;
          Sound.play('tap', 0);
          renderLab();
        }
      });
    });

    appEl.querySelectorAll('[data-replay-creation]').forEach((row) => {
      row.addEventListener('click', () => {
        const c = creations[Number(row.dataset.replayCreation)];
        if (!c || !c.labConfig) return;
        Sound.play('tap', 0);
        labDraft = {
          customName: c.name,
          ingredients: c.labConfig.ingredients.map((i) => ({ ...i })),
          steps: c.labConfig.steps.map((s) => ({ ...s }))
        };
        renderLab();
      });
    });

    document.getElementById('startLabBakeBtn').addEventListener('click', () => {
      if (labDraft.ingredients.length < 2) {
        showToast('请至少挑选 2 种原材料再开火研发哦 🥣');
        return;
      }
      Sound.play('tap', 0);
      Sound.vibrate(14);
      activeCustomBread = creative.buildCustomRecipe(labDraft);
      navigate('bake', { breadId: 'custom' });
    });
  }

  /* ==================== 5. 烘焙勋章馆 ==================== */
  function renderBadges() {
    navTitleEl.textContent = '烘焙勋章馆';
    const badges = Storage.getUnlockedBadges();
    const failDex = Storage.getFailDex();
    const history = Storage.getHistory();
    const breads = getAllBreads();
    const failures = getAllFailures();
    const badgeCount = breads.filter((b) => badges[b.id]).length;
    const rank = Storage.getBakerRank(badgeCount);
    const failCollected = failures.filter((f) => failDex[f.id]).length;

    appEl.innerHTML = `
      <div class="badges-page safe-bottom">
        <div class="rank-banner card">
          <div class="baker-left">
            <span class="rank-big-icon">${rank.icon}</span>
            <div>
              <span class="rank-name">${rank.title}</span>
              <span class="rank-sub">完美收集 ${badgeCount}/${breads.length} 枚专属勋章</span>
            </div>
          </div>
          <div class="stats-pills">
            <div class="stat-box"><span class="stat-num">${history.length}</span><span class="stat-label">总出炉</span></div>
            <div class="stat-box"><span class="stat-num">${history.filter((h) => h.success).length}</span><span class="stat-label">成功</span></div>
          </div>
        </div>

        ${badgeCount >= breads.length ? `
          <div class="crown-card card">
            <span class="crown-title">👑 小美面包坊 · 金牌面包大满贯达成！</span>
            <span class="crown-sub">你已完美点亮全部 ${breads.length} 款招牌面包的珐琅勋章，太厉害啦！</span>
          </div>
        ` : ''}

        <div class="shelf-head">
          <span class="shelf-title">🏅 完美面包珐琅勋章</span>
          <span class="shelf-sub">点击任意槽位即可去制作</span>
        </div>

        <div class="badge-grid">
          ${breads.map((b) => {
            const rec = badges[b.id];
            return `
              <div class="badge-slot card ${rec ? 'unlocked' : 'locked'}" data-b-bake="${b.id}">
                <canvas data-badge-art="${b.id}" data-unlocked="${rec ? '1' : '0'}"></canvas>
                <span class="slot-name">${b.badge.name}</span>
                <span class="slot-bread">${b.name}</span>
                <div class="slot-foot ${rec ? '' : 'locked-foot'}">
                  ${rec ? `最高 ${rec.bestScore} 分 · ${rec.unlockedAt}` : '待点亮 · 去制作 →'}
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="shelf-head">
          <span class="shelf-title">🤣 厨房翻车纪念册</span>
          <span class="shelf-sub">已收集 ${failCollected}/${failures.length} 种</span>
        </div>

        <div class="fail-grid">
          ${failures.map((f) => {
            const rec = failDex[f.id];
            return `
              <div class="fail-tile ${rec ? 'found' : ''}">
                <span class="fail-tile-emoji">${rec ? f.emoji : '❓'}</span>
                <span class="fail-tile-name">${rec ? f.title : '未知翻车'}</span>
                <span class="fail-tile-meta">${rec ? `触发 ${rec.count} 次` : f.tag}</span>
              </div>
            `;
          }).join('')}
        </div>

        <div class="shelf-head">
          <span class="shelf-title">📓 最近出炉手账</span>
          <span class="shelf-sub">最多记录 30 炉</span>
        </div>

        ${history.length ? `
          <div class="history-card card">
            ${history.map((h) => `
              <div class="hist-row">
                <div>
                  <span class="hist-bread">${h.breadName}</span>
                  <span class="hist-time">${h.timeStr} · ${h.success ? '香喷喷成功' : h.failureTitle}</span>
                </div>
                <span class="hist-badge ${h.success ? 'ok' : 'bad'}">${h.score} 分</span>
              </div>
            `).join('')}
          </div>
        ` : '<div class="empty-hist card-dashed">还没有出炉记录呢，快去小美面包坊烤出第一炉面包吧 🥐</div>'}
      </div>
    `;

    appEl.querySelectorAll('canvas[data-badge-art]').forEach((c) => {
      const unlocked = c.dataset.unlocked === '1';
      mountArtCanvas(c, { mode: 'badge', breadId: c.dataset.badgeArt, unlocked, animate: unlocked, width: 96, height: 106 });
    });

    appEl.querySelectorAll('[data-b-bake]').forEach((el) => {
      el.addEventListener('click', () => {
        Sound.play('tap', 0);
        navigate('bake', { breadId: el.dataset.bBake });
      });
    });
  }

  navigate('home', {}, false);
})();
