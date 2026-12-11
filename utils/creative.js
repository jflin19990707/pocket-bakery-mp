/**
 * 小美面包坊 · 创意探索模式核心引擎 (Freeform Bakery Lab)
 * 支持 16 种写实原料自由搭配 + 模块化工序与手法自由编排 + 真实烘焙化学与物理判定
 */

const LAB_INGREDIENTS = [
  { id: 'flour', name: '面粉', type: 'flour', role: 'base', color: '#FFFDF7', defaultG: 200, minG: 30, maxG: 400, stepG: 20 },
  { id: 'wholewheat', name: '全麦粉', type: 'flour', role: 'base', color: '#C9A472', defaultG: 80, minG: 20, maxG: 300, stepG: 20 },
  { id: 'creamcheese', name: '奶油奶酪', type: 'fat', role: 'base', color: '#FFF6D8', defaultG: 180, minG: 30, maxG: 350, stepG: 30 },
  { id: 'milk', name: '纯牛奶', type: 'liquid', role: 'liquid', color: '#FFFFFF', defaultG: 120, minG: 20, maxG: 260, stepG: 15 },
  { id: 'water', name: '清水', type: 'liquid', role: 'liquid', color: '#DDF2FD', defaultG: 120, minG: 20, maxG: 260, stepG: 15 },
  { id: 'egg', name: '鸡蛋', type: 'liquid', role: 'liquid', color: '#F9C449', defaultG: 100, minG: 30, maxG: 250, stepG: 25 },
  { id: 'cream', name: '淡奶油', type: 'liquid', role: 'liquid', color: '#FFFBF0', defaultG: 100, minG: 20, maxG: 240, stepG: 20 },
  { id: 'butter', name: '发酵黄油', type: 'fat', role: 'fat', color: '#FCE288', defaultG: 40, minG: 10, maxG: 160, stepG: 10 },
  { id: 'oil', name: '植物油', type: 'fat', role: 'fat', color: '#F3D06B', defaultG: 35, minG: 10, maxG: 100, stepG: 5 },
  { id: 'sugar', name: '细砂糖', type: 'sugar', role: 'flavor', color: '#FFFFFF', defaultG: 35, minG: 5, maxG: 140, stepG: 5 },
  { id: 'salt', name: '细海盐', type: 'salt', role: 'flavor', color: '#F3F6FA', defaultG: 3, minG: 1, maxG: 12, stepG: 1 },
  { id: 'yeast', name: '干酵母', type: 'yeast', role: 'leaven', color: '#B48854', defaultG: 3, minG: 1, maxG: 8, stepG: 1 },
  { id: 'matcha', name: '宇治抹茶', type: 'flavor', role: 'flavor', color: '#789A4B', defaultG: 10, minG: 4, maxG: 30, stepG: 2 },
  { id: 'cocoa', name: '可可粉', type: 'flavor', role: 'flavor', color: '#643822', defaultG: 20, minG: 5, maxG: 60, stepG: 5 },
  { id: 'chocolate', name: '黑巧克力', type: 'flavor', role: 'flavor', color: '#422011', defaultG: 80, minG: 20, maxG: 180, stepG: 20 },
  { id: 'coffee', name: '浓缩咖啡', type: 'liquid', role: 'flavor', color: '#6E3E1F', defaultG: 30, minG: 10, maxG: 100, stepG: 10 }
];

