const { getBreadById } = require('../../data/breads');
const renderer = require('../../utils/renderer');
const evaluator = require('../../utils/evaluator');
const storage = require('../../utils/storage');
const sound = require('../../utils/sound');

Page({
  data: {
    bread: null,
    stepIndex: 0,
    progressBarPercent: 16,
    currentStep: null,
    showTip: false,

    // UI 状态与仪表盘
    feedbackText: '',
    statusTone: 'normal', // 'normal' | 'good' | 'warn'
    meterLabel: '进度',
    meterValueText: '0%',
    meterPercent: 0,
    idealZoneLeft: 0,
    idealZoneWidth: 0,
    idealHintText: '',
    nextBtnLabel: '完成这一步，继续 →',

    // 和面（左右两侧桌面真实食材碗）
    ingredientList: [],
    leftIngredients: [],
    rightIngredients: [],
    addedCount: 0,

    // 发酵
    fermentTemp: 26,
    fermentDanger: false,

    // 辅助工具状态
    butterAdded: false,
    coreAdded: false,
    coreImg: '',
    coreEmoji: '🧈',
    sprayed: false,
    dusted: false,
    boiled: false,

    // 拖拽入操作台状态
    dragActive: false,
    dragOverCanvas: false,
    dragX: 0,
    dragY: 0,
    dragLabel: '',
    dragEmoji: '',
    dragImg: '',

    // 烤箱
    ovenTemp: 200,
    ovenTime: 15,
    ovenTempDeg: 0,
    ovenTimeDeg: 0,
    steamOn: false,
    isBaking: false
  },

  onLoad(options) {
    const app = getApp();
    const isCustom = options.breadId === 'custom' && app && app.globalData && app.globalData.customBread;
    const bread = isCustom ? app.globalData.customBread : getBreadById(options.breadId);
    wx.setNavigationBarTitle({ title: `制作 · ${bread.name}` });

    this._bread = bread;
    this._metrics = {};
    this._state = this.createEmptyStageState();
    this._startTs = Date.now();
    this._fermentHoldTimer = null;
    this._bakeTimer = null;

    this.enterStep(0, { bread });
  },

  onReady() {
    this.initCanvas();
  },

  onPageScroll() {
    this.refreshRect();
  },

  onUnload() {
    this.stopLoop();
    this.clearTimers();
  },

  clearTimers() {
    if (this._fermentHoldTimer) {
      clearInterval(this._fermentHoldTimer);
      this._fermentHoldTimer = null;
    }
    if (this._bakeTimer) {
      clearInterval(this._bakeTimer);
      this._bakeTimer = null;
    }
  },

  createEmptyStageState() {
    return {
      particles: [],
      trail: [],
      floaters: [],
      inIdealZone: false,
      pointer: null,
      isTouching: false,
      lastPoint: null,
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
  },

  initCanvas() {
    const query = wx.createSelectorQuery();
    query
      .select('#stageCanvas')
      .fields({ node: true, size: true, rect: true })
      .exec((res) => {
        if (!res || !res[0] || !res[0].node) return;
        const canvas = res[0].node;
        const width = res[0].width || 320;
        const height = res[0].height || 230;
        const dpr = (wx.getWindowInfo ? wx.getWindowInfo().pixelRatio : wx.getSystemInfoSync().pixelRatio) || 2;
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        const ctx = canvas.getContext('2d');
        ctx.scale(dpr, dpr);

        this._canvas = canvas;
        this._ctx = ctx;
        this._w = width;
        this._h = height;
        this._rect = {
          left: res[0].left,
          top: res[0].top,
          right: res[0].left + width,
          bottom: res[0].top + height,
          width,
          height
        };

        this.startLoop();
      });
  },

  refreshRect() {
    wx.createSelectorQuery()
      .select('#stageCanvas')
      .boundingClientRect((rect) => {
        if (rect) {
          this._rect = {
            left: rect.left,
            top: rect.top,
            right: rect.right,
            bottom: rect.bottom,
            width: rect.width,
            height: rect.height
          };
        }
      })
      .exec();
  },

  startLoop() {
    this.stopLoop();
    const tick = () => {
      if (!this._canvas || !this._ctx) return;
      const t = (Date.now() - this._startTs) / 1000;
      this.stepPhysics();
      if (this._currentStep) {
        renderer.drawBakeStage(
          this._ctx,
          this._w,
          this._h,
          this._bread,
          this._currentStep,
          this._state,
          t
        );
      }
      this._raf = this._canvas.requestAnimationFrame(tick);
    };
    this._raf = this._canvas.requestAnimationFrame(tick);
  },

  stopLoop() {
    if (this._raf && this._canvas && this._canvas.cancelAnimationFrame) {
      this._canvas.cancelAnimationFrame(this._raf);
    }
    this._raf = null;
  },

  stepPhysics() {
    const st = this._state;
    // 弹性面团回弹
    st.squishX *= 0.84;
    st.squishY *= 0.84;
    if (st.pokeAlpha > 0) {
      st.pokeAlpha *= 0.94;
    }
    // 粒子、指尖拖尾与飘浮反馈更新
    if (st.particles.length) {
      for (let i = st.particles.length - 1; i >= 0; i--) {
        const p = st.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.g || 0.04;
        p.life -= p.decay || 0.035;
        if (p.life <= 0) st.particles.splice(i, 1);
      }
    }
    if (st.trail && st.trail.length) {
      for (let i = st.trail.length - 1; i >= 0; i--) {
        st.trail[i].life -= 0.06;
        if (st.trail[i].life <= 0) st.trail.splice(i, 1);
      }
    }
    if (st.floaters && st.floaters.length) {
      for (let i = st.floaters.length - 1; i >= 0; i--) {
        st.floaters[i].y -= 0.7;
        st.floaters[i].life -= 0.025;
        if (st.floaters[i].life <= 0) st.floaters.splice(i, 1);
      }
    }
  },

  spawnFloater(x, y, text, color = '#B85D1E') {
    const arr = this._state.floaters;
    arr.push({ x, y, text, color, life: 1.15 });
    if (arr.length > 8) arr.shift();
  },

  spawnParticles(x, y, count, color = '#FFFFFF', spread = 2.6) {
    const arr = this._state.particles;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = (0.4 + Math.random()) * spread;
      arr.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 0.8,
        r: 1.8 + Math.random() * 2.5,
        color,
        life: 0.9,
        decay: 0.03 + Math.random() * 0.02
      });
    }
    if (arr.length > 90) arr.splice(0, arr.length - 90);
  },

  enterStep(idx, extraPatch = {}) {
    this.clearTimers();
    const step = this._bread.steps[idx];
    this._currentStep = step;
    this._state = this.createEmptyStageState();

    const patch = {
      ...extraPatch,
      stepIndex: idx,
      progressBarPercent: Math.round(((idx + 1) / this._bread.steps.length) * 100),
      currentStep: step,
      feedbackText: '',
      statusTone: 'normal',
      butterAdded: false,
      coreAdded: false,
      sprayed: false,
      dusted: false,
      boiled: false,
      isBaking: false
    };

    if (step.type === 'mix') {
      const fullList = step.ingredients.map((ing, i) => ({ ...ing, added: false, origIdx: i }));
      const half = Math.ceil(fullList.length / 2);
      patch.ingredientList = fullList;
      patch.leftIngredients = fullList.slice(0, half);
      patch.rightIngredients = fullList.slice(half);
      patch.addedCount = 0;
      patch.nextBtnLabel = '下一步 →';
    } else if (step.type === 'knead') {
      patch.nextBtnLabel = '下一步 →';
    } else if (step.type === 'whip') {
      patch.nextBtnLabel = '下一步 →';
    } else if (step.type === 'fold') {
      patch.nextBtnLabel = '下一步 →';
    } else if (step.type === 'ferment') {
      this._state.temp = step.defaultTemp;
      patch.fermentTemp = step.defaultTemp;
      patch.fermentDanger = !!(step.meltTemp && step.defaultTemp >= step.meltTemp);
      patch.nextBtnLabel = '下一步 →';
    } else if (step.type === 'roll') {
      patch.nextBtnLabel = '下一步 →';
    } else if (step.type === 'shape') {
      const n = step.coreName || '';
      let coreImg = '';
      let coreEmoji = '🧈';
      if (/黄油/.test(n)) { coreImg = '/assets/images/ingredients/butter.png'; coreEmoji = '🧈'; }
      else if (/奶酪|芝士/.test(n)) { coreImg = '/assets/images/ingredients/creamcheese.png'; coreEmoji = '🧀'; }
      else if (/奶油|卡仕达/.test(n)) { coreImg = '/assets/images/ingredients/cream.png'; coreEmoji = '🍦'; }
      else if (/抹茶/.test(n)) { coreImg = '/assets/images/ingredients/matcha.png'; coreEmoji = '🍵'; }
      else if (/咖啡/.test(n)) { coreImg = '/assets/images/ingredients/coffee.png'; coreEmoji = '☕'; }
      else if (/巧克|可可/.test(n)) { coreImg = '/assets/images/ingredients/chocolate.png'; coreEmoji = '🍫'; }
      else if (/油纸|模具/.test(n)) { coreEmoji = '📄'; }
      else if (/菠萝|酥皮/.test(n)) { coreEmoji = '🍪'; }
      else if (/红豆|芋泥/.test(n)) { coreEmoji = '🫘'; }
      else if (/火腿/.test(n)) { coreEmoji = '🥓'; }
      patch.coreImg = coreImg;
      patch.coreEmoji = coreEmoji;
      patch.nextBtnLabel = '下一步 →';
    } else if (step.type === 'topping') {
      patch.nextBtnLabel = '准备入炉 →';
    } else if (step.type === 'bake') {
      this._state.temp = step.defaultTemp;
      this._state.time = step.defaultTime;
      this._state.steamOn = false;
      patch.ovenTemp = step.defaultTemp;
      patch.ovenTime = step.defaultTime;
      patch.ovenTempDeg = this.calcKnobDeg(step.defaultTemp, step.minTemp, step.maxTemp);
      patch.ovenTimeDeg = this.calcKnobDeg(step.defaultTime, step.minTime, step.maxTime);
      patch.steamOn = false;
    }

    this.setData(patch, () => {
      this.syncMeter();
      this.resizeCanvasIfNeeded();
      this.refreshRect();
    });
  },

  resizeCanvasIfNeeded() {
    if (!this._canvas || !this._ctx) return;
    wx.createSelectorQuery()
      .select('#stageCanvas')
      .fields({ size: true, rect: true })
      .exec((res) => {
        if (!res || !res[0]) return;
        const width = res[0].width || this._w || 320;
        const height = res[0].height || this._h || 340;
        if (Math.abs(height - this._h) > 4 || Math.abs(width - this._w) > 4) {
          const dpr = (wx.getWindowInfo ? wx.getWindowInfo().pixelRatio : wx.getSystemInfoSync().pixelRatio) || 2;
          this._canvas.width = Math.round(width * dpr);
          this._canvas.height = Math.round(height * dpr);
          this._ctx.setTransform ? this._ctx.setTransform(dpr, 0, 0, dpr, 0, 0) : this._ctx.scale(dpr, dpr);
          this._w = width;
          this._h = height;
        }
        this._rect = {
          left: res[0].left,
          top: res[0].top,
          right: res[0].left + width,
          bottom: res[0].top + height,
          width,
          height
        };
      });
  },

  onToggleTip() {
    sound.play('tap', 0);
    this.setData({ showTip: !this.data.showTip });
  },

  /** 将当前互动状态同步到仪表盘 UI */
  syncMeter() {
    const step = this._currentStep;
    const st = this._state;
    if (!step || step.type === 'bake') return;

    let meterLabel = '完成度';
    let meterValueText = '0%';
    let meterPercent = 0;
    let idealZoneLeft = 0;
    let idealZoneWidth = 0;
    let idealHintText = '';
    let statusTone = 'normal';
    let feedbackText = this.data.feedbackText;

    if (step.type === 'mix') {
      const p = Math.round(Math.min(100, st.stirProgress));
      meterLabel = '面团拌匀度';
      meterValueText = `${p}%`;
      meterPercent = p;
      idealZoneLeft = 78;
      idealZoneWidth = 22;
      idealHintText = st.addedIngredients.length < step.ingredients.length
        ? '先将下方全部食材倒入面盆，再画圈搅拌'
        : p >= 85
          ? '✨ 已经充分水合无干粉，可以进入揉面啦！'
          : '用手指在面盆里画圈搅拌至无干粉';
      statusTone = p >= 80 ? 'good' : 'normal';
    } else if (step.type === 'knead') {
      const maxScale = 120;
      const p = Math.round(st.progress);
      meterLabel = step.mode === 'stretch-fold' ? '折叠筋度状态' : '面筋扩展状态';
      meterPercent = Math.min(100, (p / maxScale) * 100);
      idealZoneLeft = (step.idealMin / maxScale) * 100;
      idealZoneWidth = ((step.idealMax - step.idealMin) / maxScale) * 100;

      if (p < step.idealMin * 0.55) {
        meterValueText = `粗糙碎团 (${p}%)`;
        statusTone = 'normal';
      } else if (p < step.idealMin) {
        meterValueText = `粗膜阶段 (${p}%)`;
        statusTone = 'normal';
      } else if (p <= step.idealMax) {
        meterValueText = step.mode === 'smooth' ? `✨ 完美粗膜 (${p}%)` : `✨ 完美手套膜 (${p}%)`;
        statusTone = 'good';
        feedbackText = '✨ 手感光滑有弹性！现在收手最完美';
      } else if (p <= step.overLimit) {
        meterValueText = `偏紧边界 (${p}%)`;
        statusTone = 'normal';
        feedbackText = '快揉过头啦，赶紧点击下一步！';
      } else {
        meterValueText = `⚠️ 断筋出油 (${p}%)`;
        statusTone = 'warn';
        feedbackText = '⚠️ 揉过头升温断筋啦！面团开始发黏出油';
      }
      idealHintText = `绿色区间（${step.idealMin}%–${step.idealMax}%）为最佳收手点`;
    } else if (step.type === 'whip') {
      const maxScale = 120;
      const p = Math.round(st.progress);
      meterLabel = step.mode === 'egg-sugar-ribbon' ? '全蛋砂糖乳化度' : '蛋白霜打发状态';
      meterPercent = Math.min(100, (p / maxScale) * 100);
      idealZoneLeft = (step.idealMin / maxScale) * 100;
      idealZoneWidth = ((step.idealMax - step.idealMin) / maxScale) * 100;
      if (p < step.idealMin * 0.6) {
        meterValueText = `粗泡发白 (${p}%)`;
        statusTone = 'normal';
      } else if (p < step.idealMin) {
        meterValueText = `细腻湿发 (${p}%)`;
        statusTone = 'normal';
      } else if (p <= step.idealMax) {
        meterValueText = step.mode === 'soft-peak'
          ? `✨ 丝滑大弯钩 (${p}%)`
          : step.mode === 'stiff-peak'
            ? `✨ 挺立小尖角 (${p}%)`
            : `✨ 缎带乳化完成 (${p}%)`;
        statusTone = 'good';
        feedbackText = '✨ 状态晶莹有光泽！现在收手最完美';
      } else if (!step.overLimit || p <= step.overLimit) {
        meterValueText = `接近边界 (${p}%)`;
        statusTone = 'normal';
        feedbackText = '马上要打过头啦，快点击下一步！';
      } else {
        meterValueText = `⚠️ 打过头变渣 (${p}%)`;
        statusTone = 'warn';
        feedbackText = '⚠️ 打发过头呈棉絮水油分离啦！';
      }
      idealHintText = `快速画圈打发至绿色黄金区间（${step.idealMin}%–${step.idealMax}%）`;
    } else if (step.type === 'fold') {
      const maxScale = 105;
      const p = Math.round(Math.min(105, st.progress));
      meterLabel = 'J 字轻柔翻拌度';
      meterPercent = Math.min(100, (p / maxScale) * 100);
      idealZoneLeft = ((step.idealMin || 76) / maxScale) * 100;
      idealZoneWidth = ((100 - (step.idealMin || 76)) / maxScale) * 100;
      if (st.roughRatio > 0.36) {
        meterValueText = '⚠️ 手法太快在消泡！';
        statusTone = 'warn';
        feedbackText = '⚠️ 放慢节奏画 J 字轻翻，太急会把蛋白霜消泡！';
      } else if (p >= (step.idealMin || 76)) {
        meterValueText = `✨ 蓬松丝滑 (${p}%)`;
        statusTone = 'good';
        feedbackText = '✨ 细腻无结块又保住了蓬松气泡！';
      } else {
        meterValueText = `轻柔翻拌中 (${p}%)`;
        statusTone = 'normal';
      }
      idealHintText = '慢速画 J 字从盆底兜起翻拌，切忌狂转画圈！';
    } else if (step.type === 'ferment') {
      const maxScale = 120;
      const p = Math.round(st.progress);
      meterLabel = '发酵膨胀体积';
      meterPercent = Math.min(100, (p / maxScale) * 100);
      idealZoneLeft = (step.idealProgressMin / maxScale) * 100;
      idealZoneWidth = ((step.idealProgressMax - step.idealProgressMin) / maxScale) * 100;

      const melted = step.meltTemp && st.temp >= step.meltTemp;
      if (melted) {
        meterValueText = '🧈 黄油融化中！';
        statusTone = 'warn';
        feedbackText = `⚠️ 温度 ≥ ${step.meltTemp}°C，开酥黄油正在融化流油！`;
      } else if (p < step.idealProgressMin) {
        meterValueText = `发酵中 (${p}%)`;
        statusTone = 'normal';
      } else if (p <= step.idealProgressMax) {
        meterValueText = `✨ 完美 2 倍大 (${p}%)`;
        statusTone = 'good';
        feedbackText = '✨ 体积膨大饱满，可以结束发酵啦！';
      } else {
        meterValueText = `⚠️ 发酵过头 (${p}%)`;
        statusTone = 'warn';
        feedbackText = '⚠️ 发酵过度啦！面团开始塌陷发酸';
      }
      idealHintText = `推荐温度 ${step.idealTempMin}°C–${step.idealTempMax}°C，发酵至绿色区间`;
    } else if (step.type === 'roll') {
      const maxScale = 115;
      const p = Math.round(st.progress);
      meterLabel = step.mode === 'laminate' ? '三折开酥进度' : '面片延展度';
      meterPercent = Math.min(100, (p / maxScale) * 100);
      idealZoneLeft = (step.idealMin / maxScale) * 100;
      idealZoneWidth = ((step.idealMax - step.idealMin) / maxScale) * 100;

      if (step.mode === 'laminate' && st.roughRatio > 0.35) {
        meterValueText = '⚠️ 混酥漏油！';
        statusTone = 'warn';
      } else if (p < step.idealMin) {
        meterValueText = `继续擀展 (${p}%)`;
        statusTone = 'normal';
      } else if (p <= step.idealMax) {
        meterValueText = `✨ 厚薄均匀 (${p}%)`;
        statusTone = 'good';
        feedbackText = '✨ 延展均匀漂亮，可以进入造型啦！';
      } else {
        meterValueText = `略微偏薄 (${p}%)`;
        statusTone = 'warn';
      }
      idealHintText = step.mode === 'laminate'
        ? '请像抚摸猫咪一样轻柔上下滑动，太急会压破黄油层！'
        : '用手指上下拖拽擀面杖，延展至绿色理想区间';
    } else if (step.type === 'shape') {
      if (step.mode === 'tiramisu-dip') {
        const maxScale = 118;
        const p = Math.round(st.progress);
        meterLabel = '手指饼干蘸咖啡度';
        meterPercent = Math.min(100, (p / maxScale) * 100);
        idealZoneLeft = (68 / maxScale) * 100;
        idealZoneWidth = ((100 - 68) / maxScale) * 100;
        if (p > 102) {
          meterValueText = `⚠️ 泡烂成泥 (${p}%)`;
          statusTone = 'warn';
          feedbackText = '⚠️ 蘸太久啦！手指饼干吸透咖啡液要软烂塌掉！';
        } else if (p >= 68) {
          meterValueText = `✨ 秒蘸恰到好处 (${p}%)`;
          statusTone = 'good';
          feedbackText = '✨ 外润内脆刚好到位，铺好马斯卡彭就可以下一步啦！';
        } else {
          meterValueText = `组装蘸液中 (${p}%)`;
          statusTone = 'normal';
        }
        idealHintText = '轻滑秒蘸浓缩咖啡与铺芝士糊，进入绿色区间立刻收手！';
      } else {
        const p = Math.round(Math.min(100, st.progress));
        meterLabel = step.mode === 'batter-pour' ? '入模振泡进度' : '整形完成度';
        meterValueText = p >= 90 ? '✨ 造型完美！' : `${p}%`;
        meterPercent = p;
        idealZoneLeft = 80;
        idealZoneWidth = 20;
        statusTone = p >= 82 ? 'good' : 'normal';
        idealHintText = step.mode === 'spiral-slice'
          ? (p < 55 ? '先向上滑动卷成长筒，再沿虚线切出 4 个肉桂卷' : `已切 ${st.cutsDone}/3 刀`)
          : step.mode === 'batter-pour'
            ? '倒入丝滑面糊并轻震模具消除大气泡'
            : step.mode === 'pretzel-twist'
              ? '按提示交叠双臂翻折成经典巴伐利亚碱水结'
              : step.mode === 'pizza-stretch'
                ? '从中心向外轻柔按压推开，留出一圈蓬松气边'
                : '顺着画面箭头方向轻轻滑动，卷紧/收圆即可';
      }
    } else if (step.type === 'topping') {
      if (step.mode === 'water-salt') {
        const c = st.saltPoints.length;
        meterLabel = '海盐用量';
        meterPercent = Math.min(100, (c / 15) * 100);
        idealZoneLeft = (step.idealMinCount / 15) * 100;
        idealZoneWidth = ((step.idealMaxCount - step.idealMinCount) / 15) * 100;
        if (c >= step.tooManyCount) {
          meterValueText = `⚠️ ${c} 粒（太咸啦！）`;
          statusTone = 'warn';
          feedbackText = '⚠️ 海盐撒太多啦！要变成海盐刺客了';
        } else if (c >= step.idealMinCount) {
          meterValueText = `✨ ${c} 粒（恰到好处）`;
          statusTone = 'good';
        } else {
          meterValueText = `${c} 粒`;
          statusTone = 'normal';
        }
        idealHintText = '轻点画布上的海盐卷即可撒盐，4–9 粒最佳';
      } else if (step.mode === 'bagel-boil') {
        const c = st.saltPoints.length;
        meterLabel = st.boiled ? '白芝麻点缀' : '待糖水烫煮';
        meterPercent = st.boiled ? Math.min(100, 45 + (c / 14) * 55) : 15;
        idealZoneLeft = 50;
        idealZoneWidth = 42;
        if (!st.boiled) {
          meterValueText = '请先糖水烫煮 30 秒';
          statusTone = 'normal';
        } else if (c >= step.tooManyCount) {
          meterValueText = `⚠️ ${c} 撮（芝麻太多啦）`;
          statusTone = 'warn';
        } else {
          meterValueText = `✨ 已烫煮 · ${c} 撮芝麻`;
          statusTone = 'good';
        }
        idealHintText = '先点“糖水烫煮”，再轻点贝果撒上香烤白芝麻';
      } else if (step.mode === 'lye-bath') {
        const c = st.saltPoints.length;
        meterLabel = st.boiled ? '粗粒岩盐点缀' : '待浸 4% 冰碱水';
        meterPercent = st.boiled ? Math.min(100, 48 + (c / 14) * 52) : 15;
        idealZoneLeft = 50;
        idealZoneWidth = 42;
        if (!st.boiled) {
          meterValueText = '请先浸 4% 冰碱水 20 秒';
          statusTone = 'normal';
        } else if (c >= (step.tooManyCount || 13)) {
          meterValueText = `⚠️ ${c} 粒（岩盐太咸啦！）`;
          statusTone = 'warn';
          feedbackText = '⚠️ 粗岩盐撒太多会咸到皱眉哦！';
        } else {
          meterValueText = `✨ 已浸碱 · ${c} 粒岩盐`;
          statusTone = 'good';
        }
        idealHintText = '先点“浸 4% 碱水”，再轻点碱水结撒 4–9 粒粗岩盐';
      } else if (step.mode === 'dust-score' || step.mode === 'baguette-score') {
        const sp = Math.round(Math.min(100, st.scoreProgress));
        meterLabel = step.mode === 'baguette-score' ? '法棍斜割口进度' : '割包切口完整度';
        meterValueText = sp >= 85 ? '✨ 利落一刀！' : `${sp}%`;
        meterPercent = sp;
        idealZoneLeft = 75;
        idealZoneWidth = 25;
        statusTone = sp >= 78 ? 'good' : 'normal';
        idealHintText = step.mode === 'baguette-score'
          ? '先刷蒜蓉黄油，再沿斜向虚线划开 4 道经典割口'
          : '先筛粉，再用手指沿弯曲虚线一刀划过欧包表面';
      } else {
        const maxScale = 120;
        const p = Math.round(st.progress);
        meterLabel = step.mode === 'egg-wash'
          ? '蛋液涂抹均匀度'
          : step.mode === 'coffee-pipe'
            ? '咖啡墨西哥酱螺旋覆盖度'
            : step.mode === 'pizza-top'
              ? '番茄酱与马苏里拉铺料度'
              : step.mode === 'cocoa-dust'
                ? '丝绒防潮可可粉过筛度'
                : '肉桂红糖覆盖度';
        meterPercent = Math.min(100, (p / maxScale) * 100);
        idealZoneLeft = (step.idealMin / maxScale) * 100;
        idealZoneWidth = ((step.idealMax - step.idealMin) / maxScale) * 100;
        if (p > step.overLimit) {
          meterValueText = `⚠️ 铺太厚了 (${p}%)`;
          statusTone = 'warn';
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
          meterValueText = `✨ 均匀完美 (${p}%)`;
          statusTone = 'good';
          feedbackText = '✨ 铺抹均匀漂亮，可以下一步啦！';
        } else {
          meterValueText = `${p}%`;
          statusTone = 'normal';
        }
        idealHintText = '来回轻滑至绿色黄金区间后即可收手';
      }
    }

    const prevIdeal = !!st.inIdealZone;
    st.inIdealZone = statusTone === 'good';
    if (!prevIdeal && st.inIdealZone && this._w && this._h) {
      this.spawnParticles(this._w / 2, this._h / 2 - 20, 14, '#F7D269', 3.4);
      this.spawnFloater(this._w / 2, this._h * 0.25, '✨ 完美黄金状态!', '#4A8242');
    }

    this.setData({
      meterLabel,
      meterValueText,
      meterPercent,
      idealZoneLeft,
      idealZoneWidth,
      idealHintText,
      statusTone,
      feedbackText
    });
  },

  /* ================= 食材投料与拖拽到操作台 ================= */

  isDragKindDone(kind, idx) {
    if (kind === 'ingredient') {
      const list = this.data.ingredientList || [];
      return !list[idx] || !!list[idx].added;
    }
    if (kind === 'butter') return !!this.data.butterAdded;
    if (kind === 'core') return !!this.data.coreAdded;
    if (kind === 'spray') return !!this.data.sprayed;
    if (kind === 'dust' || kind === 'garlic') return !!this.data.dusted;
    if (kind === 'boil' || kind === 'lye') return !!this.data.boiled;
    return false;
  },

  onDragItemStart(e) {
    const touch = e.touches && e.touches[0];
    if (!touch) return;
    const ds = (e.currentTarget && e.currentTarget.dataset) || {};
    const kind = ds.kind;
    const idx = ds.index !== undefined ? Number(ds.index) : -1;
    if (this.isDragKindDone(kind, idx)) return;
    this.refreshRect();
    this._drag = {
      kind,
      index: idx,
      id: ds.id || '',
      label: ds.label || '配料',
      emoji: ds.emoji || '🧈',
      img: ds.img || '',
      startX: touch.clientX,
      startY: touch.clientY,
      started: false,
      lastRender: 0
    };
  },

  onDragItemMove(e) {
    const drag = this._drag;
    const touch = e.touches && e.touches[0];
    if (!drag || !touch) return;
    const cx = touch.clientX;
    const cy = touch.clientY;
    if (!drag.started && Math.hypot(cx - drag.startX, cy - drag.startY) > 10) {
      drag.started = true;
      sound.vibrate('light');
    }
    if (!drag.started) return;
    const now = Date.now();
    if (now - drag.lastRender < 28) return;
    drag.lastRender = now;
    const r = this._rect || { left: 0, top: 0, width: this._w || 320, height: this._h || 360 };
    const relX = cx - r.left;
    const relY = cy - r.top;
    const centerDist = Math.hypot(relX - r.width / 2, relY - r.height / 2);
    const over = centerDist <= Math.min(r.width, r.height) * 0.44;
    this.setData({
      dragActive: true,
      dragOverCanvas: over,
      dragX: Math.round(cx),
      dragY: Math.round(cy),
      dragLabel: drag.label,
      dragEmoji: drag.emoji,
      dragImg: drag.img
    });
  },

  onDragItemEnd(e) {
    const drag = this._drag;
    this._drag = null;
    const touch = (e.changedTouches && e.changedTouches[0]) || (e.touches && e.touches[0]);
    if (this.data.dragActive) {
      this.setData({ dragActive: false, dragOverCanvas: false });
    }
    if (!drag || this.isDragKindDone(drag.kind, drag.index)) return;

    const r = this._rect || { left: 0, top: 0, width: this._w || 320, height: this._h || 360 };
    const cx = touch ? touch.clientX : (r.left + r.width / 2);
    const cy = touch ? touch.clientY : (r.top + r.height / 2);
    const relX = cx - r.left;
    const relY = cy - r.top;
    const centerDist = Math.hypot(relX - r.width / 2, relY - r.height / 2);
    const over = centerDist <= Math.min(r.width, r.height) * 0.44;

    if (drag.started && !over) {
      wx.showToast({ title: '拖到中央松手即可放入，或轻点放入', icon: 'none', duration: 1400 });
      return;
    }

    const dropX = drag.started
      ? Math.max(24, Math.min((this._w || 320) - 24, cx - r.left))
      : (this._w || 320) / 2;
    const dropY = drag.started
      ? Math.max(24, Math.min((this._h || 240) - 24, cy - r.top))
      : (this._h || 240) / 2 - 12;

    this._dropPt = { x: dropX, y: dropY, dragged: drag.started };
    if (drag.kind === 'ingredient') {
      this.onAddIngredient({ currentTarget: { dataset: { index: drag.index, id: drag.id } } });
    } else if (drag.kind === 'butter') {
      this.onPlaceButterSlab();
    } else if (drag.kind === 'core') {
      this.onPlaceCore();
    } else if (drag.kind === 'spray') {
      this.onSprayWater();
    } else if (drag.kind === 'dust') {
      this.onDustFlour();
    } else if (drag.kind === 'boil') {
      this.onBoilBagel();
    } else if (drag.kind === 'lye') {
      this.onDipLye();
    } else if (drag.kind === 'garlic') {
      this.onBrushGarlic();
    }
    this._dropPt = null;
  },

  onDragItemCancel() {
    this._drag = null;
    if (this.data.dragActive) {
      this.setData({ dragActive: false, dragOverCanvas: false });
    }
  },

  onAddIngredient(e) {
    const ds = (e && e.currentTarget && e.currentTarget.dataset) || {};
    const curList = this.data.ingredientList || [];
    let idx = ds.index !== undefined ? Number(ds.index) : -1;
    if ((idx < 0 || !curList[idx]) && ds.id) {
      idx = curList.findIndex((item) => item.id === ds.id);
    }
    if (idx < 0 || !curList[idx] || curList[idx].added) return;

    const ing = curList[idx];
    let feedbackText = `倒入了 ${ing.name} ${ing.amount}`;
    let statusTone = 'normal';
    // 检查真实烘焙细节：盐不要紧接着直接撒在酵母上
    if (ing.type === 'salt' && this._state.lastIngredientType === 'yeast') {
      this._state.saltOnYeast = true;
      feedbackText = '💡 哎呀！盐直接压在酵母上了，下次中间隔开粉类更好哦';
      statusTone = 'warn';
    }

    this._state.lastIngredientType = ing.type;
    this._state.addedIngredients.push({ ...ing });

    // 使用不可变新数组同步更新左右桌面小碗
    const nextList = curList.map((item, i) => (i === idx ? { ...item, added: true } : item));
    const half = Math.ceil(nextList.length / 2);

    sound.play('sprinkle', 60);
    sound.vibrate('light');
    if (this._w && this._h) {
      const px = this._dropPt ? this._dropPt.x : this._w / 2;
      const py = this._dropPt ? this._dropPt.y : this._h / 2 - 12;
      const particleColor = ing.id === 'wholewheat'
        ? '#B78852'
        : ing.id === 'egg'
          ? '#F6B22B'
          : ing.id === 'water'
            ? '#BCE2F8'
            : ing.color;
      this.spawnParticles(px, py, 20, particleColor, 3.6);
      this.spawnFloater(px, Math.max(36, py - 14), `+ ${ing.name}`, '#9C5A22');
    }

    this.setData(
      {
        ingredientList: nextList,
        leftIngredients: nextList.slice(0, half),
        rightIngredients: nextList.slice(half),
        addedCount: this._state.addedIngredients.length,
        feedbackText,
        statusTone
      },
      () => {
        this.syncMeter();
      }
    );
  },

  onAdjustFermentTemp(e) {
    const delta = Number(e.currentTarget.dataset.delta);
    const step = this._currentStep;
    const next = Math.max(step.minTemp, Math.min(step.maxTemp, this.data.fermentTemp + delta));
    this.updateFermentTemp(next);
  },

  onFermentTempChange(e) {
    this.updateFermentTemp(Number(e.detail.value));
  },

  updateFermentTemp(temp) {
    const step = this._currentStep;
    this._state.temp = temp;
    const danger = !!(step.meltTemp && temp >= step.meltTemp);
    sound.play('tap', 80);
    this.setData({
      fermentTemp: temp,
      fermentDanger: danger
    }, () => {
      this.syncMeter();
    });
  },

  advanceFerment(amount) {
    const step = this._currentStep;
    if (!step || step.type !== 'ferment') return;
    // 温度越高发酵速度越快
    const tempFactor = Math.max(0.45, (this._state.temp - 14) / 14);
    this._state.progress = Math.min(125, this._state.progress + amount * tempFactor);
    if (this._w && this._h && Math.random() < 0.45) {
      this.spawnParticles(this._w / 2 + (Math.random() - 0.5) * 80, this._h / 2, 3, 'rgba(255,244,210,0.85)', 1.5);
    }
    this.syncMeter();
  },

  onStartFermentHold() {
    this.clearTimers();
    sound.play('squish', 160);
    this._fermentHoldTimer = setInterval(() => {
      this.advanceFerment(3.2);
    }, 90);
  },

  onStopFermentHold() {
    if (this._fermentHoldTimer) {
      clearInterval(this._fermentHoldTimer);
      this._fermentHoldTimer = null;
    }
  },

  onTapFermentBoost() {
    sound.play('squish', 100);
    sound.vibrate('light');
    this.advanceFerment(11);
  },

  onPokeTest() {
    const step = this._currentStep;
    const st = this._state;
    st.pokeAlpha = 1;
    sound.play('squish', 0);
    sound.vibrate('light');

    let msg = '';
    let tone = 'normal';
    if (step.meltTemp && st.temp >= step.meltTemp) {
      st.pokeDepth = 1.3;
      msg = '🧈 表面油汪汪的！温度太高黄油化掉了！';
      tone = 'warn';
    } else if (st.progress < step.idealProgressMin) {
      st.pokeDepth = 0.55;
      msg = '👆 戳洞立刻弹回来了，还没发酵到位哦！';
      tone = 'normal';
    } else if (st.progress <= step.idealProgressMax) {
      st.pokeDepth = 1.0;
      msg = '✨ 洞口缓慢微缩不塌陷，发酵非常完美！';
      tone = 'good';
    } else {
      st.pokeDepth = 1.5;
      msg = '🫠 戳一下面团直接泄气塌了，发酵过头啦！';
      tone = 'warn';
    }
    this.setData({ feedbackText: msg, statusTone: tone });
  },

  onPlaceButterSlab() {
    if (this.data.butterAdded) return;
    this._state.butterAdded = true;
    sound.play('tap', 0);
    sound.vibrate('light');
    if (this._w && this._h) {
      const px = this._dropPt ? this._dropPt.x : this._w / 2;
      const py = this._dropPt ? this._dropPt.y : this._h / 2 - 10;
      this.spawnParticles(px, py, 18, '#F6D365', 3.4);
      this.spawnFloater(px, Math.max(36, py - 14), '🧈 冰黄油就位!', '#C48418');
    }
    this.setData({
      butterAdded: true,
      feedbackText: '🧈 已放上冰片状黄油！请轻柔匀速上下擀开',
      statusTone: 'good'
    });
  },

  onPlaceCore() {
    if (this.data.coreAdded) return;
    this._state.coreAdded = true;
    sound.play('tap', 0);
    sound.vibrate('light');
    if (this._w && this._h) {
      const px = this._dropPt ? this._dropPt.x : this._w / 2;
      const py = this._dropPt ? this._dropPt.y : this._h / 2 - 10;
      this.spawnParticles(px, py, 18, '#F7D36A', 3.4);
      this.spawnFloater(px, Math.max(36, py - 14), `✨ ${(this._currentStep && this._currentStep.coreName) || '配料'}就位!`, '#C48418');
    }
    this.setData({
      coreAdded: true,
      feedbackText: '✨ 配料就位！按画面提示开始整形吧',
      statusTone: 'good'
    });
  },

  onSprayWater() {
    this._state.sprayed = true;
    sound.play('sprinkle', 0);
    sound.vibrate('light');
    if (this._w && this._h) {
      this.spawnParticles(this._w / 2, this._h / 2 - 12, 18, 'rgba(135, 206, 250, 0.85)', 3.6);
    }
    this.setData({
      sprayed: true,
      feedbackText: '💧 水雾喷好啦！现在轻点面包撒上 4–9 粒海盐',
      statusTone: 'good'
    });
  },

  onDustFlour() {
    this._state.dusted = true;
    sound.play('sprinkle', 0);
    sound.vibrate('light');
    if (this._w && this._h) {
      this.spawnParticles(this._w / 2, this._h / 2 - 20, 24, '#FFFFFF', 4.2);
      this.spawnFloater(this._w / 2, this._h * 0.3, '❄️ 雪白筛粉!', '#8A6238');
    }
    this.setData({
      dusted: true,
      feedbackText: '❄️ 筛好雪白面粉！请沿弧线一刀划出割包耳朵',
      statusTone: 'good'
    });
  },

  onBoilBagel() {
    this._state.boiled = true;
    sound.play('sprinkle', 0);
    sound.vibrate('medium');
    if (this._w && this._h) {
      this.spawnParticles(this._w / 2, this._h / 2 - 14, 22, '#FFF3C4', 3.8);
      this.spawnFloater(this._w / 2, this._h * 0.28, '🫧 90°C 烫煮 30s!', '#B8641C');
    }
    this.setData(
      {
        boiled: true,
        feedbackText: '🫧 烫煮完成表皮发亮！轻点贝果撒白芝麻吧',
        statusTone: 'good'
      },
      () => this.syncMeter()
    );
  },

  onDipLye() {
    this._state.boiled = true;
    sound.play('sprinkle', 0);
    sound.vibrate('medium');
    if (this._w && this._h) {
      this.spawnParticles(this._w / 2, this._h / 2 - 14, 22, '#E5F2FF', 3.8);
      this.spawnFloater(this._w / 2, this._h * 0.28, '🧪 4% 冰碱水浴 20s!', '#3C6E9C');
    }
    this.setData(
      {
        boiled: true,
        feedbackText: '🧪 碱水浸泡到位！轻点碱水结撒 4–9 粒粗岩盐吧',
        statusTone: 'good'
      },
      () => this.syncMeter()
    );
  },

  onBrushGarlic() {
    this._state.dusted = true;
    sound.play('roll', 0);
    sound.vibrate('light');
    if (this._w && this._h) {
      this.spawnParticles(this._w / 2, this._h / 2 - 10, 18, '#FCE482', 3.2);
      this.spawnFloater(this._w / 2, this._h * 0.28, '🧄 蒜蓉欧芹黄油!', '#5B8442');
    }
    this.setData({
      dusted: true,
      feedbackText: '🧄 蒜蓉黄油刷满！现在沿斜虚线划出法棍割口',
      statusTone: 'good'
    });
  },

  /* ================= 复古烤箱实物旋转按钮控制 ================= */

  calcKnobDeg(val, min, max) {
    const ratio = Math.max(0, Math.min(1, (val - min) / Math.max(1, max - min)));
    return Math.round(-135 + ratio * 270);
  },

  onKnobStart(e) {
    if (this.data.isBaking) return;
    const touch = e.touches && e.touches[0];
    if (!touch) return;
    const which = e.currentTarget.dataset.knob;
    this._knob = {
      which,
      lastX: touch.clientX,
      lastY: touch.clientY,
      accum: 0,
      moved: false,
      cx: touch.clientX,
      cy: touch.clientY,
      lastAngle: 0,
      ready: false
    };
    wx.createSelectorQuery()
      .select(which === 'temp' ? '#tempKnob' : '#timeKnob')
      .boundingClientRect((rect) => {
        if (rect && this._knob && this._knob.which === which) {
          this._knob.cx = rect.left + rect.width / 2;
          this._knob.cy = rect.top + rect.height / 2;
          this._knob.lastAngle = Math.atan2(touch.clientY - this._knob.cy, touch.clientX - this._knob.cx);
          this._knob.ready = true;
        }
      })
      .exec();
  },

  onKnobMove(e) {
    const kb = this._knob;
    const touch = e.touches && e.touches[0];
    if (!kb || !touch || this.data.isBaking) return;
    const step = this._currentStep;
    if (!step) return;
    const dx = touch.clientX - kb.lastX;
    const dy = touch.clientY - kb.lastY;
    if (Math.hypot(dx, dy) > 2) kb.moved = true;

    let delta = 0;
    const distFromCenter = kb.ready ? Math.hypot(touch.clientX - kb.cx, touch.clientY - kb.cy) : 0;
    if (kb.ready && distFromCenter >= 18) {
      const curAngle = Math.atan2(touch.clientY - kb.cy, touch.clientX - kb.cx);
      let da = curAngle - kb.lastAngle;
      if (da > Math.PI) da -= Math.PI * 2;
      if (da < -Math.PI) da += Math.PI * 2;
      kb.lastAngle = curAngle;
      delta = da * 5.2;
    } else {
      delta = (dx - dy) * 0.11;
    }
    kb.lastX = touch.clientX;
    kb.lastY = touch.clientY;
    kb.accum += delta;

    if (Math.abs(kb.accum) >= 1) {
      const cnt = kb.accum > 0 ? Math.floor(kb.accum) : Math.ceil(kb.accum);
      kb.accum -= cnt;
      if (kb.which === 'temp') {
        const unitStep = step.isChillSet ? 1 : 5;
        this.applyOvenTemp(this.data.ovenTemp + cnt * unitStep);
      } else {
        this.applyOvenTime(this.data.ovenTime + cnt);
      }
    }
  },

  onKnobEnd(e) {
    const kb = this._knob;
    this._knob = null;
    if (!kb || this.data.isBaking) return;
    if (!kb.moved) {
      const touch = (e.changedTouches && e.changedTouches[0]) || null;
      const step = this._currentStep;
      const dir = (touch && kb.ready && touch.clientX < kb.cx) ? -1 : 1;
      if (kb.which === 'temp') {
        this.applyOvenTemp(this.data.ovenTemp + dir * (step.isChillSet ? 1 : 5));
      } else {
        this.applyOvenTime(this.data.ovenTime + dir);
      }
    }
  },

  applyOvenTemp(val) {
    const step = this._currentStep;
    const unitStep = step.isChillSet ? 1 : 5;
    const snapped = Math.round(val / unitStep) * unitStep;
    const next = Math.max(step.minTemp, Math.min(step.maxTemp, snapped));
    if (next === this.data.ovenTemp) return;
    this._state.temp = next;
    sound.play('tap', 45);
    sound.vibrate('light');
    this.setData({
      ovenTemp: next,
      ovenTempDeg: this.calcKnobDeg(next, step.minTemp, step.maxTemp)
    });
  },

  applyOvenTime(val) {
    const step = this._currentStep;
    const next = Math.max(step.minTime, Math.min(step.maxTime, Math.round(val)));
    if (next === this.data.ovenTime) return;
    this._state.time = next;
    sound.play('tap', 45);
    sound.vibrate('light');
    this.setData({
      ovenTime: next,
      ovenTimeDeg: this.calcKnobDeg(next, step.minTime, step.maxTime)
    });
  },

  onAdjustOvenTemp(e) {
    if (this.data.isBaking) return;
    this.applyOvenTemp(this.data.ovenTemp + Number(e.currentTarget.dataset.delta));
  },

  onOvenTempChange(e) {
    if (this.data.isBaking) return;
    this.applyOvenTemp(Number(e.detail.value));
  },

  onAdjustOvenTime(e) {
    if (this.data.isBaking) return;
    this.applyOvenTime(this.data.ovenTime + Number(e.currentTarget.dataset.delta));
  },

  onOvenTimeChange(e) {
    if (this.data.isBaking) return;
    this.applyOvenTime(Number(e.detail.value));
  },

  onToggleSteam() {
    if (this.data.isBaking) return;
    const next = !this.data.steamOn;
    this._state.steamOn = next;
    sound.play('sprinkle', 0);
    sound.vibrate('light');
    this.setData({ steamOn: next });
  },

  /* ================= Canvas 2D 触控手势引擎 ================= */

  getCanvasPoint(e) {
    const touch = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]);
    if (!touch) return null;
    if (typeof touch.x === 'number' && typeof touch.y === 'number') {
      return { x: touch.x, y: touch.y };
    }
    const rect = this._rect || { left: 0, top: 0 };
    return {
      x: touch.clientX - rect.left,
      y: touch.clientY - rect.top
    };
  },

  onCanvasTouchStart(e) {
    const pt = this.getCanvasPoint(e);
    if (!pt || !this._currentStep) return;

    this._state.isTouching = true;
    this._state.pointer = pt;
    this._state.lastPoint = pt;
    this._state.lastTime = Date.now();

    const step = this._currentStep;
    if (step.type === 'ferment') {
      this.onPokeTest();
    } else if (step.type === 'topping' && (step.mode === 'water-salt' || step.mode === 'bagel-boil' || step.mode === 'lye-bath')) {
      if ((step.mode === 'bagel-boil' || step.mode === 'lye-bath') && !this._state.boiled) {
        this.setData({
          feedbackText: step.mode === 'bagel-boil'
            ? '① 请先把右下角「生贝果」拖进 90°C 糖水锅烫煮 🥯'
            : '① 请先把右下角「生碱水结」拖进 4% 冰碱水盆 🥨',
          statusTone: 'warn'
        });
        return;
      }
      this._state.saltPoints.push({
        x: pt.x + (Math.random() - 0.5) * 8,
        y: pt.y + (Math.random() - 0.5) * 8,
        rot: Math.random() * Math.PI
      });
      this.spawnParticles(pt.x, pt.y, 6, step.mode === 'bagel-boil' ? '#FFF5D6' : '#FFFFFF', 2.0);
      sound.play('sprinkle', 60);
      sound.vibrate('light');
      this.syncMeter();
    }
  },

  onCanvasTouchMove(e) {
    const pt = this.getCanvasPoint(e);
    if (!pt || !this._currentStep || !this._state.isTouching) return;

    const prev = this._state.lastPoint || pt;
    const dx = pt.x - prev.x;
    const dy = pt.y - prev.y;
    const dist = Math.hypot(dx, dy);
    const now = Date.now();
    const dt = Math.max(12, now - (this._state.lastTime || now));
    const speed = dist / dt; // px / ms

    this._state.pointer = pt;
    this._state.lastPoint = pt;
    this._state.lastTime = now;
    if (this._state.trail) {
      this._state.trail.push({ x: pt.x, y: pt.y, life: 1 });
      if (this._state.trail.length > 16) this._state.trail.shift();
    }

    if (dist < 1.5) return;
    const step = this._currentStep;

    if (step.type === 'mix') {
      if (this._state.addedIngredients.length === 0) {
        this.setData({ feedbackText: '请先点击下方食材倒入面盆哦 ↓', statusTone: 'warn' });
        return;
      }
      this._state.stirProgress = Math.min(100, this._state.stirProgress + dist * 0.14);
      this._state.stirAngle += dist * 0.015;
      if (Math.random() < 0.35) this.spawnParticles(pt.x, pt.y, 2, '#FFFDF5', 1.8);
      sound.play('squish', 220);
      this.syncMeter();
    } else if (step.type === 'knead') {
      this._state.progress = Math.min(122, this._state.progress + dist * 0.085);
      // 弹性形变随手指方向变化
      this._state.squishX = Math.max(-0.22, Math.min(0.22, dx * 0.018));
      this._state.squishY = Math.max(-0.22, Math.min(0.22, dy * 0.018));
      if (Math.random() < 0.4) this.spawnParticles(pt.x, pt.y, 3, '#FFFDF8', 2.2);
      sound.play('squish', 190);
      if (Math.random() < 0.12) sound.vibrate('light');
      this.syncMeter();
    } else if (step.type === 'whip') {
      this._state.progress = Math.min(122, this._state.progress + dist * 0.095);
      this._state.stirAngle += dist * 0.048;
      if (Math.random() < 0.42) this.spawnParticles(pt.x, pt.y, 3, '#FFFDF7', 2.4);
      sound.play('roll', 170);
      if (Math.random() < 0.1) sound.vibrate('light');
      this.syncMeter();
    } else if (step.type === 'fold') {
      this._state.progress = Math.min(105, this._state.progress + dist * 0.095);
      this._state.stirAngle += dist * 0.016;
      this._state.totalStrokes += 1;
      if (speed > 1.38) {
        this._state.roughStrokes += 1;
        this.setData({
          feedbackText: '⚠️ 慢一点画 J 字！翻得太猛蛋白霜会消泡哦',
          statusTone: 'warn'
        });
      }
      this._state.roughRatio = this._state.roughStrokes / Math.max(10, this._state.totalStrokes);
      if (Math.random() < 0.3) this.spawnParticles(pt.x, pt.y, 2, '#FFF9EB', 1.8);
      sound.play('squish', 220);
      this.syncMeter();
    } else if (step.type === 'roll') {
      if (step.needsButterSlab && !this._state.butterAdded) {
        this.setData({ feedbackText: '请先点击下方“放入黄油”再开酥哦 🧈', statusTone: 'warn' });
        return;
      }
      const effDist = Math.abs(dy) * 0.85 + Math.abs(dx) * 0.4;
      this._state.progress = Math.min(116, this._state.progress + effDist * 0.09);
      this._state.pinAngle = (this._state.pinAngle || 0) + dy * 0.11;

      // 可颂开酥检测速度：太快太猛压破黄油层！
      if (step.mode === 'laminate') {
        this._state.totalStrokes += 1;
        if (speed > 1.45) {
          this._state.roughStrokes += 1;
          this.setData({
            feedbackText: '⚠️ 慢一点！擀得太猛太急，黄油层要被压破啦！',
            statusTone: 'warn'
          });
        }
        this._state.roughRatio = this._state.roughStrokes / Math.max(10, this._state.totalStrokes);
      }

      if (Math.random() < 0.35) this.spawnParticles(pt.x, pt.y, 2, '#FFFDF6', 2.0);
      sound.play('roll', 200);
      this.syncMeter();
    } else if (step.type === 'shape') {
      if (step.needsCore && !this._state.coreAdded) {
        this.setData({ feedbackText: '别忘了先放上冰有盐黄油棒哦 🧈', statusTone: 'warn' });
        return;
      }

      if (step.mode === 'shio-roll') {
        // 向下滚动卷紧（物理角度随手指下滑真实转动）
        const gain = dy > 0 ? dy * 0.34 : 0;
        if (gain > 0) {
          this._state.progress = Math.min(100, this._state.progress + gain);
          this._state.rollAngle = (this._state.rollAngle || 0) + dy * 0.11;
          if (Math.random() < 0.25) this.spawnParticles(pt.x, pt.y, 2, '#FFFDF7', 1.6);
          sound.play('roll', 180);
          if (Math.random() < 0.1) sound.vibrate('light');
        }
      } else if (step.mode === 'croissant-roll') {
        // 向上滚动卷出法式牛角
        const gain = dy < 0 ? -dy * 0.34 : 0;
        if (gain > 0) {
          this._state.progress = Math.min(100, this._state.progress + gain);
          this._state.rollAngle = (this._state.rollAngle || 0) + (-dy) * 0.11;
          if (Math.random() < 0.25) this.spawnParticles(pt.x, pt.y, 2, '#FFFDF7', 1.6);
          sound.play('roll', 180);
          if (Math.random() < 0.1) sound.vibrate('light');
        }
      } else if (step.mode === 'spiral-slice') {
        if (this._state.progress < 55) {
          const gain = dy < 0 ? -dy * 0.28 : 0;
          if (gain > 0) {
            this._state.progress = Math.min(55, this._state.progress + gain);
            this._state.rollAngle = (this._state.rollAngle || 0) + (-dy) * 0.11;
            sound.play('roll', 180);
          }
        } else if (Math.abs(dy) > 4 && this._state.cutsDone < 3) {
          // 划切螺旋卷
          this._state.sliceAccum = (this._state.sliceAccum || 0) + Math.abs(dy);
          if (this._state.sliceAccum >= 52) {
            this._state.sliceAccum = 0;
            this._state.cutsDone += 1;
            this._state.progress = 55 + this._state.cutsDone * 15;
            sound.play('slice', 80);
            sound.vibrate('medium');
            this.spawnParticles(pt.x, pt.y, 10, '#E8A860', 2.5);
          }
        }
      } else if (step.mode === 'shokupan-roll') {
        const gain = dy < 0 ? -dy * 0.34 : 0;
        if (gain > 0) {
          this._state.progress = Math.min(100, this._state.progress + gain);
          this._state.rollAngle = (this._state.rollAngle || 0) + (-dy) * 0.11;
          sound.play('roll', 180);
        }
      } else if (step.mode === 'baguette-roll') {
        this._state.progress = Math.min(100, this._state.progress + Math.abs(dx) * 0.22 + dist * 0.05);
        sound.play('roll', 190);
      } else if (step.mode === 'pineapple-crust') {
        this._state.progress = Math.min(100, this._state.progress + dist * 0.16);
        sound.play('slice', 180);
      } else if (step.mode === 'tiramisu-dip') {
        this._state.progress = Math.min(118, this._state.progress + dist * 0.11);
        if (Math.random() < 0.28) this.spawnParticles(pt.x, pt.y, 2, '#8B5A2B', 1.8);
        sound.play('sprinkle', 200);
      } else {
        // 欧包画圈收圆 / 贝果捏环 / 碱水扭结 / 披萨手推 / 蛋糕糊入模
        this._state.progress = Math.min(100, this._state.progress + dist * 0.13);
        this._state.rollAngle = (this._state.rollAngle || 0) + dist * 0.055;
        if (Math.random() < 0.22) this.spawnParticles(pt.x, pt.y, 2, '#FFFDF7', 1.5);
        sound.play('squish', 220);
      }
      this.syncMeter();
    } else if (step.type === 'topping') {
      if (step.mode === 'egg-wash' || step.mode === 'cinnamon-spread' || step.mode === 'coffee-pipe' || step.mode === 'pizza-top' || step.mode === 'cocoa-dust') {
        this._state.progress = Math.min(122, this._state.progress + dist * 0.11);
        this._state.brushStrokes.push({ x: pt.x, y: pt.y });
        if (this._state.brushStrokes.length > 75) this._state.brushStrokes.shift();
        sound.play('roll', 240);
        this.syncMeter();
      } else if (step.mode === 'dust-score' || step.mode === 'baguette-score') {
        this._state.scoreProgress = Math.min(100, this._state.scoreProgress + Math.abs(dx) * 0.45 + dist * 0.14);
        if (Math.random() < 0.4) this.spawnParticles(pt.x, pt.y, 3, '#FFF8EB', 2.4);
        sound.play('slice', 180);
        this.syncMeter();
      }
    }
  },

  onCanvasTouchEnd() {
    this._state.isTouching = false;
    this._state.pointer = null;
    this._state.lastPoint = null;
  },

  /* ================= 步骤切换与最终烘烤 ================= */

  saveCurrentStepMetrics() {
    const step = this._currentStep;
    const st = this._state;
    if (!step) return;

    if (step.type === 'mix') {
      this._metrics[step.id] = {
        addedCount: st.addedIngredients.length,
        stirProgress: st.stirProgress,
        saltOnYeast: st.saltOnYeast
      };
    } else if (step.type === 'knead') {
      this._metrics[step.id] = { progress: st.progress };
    } else if (step.type === 'whip') {
      this._metrics[step.id] = { progress: st.progress };
    } else if (step.type === 'fold') {
      this._metrics[step.id] = { progress: st.progress, roughRatio: st.roughRatio };
    } else if (step.type === 'ferment') {
      this._metrics[step.id] = { temp: st.temp, progress: st.progress };
    } else if (step.type === 'roll') {
      this._metrics[step.id] = {
        progress: st.progress,
        butterAdded: st.butterAdded,
        roughRatio: st.roughRatio
      };
    } else if (step.type === 'shape') {
      this._metrics[step.id] = {
        progress: st.progress,
        coreAdded: st.coreAdded
      };
    } else if (step.type === 'topping') {
      this._metrics[step.id] = {
        sprayed: st.sprayed,
        saltCount: st.saltPoints.length,
        progress: st.progress,
        dusted: st.dusted,
        boiled: st.boiled,
        scoreProgress: st.scoreProgress
      };
    } else if (step.type === 'bake') {
      this._metrics[step.id] = {
        temp: this.data.ovenTemp,
        time: this.data.ovenTime,
        steamOn: this.data.steamOn
      };
    }
  },

  onNextStep() {
    const step = this._currentStep;
    if (step.type === 'mix' && this._state.addedIngredients.length < step.ingredients.length) {
      wx.showToast({ title: '还有食材没放进面盆哦', icon: 'none' });
      return;
    }

    this.saveCurrentStepMetrics();
    sound.play('tap', 0);
    sound.vibrate('light');

    const nextIdx = this.data.stepIndex + 1;
    if (nextIdx < this._bread.steps.length) {
      this.enterStep(nextIdx);
    }
  },

  onStartBakeOven() {
    if (this.data.isBaking) return;
    this.saveCurrentStepMetrics();

    this._state.isBaking = true;
    this._state.bakeProgress = 0;
    this._state.temp = this.data.ovenTemp;
    this._state.time = this.data.ovenTime;
    this._state.steamOn = this.data.steamOn;

    sound.play('tap', 0);
    sound.vibrate('medium');
    const step = this._currentStep || {};
    this.setData({
      isBaking: true,
      feedbackText: step.isChillSet
        ? '❄️ 冷藏柜嗡嗡运转！马斯卡彭正在慢慢凝固定型...'
        : step.isFry
          ? '🍳 热油滋滋冒出细密小泡！多拿滋正在膨起金黄白腰线...'
          : '🔥 炉灯亮起！美味正在烤箱里慢慢膨胀上色...',
      statusTone: 'normal'
    });

    const totalMs = 3800;
    const start = Date.now();
    this._bakeTimer = setInterval(() => {
      const elapsed = Date.now() - start;
      const p = Math.min(1, elapsed / totalMs);
      this._state.bakeProgress = p;
      if (p >= 1) {
        clearInterval(this._bakeTimer);
        this._bakeTimer = null;
        this.finishBaking();
      }
    }, 50);
  },

  finishBaking() {
    sound.play('ding', 0);
    sound.vibrate('heavy');

    const result = evaluator.evaluateBake(this._bread, this._metrics);
    let badgeEvent = { unlocked: false, isNew: false };
    let failEvent = { isNew: false };

    if (result.success) {
      if (this._bread.isCustom) {
        storage.saveCreation({
          name: this._bread.name,
          visualId: this._bread.id,
          photo: this._bread.photo,
          score: result.score,
          labConfig: this._bread.labConfig
        });
        badgeEvent = { unlocked: true, isNew: true, badge: this._bread.badge };
      } else if (result.perfect || result.score >= 82) {
        const res = storage.unlockBadge(this._bread.id, this._bread.badge, result.score);
        badgeEvent = { unlocked: true, isNew: res.isNew, badge: this._bread.badge };
      }
    } else if (result.failureId) {
      failEvent = storage.recordFailure(result.failureId, this._bread.name);
    }

    storage.addHistory({
      breadId: this._bread.id,
      breadName: this._bread.name,
      success: result.success,
      score: result.score,
      failureTitle: result.failure ? result.failure.title : '',
      headline: result.headline
    });

    const app = getApp();
    app.globalData.lastBakeResult = {
      ...result,
      badgeEvent,
      failEvent
    };

    setTimeout(() => {
      wx.redirectTo({
        url: `/pages/result/result?breadId=${this._bread.isCustom ? 'custom' : this._bread.id}`
      });
    }, 450);
  }
});
