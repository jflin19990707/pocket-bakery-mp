const { getAllBreads, getBreadById } = require('../../data/breads');
const storage = require('../../utils/storage');
const sound = require('../../utils/sound');

Page({
  data: {
    allBreads: [],
    bread: null,
    scale: 1,
    scaledIngredients: [],
    checkedMap: {}
  },

  onLoad(options) {
    const allBreads = getAllBreads();
    const bread = getBreadById(options.breadId);
    this.setData({ allBreads });
    this.loadBread(bread.id);
  },

  loadBread(breadId) {
    const bread = getBreadById(breadId);
    wx.setNavigationBarTitle({ title: `${bread.name} · 指南` });
    const checkedMap = storage.getChecklist(bread.id);
    this.setData(
      {
        bread,
        checkedMap
      },
      () => this.computeScaledIngredients()
    );
  },

  computeScaledIngredients() {
    const { bread, scale } = this.data;
    if (!bread) return;
    const scaledIngredients = bread.guide.ingredients.map((item) => ({
      ...item,
      displayGrams: `${Math.round(item.grams * scale * 10) / 10}g`
    }));
    this.setData({ scaledIngredients });
  },

  onSwitchBread(e) {
    const id = e.currentTarget.dataset.id;
    sound.play('tap', 0);
    this.loadBread(id);
  },

  onSetScale(e) {
    const scale = Number(e.currentTarget.dataset.scale);
    sound.play('tap', 0);
    this.setData({ scale }, () => this.computeScaledIngredients());
  },

  onToggleCheck(e) {
    const index = e.currentTarget.dataset.index;
    const checkedMap = storage.toggleChecklistItem(this.data.bread.id, index);
    sound.play('tap', 0);
    sound.vibrate('light');
    this.setData({ checkedMap });
  },

  onPracticeNow() {
    sound.play('tap', 0);
    wx.navigateTo({
      url: `/pages/bake/bake?breadId=${this.data.bread.id}`
    });
  }
});