const LAB_STEP_TEMPLATES = [
  {
    key: 'mix',
    type: 'mix',
    shortTitle: '投料拌匀',
    emoji: '🥣',
    locked: true,
    defaultEnabled: true,
    modes: [{ id: 'standard', label: '陶盆拌匀' }]
  },
  {
    key: 'knead',
    type: 'knead',
    shortTitle: '揉面起筋',
    emoji: '💪',
    defaultEnabled: true,
    modes: [
      { id: 'windowpane', label: '揉手套膜' },
      { id: 'smooth', label: '光滑粗膜' },
      { id: 'stretch-fold', label: '欧包折叠' }
    ]
  },
  {
    key: 'whip',
    type: 'whip',
    shortTitle: '高速打发',
    emoji: '🧁',
    defaultEnabled: false,
    modes: [
      { id: 'stiff-peak', label: '蛋白小尖角' },
      { id: 'soft-peak', label: '丝滑大弯钩' },
      { id: 'egg-sugar-ribbon', label: '全蛋缎带' }
    ]
  },
  {
    key: 'fold',
    type: 'fold',
    shortTitle: 'J字翻拌',
    emoji: '🥄',
    defaultEnabled: false,
    modes: [{ id: 'j-fold', label: '轻柔防消泡' }]
  },
  {
    key: 'ferment',
    type: 'ferment',
    shortTitle: '发酵膨胀',
    emoji: '🌡',
    defaultEnabled: true,
    modes: [
      { id: 'standard', label: '28°C 常规发酵' },
      { id: 'croissant-proof', label: '25°C 低温慢醒' }
    ]
  },
  {
    key: 'roll',
    type: 'roll',
    shortTitle: '擀面开酥',
    emoji: '🪵',
    defaultEnabled: false,
    modes: [
      { id: 'teardrop', label: '擀水滴片' },
      { id: 'rectangle', label: '擀大长方片' },
      { id: 'laminate', label: '三折开酥' }
    ]
  },
  {
    key: 'shape',
    type: 'shape',
    shortTitle: '创意整形',
    emoji: '🎀',
    defaultEnabled: true,
    modes: [
      { id: 'boule-round', label: '收圆欧包' },
      { id: 'shio-roll', label: '海盐卷' },
      { id: 'croissant-roll', label: '牛角卷' },
      { id: 'bagel-ring', label: '贝果圈' },
      { id: 'pretzel-twist', label: '碱水扭结' },
      { id: 'spiral-slice', label: '螺旋切卷' },
      { id: 'pizza-stretch', label: '手推披萨' },
      { id: 'batter-pour', label: '面糊入模' }
    ]
  },
  {
    key: 'topping',
    type: 'topping',
    shortTitle: '表面装饰',
    emoji: '✨',
    defaultEnabled: true,
    modes: [
      { id: 'water-salt', label: '喷水撒海盐' },
      { id: 'egg-wash', label: '薄刷蛋液' },
      { id: 'dust-score', label: '筛粉割包' },
      { id: 'bagel-boil', label: '90°C糖水烫煮' },
      { id: 'lye-bath', label: '4%冰碱水浴' },
      { id: 'coffee-pipe', label: '挤咖啡脆皮' },
      { id: 'cinnamon-spread', label: '抹焦糖肉桂' },
      { id: 'cocoa-dust', label: '过筛可可粉' },
      { id: 'pizza-top', label: '番茄芝士铺料' }
    ]
  },
  {
    key: 'bake',
    type: 'bake',
    shortTitle: '熟制定型',
    emoji: '🔥',
    locked: true,
    defaultEnabled: true,
    modes: [
      { id: 'oven', label: '🔥 复古烤箱' },
      { id: 'steam', label: '💨 蒸汽石板烤' },
      { id: 'waterbath', label: '♨️ 水浴慢烤' },
      { id: 'fry', label: '🍳 恒温油炸' },
      { id: 'chill', label: '❄️ 冷藏定型' }
    ]
  }
];

const LAB_PRESETS = [
  {
    id: 'preset_matcha_basque',
    name: '宇治抹茶流心巴斯克',
    emoji: '🍵',
    ingredients: [
      { id: 'creamcheese', grams: 240 },
      { id: 'cream', grams: 120 },
      { id: 'egg', grams: 100 },
      { id: 'sugar', grams: 55 },
      { id: 'matcha', grams: 12 },
      { id: 'flour', grams: 20 }
    ],
    steps: [
      { key: 'mix', mode: 'standard' },
      { key: 'whip', mode: 'egg-sugar-ribbon' },
      { key: 'shape', mode: 'batter-pour' },
      { key: 'bake', mode: 'oven' }
    ]
  },
  {
    id: 'preset_choco_pretzel',
    name: '浓巧双倍碱水贝果',
    emoji: '🥨',
    ingredients: [
      { id: 'flour', grams: 220 },
      { id: 'cocoa', grams: 20 },
      { id: 'chocolate', grams: 60 },
      { id: 'water', grams: 130 },
      { id: 'sugar', grams: 15 },
      { id: 'salt', grams: 4 },
      { id: 'yeast', grams: 3 }
    ],
    steps: [
      { key: 'mix', mode: 'standard' },
      { key: 'knead', mode: 'smooth' },
      { key: 'ferment', mode: 'standard' },
      { key: 'shape', mode: 'bagel-ring' },
      { key: 'topping', mode: 'lye-bath' },
      { key: 'bake', mode: 'oven' }
    ]
  },
  {
    id: 'preset_coffee_cloud',
    name: '拿铁咖啡云朵戚风',
    emoji: '☕',
    ingredients: [
      { id: 'flour', grams: 70 },
      { id: 'egg', grams: 150 },
      { id: 'milk', grams: 40 },
      { id: 'coffee', grams: 30 },
      { id: 'oil', grams: 35 },
      { id: 'sugar', grams: 50 }
    ],
    steps: [
      { key: 'mix', mode: 'standard' },
      { key: 'whip', mode: 'stiff-peak' },
      { key: 'fold', mode: 'j-fold' },
      { key: 'shape', mode: 'batter-pour' },
      { key: 'bake', mode: 'waterbath' }
    ]
  }
];

