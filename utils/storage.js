/**
 * 本地持久化存储：勋章、翻车图鉴、烘焙履历与音效开关
 */

const KEYS = {
  BADGES: 'pb_badges_v1',
  FAIL_DEX: 'pb_fail_dex_v1',
  HISTORY: 'pb_history_v1',
  SOUND: 'pb_sound_v1',
  CHECKLIST: 'pb_checklist_v1',
  CREATIONS: 'pb_creations_v1'
};

function safeGet(key, fallback) {
  try {
    const val = wx.getStorageSync(key);
    return val !== '' && val !== undefined && val !== null ? val : fallback;
  } catch (e) {
    return fallback;
  }
}

function safeSet(key, val) {
  try {
    wx.setStorageSync(key, val);
  } catch (e) {
    // ignore storage errors in restricted environments
  }
}

function getUnlockedBadges() {
  return safeGet(KEYS.BADGES, {});
}

function unlockBadge(breadId, badgeInfo, score) {
  const badges = getUnlockedBadges();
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
}

function getFailDex() {
  return safeGet(KEYS.FAIL_DEX, {});
}

function recordFailure(failureId, breadName) {
  const dex = getFailDex();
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
}

function getHistory() {
  return safeGet(KEYS.HISTORY, []);
}

function addHistory(entry) {
  const history = getHistory();
  const now = new Date();
  const timeStr = `${String(now.getMonth() + 1).padStart(2, '0')}/${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  history.unshift({
    ...entry,
    timeStr
  });
  safeSet(KEYS.HISTORY, history.slice(0, 30));
}

function getSoundEnabled() {
  return safeGet(KEYS.SOUND, true);
}

function setSoundEnabled(enabled) {
  safeSet(KEYS.SOUND, !!enabled);
}

function getChecklist(breadId) {
  const all = safeGet(KEYS.CHECKLIST, {});
  return all[breadId] || {};
}

function toggleChecklistItem(breadId, index) {
  const all = safeGet(KEYS.CHECKLIST, {});
  if (!all[breadId]) all[breadId] = {};
  all[breadId][index] = !all[breadId][index];
  safeSet(KEYS.CHECKLIST, all);
  return all[breadId];
}

function getCreations() {
  return safeGet(KEYS.CREATIONS, []);
}

function saveCreation(creation) {
  const list = getCreations();
  const now = new Date();
  const dateStr = `${String(now.getMonth() + 1).padStart(2, '0')}/${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  list.unshift({ ...creation, savedAt: dateStr });
  safeSet(KEYS.CREATIONS, list.slice(0, 20));
}

function getBakerRank(badgeCount) {
  if (badgeCount >= 20) return { title: '殿堂级烘焙大满贯', icon: '👑', level: 6 };
  if (badgeCount >= 14) return { title: '星级西点总厨', icon: '🏆', level: 5 };
  if (badgeCount >= 9) return { title: '暖炉明星主厨', icon: '👨‍🍳', level: 4 };
  if (badgeCount >= 5) return { title: '开酥烘焙匠人', icon: '🥐', level: 3 };
  if (badgeCount >= 2) return { title: '揉面小能手', icon: '🥖', level: 2 };
  if (badgeCount >= 1) return { title: '甜香学徒', icon: '🌾', level: 1 };
  return { title: '见习烘焙师', icon: '🌱', level: 0 };
}

module.exports = {
  getUnlockedBadges,
  unlockBadge,
  getFailDex,
  recordFailure,
  getHistory,
  addHistory,
  getSoundEnabled,
  setSoundEnabled,
  getChecklist,
  toggleChecklistItem,
  getCreations,
  saveCreation,
  getBakerRank
};
