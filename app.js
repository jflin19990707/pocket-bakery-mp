const storage = require('./utils/storage');

App({
  globalData: {
    lastBakeResult: null,
    soundEnabled: true
  },

  onLaunch() {
    this.globalData.soundEnabled = storage.getSoundEnabled();
  }
});