function getIngredientMeta(id) {
  return LAB_INGREDIENTS.find((i) => i.id === id) || LAB_INGREDIENTS[0];
}

function getStepTemplate(key) {
  return LAB_STEP_TEMPLATES.find((s) => s.key === key);
}

/**
 * 实时科学配方分析：计算含水量、总重、风味倾向与实时烘焙化学提醒
 */
function analyzeLabFormula(selectedIngredients, enabledSteps) {
  const map = {};
  let totalG = 0;
  let flourG = 0;
  let liquidG = 0;
  let fatG = 0;
  let sugarG = 0;
  let cheeseG = 0;
  let eggG = 0;
  let hasYeast = false;

  (selectedIngredients || []).forEach((item) => {
    const meta = getIngredientMeta(item.id);
    const g = Number(item.grams || meta.defaultG);
    map[item.id] = g;
    totalG += g;
    if (meta.type === 'flour') flourG += g;
    if (meta.type === 'liquid') liquidG += g;
    if (meta.type === 'fat') fatG += g;
    if (meta.type === 'sugar') sugarG += g;
    if (item.id === 'creamcheese') cheeseG += g;
    if (item.id === 'egg') eggG += g;
    if (item.id === 'yeast' && g > 0) hasYeast = true;
  });

  const stepKeys = (enabledSteps || []).map((s) => s.key);
  const bakeStep = (enabledSteps || []).find((s) => s.key === 'bake') || { mode: 'oven' };
  const hasFerment = stepKeys.includes('ferment');
  const hasWhip = stepKeys.includes('whip');
  const hasKnead = stepKeys.includes('knead');

  const isCakeLike = cheeseG >= 80 || hasWhip || bakeStep.mode === 'chill' || bakeStep.mode === 'waterbath' || (flourG <= 100 && eggG >= 80);
  const hydration = (isCakeLike || flourG < 60)
    ? (totalG > 0 ? Math.round((liquidG / totalG) * 100) : 0)
    : (flourG > 0 ? Math.round((liquidG / flourG) * 100) : 0);

  const hints = [];
  if (selectedIngredients.length < 2) {
    hints.push('至少选 2 种原料才能开火研发哦');
  } else if (flourG === 0 && cheeseG === 0) {
    hints.push('⚠️ 没选面粉也没选奶油奶酪，可能烤成热甜品糊哦');
  } else if (liquidG === 0 && cheeseG === 0 && fatG < 50) {
    hints.push('⚠️ 全是干料没液体，会揉成干粉沙丘哦');
  }
  if (hasYeast && !hasFerment && bakeStep.mode !== 'chill') {
    hints.push('💡 加了酵母，加上「🌡 发酵膨胀」会让成品蓬松 2 倍');
  }
  if (!hasYeast && hasFerment) {
    hints.push('⚠️ 勾选了发酵但没选干酵母，面团不会自己长大哦');
  }
  if (hasWhip && !eggG && !(map.cream > 0)) {
    hints.push('💡 选了打发工序，建议加「鸡蛋」或「淡奶油」才能打起泡');
  }
  if (hints.length === 0) {
    hints.push(isCakeLike
      ? '✨ 黄金甜点配比！准备进入工作台亲手实测'
      : `✨ 面团含水量约 ${hydration}%，配方结构扎实合理！`);
  }

  return {
    totalG,
    flourG,
    liquidG,
    fatG,
    sugarG,
    cheeseG,
    eggG,
    hasYeast,
    hasFerment,
    hasWhip,
    hasKnead,
    hydration,
    isCakeLike,
    bakeMode: bakeStep.mode,
    hints
  };
}

/**
 * 根据原料与工艺自动生成创意新品名与参考视觉图标
 */
