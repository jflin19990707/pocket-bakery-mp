/**
 * 温柔手作音效与触感震动管理器
 */
const storage = require('./storage');

const SOUND_PATHS = {
  tap: '/assets/audio/tap.wav',
  squish: '/assets/audio/squish.wav',
  roll: '/assets/audio/roll.wav',
  sprinkle: '/assets/audio/sprinkle.wav',
  slice: '/assets/audio/slice.wav',
  ding: '/assets/audio/ding.wav',
  success: '/assets/audio/success.wav',
  fail: '/assets/audio/fail.wav'
};

const lastPlayed = {};
const pool = {};

function isEnabled() {
  try {
    const app = getApp();
    if (app && app.globalData && typeof app.globalData.soundEnabled === 'boolean') {
      return app.globalData.soundEnabled;
    }
  } catch (e) {
    // fallback to storage
  }
  return storage.getSoundEnabled();
}

function setEnabled(enabled) {
  storage.setSoundEnabled(enabled);
  try {
    const app = getApp();
    if (app && app.globalData) {
      app.globalData.soundEnabled = !!enabled;
    }
  } catch (e) {
    // ignore
  }
}

function play(name, throttleMs = 120) {
  if (!isEnabled()) return;
  const src = SOUND_PATHS[name];
  if (!src) return;

  const now = Date.now();
  if (lastPlayed[name] && now - lastPlayed[name] < throttleMs) return;
  lastPlayed[name] = now;

  try {
    if (typeof wx === 'undefined' || !wx.createInnerAudioContext) return;
    let ctx = pool[name];
    if (!ctx) {
      ctx = wx.createInnerAudioContext();
      ctx.src = src;
      ctx.volume = 0.65;
      pool[name] = ctx;
    }
    ctx.stop();
    ctx.seek(0);
    ctx.play();
  } catch (e) {
    // Graceful silent fallback
  }
}

function vibrate(type = 'light') {
  try {
    if (typeof wx !== 'undefined' && wx.vibrateShort) {
      wx.vibrateShort({ type });
    }
  } catch (e) {
    // ignore
  }
}

module.exports = {
  isEnabled,
  setEnabled,
  play,
  vibrate
};
