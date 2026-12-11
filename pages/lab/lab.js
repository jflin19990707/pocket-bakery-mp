const creative = require('../../utils/creative');
const storage = require('../../utils/storage');
const sound = require('../../utils/sound');

Page({
  data: {
    customName: '',
    previewName: '',
    presets: creative.LAB_PRESETS,
    ingredientTiles: [],
    selectedIngredients: [],
    optionalStepToggles: [],
    activeSteps: [],
    analysis: { totalG: 0, hydration: 0, isCakeLike: false, hints: [] },
    analysisHint: '',
    creations: []
  },

  onLoad() {
    this._draft = {
      customName: '',
      ingredients: creative.LAB_PRESETS[0].ingredients.map((i) => ({ ...i })),
      steps: creative.LAB_PRESETS[0].steps.map((s) => ({ ...s }))
    };
    this.syncView();
  },

  onShow() {
    this.setData({ creations: storage.getCreations().slice(0, 6) });
  },

  syncView() {
    const draft = this._draft;
    const selMap = {};
    draft.ingredients.forEach((it) => { selMap[it.id] = it.grams; });
    const stepKeys = new Set(draft.steps.map((s) => s.key));

    const ingredientTiles = creative.LAB_INGREDIENTS.map((ing) => ({
      ...ing,
      selected: selMap[ing.id] !== undefined
    }));

    const selectedIngredients = draft.ingredients.map((it) => {
      const meta = creative.getIngredientMeta(it.id);
      return { id: it.id, name: meta.name, grams: it.grams, stepG: meta.stepG };
    });

    const optionalStepToggles = creative.LAB_STEP_TEMPLATES
      .filter((t) => !t.locked)
      .map((t) => ({ ...t, enabled: stepKeys.has(t.key) }));

    const activeSteps = draft.steps.map((st, idx) => {
      const tpl = creative.getStepTemplate(st.key);
      return {
        key: st.key,
        mode: st.mode,
        shortTitle: tpl.shortTitle,
        emoji: tpl.emoji,
        locked: !!tpl.locked,
        modes: tpl.modes,
        canUp: !tpl.locked && idx > 1,
        canDown: !tpl.locked && idx < draft.steps.length - 2
      };
    });

    const analysis = creative.analyzeLabFormula(draft.ingredients, draft.steps);
    const preview = creative.inferCreativeIdentity(draft.ingredients, draft.steps, draft.customName);

    this.setData({
      customName: draft.customName,
      previewName: preview.finalName,
      ingredientTiles,
      selectedIngredients,
      optionalStepToggles,
      activeSteps,
      analysis,
      analysisHint: analysis.hints.join(' · '),
      creations: storage.getCreations().slice(0, 6)
    });
  },

  onNameInput(e) {
    this._draft.customName = e.detail.value || '';
    const preview = creative.inferCreativeIdentity(this._draft.ingredients, this._draft.steps, this._draft.customName);
    this.setData({ customName: this._draft.customName, previewName: preview.finalName });
  },

  onRandomize() {
    sound.play('tap', 0);
    this._draft = creative.createRandomLabConfig();
    this.syncView();
  },

  onPickPreset(e) {
    const id = e.currentTarget.dataset.id;
    const p = creative.LAB_PRESETS.find((x) => x.id === id);
    if (!p) return;
    sound.play('tap', 0);
    this._draft = {
      customName: p.name,
      ingredients: p.ingredients.map((i) => ({ ...i })),
      steps: p.steps.map((s) => ({ ...s }))
    };
    this.syncView();
  },

  onToggleIngredient(e) {
    const id = e.currentTarget.dataset.id;
    sound.play('tap', 0);
    const idx = this._draft.ingredients.findIndex((i) => i.id === id);
    if (idx >= 0) {
      this._draft.ingredients.splice(idx, 1);
    } else {
      if (this._draft.ingredients.length >= 8) {
        wx.showToast({ title: '桌面最多同时摆 8 种原料哦', icon: 'none' });
        return;
      }
      const meta = creative.getIngredientMeta(id);
      this._draft.ingredients.push({ id, grams: meta.defaultG });
    }
    this.syncView();
  },

  onAdjustGram(e) {
    const id = e.currentTarget.dataset.id;
    const delta = Number(e.currentTarget.dataset.delta);
    const meta = creative.getIngredientMeta(id);
    const item = this._draft.ingredients.find((i) => i.id === id);
    if (!item) return;
    item.grams = Math.max(meta.minG, Math.min(meta.maxG, item.grams + delta));
    sound.play('tap', 40);
    this.syncView();
  },

  onToggleStep(e) {
    const key = e.currentTarget.dataset.key;
    sound.play('tap', 0);
    const idx = this._draft.steps.findIndex((s) => s.key === key);
    if (idx >= 0) {
      this._draft.steps.splice(idx, 1);
    } else {
      const tpl = creative.getStepTemplate(key);
      this._draft.steps.splice(this._draft.steps.length - 1, 0, { key, mode: tpl.modes[0].id });
    }
    this.syncView();
  },

  onMoveStep(e) {
    const idx = Number(e.currentTarget.dataset.idx);
    const dir = Number(e.currentTarget.dataset.dir);
    const target = idx + dir;
    if (target <= 0 || target >= this._draft.steps.length - 1) return;
    sound.play('tap', 0);
    const tmp = this._draft.steps[idx];
    this._draft.steps[idx] = this._draft.steps[target];
    this._draft.steps[target] = tmp;
    this.syncView();
  },

  onSelectMode(e) {
    const idx = Number(e.currentTarget.dataset.idx);
    const mode = e.currentTarget.dataset.mode;
    if (!this._draft.steps[idx]) return;
    this._draft.steps[idx].mode = mode;
    sound.play('tap', 0);
    this.syncView();
  },

  onReplayCreation(e) {
    const c = this.data.creations[Number(e.currentTarget.dataset.idx)];
    if (!c || !c.labConfig) return;
    sound.play('tap', 0);
    this._draft = {
      customName: c.name,
      ingredients: c.labConfig.ingredients.map((i) => ({ ...i })),
      steps: c.labConfig.steps.map((s) => ({ ...s }))
    };
    this.syncView();
  },

  onStartLabBake() {
    if (this._draft.ingredients.length < 2) {
      wx.showToast({ title: '请至少挑选 2 种原材料再开火哦', icon: 'none' });
      return;
    }
    sound.play('tap', 0);
    sound.vibrate('medium');
    const customBread = creative.buildCustomRecipe(this._draft);
    const app = getApp();
    app.globalData.customBread = customBread;
    wx.navigateTo({ url: '/pages/bake/bake?breadId=custom' });
  }
});