function inferCreativeIdentity(selectedIngredients, enabledSteps, customName) {
  const ids = new Set((selectedIngredients || []).map((i) => i.id));
  const analysis = analyzeLabFormula(selectedIngredients, enabledSteps);
  const shapeStep = (enabledSteps || []).find((s) => s.key === 'shape');
  const toppingStep = (enabledSteps || []).find((s) => s.key === 'topping');
  const bakeStep = (enabledSteps || []).find((s) => s.key === 'bake') || { mode: 'oven' };

  // 风味前缀
  const flavors = [];
  if (ids.has('matcha')) flavors.push('抹茶');
  if (ids.has('chocolate') || ids.has('cocoa')) flavors.push('浓巧');
  if (ids.has('coffee')) flavors.push('咖啡');
  if (ids.has('creamcheese')) flavors.push('乳酪');
  if (ids.has('wholewheat') && flavors.length < 2) flavors.push('全麦');
  if (ids.has('butter') && flavors.length === 0) flavors.push('黄油');
  const flavorPrefix = flavors.slice(0, 2).join('') || '秘制';

  // 根据造型/工艺推断最贴合的视觉成品形态
  let visualId = 'country-boule';
  let noun = '手作面包';
  let photo = '/assets/images/breads/country-boule.jpg';

  if (bakeStep.mode === 'chill') {
    visualId = 'tiramisu';
    noun = '冷萃慕斯蛋糕';
    photo = '/assets/images/breads/tiramisu.jpg';
  } else if (bakeStep.mode === 'fry') {
    visualId = 'pistachio-donut';
    noun = '多拿滋甜甜圈';
    photo = '/assets/images/breads/pistachio-donut.jpg';
  } else if (analysis.isCakeLike) {
    if (ids.has('creamcheese') && bakeStep.mode === 'waterbath') {
      visualId = 'japanese-cheesecake';
      noun = '云朵轻乳酪';
      photo = '/assets/images/breads/japanese-cheesecake.jpg';
    } else if (ids.has('creamcheese')) {
      visualId = 'basque-cheesecake';
      noun = '烧芝士巴斯克';
      photo = '/assets/images/breads/basque-cheesecake.jpg';
    } else if (ids.has('chocolate') || ids.has('cocoa')) {
      visualId = 'fudge-brownie';
      noun = '脆皮布朗尼';
      photo = '/assets/images/breads/fudge-brownie.jpg';
    } else if (bakeStep.mode === 'waterbath') {
      visualId = 'cotton-cake';
      noun = '水浴棉花蛋糕';
      photo = '/assets/images/breads/cotton-cake.jpg';
    } else {
      visualId = 'chiffon-cake';
      noun = '云朵戚风蛋糕';
      photo = '/assets/images/breads/chiffon-cake.jpg';
    }
  } else if (shapeStep) {
    const sm = shapeStep.mode;
    if (sm === 'shio-roll') {
      visualId = ids.has('matcha') ? 'matcha-shio-pan' : 'shio-pan';
      noun = '海盐卷';
      photo = ids.has('matcha') ? '/assets/images/breads/matcha-shio-pan.jpg' : '/assets/images/breads/shio-pan.jpg';
    } else if (sm === 'croissant-roll') {
      visualId = 'croissant';
      noun = '酥皮可颂';
      photo = '/assets/images/breads/croissant.jpg';
    } else if (sm === 'bagel-ring') {
      visualId = ids.has('wholewheat') ? 'wholewheat-cheese-bagel' : 'bagel';
      noun = '手工贝果';
      photo = ids.has('wholewheat') ? '/assets/images/breads/wholewheat-cheese-bagel.jpg' : '/assets/images/breads/bagel.jpg';
    } else if (sm === 'pretzel-twist' || (toppingStep && toppingStep.mode === 'lye-bath')) {
      visualId = 'german-pretzel';
      noun = '碱水结';
      photo = '/assets/images/breads/german-pretzel.jpg';
    } else if (sm === 'spiral-slice') {
      visualId = 'cinnamon-roll';
      noun = '螺旋甜卷';
      photo = '/assets/images/breads/cinnamon-roll.jpg';
    } else if (sm === 'pizza-stretch') {
      visualId = 'neapolitan-pizza';
      noun = '窑烤披萨';
      photo = '/assets/images/breads/neapolitan-pizza.jpg';
    } else if (ids.has('matcha')) {
      visualId = 'matcha-taro-euro';
      noun = '软欧包';
      photo = '/assets/images/breads/matcha-taro-euro.jpg';
    } else if (ids.has('coffee')) {
      visualId = 'rotiboy-coffee';
      noun = '咖啡酥皮包';
      photo = '/assets/images/breads/rotiboy-coffee.jpg';
    }
  }

  const cleanName = (customName || '').trim();
  const finalName = cleanName || `特调${flavorPrefix}${noun}`;
  return { finalName, visualId, photo, analysis };
}

/**
 * 将用户的创意配方编译为标准可玩的 bread 配置对象（直接复用于工坊/结算/指南全流程！）
 */
