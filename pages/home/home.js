const { getAllBreads } = require('../../data/breads');
const storage = require('../../utils/storage');
const sound = require('../../utils/sound');

Page({
  data: {
    breads: [],
    badgeCount: 0,
    failCount: 0,
    rank: { title: '见习烘焙师', icon: '🌱', level: 0 },
    soundEnabled: true
  },

  onShow() {
    this.refreshState();
  },

  refreshState() {
    const badges = storage.getUnlockedBadges();
    const failDex = storage.getFailDex();
    const badgeCount = Object.keys(badges).length;
    const failCount = Object.keys(failDex).length;
    const rank = storage.getBakerRank(badgeCount);

    const breads = getAllBreads().map((b) => ({
      ...b,
      unlocked: !!badges[b.id],
      starsText: '★'.repeat(b.difficulty) + '☆'.repeat(3 - b.difficulty)
    }));

    this.setData({
      breads,
      badgeCount,
      failCount,
      rank,
      soundEnabled: sound.isEnabled()
    });
  },

  onToggleSound() {
    const next = !this.data.soundEnabled;
    sound.setEnabled(next);
    this.setData({ soundEnabled: next });
    if (next) {
      sound.play('tap', 0);
    }
    wx.showToast({
      title: next ? '已开启手作音效' : '已切换静音',
      icon: 'none',
      duration: 1200
    });
  },

  onStartBake(e) {
    const id = e.currentTarget.dataset.id;
    sound.play('tap', 0);
    sound.vibrate('light');
    wx.navigateTo({
      url: `/pages/bake/bake?breadId=${id}`
    });
  },

  onOpenRecipe(e) {
    const id = e.currentTarget.dataset.id;
    sound.play('tap', 0);
    wx.navigateTo({
      url: `/pages/recipe/recipe?breadId=${id}`
    });
  },

  onOpenBadges() {
    sound.play('tap', 0);
    wx.navigateTo({
      url: '/pages/badges/badges'
    });
  }
});
