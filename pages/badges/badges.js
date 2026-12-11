const { getAllBreads } = require('../../data/breads');
const { getAllFailures } = require('../../data/failures');
const storage = require('../../utils/storage');
const sound = require('../../utils/sound');

Page({
  data: {
    rank: { title: '见习烘焙师', icon: '🌱', level: 0 },
    badgeCount: 0,
    totalBakes: 0,
    successCount: 0,
    badgeSlots: [],
    failSlots: [],
    failCollected: 0,
    history: []
  },

  onShow() {
    const badges = storage.getUnlockedBadges();
    const failDex = storage.getFailDex();
    const history = storage.getHistory();

    const badgeSlots = getAllBreads().map((b) => ({
      ...b,
      unlocked: !!badges[b.id],
      record: badges[b.id] || null
    }));

    const badgeCount = badgeSlots.filter((b) => b.unlocked).length;
    const rank = storage.getBakerRank(badgeCount);

    const failSlots = getAllFailures().map((f) => ({
      ...f,
      discovered: !!failDex[f.id],
      count: failDex[f.id] ? failDex[f.id].count : 0
    }));
    const failCollected = failSlots.filter((f) => f.discovered).length;

    const totalBakes = history.length;
    const successCount = history.filter((h) => h.success).length;

    this.setData({
      rank,
      badgeCount,
      totalBakes,
      successCount,
      badgeSlots,
      failSlots,
      failCollected,
      history
    });
  },

  onTapBadge(e) {
    const id = e.currentTarget.dataset.id;
    sound.play('tap', 0);
    wx.navigateTo({
      url: `/pages/bake/bake?breadId=${id}`
    });
  }
});