function buildCustomRecipe({ customName, ingredients, steps }) {
  const safeIngs = (ingredients && ingredients.length)
    ? ingredients
    : LAB_PRESETS[0].ingredients;
  const safeSteps = (steps && steps.length)
    ? steps
    : LAB_PRESETS[0].steps;

  const { finalName, visualId, photo, analysis } = inferCreativeIdentity(safeIngs, safeSteps, customName);

  const builtSteps = safeSteps.map((s) => {
    const mode = s.mode || 'standard';
    if (s.key === 'mix') {
      return {
        id: 'mix',
        type: 'mix',
        title: '自选投料 · 拌匀基底',
        shortTitle: '投料',
        instruction: '把两侧你挑选的真实原料拖进中央大陶盆，再画圈拌匀。',
        proTip: '盐与酵母尽量错开倒入，干湿材料拌至无明显颗粒即可。',
        ingredients: safeIngs.map((it) => {
          const meta = getIngredientMeta(it.id);
          return {
            id: meta.id,
            name: meta.name,
            amount: `${it.grams}g`,
            type: meta.type,
            color: meta.color
          };
        })
      };
    }
    if (s.key === 'knead') {
      return {
        id: 'knead',
        type: 'knead',
        mode,
        title: mode === 'stretch-fold' ? '四向折叠 · 建立筋度' : mode === 'smooth' ? '轻柔揉面 · 光滑粗膜' : '大力揉搓 · 揉出手套膜',
        shortTitle: '揉面',
        instruction: '手指在案板上反复推揉或折叠面团，进入绿色黄金区间即可收手。',
        proTip: '揉太少支撑力不够，揉过头会升温断筋出油哦！',
        idealMin: mode === 'smooth' ? 62 : 76,
        idealMax: mode === 'smooth' ? 88 : 96,
        overLimit: 108
      };
    }
    if (s.key === 'whip') {
      return {
        id: 'whip',
        type: 'whip',
        mode,
        title: mode === 'soft-peak' ? '打发湿性大弯钩' : mode === 'egg-sugar-ribbon' ? '全蛋砂糖乳化打发' : '打发挺立小尖角',
        shortTitle: '打发',
        instruction: '快速画圈打发至绿色区间，注意不要打过头成渣！',
        proTip: '水浴蛋糕适合湿性大弯钩，戚风需要挺立短小尖角。',
        idealMin: mode === 'soft-peak' ? 68 : 78,
        idealMax: mode === 'soft-peak' ? 88 : 96,
        overLimit: 108
      };
    }
    if (s.key === 'fold') {
      return {
        id: 'fold',
        type: 'fold',
        title: 'J 字轻柔翻拌 · 锁住气泡',
        shortTitle: '翻拌',
        instruction: '放慢节奏画 J 字从盆底兜起翻拌，太快太猛会消泡！',
        proTip: '像抄底一样温柔翻拌，保留蓬松气泡是松软秘诀。',
        idealMin: 76,
        idealMax: 100
      };
    }
    if (s.key === 'ferment') {
      const isCool = mode === 'croissant-proof';
      return {
        id: 'ferment',
        type: 'ferment',
        mode,
        title: isCool ? '低温慢醒 · 留住黄油' : '温暖醒发 · 膨胀 2 倍大',
        shortTitle: '发酵',
        instruction: '调好发酵箱温度，长按发酵至绿色区间并戳洞测试。',
        proTip: isCool ? '含大量黄油的面团醒发温度别超过 28°C，防止漏油。' : '26–29°C 是酵母最活跃的黄金温度！',
        minTemp: 18,
        maxTemp: 38,
        defaultTemp: isCool ? 25 : 28,
        idealTempMin: isCool ? 23 : 26,
        idealTempMax: isCool ? 27 : 30,
        meltTemp: isCool ? 29 : null,
        idealProgressMin: 76,
        idealProgressMax: 98
      };
    }
    if (s.key === 'roll') {
      const isLam = mode === 'laminate';
      return {
        id: 'roll',
        type: 'roll',
        mode,
        needsButterSlab: isLam,
        title: isLam ? '裹入黄油 · 轻柔三折开酥' : mode === 'rectangle' ? '擀开均匀大面片' : '擀成水滴长面片',
        shortTitle: isLam ? '开酥' : '擀面',
        instruction: isLam ? '先把右下角片状黄油拖到面团上，再轻柔匀速上下擀开。' : '上下拖拽擀面杖，将面团均匀擀展至绿色区间。',
        proTip: isLam ? '开酥切忌太急太猛，压破黄油层会混酥漏油！' : '厚薄均匀，后续造型才更漂亮。',
        idealMin: 74,
        idealMax: 98,
        overLimit: 112
      };
    }
    if (s.key === 'shape') {
      const needsCore = mode === 'shio-roll' || mode === 'batter-pour';
      const coreName = mode === 'batter-pour' ? '揉皱烘焙油纸' : '冰有盐黄油棒 (8g)';
      return {
        id: 'shape',
        type: 'shape',
        mode,
        needsCore,
        coreName,
        title: mode === 'batter-pour' ? '垫纸入模 · 震出气泡' : '创意手作整形',
        shortTitle: '整形',
        instruction: needsCore ? `先把右下角「${coreName}」拖上案板，再按提示完成整形。` : '按画面动态指引完成造型收口。',
        proTip: '收口捏紧、入模震泡，出炉形态才立体饱满。'
      };
    }
    if (s.key === 'topping') {
      return {
        id: 'topping',
        type: 'topping',
        mode,
        title: mode === 'bagel-boil' ? '90°C 糖水烫煮 · 撒芝麻' : mode === 'lye-bath' ? '4% 冰碱水浴 · 撒岩盐' : '表面风味点缀',
        shortTitle: '装饰',
        instruction: '按画面引导完成表面点缀或烫煮/割包处理。',
        proTip: '恰到好处的表皮处理能让颜值和香气翻倍！',
        idealMin: 68,
        idealMax: 98,
        overLimit: 112,
        idealMinCount: 4,
        idealMaxCount: 9,
        tooManyCount: 13
      };
    }
    // bake 熟制/定型
    if (mode === 'chill') {
      return {
        id: 'bake',
        type: 'bake',
        isChillSet: true,
        title: '4°C 冷藏凝固定型',
        shortTitle: '冷藏',
        instruction: '拧动右侧温度与时间旋钮，冷藏定型至绵密丝滑！',
        proTip: '冷藏 2–6°C 静置至少 4 小时，切面才稳固不塌。',
        minTemp: 1,
        maxTemp: 14,
        defaultTemp: 4,
        idealTempMin: 2,
        idealTempMax: 6,
        minTime: 1,
        maxTime: 12,
        defaultTime: 5,
        idealTimeMin: 4,
        idealTimeMax: 10
      };
    }
    if (mode === 'fry') {
      return {
        id: 'bake',
        type: 'bake',
        isFry: true,
        title: '168°C 恒温金黄油炸',
        shortTitle: '油炸',
        instruction: '拧动右侧油温与时间旋钮，炸出轻盈金黄外壳！',
        proTip: '油温 162–175°C、炸 3–5 分钟最蓬松不吸油。',
        minTemp: 130,
        maxTemp: 210,
        defaultTemp: 168,
        idealTempMin: 160,
        idealTempMax: 176,
        minTime: 1,
        maxTime: 10,
        defaultTime: 4,
        idealTimeMin: 3,
        idealTimeMax: 5
      };
    }
    if (mode === 'waterbath') {
      return {
        id: 'bake',
        type: 'bake',
        needsWaterBath: true,
        title: '低温水浴慢烤',
        shortTitle: '水浴烤',
        instruction: '拧动右侧旋钮设定低温并点亮「♨️ 水浴」开关！',
        proTip: '145–160°C 水浴慢烤 45–60 分钟，细腻嫩滑不开裂。',
        minTemp: 120,
        maxTemp: 210,
        defaultTemp: 150,
        idealTempMin: 140,
        idealTempMax: 165,
        minTime: 20,
        maxTime: 80,
        defaultTime: 50,
        idealTimeMin: 42,
        idealTimeMax: 65
      };
    }
    if (mode === 'steam') {
      return {
        id: 'bake',
        type: 'bake',
        needsSteam: true,
        title: '高温石板蒸汽烘烤',
        shortTitle: '蒸汽烤',
        instruction: '拧动右侧旋钮设定高温并点亮「💨 蒸汽」开关！',
        proTip: '215–235°C 配合蒸汽烤 20–30 分钟，轻松爆出脆壳！',
        minTemp: 160,
        maxTemp: 255,
        defaultTemp: 225,
        idealTempMin: 210,
        idealTempMax: 240,
        minTime: 10,
        maxTime: 45,
        defaultTime: 24,
        idealTimeMin: 18,
        idealTimeMax: 32
      };
    }
    // 默认复古电烤箱（根据是否蛋糕类智能给出合理区间）
    const isCheeseHot = analysis.cheeseG >= 100 && !analysis.hasWhip;
    const isSoftCake = analysis.isCakeLike && !isCheeseHot;
    return {
      id: 'bake',
      type: 'bake',
      title: isCheeseHot ? '225°C 高温焦糖炙烤' : isSoftCake ? '170°C 柔火松软烘烤' : '195°C 黄金上色烘烤',
      shortTitle: '烘烤',
      instruction: '拧动烤箱右侧温度与时间旋钮，开启你的创意首炉！',
      proTip: isCheeseHot
        ? '重乳酪巴斯克风味适合 215–235°C 高温快烤 22–30 分钟。'
        : isSoftCake
          ? '蛋糕类适合 160–180°C 中低温烘烤 28–45 分钟。'
          : '经典创意面包适合 185–210°C 烘烤 14–24 分钟。',
      minTemp: 130,
      maxTemp: 250,
      defaultTemp: isCheeseHot ? 225 : isSoftCake ? 170 : 195,
      idealTempMin: isCheeseHot ? 210 : isSoftCake ? 155 : 180,
      idealTempMax: isCheeseHot ? 240 : isSoftCake ? 185 : 215,
      minTime: 8,
      maxTime: 55,
      defaultTime: isCheeseHot ? 25 : isSoftCake ? 35 : 18,
      idealTimeMin: isCheeseHot ? 20 : isSoftCake ? 25 : 13,
      idealTimeMax: isCheeseHot ? 32 : isSoftCake ? 45 : 26
    };
  });

  const recipeId = `custom_${Date.now()}`;
  return {
    id: visualId, // 供 renderer.drawBreadIcon 渲染最匹配的成品视觉
    customId: recipeId,
    isCustom: true,
    itemType: analysis.isCakeLike ? 'cake' : 'bread',
    category: 'creative',
    photo,
    source: `小美面包坊 · 创意探索实验室原创研发（自选 ${safeIngs.length} 种原料 · ${builtSteps.length} 道工序）`,
    name: finalName,
    enName: 'Chef Lab Original',
    tagline: `实验室自研 · ${analysis.isCakeLike ? '创意甜点' : `含水 ${analysis.hydration}% 手作`}`,
    difficulty: 2,
    difficultyText: '创意研发',
    estTime: '自由探索',
    yieldText: `约 ${analysis.totalG}g 创意成品`,
    accentColor: '#D97B34',
    softBg: '#FFF3E0',
    labConfig: { ingredients: safeIngs, steps: safeSteps, analysis },
    badge: {
      id: `badge_${recipeId}`,
      name: `${finalName}研发勋章`,
      subtitle: '小美实验室 · 创意主厨原创',
      ribbonColor: '#D97B34',
      rimColor: '#F6C85F'
    },
    intro: `由你亲手挑选 ${safeIngs.map((i) => getIngredientMeta(i.id).name).slice(0, 4).join('、')} 等 ${safeIngs.length} 种原料并自主编排工艺的原创烘焙作品！`,
    steps: builtSteps,
    guide: {
      prepTime: '约 25 分钟',
      proofTime: analysis.hasFerment ? '约 60 分钟' : '无需发酵',
      bakeSpec: `${builtSteps[builtSteps.length - 1].defaultTemp}°C · ${builtSteps[builtSteps.length - 1].defaultTime}${builtSteps[builtSteps.length - 1].isChillSet ? '小时' : '分钟'}`,
      ingredients: safeIngs.map((it) => {
        const meta = getIngredientMeta(it.id);
        return { name: meta.name, grams: it.grams, note: '创意实验室自选配比' };
      }),
      instructions: builtSteps.map((st, idx) => ({
        title: `${idx + 1}. ${st.title}`,
        detail: `${st.instruction} ${st.proTip}`
      })),
      tips: [
        '这是你在小美面包坊「创意探索实验室」独立研发的专属配方！',
        ...analysis.hints
      ]
    }
  };
}

