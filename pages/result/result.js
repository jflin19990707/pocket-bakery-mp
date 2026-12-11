const { getBreadById } = require('../../data/breads');
const sound = require('../../utils/sound');

Page({
  data: {
    bread: null,
    result: null,
    starsText: '★★★'
  },

  onLoad(options) {
    const app = getApp();
    let result = app && app.globalData ? app.globalData.lastBakeResult : null;
    const isCustom = options.breadId === 'custom' && app && app.globalData && app.globalData.customBread;
    const breadId = (result && result.breadId) || options.breadId || 'shio-pan';
    const bread = isCustom ? app.globalData.customBread : getBreadById(breadId);

    // 兜底：若直接预览结算页，展示一份默认完美范例
    if (!result) {
      result = {
        success: true,
        perfect: true,
        breadId: bread.id,
        breadName: bread.name,
        score: 98,
        stars: 3,
        headline: `完美出炉！${bread.name}`,
        subline: '整间小美面包坊都飘满了刚出炉的幸福香气！',
        stageReports: bread.steps.map((s) => ({
          id: s.id,
          name: s.shortTitle,
          score: 98,
          status: 'perfect',
          note: '火候与手法拿捏得恰到好处！'
        })),
        badgeEvent: { unlocked: true, isNew: false, badge: bread.badge }
      };
    }

    const stars = Math.max(1, Math.min(3, result.stars || 1));
    const starsText = '★'.repeat(stars) + '☆'.repeat(3 - stars);

    this.setData({ bread, result, starsText });

    setTimeout(() => {
      if (result.success) {
        sound.play('success', 0);
      } else {
        sound.play('fail', 0);
      }
    }, 180);
  },

  onOpenRecipe() {
    sound.play('tap', 0);
    const id = this.data.bread && this.data.bread.isCustom ? 'custom' : this.data.bread.id;
    wx.navigateTo({
      url: `/pages/recipe/recipe?breadId=${id}`
    });
  },

  onOpenBadges() {
    sound.play('tap', 0);
    wx.navigateTo({
      url: '/pages/badges/badges'
    });
  },

  onBakeAgain() {
    sound.play('tap', 0);
    const id = this.data.bread && this.data.bread.isCustom ? 'custom' : this.data.bread.id;
    wx.redirectTo({
      url: `/pages/bake/bake?breadId=${id}`
    });
  },

  onBackHome() {
    sound.play('tap', 0);
    wx.reLaunch({
      url: '/pages/home/home'
    });
  }
});