/**
 * 结合真实烘焙化学规则对创意研发作品做二次诊断（例如：加酵母不发酵 / 零粉类 / 零液体）
 */
function applyCreativeChemistry(bread, baseResult) {
  if (!bread || !bread.isCustom || !bread.labConfig) return baseResult;
  const a = bread.labConfig.analysis;
  const extraNotes = [];

  if (a.flourG === 0 && a.cheeseG === 0) {
    return {
      ...baseResult,
      success: false,
      perfect: false,
      score: Math.min(baseResult.score, 42),
      stars: 1,
      failureId: 'under_mixed',
      failure: {
        id: 'lab_no_base',
        title: '热腾腾甜品奶昔',
        emoji: '🥣',
        artType: 'soggy',
        summary: '你完全没有加入面粉或奶油奶酪作为骨架支撑，烤完直接变成了一碗香甜的热饮！',
        tip: '下次在实验室记得加入「面粉 / 全麦粉」或「奶油奶酪」作为结构基底哦。'
      },
      headline: '研发翻车：热腾腾甜品奶昔 🥣',
      subline: '虽然闻起来香甜，但缺少骨架基底没法成型！'
    };
  }

  if (a.liquidG === 0 && a.cheeseG === 0 && a.fatG < 50) {
    return {
      ...baseResult,
      success: false,
      perfect: false,
      score: Math.min(baseResult.score, 40),
      stars: 1,
      failureId: 'under_mixed',
      failure: {
        id: 'lab_too_dry',
        title: '撒哈拉干粉沙丘',
        emoji: '🏜️',
        artType: 'brick',
        summary: '配方里几乎全是干粉、没有牛奶/清水/鸡蛋来水合，烤出来成了一盘干面粉饼！',
        tip: '面粉通常需要搭配 55%–75% 的牛奶、清水或鸡蛋液才能揉成柔润面团。'
      },
      headline: '研发翻车：撒哈拉干粉沙丘 🏜️',
      subline: '干粉没水无法形成面筋，下次多加点液体试试！'
    };
  }

  if (a.hasYeast && !a.hasFerment && a.bakeMode !== 'chill') {
    return {
      ...baseResult,
      success: false,
      perfect: false,
      score: Math.min(baseResult.score, 52),
      stars: 1,
      failureId: 'under_proofed',
      failure: {
        id: 'lab_no_ferment',
        title: '沉睡酵母实心饼',
        emoji: '🧱',
        artType: 'flat',
        summary: '配方里放了干酵母，但你编排工序时跳过了「发酵膨胀」，酵母还没来得及吐气就被送进烤箱啦！',
        tip: '凡是加了酵母的面包，记得勾上「🌡 发酵膨胀」让它长大 2 倍再烘烤。'
      },
      headline: '研发翻车：沉睡酵母实心饼 🧱',
      subline: '酵母表示：我才刚起床你就把我烤了！'
    };
  }

  if (!a.hasYeast && a.hasFerment) {
    extraNotes.push('小发现：选了发酵工序但未放酵母，靠静置松弛也能让口感紧实有嚼劲！');
  }

  if (baseResult.success) {
    return {
      ...baseResult,
      headline: `🧪 创意新品研发成功！${bread.name}`,
      subline: extraNotes[0] || `你的独创配方经受住了真实烘焙物理考验，斩获 ${baseResult.score} 分！`
    };
  }
  return baseResult;
}

function createRandomLabConfig() {
  const isCake = Math.random() < 0.42;
  if (isCake) {
    const ings = [
      { id: 'flour', grams: 60 },
      { id: 'egg', grams: 125 },
      { id: 'sugar', grams: 50 },
      { id: Math.random() < 0.5 ? 'creamcheese' : 'milk', grams: Math.random() < 0.5 ? 180 : 60 },
      { id: Math.random() < 0.5 ? 'cream' : 'oil', grams: Math.random() < 0.5 ? 100 : 35 }
    ];
    const extras = ['matcha', 'cocoa', 'chocolate', 'coffee'];
    const pick = extras[Math.floor(Math.random() * extras.length)];
    const meta = getIngredientMeta(pick);
    ings.push({ id: pick, grams: meta.defaultG });
    return {
      customName: '',
      ingredients: ings,
      steps: [
        { key: 'mix', mode: 'standard' },
        { key: 'whip', mode: Math.random() < 0.5 ? 'stiff-peak' : 'soft-peak' },
        { key: 'fold', mode: 'j-fold' },
        { key: 'shape', mode: 'batter-pour' },
        { key: 'bake', mode: Math.random() < 0.5 ? 'waterbath' : 'oven' }
      ]
    };
  }

  const ings = [
    { id: 'flour', grams: 220 },
    { id: Math.random() < 0.5 ? 'milk' : 'water', grams: 145 },
    { id: 'sugar', grams: 25 },
    { id: 'salt', grams: 3 },
    { id: 'yeast', grams: 3 },
    { id: 'butter', grams: 30 }
  ];
  const extras = ['matcha', 'cocoa', 'wholewheat', 'coffee', 'creamcheese'];
  const pick = extras[Math.floor(Math.random() * extras.length)];
  const meta = getIngredientMeta(pick);
  ings.push({ id: pick, grams: meta.defaultG });

  const shapes = ['shio-roll', 'bagel-ring', 'boule-round', 'pretzel-twist', 'spiral-slice'];
  const toppings = ['water-salt', 'egg-wash', 'dust-score', 'bagel-boil', 'coffee-pipe'];
  return {
    customName: '',
    ingredients: ings,
    steps: [
      { key: 'mix', mode: 'standard' },
      { key: 'knead', mode: 'windowpane' },
      { key: 'ferment', mode: 'standard' },
      { key: 'shape', mode: shapes[Math.floor(Math.random() * shapes.length)] },
      { key: 'topping', mode: toppings[Math.floor(Math.random() * toppings.length)] },
      { key: 'bake', mode: Math.random() < 0.35 ? 'steam' : 'oven' }
    ]
  };
}

module.exports = {
  LAB_INGREDIENTS,
  LAB_STEP_TEMPLATES,
  LAB_PRESETS,
  getIngredientMeta,
  getStepTemplate,
  analyzeLabFormula,
  inferCreativeIdentity,
  buildCustomRecipe,
  applyCreativeChemistry,
  createRandomLabConfig
};
