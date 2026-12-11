/* Auto-generated from Mini Program shared core via scripts/build_web.js */
(function (global) {
  const __defs = {
  "data/failures.js": function(require, module, exports) {
/**
 * 烘焙翻车图鉴与原因映射
 * 每一种失败都有专属的可爱插画状态、幽默诊断和真实烘焙排错建议
 */
const FAILURES = {
  burnt: {
    id: 'burnt',
    title: '炭烤黑煤球',
    tag: '烤过头啦',
    emoji: '🔥',
    color: '#3B2C28',
    bgColor: '#F3EAE6',
    artType: 'burnt',
    summary: '烤箱温度太高或烘烤时间太久，面包在炉子里直接进化成了暗黑炭块！',
    tip: '家用烤箱普遍存在温差，建议提前用烤箱温度计校准；后半程上色满意后要及时加盖锡纸哦。'
  },
  undercooked: {
    id: 'undercooked',
    title: '苍白夹生团',
    tag: '还没烤熟',
    emoji: '🥶',
    color: '#B59B78',
    bgColor: '#FAF4E8',
    artType: 'undercooked',
    summary: '火候不够或提前出炉了，表皮苍白无色，切开里面还是黏糊糊的生面团。',
    tip: '烤箱一定要充分预热至少 15 分钟！判断是否熟透可以看表皮金黄上色，轻敲底部发出空心“咚咚”声。'
  },
  burnt_outside_raw_inside: {
    id: 'burnt_outside_raw_inside',
    title: '外焦里生包',
    tag: '猛火翻车',
    emoji: '🌋',
    color: '#6A3828',
    bgColor: '#F8ECE6',
    artType: 'burnt',
    summary: '炉温飙得太高又急着出炉，外皮瞬间焦黑，中心却还冰凉夹生。',
    tip: '别想靠提高温度缩短烘烤时间！稳稳按照配方温度烘焙，热量才能温和地穿透面包中心。'
  },
  under_kneaded: {
    id: 'under_kneaded',
    title: '实心小砖头',
    tag: '揉面不足',
    emoji: '🧱',
    color: '#9C6B43',
    bgColor: '#F7EFE4',
    artType: 'brick',
    summary: '面筋网络还没建立好就停手了，撑不起酵母产生的气体，烤出来沉甸甸硬邦邦！',
    tip: '软面包一定要揉到能拉出均匀透光的“手套膜”，破口边缘光滑无锯齿，烤出来才会松软拉丝。'
  },
  over_kneaded: {
    id: 'over_kneaded',
    title: '断筋干裂包',
    tag: '揉过头了',
    emoji: '💥',
    color: '#A15C3A',
    bgColor: '#F9EEE7',
    artType: 'cracked',
    summary: '揉得太久让面团升温断筋啦！面团失去弹性变得黏糊出油，表面粗糙开裂。',
    tip: '揉面时要控制面温不超过 26°C，看到光滑薄膜后就见好就收，千万别贪揉！'
  },
  under_proofed: {
    id: 'under_proofed',
    title: '紧实矮冬瓜',
    tag: '发酵不足',
    emoji: '🪨',
    color: '#8C6239',
    bgColor: '#F6EFE6',
    artType: 'dense',
    summary: '酵母宝宝还没睡醒就被推进烤箱，体积没涨大，切开组织密密实实嚼不动。',
    tip: '看状态比死记时间更重要！用沾粉的手指轻戳面团，洞口缓慢微缩才算发酵到位哦。'
  },
  over_proofed: {
    id: 'over_proofed',
    title: '塌陷酸面饼',
    tag: '发酵过头',
    emoji: '🫠',
    color: '#A57E53',
    bgColor: '#FAF2E6',
    artType: 'flat',
    summary: '发酵过头让面筋撑到极限啦，一进烤箱就“噗”地泄气塌成大饼，还带着浓浓酒酸味。',
    tip: '发酵到 2 倍大就要立刻进入下一步；室温高时可以适当降低水温或移到阴凉处发酵。'
  },
  butter_melted: {
    id: 'butter_melted',
    title: '流油混酥饼',
    tag: '开酥融化',
    emoji: '🧈',
    color: '#C98A2E',
    bgColor: '#FDF4E1',
    artType: 'oily',
    summary: '开酥破皮或醒发温度太高，娇气的黄油层全融进面团里，烤盘积满油，丝毫没起酥！',
    tip: '做可颂的核心是“低温”！擀压动作要轻柔均匀，醒发温度严格控制在 24°C–27°C 之间。'
  },
  under_rolled: {
    id: 'under_rolled',
    title: '歪扭厚面疙瘩',
    tag: '擀面不到位',
    emoji: '🌀',
    color: '#9C734B',
    bgColor: '#F8F0E5',
    artType: 'lumpy',
    summary: '面片擀得太厚不均匀，卷起来变成厚墩墩的面疙瘩，受热也不均。',
    tip: '擀面时从中心向上下轻柔推开，遇到面团回缩就松弛 5 分钟再擀，不要生拉硬拽。'
  },
  poor_shaping: {
    id: 'poor_shaping',
    title: '散架造型包',
    tag: '整形没捏紧',
    emoji: '🎭',
    color: '#9E6E46',
    bgColor: '#F9EFE5',
    artType: 'lumpy',
    summary: '收口没卷紧或造型没整到位，进烤箱膨胀后直接“放飞自我”散开变形啦！',
    tip: '卷起面团时保持轻柔但稳定的张力，最后一步一定要把收口稳稳压在面团正下方。'
  },
  no_score_burst: {
    id: 'no_score_burst',
    title: '火山侧裂欧包',
    tag: '割包失误',
    emoji: '🌋',
    color: '#8D5430',
    bgColor: '#F7EBE3',
    artType: 'burst',
    summary: '割包太浅或忘记割口，蒸汽在欧包肚子里憋不住，把底部侧面硬生生炸开了一道口子！',
    tip: '割包刀与面团表面呈 30°–45° 斜角，手腕果断流畅地一刀划开约 1cm 深，就能烤出漂亮耳朵。'
  },
  no_steam_dry: {
    id: 'no_steam_dry',
    title: '厚壳干硬包',
    tag: '忘了打蒸汽',
    emoji: '🪵',
    color: '#7E5535',
    bgColor: '#F5ECE4',
    artType: 'cracked',
    summary: '没有蒸汽滋润，欧包表皮刚进炉就被烤硬结壳，膨胀受阻、外壳又厚又干。',
    tip: '家用烤箱可以在底层放一盘预热的鹅卵石/烤盘，入炉瞬间倒入沸水制造充沛蒸汽！'
  },
  too_much_topping: {
    id: 'too_much_topping',
    title: '重口味刺客包',
    tag: '配料放太多',
    emoji: '🧂',
    color: '#B86A42',
    bgColor: '#FBEFE8',
    artType: 'salty',
    summary: '手一抖配料放猛了！一口下去直接被厚重的咸味/甜腻击中天灵盖。',
    tip: '海盐、肉桂糖和蛋液都是点睛之笔，薄薄一层点缀最能衬托麦香本身的风味。'
  },
  under_mixed: {
    id: 'under_mixed',
    title: '干粉结块包',
    tag: '没拌匀',
    emoji: '🥣',
    color: '#A98A68',
    bgColor: '#F9F3EA',
    artType: 'lumpy',
    summary: '材料还没充分水合拌匀就匆忙揉面，烤好的面包里竟然还能吃到小白面粉疙瘩。',
    tip: '先将液体与干粉充分搅拌至无干粉状态，静置水合 15 分钟再揉面会省力很多！'
  },
  no_boil_dull: {
    id: 'no_boil_dull',
    title: '哑光干硬圈',
    tag: '忘了烫糖水',
    emoji: '🍩',
    color: '#9C7B5A',
    bgColor: '#F7EFE4',
    artType: 'cracked',
    summary: '贝果进烤箱前忘了在微沸糖水里烫面！表皮失去淀粉糊化光泽，烤成干巴巴的普通面包圈。',
    tip: '贝果弹韧发亮的灵魂就在入炉前 90°C 糖水里两面各煮 30 秒，千万别偷懒跳过这一步哦！'
  },
  meringue_deflated: {
    id: 'meringue_deflated',
    title: '消泡塌腰发糕',
    tag: '打发不足/消泡',
    emoji: '🥞',
    color: '#B5894C',
    bgColor: '#FAF2E4',
    artType: 'flat',
    summary: '蛋白霜没打发到位或翻拌时画圈搅拌消泡，蛋糕进炉长不高、出炉瞬间塌成实心鸡蛋饼！',
    tip: '打蛋盆必须无油无水！翻拌时用刮刀像写“J”字一样从底部抄起轻柔翻拌，切忌画圈搅打。'
  },
  meringue_overwhipped: {
    id: 'meringue_overwhipped',
    title: '棉絮粗糙裂糕',
    tag: '蛋白打过头',
    emoji: '☁️',
    color: '#A97848',
    bgColor: '#F9EFE4',
    artType: 'cracked',
    summary: '蛋白打发过度变成粗糙干燥的棉花渣，很难与蛋黄糊拌匀，烤出来满是大气孔且干涩掉渣。',
    tip: '轻乳酪与棉花蛋糕只需打到“湿性大弯钩”，戚风打到“小尖角”就要立刻停手哦！'
  },
  no_water_bath_crack: {
    id: 'no_water_bath_crack',
    title: '东非大裂谷蛋糕',
    tag: '忘了水浴烤',
    emoji: '🌋',
    color: '#9E5C2E',
    bgColor: '#F8ECE3',
    artType: 'burst',
    summary: '轻乳酪/棉花蛋糕忘了在烤盘注入温水做水浴烘烤！干热炉温让娇嫩表皮直接炸开大裂口。',
    tip: '水浴法（烤盘注入 1.5cm 深温水）能恒定底部温度并增加水汽，烤出婴儿肌般零裂纹表面！'
  },
  lye_skipped_pale: {
    id: 'lye_skipped_pale',
    title: '惨白假碱水结',
    tag: '忘了泡碱水',
    emoji: '🥨',
    color: '#B89E7C',
    bgColor: '#FAF4EA',
    artType: 'undercooked',
    summary: '做德国碱水结忘了浸入 4% 烘焙碱水！没有美拉德强碱反应，烤出来苍白无光也没碱香味。',
    tip: '佩戴手套用 4% 食品级氢氧化钠冷碱水浸泡生胚 20 秒，才能烤出正宗枣红亮皮与独特碱香！'
  },
  oil_wrong_temp: {
    id: 'oil_wrong_temp',
    title: '吸油黑壳甜甜圈',
    tag: '油温失控',
    emoji: '🍩',
    color: '#5C3B28',
    bgColor: '#F5EAE4',
    artType: 'burnt',
    summary: '油炸多拿滋油温偏离 165–170°C！要么低温吸饱油脂腻到发慌，要么高温外皮焦黑中心夹生。',
    tip: '用探针温度计稳定控制在 165°C–170°C 中小火，每面炸 90–120 秒就能炸出标志性漂亮白腰线！'
  },
  soggy_tiramisu: {
    id: 'soggy_tiramisu',
    title: '咖啡泥浆汤糕',
    tag: '饼干泡太久',
    emoji: '☕',
    color: '#6E4730',
    bgColor: '#F4EBE5',
    artType: 'oily',
    summary: '手指饼干在浓缩咖啡液里泡得太久啦！吸饱水分直接烂成一摊软泥，完全切不出漂亮层次。',
    tip: '意式手指饼干吸水极快，在冷咖啡酒液里两面“秒蘸（各约 1 秒）”立刻拿起刚刚好！'
  }
};

function getFailureById(id) {
  return FAILURES[id] || FAILURES.burnt;
}

function getAllFailures() {
  return Object.keys(FAILURES).map((k) => FAILURES[k]);
}

module.exports = {
  FAILURES,
  getFailureById,
  getAllFailures
};

  },
  "data/breads_extra.js": function(require, module, exports) {
/**
 * 小美面包坊 · 课程选修进阶 12 款主流面包配方
 * 覆盖：软面包、硬欧包、软欧包、调理面包、多拿滋、盐面包、贝果、碱水包全品类
 * 所有配方配比、温控与工艺均参考权威烘焙标准并标注来源
 */

const EXTRA_BREADS = [
  {
    id: 'rotiboy-coffee',
    itemType: 'bread',
    category: 'sweet',
    photo: '/assets/images/breads/rotiboy-coffee.jpg',
    name: 'Rotiboy 咖啡烤包',
    enName: 'Mexican Coffee Bun',
    tagline: '酥脆咖啡草帽皮 · 爆汁咸黄油芯',
    source: '参考马来西亚经典 Rotiboy 墨西哥咖啡酥皮面包商业配方（6个标准折算）',
    difficulty: 2,
    difficultyText: '香气霸屏',
    estTime: '约 3 分钟体验',
    yieldText: '6 个饱满草帽烤包（65g/个）',
    accentColor: '#7D4E2D',
    softBg: '#F8EFE6',
    badge: {
      id: 'badge_rotiboy',
      name: '香醇草帽勋章',
      subtitle: '咖啡脆壳 · 烤包大师',
      ribbonColor: '#7D4E2D',
      rimColor: '#E5BC74'
    },
    intro: '圆胖甜面团里藏着一块冰冻有盐黄油，顶部螺旋挤满浓缩咖啡墨西哥酱，烤出酥脆草帽裙边满屋飘香。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '甜面团和面 · 拌匀成团',
        shortTitle: '和面',
        instruction: '依次投入高筋粉、砂糖、酵母、全蛋液、牛奶与黄油拌匀。',
        proTip: '甜面团油糖含量较高，务必选用耐高糖干酵母才发得快！',
        ingredients: [
          { id: 'flour', name: '高筋面粉', amount: '250g', color: '#FAF3E3', type: 'powder' },
          { id: 'sugar', name: '细砂糖', amount: '35g', color: '#FFFFFF', type: 'powder' },
          { id: 'yeast', name: '耐高糖酵母', amount: '3g', color: '#D7B278', type: 'yeast' },
          { id: 'egg', name: '全蛋液', amount: '30g', color: '#F7C95C', type: 'liquid' },
          { id: 'milk', name: '冰牛奶', amount: '135g', color: '#FFFDF7', type: 'liquid' },
          { id: 'butter', name: '软化黄油', amount: '30g', color: '#F9D876', type: 'butter' }
        ],
        targetStir: 100
      },
      {
        id: 'knead',
        type: 'knead',
        mode: 'windowpane',
        title: '揉出手套膜 · 松软拉丝',
        shortTitle: '揉面',
        instruction: '反复推揉面团至 76%–96% 柔软透光手套膜。',
        proTip: '揉出细腻手套膜才能锁住内芯融化的有盐黄油不外漏！',
        idealMin: 76,
        idealMax: 96,
        overLimit: 104
      },
      {
        id: 'ferment',
        type: 'ferment',
        mode: 'standard',
        title: '28°C 温暖一次发酵',
        shortTitle: '发酵',
        instruction: '调至 28°C 发酵至 2 倍大，戳洞测试缓慢微缩。',
        proTip: '一发充分后包黄油才不易把面皮撑破。',
        defaultTemp: 25,
        minTemp: 18,
        maxTemp: 42,
        idealTempMin: 26,
        idealTempMax: 30,
        idealProgressMin: 74,
        idealProgressMax: 96
      },
      {
        id: 'shape',
        type: 'shape',
        mode: 'boule-round',
        title: '包入冰咸黄油 · 收口滚圆',
        shortTitle: '包馅',
        instruction: '先点下方放入 10g 冰冻有盐黄油块，再画圈收紧滚圆！',
        proTip: '底部收口一定要捏死朝下压稳，否则烤的时候黄油会从底缝全流光！',
        needsCore: true,
        coreName: '冰冻有盐黄油块 (10g)'
      },
      {
        id: 'topping',
        type: 'topping',
        mode: 'coffee-pipe',
        title: '螺旋挤满墨西哥咖啡酱',
        shortTitle: '挤咖啡酱',
        instruction: '用手指在圆面团顶部画螺旋圈，均匀挤上墨西哥咖啡酥皮酱！',
        proTip: '挤到顶部 2/3 面积（72%–96%）刚刚好，入炉受热会自动流淌包满全身形成脆裙边！',
        idealMin: 72,
        idealMax: 96,
        overLimit: 108
      },
      {
        id: 'bake',
        type: 'bake',
        title: '180°C 烘烤 · 形成咖啡脆裙',
        shortTitle: '烘焙',
        instruction: '设定 180°C 烘烤约 14 分钟，咖啡皮融化变脆即可出炉！',
        proTip: '推荐 175°C–185°C 烤 12–16 分钟，烤过头咖啡酱会发苦哦。',
        defaultTemp: 200,
        defaultTime: 10,
        minTemp: 140,
        maxTemp: 235,
        minTime: 7,
        maxTime: 28,
        idealTempMin: 175,
        idealTempMax: 188,
        idealTimeMin: 12,
        idealTimeMax: 16,
        needsSteam: false
      }
    ],
    guide: {
      prepTime: '45 分钟',
      proofTime: '95 分钟',
      bakeSpec: '上下火 180°C · 中层 · 14 分钟',
      ingredients: [
        { name: '面团：高筋面粉', grams: 250, note: '每个分割 65g 共 6 个' },
        { name: '面团：细砂糖 + 盐 + 耐高糖酵母', grams: 41, note: '35g 糖 + 3g 盐 + 3g 酵母' },
        { name: '面团：全蛋液 + 冰牛奶', grams: 165, note: '30g 蛋液 + 135g 奶' },
        { name: '面团：无盐黄油 + 内馅冷冻有盐黄油', grams: 90, note: '30g 揉面 + 6块×10g 冻硬包馅' },
        { name: '咖啡酱：软化无盐黄油 + 糖粉', grams: 90, note: '50g 黄油 + 40g 糖粉拌顺滑' },
        { name: '咖啡酱：常温全蛋液 + 低筋面粉', grams: 90, note: '40g 蛋液分次拌入 + 50g 低粉' },
        { name: '咖啡酱：速溶黑咖啡粉 + 热水', grams: 9, note: '4g 咖啡粉用 5g 热水化开成浓缩液' }
      ],
      instructions: [
        { title: '1. 揉出手套膜并一发', detail: '后油法揉至手套膜，28°C 发酵 60 分钟至 2 倍大。' },
        { title: '2. 制作墨西哥咖啡酥皮酱', detail: '50g 软化黄油加 40g 糖粉拌匀，分次拌入 40g 常温蛋液防油水分离，加入浓缩咖啡液与过筛 50g 低粉拌匀装入裱花袋。' },
        { title: '3. 包入冷冻有盐黄油并二发', detail: '面团分割 6 份松弛后拍扁，包入 10g 冻硬有盐黄油块收口捏死朝下，32°C 发酵 35 分钟至 1.8 倍大。' },
        { title: '4. 螺旋挤酱与 180°C 烘烤', detail: '从中心向外螺旋挤约 22g 咖啡酱覆盖顶部 2/3，入预热 180°C 烤箱烤 14 分钟至酥皮定型脆香！' }
      ],
      tips: [
        '咖啡酱挤 2/3 即可，挤满全身烘烤时会全部流到烤盘上粘底浪费。',
        '趁热吃外脆里软还能咬到咸香黄油洞，放凉后复烤 2 分钟立刻满血复活！'
      ]
    }
  },

  {
    id: 'vienna-cream',
    itemType: 'bread',
    category: 'butter',
    photo: '/assets/images/breads/vienna-cream.jpg',
    name: '维也纳冰心奶油面包',
    enName: 'Vienna Milk Cream Bread',
    tagline: '密纹软法外皮 · 冰爽炼乳黄油芯',
    source: '参考日式/法式维也纳软法面包（Pain Viennois）与冰心炼乳黄油霜配方',
    difficulty: 2,
    difficultyText: '奶香浓郁',
    estTime: '约 3 分钟体验',
    yieldText: '5 根维也纳软法（90g/根）',
    accentColor: '#D98E44',
    softBg: '#FFF4E4',
    badge: {
      id: 'badge_vienna',
      name: '冰心奶霜勋章',
      subtitle: '密纹软法 · 维也纳大师',
      ribbonColor: '#D98E44',
      rimColor: '#F6CC76'
    },
    intro: '法式牛奶软法表面划出细密麦穗斜纹，烤至薄脆金黄后切开，挤入丝滑冰凉的炼乳发酵黄油霜，冷藏吃像冰淇淋！',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '牛奶软法 · 拌匀主面团',
        shortTitle: '和面',
        instruction: '依次投入高筋粉、砂糖、干酵母、冰全脂牛奶、细盐与黄油拌匀。',
        proTip: '纯牛奶和面让维也纳面包拥有比法棍更柔软细腻的奶香组织。',
        ingredients: [
          { id: 'flour', name: '高筋面粉', amount: '250g', color: '#FAF3E3', type: 'powder' },
          { id: 'sugar', name: '细砂糖', amount: '18g', color: '#FFFFFF', type: 'powder' },
          { id: 'yeast', name: '干酵母', amount: '3g', color: '#D7B278', type: 'yeast' },
          { id: 'milk', name: '冰全脂牛奶', amount: '155g', color: '#FFFDF7', type: 'liquid' },
          { id: 'salt', name: '细海盐', amount: '3g', color: '#EBF4F7', type: 'salt' },
          { id: 'butter', name: '无盐黄油', amount: '25g', color: '#F9D876', type: 'butter' }
        ],
        targetStir: 100
      },
      {
        id: 'knead',
        type: 'knead',
        mode: 'windowpane',
        title: '揉至细腻薄膜 · 入口化渣',
        shortTitle: '揉面',
        instruction: '反复推揉至 75%–95% 细腻薄膜区间。',
        proTip: '维也纳面包介于软包与法棍之间，筋度到位切面才会细腻化口。',
        idealMin: 75,
        idealMax: 95,
        overLimit: 104
      },
      {
        id: 'ferment',
        type: 'ferment',
        mode: 'standard',
        title: '28°C 温暖一次发酵',
        shortTitle: '发酵',
        instruction: '调至 28°C 发酵至 2 倍大，戳洞检验不回缩。',
        proTip: '一发不要超过 30°C，保留清雅奶香不发酸。',
        defaultTemp: 25,
        minTemp: 18,
        maxTemp: 40,
        idealTempMin: 25,
        idealTempMax: 30,
        idealProgressMin: 74,
        idealProgressMax: 96
      },
      {
        id: 'shape',
        type: 'shape',
        mode: 'baguette-roll',
        title: '擀卷搓条 · 整出 18cm 橄榄棒',
        shortTitle: '搓条',
        instruction: '左右轻柔搓展，整出饱满匀称的维也纳橄榄长条！',
        proTip: '收口捏紧压在正下方，烘烤才不会爆底。',
        needsCore: false
      },
      {
        id: 'topping',
        type: 'topping',
        mode: 'baguette-score',
        title: '刷全蛋液 · 划经典维也纳密纹',
        shortTitle: '划纹',
        instruction: '先点下方薄刷蛋液，再沿虚线连续划出标志性维也纳斜刀纹！',
        proTip: '割纹浅而密（约 5mm 深）才能在烤时绽放出精致的波浪肋纹！',
        needsGarlicButter: false
      },
      {
        id: 'bake',
        type: 'bake',
        title: '195°C 烘烤 · 出炉挤冰心奶油',
        shortTitle: '烘焙',
        instruction: '设定 195°C 烘烤 14 分钟，晾凉后即可夹满冰心炼乳黄油霜！',
        proTip: '推荐 190°C–200°C 烤 12–16 分钟至表皮薄脆金黄。',
        defaultTemp: 175,
        defaultTime: 10,
        minTemp: 150,
        maxTemp: 235,
        minTime: 8,
        maxTime: 26,
        idealTempMin: 188,
        idealTempMax: 205,
        idealTimeMin: 12,
        idealTimeMax: 17,
        needsSteam: false
      }
    ],
    guide: {
      prepTime: '45 分钟',
      proofTime: '90 分钟',
      bakeSpec: '上下火 195°C · 中层 · 14 分钟',
      ingredients: [
        { name: '面团：高筋面粉', grams: 250, note: '可替换 30g 低筋粉更化口' },
        { name: '面团：细砂糖 + 盐 + 干酵母', grams: 24, note: '18g 糖 + 3g 盐 + 3g 酵母' },
        { name: '面团：冰全脂牛奶', grams: 155, note: '奶香柔和' },
        { name: '面团：软化无盐黄油', grams: 25, note: '后油法揉入' },
        { name: '冰心夹馅：发酵无盐黄油', grams: 120, note: '室温软化打发至蓬松发白' },
        { name: '冰心夹馅：炼乳 + 细砂糖 + 1g 海盐', grams: 70, note: '35g 炼乳 + 34g 糖 + 1g 盐解腻' }
      ],
      instructions: [
        { title: '1. 揉面与一次发酵', detail: '后油法揉至扩展细腻薄膜，28°C 发酵 55 分钟至 2 倍大。' },
        { title: '2. 整形橄榄长条与二发', detail: '均分 5 份松弛后擀成长方形卷紧，搓成约 18cm 匀称长条，32°C 二发 35 分钟。' },
        { title: '3. 刷蛋液密集斜割与 195°C 烘烤', detail: '薄刷蛋液，用锋利刀片密集斜割 6–7 道浅纹，195°C 烤 13–15 分钟至金黄。' },
        { title: '4. 搅打炼乳黄油霜并挤馅冷藏', detail: '软化黄油加糖粉、炼乳与少许海盐高速打发至羽毛般轻盈，面包彻底凉透后侧面切口挤入厚厚奶油霜，冷藏 30 分钟享冰心口感！' }
      ],
      tips: [
        '面包务必彻底凉透再挤奶油霜，否则余温会把黄油直接融化！',
        '用细砂糖代替部分糖粉进奶油霜，咬下去会有奇妙的沙沙糖粒脆感（经典炼乳夹心秘籍）！'
      ]
    }
  },

  {
    id: 'nut-energy-stick',
    itemType: 'bread',
    category: 'artisan',
    photo: '/assets/images/breads/nut-energy-stick.jpg',
    name: '全麦坚果能量棒',
    enName: 'Nut & Cranberry Stick',
    tagline: '高纤全麦硬欧 · 核桃蔓越莓满载',
    source: '参考德式/法式高纤全麦杂粮坚果硬欧面包标准配比',
    difficulty: 2,
    difficultyText: '低糖饱腹',
    estTime: '约 3 分钟体验',
    yieldText: '6 根香脆全麦坚果棒',
    accentColor: '#8B5A2E',
    softBg: '#F6EDE2',
    badge: {
      id: 'badge_nut_stick',
      name: '元气坚果勋章',
      subtitle: '高纤全麦 · 能量硬欧大师',
      ribbonColor: '#8B5A2E',
      rimColor: '#DFB670'
    },
    intro: '30% 石磨全麦低油低糖硬欧面团，裹满烤香核桃、杏仁、南瓜籽与酸甜蔓越莓干，越嚼麦香与坚果香越浓！',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '全麦高纤 · 水合拌匀',
        shortTitle: '水合',
        instruction: '倒入高筋粉、全麦粉、清水、酵母与细盐画圈拌匀。',
        proTip: '全麦粉麸皮吸水性强，含水量控制在 72% 左右才不会烤得干硬。',
        ingredients: [
          { id: 'flour', name: '高筋面粉', amount: '175g', color: '#FAF3E3', type: 'powder' },
          { id: 'wholewheat', name: '石磨全麦粉', amount: '75g', color: '#D7B996', type: 'powder' },
          { id: 'water', name: '常温清水', amount: '180g', color: '#E8F4FA', type: 'liquid' },
          { id: 'yeast', name: '低糖酵母', amount: '3g', color: '#D7B278', type: 'yeast' },
          { id: 'salt', name: '粗海盐', amount: '4.5g', color: '#EBF4F7', type: 'salt' }
        ],
        targetStir: 100
      },
      {
        id: 'knead',
        type: 'knead',
        mode: 'stretch-fold',
        title: '轻柔折叠 · 裹入烤香坚果',
        shortTitle: '折叠',
        instruction: '四向拉起折叠面团至 74%–95%，温和建立筋度不割断麸皮。',
        proTip: '真实操作中在最后一次折叠时加入烤熟核桃、南瓜籽与泡软蔓越莓。',
        idealMin: 74,
        idealMax: 95,
        overLimit: 104
      },
      {
        id: 'ferment',
        type: 'ferment',
        mode: 'standard',
        title: '26°C 温和主发酵',
        shortTitle: '发酵',
        instruction: '调至 25°C–27°C 发酵至 2 倍大，激发全麦坚果甘甜。',
        proTip: '全麦面团发酵速度比白面快一点，看到 2 倍大就及时进入整形。',
        defaultTemp: 28,
        minTemp: 18,
        maxTemp: 38,
        idealTempMin: 23,
        idealTempMax: 28,
        idealProgressMin: 74,
        idealProgressMax: 95
      },
      {
        id: 'shape',
        type: 'shape',
        mode: 'baguette-roll',
        title: '卷紧搓条 · 裹满核桃果干',
        shortTitle: '搓棒',
        instruction: '左右来回搓展成结实修长的全麦坚果能量棒！',
        proTip: '果干坚果尽量裹进面团内部，露在表皮太多烘烤时容易烤焦发苦。',
        needsCore: false
      },
      {
        id: 'bake',
        type: 'bake',
        title: '220°C 蒸汽脆烤 · 焦香四溢',
        shortTitle: '烘焙',
        instruction: '设定 220°C 烘烤约 18 分钟，开启“蒸汽喷雾”烤出脆薄麦壳！',
        proTip: '推荐 215°C–225°C + 入炉蒸汽烤 16–21 分钟。',
        defaultTemp: 190,
        defaultTime: 14,
        minTemp: 150,
        maxTemp: 250,
        minTime: 10,
        maxTime: 32,
        idealTempMin: 210,
        idealTempMax: 230,
        idealTimeMin: 16,
        idealTimeMax: 22,
        needsSteam: true
      }
    ],
    guide: {
      prepTime: '35 分钟',
      proofTime: '95 分钟',
      bakeSpec: '上下火 220°C · 蒸汽 · 18 分钟',
      ingredients: [
        { name: '高筋面粉 + 石磨全麦粉', grams: 250, note: '175g 高粉 + 75g 全麦粉' },
        { name: '常温饮用水', grams: 180, note: '72% 高水合湿润有嚼劲' },
        { name: '蜂蜜（或红糖）+ 细海盐 + 干酵母', grams: 18, note: '10g 蜂蜜 + 4.5g 盐 + 3g 酵母' },
        { name: '综合烤香坚果（核桃/杏仁/南瓜籽）', grams: 70, note: '150°C 烤 6 分钟掰碎' },
        { name: '蔓越莓干/葡萄干', grams: 45, note: '温水泡软挤干水分防吸干面团' }
      ],
      instructions: [
        { title: '1. 全麦水合与折叠拌入果仁', detail: '粉水拌匀水合 20 分钟后加盐与酵母揉至光滑，再温柔折叠裹入烤香坚果碎与沥干蔓越莓。' },
        { title: '2. 26°C 一发与分割搓棒', detail: '发至 2 倍大后均分 6 份，轻拍排气卷紧搓成约 18cm 长棒状（亦可扭转一圈）。' },
        { title: '3. 二次醒发与 220°C 蒸汽烘烤', detail: '30°C 醒发 35 分钟，表面斜划 3 刀，入炉打蒸汽 220°C 烤 18 分钟至金棕脆香！' }
      ],
      tips: [
        '果干下锅前务必温水浸泡 10 分钟并厨房纸吸干，烤完酸甜多汁不焦苦。',
        '零油少糖，冷冻保存早晨复烤 3 分钟就是超棒的健身早餐！'
      ]
    }
  },

  {
    id: 'matcha-taro-euro',
    itemType: 'bread',
    category: 'artisan',
    photo: '/assets/images/breads/matcha-taro-euro.jpg',
    name: '宇治抹茶芋泥软欧',
    enName: 'Uji Matcha Taro Euro',
    tagline: '宇治微苦茶香 · 粉糯荔浦芋泥',
    source: '参考日式烘焙馆宇治抹茶软欧与低糖荔浦芋泥馅标准配方',
    difficulty: 2,
    difficultyText: '茶香爆馅',
    estTime: '约 3 分钟体验',
    yieldText: '4 个饱满抹茶芋泥软欧',
    accentColor: '#5B8439',
    softBg: '#EEF5E8',
    badge: {
      id: 'badge_matcha_taro',
      name: '翠影芋泥勋章',
      subtitle: '宇治抹茶 · 软欧大师',
      ribbonColor: '#5B8439',
      rimColor: '#C5DE9A'
    },
    intro: '翠绿宇治五十铃抹茶软欧面团包裹厚实绵密的荔浦芋泥，表面筛雪白面粉割出树叶纹，茶香清苦与芋泥奶甜绝配。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '宇治抹茶和面 · 保留翠绿',
        shortTitle: '和面',
        instruction: '依次加入高筋粉、宇治抹茶粉、细砂糖、酵母、冰牛奶与黄油拌匀。',
        proTip: '抹茶粉先和面粉干拌均匀再加液体，色泽均匀无结块！',
        ingredients: [
          { id: 'flour', name: '高筋面粉', amount: '240g', color: '#FAF3E3', type: 'powder' },
          { id: 'matcha', name: '宇治抹茶粉', amount: '10g', color: '#6F9B3D', type: 'powder' },
          { id: 'sugar', name: '细砂糖', amount: '25g', color: '#FFFFFF', type: 'powder' },
          { id: 'yeast', name: '耐高糖酵母', amount: '3g', color: '#D7B278', type: 'yeast' },
          { id: 'milk', name: '冰牛奶', amount: '170g', color: '#FFFDF7', type: 'liquid' },
          { id: 'butter', name: '无盐黄油', amount: '18g', color: '#F9D876', type: 'butter' }
        ],
        targetStir: 100
      },
      {
        id: 'knead',
        type: 'knead',
        mode: 'windowpane',
        title: '揉出细腻翠绿膜',
        shortTitle: '揉面',
        instruction: '推揉抹茶面团至 75%–95% 细腻薄膜区间。',
        proTip: '控温在 26°C 以下可减少抹茶氧化发暗，出炉保持青翠颜值！',
        idealMin: 75,
        idealMax: 95,
        overLimit: 104
      },
      {
        id: 'ferment',
        type: 'ferment',
        mode: 'standard',
        title: '27°C 低温慢发 · 锁住茶绿',
        shortTitle: '发酵',
        instruction: '调至 27°C 发酵至 2 倍大，戳洞测试回弹柔和。',
        proTip: '避光温和发酵能最大程度保住抹茶鲜绿色泽。',
        defaultTemp: 25,
        minTemp: 18,
        maxTemp: 40,
        idealTempMin: 24,
        idealTempMax: 29,
        idealProgressMin: 74,
        idealProgressMax: 95
      },
      {
        id: 'shape',
        type: 'shape',
        mode: 'boule-round',
        title: '包入厚实荔浦芋泥 · 收圆',
        shortTitle: '包芋泥',
        instruction: '先点下方放上 60g 粉糯芋泥球，再画圈收紧滚圆！',
        proTip: '软欧讲究皮薄馅足，包入芋泥时收口沾少许干粉避免漏馅。',
        needsCore: true,
        coreName: '低糖奶香荔浦芋泥 (60g)'
      },
      {
        id: 'topping',
        type: 'topping',
        mode: 'dust-score',
        title: '筛雪白粉 · 割出抹茶叶纹',
        shortTitle: '筛割',
        instruction: '先轻筛一层雪白面粉，再用割包刀流畅划出漂亮弧形割口！',
        proTip: '抹茶底色配雪白筛粉对比度超级高级！',
        needsFlourDust: true,
        needsScore: true
      },
      {
        id: 'bake',
        type: 'bake',
        title: '185°C 保色烘烤 · 翠绿不发黄',
        shortTitle: '烘焙',
        instruction: '设定 185°C 烘烤约 17 分钟，避免高温把抹茶烤成枯褐色！',
        proTip: '抹茶软欧最怕炉温过高！推荐 180°C–190°C 烤 15–19 分钟（中途加盖锡纸更翠绿）。',
        defaultTemp: 210,
        defaultTime: 13,
        minTemp: 145,
        maxTemp: 235,
        minTime: 10,
        maxTime: 30,
        idealTempMin: 178,
        idealTempMax: 193,
        idealTimeMin: 15,
        idealTimeMax: 20,
        needsSteam: false
      }
    ],
    guide: {
      prepTime: '45 分钟',
      proofTime: '95 分钟',
      bakeSpec: '上下火 185°C · 中层 · 17 分钟（第8分钟盖锡纸保绿）',
      ingredients: [
        { name: '高筋面粉 + 宇治抹茶粉', grams: 250, note: '240g 高粉 + 10g 烘焙级宇治抹茶粉' },
        { name: '细砂糖 + 盐 + 干酵母', grams: 31, note: '25g 糖 + 3g 盐 + 3g 酵母' },
        { name: '冰牛奶 + 软化黄油', grams: 188, note: '170g 奶 + 18g 黄油' },
        { name: '芋泥馅：蒸熟荔浦芋头', grams: 220, note: '趁热压泥（加 5g 紫薯粉调出淡紫色）' },
        { name: '芋泥馅：淡奶油/牛奶 + 炼乳 + 黄油', grams: 65, note: '35g 奶 + 20g 炼乳 + 10g 黄油拌顺滑' }
      ],
      instructions: [
        { title: '1. 制作淡紫奶香荔浦芋泥', detail: '蒸熟荔浦芋头趁热加炼乳、牛奶、黄油与少许紫薯粉压拌成绵密不粘手芋泥，分 4 份搓球。' },
        { title: '2. 揉面一发与包馅整形', detail: '抹茶面团揉至薄膜 27°C 一发至 2 倍大，分割 4 份包入 60g 芋泥球捏紧收圆。' },
        { title: '3. 二发筛粉割叶纹与保色烘烤', detail: '32°C 二发 35 分钟，表面薄筛高筋粉并划树叶割纹，185°C 烤 17 分钟（入炉 8 分钟盖锡纸保持翠绿）！' }
      ],
      tips: [
        '入炉 7–8 分钟表皮定型后立刻盖一张锡纸，就能烤出日剧同款翠绿不发黑的抹茶软欧！'
      ]
    }
  },

  {
    id: 'red-bean-anpan',
    itemType: 'bread',
    category: 'sweet',
    photo: '/assets/images/breads/red-bean-anpan.jpg',
    name: '日式经典红豆包',
    enName: 'Japanese Anpan',
    tagline: '云朵甜面皮 · 颗颗蜜红豆沙',
    source: '参考日本木村屋经典 Anpan 甜面包商业配方（高粉70%+低粉30%配比）',
    difficulty: 1,
    difficultyText: '经典必学',
    estTime: '约 3 分钟体验',
    yieldText: '8 个圆润红豆包（50g皮+35g馅）',
    accentColor: '#9E3E33',
    softBg: '#FBF0EC',
    badge: {
      id: 'badge_anpan',
      name: '元气红豆勋章',
      subtitle: '木村经典 · 红豆包大师',
      ribbonColor: '#9E3E33',
      rimColor: '#F0BC70'
    },
    intro: '高筋粉拼配 30% 低筋粉造就极致柔软化口的外皮，包裹满满低糖颗粒蜜红豆沙，中心点缀黑芝麻温柔治愈。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '日式拼配粉 · 蛋奶和面',
        shortTitle: '和面',
        instruction: '投入高/低筋拼配粉、砂糖、酵母、全蛋液、牛奶与黄油拌匀。',
        proTip: '加入 30% 低筋粉是正宗日式红豆包柔软不拉扯的秘密武器！',
        ingredients: [
          { id: 'flour', name: '高筋+低筋粉(7:3)', amount: '250g', color: '#FAF3E3', type: 'powder' },
          { id: 'sugar', name: '细砂糖', amount: '38g', color: '#FFFFFF', type: 'powder' },
          { id: 'yeast', name: '耐高糖酵母', amount: '3g', color: '#D7B278', type: 'yeast' },
          { id: 'egg', name: '全蛋液', amount: '38g', color: '#F7C95C', type: 'liquid' },
          { id: 'milk', name: '冰牛奶', amount: '110g', color: '#FFFDF7', type: 'liquid' },
          { id: 'butter', name: '软化黄油', amount: '35g', color: '#F9D876', type: 'butter' }
        ],
        targetStir: 100
      },
      {
        id: 'knead',
        type: 'knead',
        mode: 'windowpane',
        title: '揉出手套膜 · 柔嫩包皮',
        shortTitle: '揉面',
        instruction: '反复搓揉至 76%–96% 细腻薄膜状态。',
        proTip: '甜面团筋度够，烤出来才不会变成薄皮空壳分离！',
        idealMin: 76,
        idealMax: 96,
        overLimit: 104
      },
      {
        id: 'ferment',
        type: 'ferment',
        mode: 'standard',
        title: '28°C 温暖一次发酵',
        shortTitle: '发酵',
        instruction: '调至 28°C 发酵至 2 倍大，戳洞检查状态。',
        proTip: '一发完成排气松弛后，包红豆馅更容易收口不回缩。',
        defaultTemp: 25,
        minTemp: 18,
        maxTemp: 42,
        idealTempMin: 26,
        idealTempMax: 30,
        idealProgressMin: 74,
        idealProgressMax: 96
      },
      {
        id: 'shape',
        type: 'shape',
        mode: 'boule-round',
        title: '包入 35g 蜜红豆沙 · 轻压圆饼',
        shortTitle: '包豆沙',
        instruction: '先点下方放入红豆沙球，再画圈收口包紧压扁！',
        proTip: '包好后轻压成扁圆饼状，二发后中心用擀面杖沾水蘸黑芝麻按压出小酒窝！',
        needsCore: true,
        coreName: '低糖颗粒蜜红豆沙 (35g)'
      },
      {
        id: 'topping',
        type: 'topping',
        mode: 'water-salt',
        title: '刷蛋液 · 点缀香烤黑芝麻',
        shortTitle: '点芝麻',
        instruction: '先点下方薄刷蛋液，再轻点圆包中心点缀香黑芝麻！',
        proTip: '中心聚拢点缀 4–9 粒黑芝麻最显正宗日式传统神韵！',
        idealMinCount: 4,
        idealMaxCount: 10,
        tooManyCount: 15
      },
      {
        id: 'bake',
        type: 'bake',
        title: '185°C 金黄烘烤 · 香甜出炉',
        shortTitle: '烘焙',
        instruction: '设定 185°C 烘烤约 14 分钟，表皮泛起琥珀光泽出炉！',
        proTip: '推荐 180°C–190°C 烤 12–16 分钟，底火不宜太高以免红豆馅烤干。',
        defaultTemp: 165,
        defaultTime: 10,
        minTemp: 140,
        maxTemp: 235,
        minTime: 8,
        maxTime: 26,
        idealTempMin: 178,
        idealTempMax: 193,
        idealTimeMin: 12,
        idealTimeMax: 16,
        needsSteam: false
      }
    ],
    guide: {
      prepTime: '45 分钟',
      proofTime: '95 分钟',
      bakeSpec: '上火 190°C / 下火 170°C（家用统一 185°C）· 14 分钟',
      ingredients: [
        { name: '高筋面粉 + 低筋面粉', grams: 250, note: '175g 高粉 + 75g 低粉，柔软化口' },
        { name: '细砂糖 + 盐 + 奶粉 + 耐高糖酵母', grams: 54, note: '38g 糖 + 3g 盐 + 10g 奶粉 + 3g 酵母' },
        { name: '全蛋液 + 冰牛奶', grams: 148, note: '38g 蛋液 + 110g 牛奶' },
        { name: '无盐黄油', grams: 35, note: '室温软化后揉入' },
        { name: '颗粒红豆沙馅', grams: 280, note: '35g/个 × 8 份提前搓圆' },
        { name: '全蛋液 + 熟黑芝麻（装饰）', grams: 15, note: '中心点缀' }
      ],
      instructions: [
        { title: '1. 揉出手套膜并一发', detail: '后油法揉至手套膜，28°C 发酵 60 分钟至 2 倍大，分割 8 份（每份约 50g）滚圆松弛 15 分钟。' },
        { title: '2. 包入红豆沙并收口压扁', detail: '面团擀成中间厚边缘薄的圆皮，包入 35g 豆沙球虎口收紧，收口朝下轻压略扁。' },
        { title: '3. 33°C 二发与酒窝点芝麻', detail: '二发 35 分钟至 1.8 倍大，刷薄蛋液，用擀面杖一头沾水沾黑芝麻在中心轻轻压印。' },
        { title: '4. 185°C 烘烤 14 分钟', detail: '入预热 185°C 烤箱烤 13–15 分钟至诱人琥珀金棕即可出炉！' }
      ],
      tips: [
        '想做成可爱面包超人造型？留出少许面团搓成小圆球粘出鼻子和脸颊，烤好后用融化黑巧画表情！'
      ]
    }
  },

  {
    id: 'custard-cream-pan',
    itemType: 'bread',
    category: 'sweet',
    photo: '/assets/images/breads/custard-cream-pan.jpg',
    name: '日式香草卡仕达包',
    enName: 'Japanese Cream Pan',
    tagline: '经典手套剪纹 · 香草籽爆浆布丁馅',
    source: '参考日本经典 Cream Pan 甜面包与香草卡仕达酱（Crème Pâtissière）标准配方',
    difficulty: 2,
    difficultyText: '丝滑爆浆',
    estTime: '约 3 分钟体验',
    yieldText: '8 个手套形卡仕达包（50g皮+32g馅）',
    accentColor: '#E5A83B',
    softBg: '#FFF7E0',
    badge: {
      id: 'badge_custard',
      name: '香草手套勋章',
      subtitle: '丝滑卡仕达 · 奶油包大师',
      ribbonColor: '#E5A83B',
      rimColor: '#F8D878'
    },
    intro: '萌萌的三指小手套造型，咬破柔嫩金黄蛋奶外皮，瞬间涌出带有天然马达加斯加香草籽的冰凉丝滑卡仕达酱。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '日式甜面团 · 蛋奶拌匀',
        shortTitle: '和面',
        instruction: '依次投入高/低拼配粉、砂糖、酵母、全蛋液、牛奶与黄油拌匀。',
        proTip: '提前熬好冷藏变稠的卡仕达酱更方便包馅，不会流得到处都是。',
        ingredients: [
          { id: 'flour', name: '高筋+低筋粉', amount: '250g', color: '#FAF3E3', type: 'powder' },
          { id: 'sugar', name: '细砂糖', amount: '35g', color: '#FFFFFF', type: 'powder' },
          { id: 'yeast', name: '耐高糖酵母', amount: '3g', color: '#D7B278', type: 'yeast' },
          { id: 'egg', name: '全蛋液', amount: '38g', color: '#F7C95C', type: 'liquid' },
          { id: 'milk', name: '冰牛奶', amount: '110g', color: '#FFFDF7', type: 'liquid' },
          { id: 'butter', name: '无盐黄油', amount: '35g', color: '#F9D876', type: 'butter' }
        ],
        targetStir: 100
      },
      {
        id: 'knead',
        type: 'knead',
        mode: 'windowpane',
        title: '揉出柔韧手套膜',
        shortTitle: '揉面',
        instruction: '反复搓揉至 76%–96% 柔软透光手套膜。',
        proTip: '薄膜细腻有弹性，对折包卡仕达馅时边缘才能稳稳粘合不爆馅！',
        idealMin: 76,
        idealMax: 96,
        overLimit: 104
      },
      {
        id: 'ferment',
        type: 'ferment',
        mode: 'standard',
        title: '28°C 温暖一次发酵',
        shortTitle: '发酵',
        instruction: '调至 28°C 发酵至 2 倍大，戳洞测试缓慢微缩。',
        proTip: '发酵到位后口感绵软得像布丁面包！',
        defaultTemp: 25,
        minTemp: 18,
        maxTemp: 42,
        idealTempMin: 26,
        idealTempMax: 30,
        idealProgressMin: 74,
        idealProgressMax: 96
      },
      {
        id: 'shape',
        type: 'shape',
        mode: 'pineapple-crust',
        title: '包香草卡仕达 · 剪出可爱小手套',
        shortTitle: '剪手套',
        instruction: '先点下方包入冷藏香草卡仕达酱，再划出 3 道可爱小手套切口！',
        proTip: '切口剪穿边缘但不要剪到卡仕达馅里，烤的时候才不会爆浆流馅哦！',
        needsCore: true,
        coreName: '冷藏香草籽卡仕达酱 (32g)'
      },
      {
        id: 'topping',
        type: 'topping',
        mode: 'egg-wash',
        title: '薄刷全蛋液 · 烤出蛋奶光',
        shortTitle: '刷蛋液',
        instruction: '用羊毛刷轻扫手套包表面，薄薄刷匀全蛋液。',
        proTip: '刷匀即可（72%–96%），刷太厚边缘容易烤焦。',
        idealMin: 72,
        idealMax: 96,
        overLimit: 108
      },
      {
        id: 'bake',
        type: 'bake',
        title: '175°C 柔火短烤 · 锁住嫩滑内馅',
        shortTitle: '烘焙',
        instruction: '设定 175°C 烘烤约 12 分钟，温和短烤防卡仕达沸腾爆馅！',
        proTip: '卡仕达含水高！推荐 170°C–180°C 短烤 10–14 分钟即可金黄熟透。',
        defaultTemp: 195,
        defaultTime: 18,
        minTemp: 140,
        maxTemp: 230,
        minTime: 7,
        maxTime: 25,
        idealTempMin: 168,
        idealTempMax: 182,
        idealTimeMin: 10,
        idealTimeMax: 14,
        needsSteam: false
      }
    ],
    guide: {
      prepTime: '50 分钟',
      proofTime: '90 分钟',
      bakeSpec: '上火 180°C / 下火 160°C（家用 175°C）· 11–13 分钟',
      ingredients: [
        { name: '面团：高筋粉 175g + 低筋粉 75g', grams: 250, note: '分 8 份每份 50g' },
        { name: '面团：细砂糖 + 盐 + 酵母 + 全蛋 + 牛奶 + 黄油', grams: 224, note: '35糖+3盐+3酵母+38蛋+110奶+35黄油' },
        { name: '卡仕达：蛋黄 2 颗 + 细砂糖 + 玉米淀粉', grams: 92, note: '37g 蛋黄 + 40g 糖 + 15g 玉米淀粉' },
        { name: '卡仕达：热牛奶 + 香草荚/香草精 + 黄油', grams: 212, note: '200g 奶 + 2g 香草 + 10g 黄油' }
      ],
      instructions: [
        { title: '1. 熬制香草籽卡仕达酱并冷藏', detail: '蛋黄加糖搅匀筛入玉米淀粉，缓缓冲入热牛奶拌匀回锅小火不停搅拌至冒泡浓稠，离火拌入黄油与香草精，贴面盖保鲜膜彻底冷藏定型。' },
        { title: '2. 揉面一发与对折包馅剪手套', detail: '面团擀成椭圆，一侧放 32g 冰卡仕达酱对折压紧边缘，用刮板/剪刀在外缘切出 3–4 道手套缺口。' },
        { title: '3. 32°C 二发刷蛋液与 175°C 短烤', detail: '二发 35 分钟至饱满，薄刷全蛋液，175°C 烤 11–13 分钟至金黄即可！' }
      ],
      tips: [
        '熬卡仕达酱一定要贴面覆保鲜膜放冰箱冷却，避免表面结皮影响丝滑度。'
      ]
    }
  },

  {
    id: 'ham-cheese-bun',
    itemType: 'bread',
    category: 'butter',
    photo: '/assets/images/breads/ham-cheese-bun.jpg',
    name: '招牌火腿芝士调理包',
    enName: 'Ham & Cheese Savory Bun',
    tagline: '焦香拉丝车打芝士 · 咸香火腿卷',
    source: '参考日台面包房经典咸味调理面包基础配方',
    difficulty: 1,
    difficultyText: '早餐人气',
    estTime: '约 3 分钟体验',
    yieldText: '6 个焦香火腿芝士包',
    accentColor: '#D67C32',
    softBg: '#FDF2E3',
    badge: {
      id: 'badge_ham_cheese',
      name: '金芝咸香勋章',
      subtitle: '拉丝芝士 · 调理包大师',
      ribbonColor: '#D67C32',
      rimColor: '#F5C662'
    },
    intro: '面包店永不过气的早餐人气王！松软奶香面团裹入烟熏火腿片，顶部铺满马苏里拉与车打芝士、挤沙拉酱撒香葱烘烤焦香。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '调理面团 · 咸甜平衡和面',
        shortTitle: '和面',
        instruction: '依次投入高筋粉、细砂糖、酵母、全蛋液、牛奶、盐与黄油拌匀。',
        proTip: '咸口调理面包的糖量控制在 8%–10%，衬托火腿芝士不抢味。',
        ingredients: [
          { id: 'flour', name: '高筋面粉', amount: '250g', color: '#FAF3E3', type: 'powder' },
          { id: 'sugar', name: '细砂糖', amount: '22g', color: '#FFFFFF', type: 'powder' },
          { id: 'yeast', name: '干酵母', amount: '3g', color: '#D7B278', type: 'yeast' },
          { id: 'egg', name: '全蛋液', amount: '30g', color: '#F7C95C', type: 'liquid' },
          { id: 'milk', name: '冰牛奶', amount: '135g', color: '#FFFDF7', type: 'liquid' },
          { id: 'butter', name: '无盐黄油', amount: '22g', color: '#F9D876', type: 'butter' }
        ],
        targetStir: 100
      },
      {
        id: 'knead',
        type: 'knead',
        mode: 'windowpane',
        title: '揉出手套膜 · 蓬松支撑',
        shortTitle: '揉面',
        instruction: '反复推揉面团至 76%–96% 柔软透光手套膜。',
        proTip: '面团蓬松有弹性，才能托住厚厚芝士丝与火腿不塌陷！',
        idealMin: 76,
        idealMax: 96,
        overLimit: 104
      },
      {
        id: 'ferment',
        type: 'ferment',
        mode: 'standard',
        title: '28°C 温暖一次发酵',
        shortTitle: '发酵',
        instruction: '调至 28°C 发酵至 2 倍大，戳洞微缩。',
        proTip: '温暖发酵让面团自带温柔奶甜香。',
        defaultTemp: 25,
        minTemp: 18,
        maxTemp: 42,
        idealTempMin: 25,
        idealTempMax: 30,
        idealProgressMin: 74,
        idealProgressMax: 96
      },
      {
        id: 'shape',
        type: 'shape',
        mode: 'shio-roll',
        title: '裹入烟熏火腿 · 切花瓣造型',
        shortTitle: '卷火腿',
        instruction: '先点下方放上烟熏火腿片，再顺着向下卷起整形！',
        proTip: '卷起火腿后对折在中间切一刀翻开，立刻变身面包店招牌花瓣火腿包！',
        needsCore: true,
        coreName: '烟熏火腿片 (6片)'
      },
      {
        id: 'topping',
        type: 'topping',
        mode: 'egg-wash',
        title: '铺拉丝芝士 · 挤沙拉酱撒欧芹',
        shortTitle: '铺芝士',
        instruction: '来回滑动均匀铺满马苏里拉芝士与经典沙拉酱！',
        proTip: '铺满 72%–96% 刚刚好，烤出滋滋焦边拉丝！',
        idealMin: 72,
        idealMax: 96,
        overLimit: 110
      },
      {
        id: 'bake',
        type: 'bake',
        title: '185°C 烘烤 · 芝士滋滋焦香',
        shortTitle: '烘焙',
        instruction: '设定 185°C 烘烤约 15 分钟，烤至芝士微焦冒油出炉！',
        proTip: '推荐 180°C–192°C 烤 13–17 分钟。',
        defaultTemp: 165,
        defaultTime: 10,
        minTemp: 140,
        maxTemp: 235,
        minTime: 8,
        maxTime: 26,
        idealTempMin: 178,
        idealTempMax: 194,
        idealTimeMin: 13,
        idealTimeMax: 17,
        needsSteam: false
      }
    ],
    guide: {
      prepTime: '40 分钟',
      proofTime: '90 分钟',
      bakeSpec: '上下火 185°C · 中层 · 15 分钟',
      ingredients: [
        { name: '高筋面粉', grams: 250, note: '分 6 份约 75g/个' },
        { name: '细砂糖 + 盐 + 干酵母', grams: 29, note: '22g 糖 + 4g 盐 + 3g 酵母' },
        { name: '全蛋液 + 冰牛奶 + 黄油', grams: 187, note: '30g 蛋 + 135g 奶 + 22g 黄油' },
        { name: '烟熏火腿片 + 马苏里拉芝士碎', grams: 180, note: '6 片火腿 + 90g 芝士碎' },
        { name: '丘比香甜沙拉酱 + 葱花/欧芹碎', grams: 35, note: '表面拉丝焦香点缀' }
      ],
      instructions: [
        { title: '1. 揉出手套膜并一发', detail: '后油法揉至手套膜，28°C 发酵 55 分钟至 2 倍大，分割 6 份松弛 15 分钟。' },
        { title: '2. 裹火腿片翻花造型', detail: '面团擀圆放上一片火腿卷起，对折后在折痕中间切开不切断，向两侧翻开呈蝴蝶花瓣状。' },
        { title: '3. 二发铺芝士挤沙拉酱并烘烤', detail: '33°C 二发 35 分钟，刷蛋液铺满芝士碎，挤上 Z 字沙拉酱撒葱花，185°C 烤 15 分钟至焦香拉丝！' }
      ],
      tips: [
        '用香葱替代欧芹碎再撒点肉松，立刻秒变另一款爆款「香葱肉松火腿包」！'
      ]
    }
  },

  {
    id: 'pistachio-donut',
    itemType: 'bread',
    category: 'sweet',
    photo: '/assets/images/breads/pistachio-donut.jpg',
    name: '开心果奶油多拿滋',
    enName: 'Pistachio Cream Bomboloni',
    tagline: '金黄白腰线 · 爆浆西西里开心果',
    source: '参考意式生甜甜圈（Bomboloni）酵母面团与 165–170°C 恒温油炸标准工艺',
    difficulty: 3,
    difficultyText: '网红爆浆',
    estTime: '约 3 分钟体验',
    yieldText: '8 个爆浆多拿滋（50g/个）',
    accentColor: '#769A42',
    softBg: '#F1F7E8',
    badge: {
      id: 'badge_pistachio_donut',
      name: '翡翠甜圈勋章',
      subtitle: '黄金白腰线 · 多拿滋大师',
      ribbonColor: '#769A42',
      rimColor: '#C8E092'
    },
    intro: '圆滚滚的布里欧修多拿滋在 168°C 恒温油锅里炸出标志性白腰线，裹满细腻糖粒再狠狠灌入翠绿开心果鲜奶油！',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '布里欧修多拿滋 · 丰润和面',
        shortTitle: '和面',
        instruction: '依次投入高筋粉、砂糖、酵母、全蛋液、牛奶与黄油拌匀。',
        proTip: '高达 20% 蛋液与 15% 黄油让炸出的多拿滋像云朵一样轻盈不吸油！',
        ingredients: [
          { id: 'flour', name: '高筋面粉', amount: '250g', color: '#FAF3E3', type: 'powder' },
          { id: 'sugar', name: '细砂糖', amount: '30g', color: '#FFFFFF', type: 'powder' },
          { id: 'yeast', name: '耐高糖酵母', amount: '3.5g', color: '#D7B278', type: 'yeast' },
          { id: 'egg', name: '全蛋液', amount: '50g', color: '#F7C95C', type: 'liquid' },
          { id: 'milk', name: '冰牛奶', amount: '112g', color: '#FFFDF7', type: 'liquid' },
          { id: 'butter', name: '无盐黄油', amount: '35g', color: '#F9D876', type: 'butter' }
        ],
        targetStir: 100
      },
      {
        id: 'knead',
        type: 'knead',
        mode: 'windowpane',
        title: '揉出手套膜 · 炸出白腰线基础',
        shortTitle: '揉面',
        instruction: '推揉至 76%–96% 柔韧手套膜，入锅才会轻盈浮起！',
        proTip: '面筋撑得住气体，油炸时半浮在油面上才会形成漂亮的白色腰线！',
        idealMin: 76,
        idealMax: 96,
        overLimit: 104
      },
      {
        id: 'ferment',
        type: 'ferment',
        mode: 'standard',
        title: '30°C 充分醒发 · 轻如羽毛',
        shortTitle: '醒发',
        instruction: '调至 30°C 醒发至 2 倍大（轻盈浮油），戳洞缓慢微缩。',
        proTip: '垫着方形小油纸发酵，下油锅时连纸滑入完全不破坏饱满圆身！',
        defaultTemp: 26,
        minTemp: 18,
        maxTemp: 40,
        idealTempMin: 27,
        idealTempMax: 33,
        idealProgressMin: 74,
        idealProgressMax: 96
      },
      {
        id: 'bake',
        type: 'bake',
        isFry: true,
        title: '168°C 恒温油炸 · 爆浆灌开心果馅',
        shortTitle: '恒温炸',
        instruction: '精准调至油温 165°C–170°C、总炸时约 4 分钟（每面 2 分钟），炸出白腰线！',
        proTip: '油温低于 158°C 会狂吸油发腻，高于 178°C 外焦里生！165–170°C 最绝！',
        defaultTemp: 190,
        defaultTime: 6,
        minTemp: 135,
        maxTemp: 205,
        minTime: 1,
        maxTime: 9,
        idealTempMin: 162,
        idealTempMax: 174,
        idealTimeMin: 3,
        idealTimeMax: 5,
        needsSteam: false
      }
    ],
    guide: {
      prepTime: '40 分钟',
      proofTime: '90 分钟',
      bakeSpec: '恒温油炸 165°C–170°C · 每面约 1.5–2 分钟（共 3.5–4 分钟）',
      ingredients: [
        { name: '高筋面粉 + 细砂糖 + 盐 + 酵母', grams: 286, note: '250粉 + 30糖 + 2.5盐 + 3.5酵母' },
        { name: '全蛋液 + 冰牛奶 + 软化黄油', grams: 197, note: '50g 蛋 + 112g 奶 + 35g 黄油' },
        { name: '开心果鲜奶油：淡奶油 + 纯开心果酱 + 糖粉', grams: 245, note: '180g 奶油 + 45g 开心果酱 + 20g 糖粉打发' },
        { name: '表面裹糖：细砂糖 + 开心果碎', grams: 40, note: '炸好趁微温滚裹砂糖' }
      ],
      instructions: [
        { title: '1. 揉出手套膜一发与圆胚二发', detail: '揉出手套膜一发 55 分钟，分 8 份（约 50g）滚圆略压扁，分别放在小方形油纸上 30°C 二发 35 分钟至饱满轻盈。' },
        { title: '2. 168°C 恒温油炸出标志白腰线', detail: '油锅预热至 165°C–170°C，连油纸轻放入锅（10 秒后夹出油纸），中小火每面炸 1.5–2 分钟至两面金黄、中间呈现一圈白腰线捞出吸油。' },
        { title: '3. 裹细砂糖并注射爆浆开心果奶油', detail: '微温时裹匀细砂糖，彻底凉透后用筷子在侧面戳洞搅松，裱花嘴挤满冰凉翠绿开心果奶油，撒上烤碎开心果！' }
      ],
      tips: [
        '一定要等甜甜圈凉透再挤开心果淡奶油，不然热气会让淡奶油瞬间化水！',
        '把开心果酱换成浓稠酸奶奶油，就能一键变身「酸奶奶油多拿滋」！'
      ]
    }
  },

  {
    id: 'matcha-shio-pan',
    itemType: 'bread',
    category: 'butter',
    photo: '/assets/images/breads/matcha-shio-pan.jpg',
    name: '宇治抹茶海盐卷',
    enName: 'Uji Matcha Shio Pan',
    tagline: '翠绿抹茶卷 · 咸香焦脆黄油底',
    source: '参考日式海盐卷配方结合宇治抹茶保色低温工艺',
    difficulty: 2,
    difficultyText: '茶盐绝配',
    estTime: '约 3 分钟体验',
    yieldText: '6 个翠绿抹茶海盐卷',
    accentColor: '#638C3B',
    softBg: '#EFF6E8',
    badge: {
      id: 'badge_matcha_shio',
      name: '茶风海盐勋章',
      subtitle: '抹茶脆底 · 盐卷大师',
      ribbonColor: '#638C3B',
      rimColor: '#CBE098'
    },
    intro: '清苦回甘的宇治抹茶遇上咸香滋滋的焦脆有盐黄油底，再撒上几粒晶莹片状海盐，清爽解腻一口惊艳。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '宇治抹茶面团 · 拌匀成团',
        shortTitle: '和面',
        instruction: '依次投入高筋粉、宇治抹茶粉、细砂糖、酵母、冰牛奶与黄油拌匀。',
        proTip: '抹茶粉吸水性强，比原味海盐卷略多加 5–8g 牛奶更湿润！',
        ingredients: [
          { id: 'flour', name: '高筋面粉', amount: '240g', color: '#FAF3E3', type: 'powder' },
          { id: 'matcha', name: '宇治抹茶粉', amount: '10g', color: '#6F9B3D', type: 'powder' },
          { id: 'sugar', name: '细砂糖', amount: '22g', color: '#FFFFFF', type: 'powder' },
          { id: 'yeast', name: '干酵母', amount: '3g', color: '#D7B278', type: 'yeast' },
          { id: 'milk', name: '冰牛奶', amount: '172g', color: '#FFFDF7', type: 'liquid' },
          { id: 'butter', name: '软化黄油', amount: '20g', color: '#F9D876', type: 'butter' }
        ],
        targetStir: 100
      },
      {
        id: 'knead',
        type: 'knead',
        mode: 'windowpane',
        title: '低温揉出翠绿手套膜',
        shortTitle: '揉面',
        instruction: '反复推揉至 76%–96% 光滑柔韧的翠绿手套膜。',
        proTip: '保持冰凉面温不仅利于出膜，更能锁住抹茶翠绿光泽！',
        idealMin: 76,
        idealMax: 96,
        overLimit: 104
      },
      {
        id: 'roll',
        type: 'roll',
        mode: 'teardrop',
        title: '擀长水滴 · 延展均匀',
        shortTitle: '擀面',
        instruction: '上下轻柔拖动擀面杖，把抹茶面团擀成长倒三角面片。',
        proTip: '擀成 28cm 长均匀面片，卷出的海盐卷层次才胖胖对称！',
        idealMin: 75,
        idealMax: 98,
        overLimit: 108
      },
      {
        id: 'shape',
        type: 'shape',
        mode: 'shio-roll',
        title: '裹入冰有盐黄油 · 向下滚卷',
        shortTitle: '卷形',
        instruction: '先放入冰冻有盐黄油棒，再顺着从上往下滚动卷紧！',
        proTip: '收口朝下压紧，让黄油在底部煎出茶香焦脆底壳。',
        needsCore: true,
        coreName: '冰冻有盐黄油棒 (8g)'
      },
      {
        id: 'topping',
        type: 'topping',
        mode: 'water-salt',
        title: '喷水润皮 · 撒马尔顿海盐',
        shortTitle: '撒盐',
        instruction: '先喷一层细水雾，再轻点抹茶卷撒 4–8 粒片状海盐！',
        proTip: '晶莹白海盐落在翠绿抹茶表皮上颜值超高，4–8 粒咸度刚好。',
        idealMinCount: 4,
        idealMaxCount: 9,
        tooManyCount: 13
      },
      {
        id: 'bake',
        type: 'bake',
        title: '195°C 保色脆底烘烤',
        shortTitle: '烘焙',
        instruction: '设定 195°C 烘烤约 15 分钟，煎脆底部同时保留翠绿茶色！',
        proTip: '比原味略降 5°C（190°C–200°C / 13–17分钟），中途盖锡纸不焦黄。',
        defaultTemp: 175,
        defaultTime: 11,
        minTemp: 145,
        maxTemp: 240,
        minTime: 7,
        maxTime: 30,
        idealTempMin: 186,
        idealTempMax: 204,
        idealTimeMin: 13,
        idealTimeMax: 18,
        needsSteam: false
      }
    ],
    guide: {
      prepTime: '40 分钟',
      proofTime: '90 分钟',
      bakeSpec: '上下火 195°C · 中层 · 15 分钟（第7分钟盖锡纸保绿）',
      ingredients: [
        { name: '日式高筋粉 + 宇治抹茶粉', grams: 250, note: '240g 高粉 + 10g 宇治抹茶粉' },
        { name: '细砂糖 + 细海盐 + 干酵母', grams: 29, note: '22g 糖 + 4g 盐 + 3g 酵母' },
        { name: '冰牛奶 + 无盐黄油（揉面）', grams: 192, note: '172g 奶 + 20g 黄油' },
        { name: '冷冻有盐黄油棒 + 马尔顿海盐', grams: 51, note: '6条×8g 内馅 + 3g 装饰海盐' }
      ],
      instructions: [
        { title: '1. 抹茶和面与一发', detail: '抹茶粉与高粉混匀后油法揉出手套膜，28°C 一发 55 分钟至 2 倍大，分割搓水滴松弛 20 分钟。' },
        { title: '2. 擀成长三角卷入冰黄油', detail: '擀成长 28cm 倒三角，宽头放 8g 冷冻有盐黄油棒自然卷起，收口朝下。' },
        { title: '3. 二发撒盐与 195°C 保色脆烤', detail: '32°C 二发 35 分钟，喷水撒马尔顿海盐，195°C 烤 15 分钟（后半程盖锡纸保绿），底部煎得焦脆金黄出炉！' }
      ],
      tips: [
        '还可以在包有盐黄油时顺手夹一小块白巧克力或蜜红豆，口感层次瞬间升级！'
      ]
    }
  },

  {
    id: 'wholewheat-cheese-bagel',
    itemType: 'bread',
    category: 'artisan',
    photo: '/assets/images/breads/wholewheat-cheese-bagel.jpg',
    name: '奶油奶酪全麦贝果',
    enName: 'Whole Wheat Cream Cheese Bagel',
    tagline: '全麦弹韧环 · 爆心冰奶酪',
    source: '参考纽约经典全麦夹心贝果 58% 水合比与糖水煮皮工艺',
    difficulty: 2,
    difficultyText: '减脂饱腹',
    estTime: '约 3 分钟体验',
    yieldText: '6 个爆心奶酪全麦贝果',
    accentColor: '#A66C3C',
    softBg: '#F8EFE3',
    badge: {
      id: 'badge_ww_bagel',
      name: '麦韵奶酪环勋章',
      subtitle: '全麦夹心 · 贝果匠人',
      ribbonColor: '#A66C3C',
      rimColor: '#E5BE78'
    },
    intro: '30% 石磨全麦粉赋予浓郁谷物香气，卷环时直接把酸甜奶油奶酪夹进面环内部，煮糖水烤出红亮 Q 弹脆壳。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '全麦低水合 · 扎实拌匀',
        shortTitle: '和面',
        instruction: '倒入高筋粉、全麦粉、细砂糖、酵母、清水与海盐拌匀。',
        proTip: '因为含 30% 全麦粉，水量比原味贝果稍增至 58% 刚好柔软有嚼劲！',
        ingredients: [
          { id: 'flour', name: '高筋面粉', amount: '175g', color: '#FAF3E3', type: 'powder' },
          { id: 'wholewheat', name: '石磨全麦粉', amount: '75g', color: '#D7B996', type: 'powder' },
          { id: 'sugar', name: '红糖/细砂糖', amount: '14g', color: '#FFFFFF', type: 'powder' },
          { id: 'yeast', name: '干酵母', amount: '3g', color: '#D7B278', type: 'yeast' },
          { id: 'water', name: '常温清水', amount: '145g', color: '#E8F4FA', type: 'liquid' },
          { id: 'salt', name: '细海盐', amount: '4g', color: '#EBF4F7', type: 'salt' }
        ],
        targetStir: 100
      },
      {
        id: 'knead',
        type: 'knead',
        mode: 'smooth',
        title: '扎实揉面 · 弹韧麦香',
        shortTitle: '揉面',
        instruction: '推揉至 68%–90% 光滑富有韧性即可，无需薄手套膜。',
        proTip: '面团细腻不粗糙就能煮出光滑亮面！',
        idealMin: 68,
        idealMax: 90,
        overLimit: 100
      },
      {
        id: 'shape',
        type: 'shape',
        mode: 'bagel-ring',
        title: '卷入奶油奶酪 · 捏紧贝果圈',
        shortTitle: '包奶酪',
        instruction: '先点下方挤上顺滑奶油奶酪馅，再绕圆滑动捏紧收口成环！',
        proTip: '接口一定要包紧捏死，不然下糖水锅会把奶油奶酪煮出来哦！',
        needsCore: true,
        coreName: '低糖奶油奶酪条 (28g)'
      },
      {
        id: 'topping',
        type: 'topping',
        mode: 'bagel-boil',
        title: '90°C 糖水烫煮 · 撒燕麦芝麻',
        shortTitle: '煮皮',
        instruction: '务必先点“糖水烫煮”两面各 30 秒，再点贝果撒香烤芝麻！',
        proTip: '糖水烫皮是贝果弹韧发亮的唯一秘诀，忘了烫皮就会变哑光干硬圈！',
        idealMinCount: 4,
        idealMaxCount: 12,
        tooManyCount: 18
      },
      {
        id: 'bake',
        type: 'bake',
        title: '210°C 高温烘烤 · 麦香四溢',
        shortTitle: '烘焙',
        instruction: '设定 210°C 烘烤约 16 分钟，烤出油亮琥珀全麦贝果！',
        proTip: '推荐 200°C–220°C 烤 14–19 分钟。',
        defaultTemp: 180,
        defaultTime: 12,
        minTemp: 150,
        maxTemp: 245,
        minTime: 8,
        maxTime: 30,
        idealTempMin: 200,
        idealTempMax: 220,
        idealTimeMin: 14,
        idealTimeMax: 19,
        needsSteam: false
      }
    ],
    guide: {
      prepTime: '40 分钟',
      proofTime: '35 分钟（仅一次发酵）',
      bakeSpec: '上下火 210°C · 中层 · 16 分钟',
      ingredients: [
        { name: '高筋面粉 + 石磨全麦粉', grams: 250, note: '175g 高粉 + 75g 全麦粉' },
        { name: '红糖 + 海盐 + 干酵母 + 清水', grams: 166, note: '14g 糖 + 4g 盐 + 3g 酵母 + 145g 水' },
        { name: '奶酪夹馅：奶油奶酪 + 糖粉 + 蔓越莓碎', grams: 190, note: '160g 奶酪 + 15g 糖 + 15g 果干拌匀' },
        { name: '煮贝果红糖水：清水 1000g + 红糖 40g', grams: 40, note: '红糖煮水表皮更红亮' }
      ],
      instructions: [
        { title: '1. 揉至光滑紧实并松弛', detail: '所有主料揉成光滑弹性面团，直接均分 6 份滚圆松弛 15 分钟。' },
        { title: '2. 擀片挤奶油奶酪卷条接环', detail: '擀成 20×12cm 长方形，挤一条 28g 奶油奶酪馅紧卷捏死接缝，再将一头压扁包住另一头捏紧成圆环。' },
        { title: '3. 30°C 醒发与 90°C 红糖水烫煮', detail: '30°C 醒发 30 分钟，90°C 微沸红糖水两面各煮 30 秒捞出沥干，撒白芝麻/燕麦片。' },
        { title: '4. 210°C 烘烤 16 分钟', detail: '210°C 烤 15–17 分钟至麦香四溢红棕发亮，切片自带爆心奶油奶酪！' }
      ],
      tips: [
        '奶油奶酪馅提前装裱花袋挤成一条直线，包起来最均匀完全不粘手！'
      ]
    }
  },

  {
    id: 'german-pretzel',
    itemType: 'bread',
    category: 'artisan',
    photo: '/assets/images/breads/german-pretzel.jpg',
    name: '德国布雷兹碱水结',
    enName: 'German Laugen Pretzel',
    tagline: '4% 冰碱水浸泡 · 枣红亮皮碱香',
    source: '参考德国巴伐利亚传统 Laugengebäck 4% NaOH 烘焙碱标准工艺',
    difficulty: 3,
    difficultyText: '德式硬核',
    estTime: '约 3 分钟体验',
    yieldText: '6 个经典巴伐利亚碱水结（75g/个）',
    accentColor: '#7A3E1D',
    softBg: '#F6EAE1',
    badge: {
      id: 'badge_pretzel',
      name: '巴伐利亚结勋章',
      subtitle: '4% 碱水工艺 · 碱水大师',
      ribbonColor: '#7A3E1D',
      rimColor: '#DFB164'
    },
    intro: '低水合紧实面团搓出中间鼓、两头细的经典布雷兹扭结，冻硬后浸入 4% 冰烘焙碱水 20 秒，烤出油亮枣红壳与独特焦糖碱香。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '53% 低水合 · 德式紧实和面',
        shortTitle: '和面',
        instruction: '依次投入高筋粉、冰水、酵母、细盐与少量黄油拌匀。',
        proTip: '正宗德国碱水结零糖、低水合（52–54%），面团干爽紧实才好搓出细长手臂！',
        ingredients: [
          { id: 'flour', name: '高筋面粉', amount: '250g', color: '#FAF3E3', type: 'powder' },
          { id: 'water', name: '冰清水', amount: '132g', color: '#E8F4FA', type: 'liquid' },
          { id: 'yeast', name: '低糖酵母', amount: '3g', color: '#D7B278', type: 'yeast' },
          { id: 'salt', name: '细海盐', amount: '5g', color: '#EBF4F7', type: 'salt' },
          { id: 'butter', name: '无盐黄油', amount: '12g', color: '#F9D876', type: 'butter' }
        ],
        targetStir: 100
      },
      {
        id: 'knead',
        type: 'knead',
        mode: 'smooth',
        title: '紧实揉面 · 光滑有嚼劲',
        shortTitle: '揉面',
        instruction: '揉至 65%–88% 光滑细腻面团即可，无需拉薄手套膜。',
        proTip: '碱水包追求扎实弹韧的德式麦香，揉光滑即可进入整形！',
        idealMin: 65,
        idealMax: 88,
        overLimit: 98
      },
      {
        id: 'shape',
        type: 'shape',
        mode: 'pretzel-twist',
        title: '搓两头细长条 · 交叉打布雷兹结',
        shortTitle: '打结',
        instruction: '顺着扭结轨迹滑动，将中间鼓两头细的面条交叉拧两圈贴成碱水结！',
        proTip: '两端贴合在胖肚子的 10 点和 2 点方向按紧，泡碱水时才不会散开！',
        needsCore: false
      },
      {
        id: 'topping',
        type: 'topping',
        mode: 'lye-bath',
        title: '4% 冰碱水浸泡 · 割肚撒粗岩盐',
        shortTitle: '泡碱水',
        instruction: '务必先点“浸入 4% 冰碱水 20 秒”，再轻点胖肚子撒几粒粗烘焙岩盐！',
        proTip: '4% 碱水浸泡是枣红亮皮与碱香味的全部灵魂！忘了泡碱水会烤成惨白普通包！',
        idealMinCount: 4,
        idealMaxCount: 10,
        tooManyCount: 15
      },
      {
        id: 'bake',
        type: 'bake',
        title: '205°C 高温烘烤 · 枣红爆口',
        shortTitle: '烘焙',
        instruction: '设定 205°C 烘烤约 16 分钟，碱水反应瞬间绽放油亮枣红壳！',
        proTip: '推荐 200°C–215°C 烤 14–18 分钟，切口处绽放出雪白爆口对比超迷人！',
        defaultTemp: 175,
        defaultTime: 11,
        minTemp: 150,
        maxTemp: 245,
        minTime: 8,
        maxTime: 30,
        idealTempMin: 196,
        idealTempMax: 215,
        idealTimeMin: 14,
        idealTimeMax: 19,
        needsSteam: false
      }
    ],
    guide: {
      prepTime: '45 分钟',
      proofTime: '室温醒发 30 分钟 + 冷冻定型 30 分钟',
      bakeSpec: '上下火 205°C · 中层 · 16 分钟',
      ingredients: [
        { name: '高筋面粉', grams: 250, note: '分 6 份约 75g/个' },
        { name: '冰饮用水', grams: 132, note: '53% 低水合更紧实好搓' },
        { name: '细海盐 + 干酵母 + 无盐黄油', grams: 20, note: '5g 盐 + 3g 酵母 + 12g 黄油' },
        { name: '4% 烘焙碱水：冰水 500g + 食品级 NaOH 20g', grams: 20, note: '必须将碱缓缓倒入冷水中，戴手套操作！' },
        { name: '烘焙耐烤粗岩盐（Pretzel Salt）', grams: 5, note: '普通细盐烤会融化，需用粗岩盐' }
      ],
      instructions: [
        { title: '1. 低水合揉光滑与免一发松弛', detail: '所有材料揉成光滑干爽面团，均分 6 份滚圆略松弛 15 分钟。' },
        { title: '2. 搓成中间鼓两头细并打布雷兹结', detail: '搓成约 45cm 中间粗两头细的长条，摆成 U 形，两端交叉拧两圈翻折按压在胖肚子两侧。' },
        { title: '3. 醒发后冷冻 30 分钟冻硬表皮', detail: '室温醒发 30 分钟后移入冷冻室冻 30 分钟，表皮硬挺后浸碱水才不易变形！' },
        { title: '4. 戴手套浸 4% 冰碱水 20 秒与 205°C 烘烤', detail: '戴橡胶手套将冻硬生胚浸入 4% 冰碱水 20 秒捞出沥干（勿用铝烤盘，垫油纸），胖肚子划一刀深口撒粗岩盐，205°C 烤 16 分钟至油亮枣红色！' }
      ],
      tips: [
        '安全红线：配碱水永远是“碱入水”而非“水倒碱”，全程戴橡胶手套；碱在高温烘烤后会完全反应转化，成品安全美味！',
        '若家中没有烘焙碱，可将小苏打 150°C 烤 1 小时变碳酸钠后煮 5% 热水烫 30 秒替代。'
      ]
    }
  },

  {
    id: 'neapolitan-pizza',
    itemType: 'bread',
    category: 'artisan',
    photo: '/assets/images/breads/neapolitan-pizza.jpg',
    name: '意式玛格丽特披萨',
    enName: 'Neapolitan Margherita Pizza',
    tagline: 'AVPN 60%水合 · 豹纹脆边拉丝',
    source: '参考意大利真那不勒斯披萨协会（AVPN）官方 00号粉 60% 水合标准',
    difficulty: 2,
    difficultyText: '高温窑烤',
    estTime: '约 3 分钟体验',
    yieldText: '2 张 10 寸正宗薄底披萨（250g/张）',
    accentColor: '#C4452B',
    softBg: '#FBECE8',
    badge: {
      id: 'badge_pizza',
      name: '那不勒斯窑章',
      subtitle: '豹纹脆边 · 披萨大师',
      ribbonColor: '#C4452B',
      rimColor: '#F2BC64'
    },
    intro: '遵循 AVPN 协会传统零油零糖配方！手拍推开薄底留出蓬松气鼓厚边，铺酸甜番茄酱、水牛马苏里拉与罗勒，245°C 高温烤出豹纹焦斑。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: 'AVPN 极简四料 · 60% 水合',
        shortTitle: '和面',
        instruction: '倒入意大利 00 号/高筋粉、冷水、极少量酵母与海盐拌匀。',
        proTip: '正宗 AVPN 那不勒斯披萨严禁加糖和油，只靠 00 号面粉、水、盐、酵母成就麦香！',
        ingredients: [
          { id: 'flour', name: '意大利00号/高筋粉', amount: '310g', color: '#FAF3E3', type: 'powder' },
          { id: 'water', name: '冷水(60%水合)', amount: '186g', color: '#E8F4FA', type: 'liquid' },
          { id: 'yeast', name: '微量干酵母', amount: '1.5g', color: '#D7B278', type: 'yeast' },
          { id: 'salt', name: '细海盐', amount: '8g', color: '#EBF4F7', type: 'salt' }
        ],
        targetStir: 100
      },
      {
        id: 'knead',
        type: 'knead',
        mode: 'smooth',
        title: '揉出细腻延展面团',
        shortTitle: '揉面',
        instruction: '推揉至 72%–94% 光滑柔韧状态，手拍开饼不破皮！',
        proTip: '延展性好才能徒手把披萨拉薄而不回缩撕裂。',
        idealMin: 72,
        idealMax: 94,
        overLimit: 104
      },
      {
        id: 'ferment',
        type: 'ferment',
        mode: 'standard',
        title: '低温慢发 · 积蓄大气孔',
        shortTitle: '慢发',
        instruction: '调至 22°C–25°C 慢发酵至饱满柔软，轻触弹性十足。',
        proTip: '真实厨房推荐 4°C 冰箱冷藏发酵 24 小时，麦香与消化度翻倍！',
        defaultTemp: 26,
        minTemp: 18,
        maxTemp: 38,
        idealTempMin: 20,
        idealTempMax: 26,
        idealProgressMin: 74,
        idealProgressMax: 96
      },
      {
        id: 'shape',
        type: 'shape',
        mode: 'pizza-stretch',
        title: '手拍推开薄底 · 保留蓬松气鼓边',
        shortTitle: '手拍开饼',
        instruction: '绕圈向外轻推面团，拍出中间薄、外圈一圈鼓边的经典披萨底！',
        proTip: '千万别用擀面杖把外圈压扁！把气体全推到外圈才能烤出空心焦脆豹纹边！',
        needsCore: false
      },
      {
        id: 'topping',
        type: 'topping',
        mode: 'pizza-top',
        title: '抹圣马扎诺番茄酱 · 铺芝士罗勒',
        shortTitle: '铺酱芝士',
        instruction: '在饼底中心画圈抹匀红番茄酱并铺上马苏里拉与新鲜罗勒叶！',
        proTip: '铺满 72%–96% 记得留出外圈 2cm 空白边，酱汁别抹太厚以免烤出水湿底！',
        idealMin: 72,
        idealMax: 96,
        overLimit: 108
      },
      {
        id: 'bake',
        type: 'bake',
        title: '245°C 极限高温 · 极速烤豹纹',
        shortTitle: '高温烤',
        instruction: '将家用烤箱开到最高温 245°C 极速快烤 9 分钟！',
        proTip: '披萨讲究极高温短时（235°C–250°C / 7–11分钟）外边出豹纹、芝士沸腾拉丝！',
        defaultTemp: 200,
        defaultTime: 16,
        minTemp: 170,
        maxTemp: 255,
        minTime: 5,
        maxTime: 24,
        idealTempMin: 232,
        idealTempMax: 252,
        idealTimeMin: 7,
        idealTimeMax: 11,
        needsSteam: false
      }
    ],
    guide: {
      prepTime: '30 分钟',
      proofTime: '室温 4 小时（或 4°C 冷藏慢发 24 小时）',
      bakeSpec: '家用最高温 245°C–250°C · 预热石板 · 8–10 分钟',
      ingredients: [
        { name: '意大利 00 号披萨粉（或高筋粉）', grams: 310, note: '分 2 个 250g 面团球' },
        { name: '冷水', grams: 186, note: '严格遵循 AVPN 60% 水合比' },
        { name: '细海盐 + 极少量干酵母', grams: 9.5, note: '8g 海盐 + 1.5g 干酵母（隔夜冷藏减至 0.5g）' },
        { name: '意式整颗去皮番茄罐头 + 少许盐', grams: 140, note: '徒手捏碎即可无需熬煮' },
        { name: '鲜马苏里拉奶酪 + 新鲜罗勒叶 + 橄榄油', grams: 160, note: '鲜奶酪提前厨房纸吸干水分' }
      ],
      instructions: [
        { title: '1. AVPN 四料和面与低温慢发', detail: '面粉、冷水、酵母与海盐揉至光滑有弹性，室温发 2 小时后分 2 份滚圆，冷藏发酵 12–24 小时（回温 1 小时再整形）。' },
        { title: '2. 徒手按压推边（忌擀面杖）', detail: '撒手粉从中心向外轻轻按压，把空气全部推到外圈 2cm 处形成气鼓边，轻拎旋转拉伸成 10 寸薄底。' },
        { title: '3. 抹番茄酱铺鲜芝士与 245°C 极速烘烤', detail: '抹一勺生捏番茄酱，撕上鲜马苏里拉、放罗勒叶淋一丝初榨橄榄油，滑入提前 250°C 预热半小时的石板烤 8–10 分钟出豹纹即可！' }
      ],
      tips: [
        '没有披萨石板可以把厚烤盘倒扣放进烤箱最上层一起 250°C 预热 30 分钟，底脆效果飙升！'
      ]
    }
  }
];

module.exports = {
  EXTRA_BREADS
};

  },
  "data/cakes.js": function(require, module, exports) {
/**
 * 小美面包坊 · 6款经典人气蛋糕完整配方与互动数据
 * 所有配比、温度与工艺均严格查证自权威烘焙食谱并标明参考来源
 */

const CAKES = [
  {
    id: 'basque-cheesecake',
    itemType: 'cake',
    category: 'cake-cheese',
    photo: '/assets/images/breads/basque-cheesecake.jpg',
    name: '巴斯克烧芝士蛋糕',
    enName: 'Basque Burnt Cheesecake',
    tagline: '焦黑琥珀外皮 · 半熟流心内芯',
    source: '参考西班牙圣塞巴斯蒂安 La Viña 餐厅公开原版配方（6寸圆模折算）',
    difficulty: 1,
    difficultyText: '零失败入门',
    estTime: '约 2 分钟体验',
    yieldText: '1 个 6 寸圆模（约 850g）',
    accentColor: '#9E4B1E',
    softBg: '#FBF0E4',
    badge: {
      id: 'badge_basque',
      name: '圣塞焦糖勋章',
      subtitle: '焦香流心 · 巴斯克大师',
      ribbonColor: '#9E4B1E',
      rimColor: '#F0BD68'
    },
    intro: '源自西班牙 La Viña 酒馆，230°C 猛火烤出标志性焦黑琥珀表皮，切开却是冰凉丝滑的半熟流心芝士。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '室温软化 · 顺滑混合芝士糊',
        shortTitle: '调糊',
        instruction: '依次投入奶油奶酪、细砂糖、全蛋液、淡奶油与低粉，顺滑画圈拌匀。',
        proTip: '巴斯克面糊切忌高速打入过多空气，温和画圈拌至丝滑无颗粒即可！',
        ingredients: [
          { id: 'creamcheese', name: '奶油奶酪', amount: '450g', color: '#FCF6E8', type: 'butter' },
          { id: 'sugar', name: '细砂糖', amount: '100g', color: '#FFFFFF', type: 'powder' },
          { id: 'egg', name: '常温全蛋(3颗)', amount: '150g', color: '#F7C95C', type: 'liquid' },
          { id: 'cream', name: '高脂淡奶油', amount: '240g', color: '#FFFDF7', type: 'liquid' },
          { id: 'flour', name: '低筋面粉', amount: '15g', color: '#FAF3E3', type: 'powder' }
        ],
        targetStir: 100
      },
      {
        id: 'shape',
        type: 'shape',
        mode: 'batter-pour',
        title: '铺揉皱油纸 · 过筛入 6 寸模',
        shortTitle: '入模',
        instruction: '先点下方铺好揉皱烘焙油纸，再滑动倒入芝士面糊并震出大气泡！',
        proTip: '把油纸揉皱再铺进模具，能烤出巴斯克最经典粗犷的自然褶皱裙边。',
        needsCore: true,
        coreName: '揉皱防粘烘焙油纸'
      },
      {
        id: 'bake',
        type: 'bake',
        title: '230°C 高温猛火 · 烤出焦斑流心',
        shortTitle: '高温烤',
        instruction: '设定 230°C 烘烤约 28 分钟，表面焦黑、中心微晃时出炉！',
        proTip: '巴斯克必须高温短时（225°C–235°C / 26–32分钟）才能外焦黑、内流心！',
        defaultTemp: 190,
        defaultTime: 22,
        minTemp: 160,
        maxTemp: 250,
        minTime: 12,
        maxTime: 45,
        idealTempMin: 222,
        idealTempMax: 238,
        idealTimeMin: 26,
        idealTimeMax: 32,
        needsSteam: false
      }
    ],
    guide: {
      prepTime: '20 分钟',
      proofTime: '冷藏定型 4–6 小时',
      bakeSpec: '上下火 230°C · 中层 · 28–30 分钟',
      ingredients: [
        { name: '全脂奶油奶酪（Kiri/费城）', grams: 450, note: '彻底室温软化' },
        { name: '细砂糖', grams: 100, note: '帮助表皮焦糖化上色' },
        { name: '常温大号全蛋（约 3 颗）', grams: 150, note: '分 3 次拌入防油水分离' },
        { name: '动物淡奶油（乳脂 ≥ 35%）', grams: 240, note: '常温状态更易乳化' },
        { name: '低筋面粉（或玉米淀粉 12g）', grams: 15, note: '过筛拌入稳定结构' },
        { name: '鲜柠檬汁 + 香草精', grams: 10, note: '清新解腻提香' }
      ],
      instructions: [
        { title: '1. 顺滑乳化奶油奶酪', detail: '室温软化的奶油奶酪加细砂糖，用刮刀按压拌匀至丝滑膏状（勿用打蛋器高速搅打充气）。' },
        { title: '2. 分次加蛋与淡奶油', detail: '分 3 次加入常温全蛋液，每次拌匀后再加下一次；随后倒入淡奶油与柠檬汁轻柔搅匀。' },
        { title: '3. 筛入低粉并过筛入模', detail: '筛入 15g 低筋面粉拌至无干粉。将面糊过筛一遍倒入铺好揉皱油纸的 6 寸圆模，轻震 2 下震破表面气泡。' },
        { title: '4. 230°C 高温烘烤至中心颤动', detail: '放入充分预热至 230°C 的烤箱中层烤 28–30 分钟，表面呈深焦琥珀色、晃动模具中心像布丁般颤动即可出炉。' },
        { title: '5. 彻底放凉后冷藏隔夜', detail: '连模室温彻底放凉后冷藏至少 4 小时，用热水烫过的刀切块，即可享受冰凉绵密流心！' }
      ],
      tips: [
        '想要更明显的半熟流心，230°C 烤 26 分钟即可出炉；喜欢扎实绵密可烤至 32 分钟。',
        '所有食材务必回温至室温！冰鸡蛋直接加进奶酪里极易结粒油水分离。'
      ]
    }
  },

  {
    id: 'japanese-cheesecake',
    itemType: 'cake',
    category: 'cake-cheese',
    photo: '/assets/images/breads/japanese-cheesecake.jpg',
    name: '日式云朵轻乳酪蛋糕',
    enName: 'Japanese Soufflé Cheesecake',
    tagline: '水浴慢烤 · 入口即化舒芙蕾感',
    source: '参考日式经典舒芙蕾轻乳酪 6 寸水浴标准配方',
    difficulty: 3,
    difficultyText: '控温匠心',
    estTime: '约 4 分钟体验',
    yieldText: '1 个 6 寸圆模',
    accentColor: '#DF9E48',
    softBg: '#FFF8E6',
    badge: {
      id: 'badge_souffle_cheese',
      name: '云朵乳酪勋章',
      subtitle: '水浴零裂 · 轻乳酪大师',
      ribbonColor: '#DF9E48',
      rimColor: '#F7D882'
    },
    intro: '湿性蛋白霜与温热乳酪蛋黄糊轻柔翻拌，在 150°C 水浴蒸汽中慢烤出零裂纹的云朵口感，凑近能听见沙沙气泡声。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '隔水融化 · 调制乳酪蛋黄糊',
        shortTitle: '乳酪糊',
        instruction: '投入奶油奶酪、牛奶、黄油、蛋黄与低粉，画圈拌成细腻乳酪糊。',
        proTip: '真实操作中 50°C 隔水融化奶酪与黄油，过筛一遍能让组织细腻如丝绸。',
        ingredients: [
          { id: 'creamcheese', name: '奶油奶酪', amount: '125g', color: '#FCF6E8', type: 'butter' },
          { id: 'milk', name: '全脂牛奶', amount: '70g', color: '#FFFDF7', type: 'liquid' },
          { id: 'butter', name: '无盐黄油', amount: '30g', color: '#F9D876', type: 'butter' },
          { id: 'egg', name: '蛋黄(3颗)', amount: '55g', color: '#F7C95C', type: 'liquid' },
          { id: 'flour', name: '低粉+玉米淀粉', amount: '40g', color: '#FAF3E3', type: 'powder' }
        ],
        targetStir: 100
      },
      {
        id: 'whip',
        type: 'whip',
        mode: 'soft-peak',
        title: '打发蛋白霜 · 湿性大弯钩',
        shortTitle: '打蛋白',
        instruction: '快速来回滑动打蛋器，把冰蛋白打发至“湿性大弯钩”区间（68%–86%）！',
        proTip: '关键！轻乳酪千万别打成硬性尖角，打过头超过 92% 入炉必炸裂！',
        idealMin: 68,
        idealMax: 86,
        overLimit: 93
      },
      {
        id: 'fold',
        type: 'fold',
        title: 'J 字轻柔翻拌 · 严防消泡',
        shortTitle: '翻拌',
        instruction: '用手指慢速温和画 J 字翻拌融合面糊，切忌快速乱搅消泡！',
        proTip: '刮刀从 2 点钟切入抄底翻起，动作轻柔匀速，保留蛋白霜细腻气泡。',
        idealMin: 76,
        idealMax: 98
      },
      {
        id: 'bake',
        type: 'bake',
        title: '150°C 水浴慢烤 · 零裂纹婴儿肌',
        shortTitle: '水浴烤',
        instruction: '调至 150°C 慢烤约 58 分钟，务必开启“♨️ 水浴烤盘注水”！',
        proTip: '没有水浴恒温保湿，轻乳酪表面会迅速结皮开裂成大峡谷！',
        defaultTemp: 175,
        defaultTime: 40,
        minTemp: 130,
        maxTemp: 210,
        minTime: 25,
        maxTime: 75,
        idealTempMin: 145,
        idealTempMax: 158,
        idealTimeMin: 52,
        idealTimeMax: 65,
        needsSteam: false,
        needsWaterBath: true
      }
    ],
    guide: {
      prepTime: '35 分钟',
      proofTime: '焖炉 30 分钟 + 冷藏 4 小时',
      bakeSpec: '水浴法 · 160°C 25分转 140°C 40分（综合均温约 150°C 60分）',
      ingredients: [
        { name: '奶油奶酪', grams: 125, note: '室温软化' },
        { name: '无盐黄油', grams: 30, note: '与奶酪一同隔水融化' },
        { name: '全脂牛奶', grams: 70, note: '温热融合' },
        { name: '蛋黄（3 颗大号蛋）', grams: 55, note: '分蛋时蛋白不可混入蛋黄' },
        { name: '低筋面粉 + 玉米淀粉', grams: 40, note: '30g 低粉 + 10g 玉米淀粉过筛' },
        { name: '冰蛋白（3 颗大号蛋）', grams: 105, note: '冷冻至边缘微结冰渣更稳' },
        { name: '细砂糖 + 几滴柠檬汁', grams: 50, note: '分 3 次加入蛋白打至大弯钩' }
      ],
      instructions: [
        { title: '1. 隔水制作丝滑乳酪蛋黄糊', detail: '奶油奶酪、黄油与牛奶隔 50°C 温水搅拌至无颗粒顺滑，离火加入蛋黄拌匀，筛入粉类Z字拌匀并过筛备用。' },
        { title: '2. 打发湿性大弯钩蛋白霜', detail: '冰蛋白加柠檬汁，分 3 次加细砂糖中低速打至细腻有光泽、提起打蛋头呈柔软大弯钩（约 7 分发）。' },
        { title: '3. 分次 J 字翻拌入模', detail: '先取 1/3 蛋白霜与乳酪糊拌匀，倒回剩余蛋白霜中 J 字轻柔翻拌，倒入包好双层锡纸（防进水）的 6 寸模具。' },
        { title: '4. 水浴法低温慢烤', detail: '烤盘注入 1.5cm 深 60°C 温水放入烤箱下层，先 160°C 烤 25 分钟定型上色，再转 140°C 烤 40 分钟。' },
        { title: '5. 虚掩炉门焖凉防缩腰', detail: '关火后炉门夹一根木勺留小缝焖 30 分钟慢慢降温，取出脱模冷藏 4 小时后风味最佳！' }
      ],
      tips: [
        '轻乳酪开裂三大元凶：蛋白打太硬、炉温太高、忘了水浴注水！',
        '如果是活底模具，外面一定要包两层厚重型锡纸，否则水浴进水底会湿烂。'
      ]
    }
  },

  {
    id: 'chiffon-cake',
    itemType: 'cake',
    category: 'cake-sponge',
    photo: '/assets/images/breads/chiffon-cake.jpg',
    name: '经典香草戚风蛋糕',
    enName: 'Vanilla Chiffon Cake',
    tagline: '极致蓬松弹性 · 柔和蛋奶香',
    source: '参考日本烘焙名师小嶋留味子（Rumi Kojima）6 寸戚风黄金配比',
    difficulty: 3,
    difficultyText: '气疯试金石',
    estTime: '约 3 分钟体验',
    yieldText: '1 个 6 寸中空/圆模',
    accentColor: '#E09A48',
    softBg: '#FFF6E5',
    badge: {
      id: 'badge_chiffon',
      name: '不塌云端勋章',
      subtitle: '硬性尖角 · 戚风征服者',
      ribbonColor: '#E09A48',
      rimColor: '#F6CE76'
    },
    intro: '烘焙人必考的“七疯蛋糕”！玉米油与牛奶彻底乳化，搭配紧实有弹性的小尖角蛋白霜，烤出按压秒回弹的云朵组织。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '水油乳化 · 后蛋法蛋黄糊',
        shortTitle: '乳化',
        instruction: '依次加入玉米油、牛奶、低筋粉与蛋黄，充分搅拌乳化成顺滑蛋黄糊。',
        proTip: '油和奶要先彻底乳化成浓稠酸奶状，再筛入低粉画 Z 字拌匀防起筋！',
        ingredients: [
          { id: 'oil', name: '无味玉米油', amount: '25g', color: '#F7D86A', type: 'liquid' },
          { id: 'milk', name: '全脂牛奶', amount: '35g', color: '#FFFDF7', type: 'liquid' },
          { id: 'flour', name: '低筋面粉', amount: '55g', color: '#FAF3E3', type: 'powder' },
          { id: 'egg', name: '蛋黄(3颗)', amount: '55g', color: '#F7C95C', type: 'liquid' }
        ],
        targetStir: 100
      },
      {
        id: 'whip',
        type: 'whip',
        mode: 'stiff-peak',
        title: '打发蛋白霜 · 直立小尖角',
        shortTitle: '打蛋白',
        instruction: '快速滑动打蛋器，把蛋白打发至坚实挺立的“硬性小尖角”（78%–95%）！',
        proTip: '戚风需要靠硬性蛋白霜爬模长高！不足会塌腰，超过 99% 则变成棉絮渣。',
        idealMin: 78,
        idealMax: 95,
        overLimit: 100
      },
      {
        id: 'fold',
        type: 'fold',
        title: 'J 字翻拌 · 入裸铝戚风模',
        shortTitle: '翻拌',
        instruction: '温和匀速画 J 字翻拌均匀，倒入不防粘阳极模具！',
        proTip: '戚风模具内壁绝不能抹油或用不粘模，否则面糊抓不住模壁长不高！',
        idealMin: 76,
        idealMax: 98
      },
      {
        id: 'bake',
        type: 'bake',
        title: '170°C 稳定烘烤 · 出炉倒扣',
        shortTitle: '烘焙',
        instruction: '设定 170°C 烘烤约 33 分钟，出炉立刻震模倒扣晾凉！',
        proTip: '推荐 165°C–175°C 烤 30–36 分钟，最高点微微回落上色金黄即熟透！',
        defaultTemp: 150,
        defaultTime: 22,
        minTemp: 140,
        maxTemp: 210,
        minTime: 15,
        maxTime: 50,
        idealTempMin: 165,
        idealTempMax: 178,
        idealTimeMin: 30,
        idealTimeMax: 36,
        needsSteam: false
      }
    ],
    guide: {
      prepTime: '30 分钟',
      proofTime: '倒扣彻底晾凉 2 小时',
      bakeSpec: '上下火 170°C · 中下层 · 33 分钟',
      ingredients: [
        { name: '蛋黄（3 颗冷藏大号蛋）', grams: 55, note: '后蛋法蛋黄糊更细腻' },
        { name: '玉米油（或葵花籽油）', grams: 25, note: '切勿用花生油/橄榄油等重味油' },
        { name: '全脂牛奶（或清水）', grams: 35, note: '微温更易与油乳化' },
        { name: '低筋面粉', grams: 55, note: '提前过筛防结块' },
        { name: '冰蛋白（3 颗大号蛋）', grams: 105, note: '无水无油无蛋黄盆打发' },
        { name: '细砂糖', grams: 40, note: '分 3 次加入蛋白稳定气泡' }
      ],
      instructions: [
        { title: '1. 水油彻底乳化与后蛋法', detail: '玉米油加牛奶用蛋抽高速搅打至无油星乳白状，筛入低筋粉 Z 字拌匀，最后加入蛋黄拌成丝滑缎带状。' },
        { title: '2. 打发硬性小尖角蛋白霜', detail: '冰蛋白分三次加糖高速打发，最后转低速整理小气泡，直至提起打蛋头呈短小直立尖角。' },
        { title: '3. 分次 J 字翻拌与震泡', detail: '取 1/3 蛋白霜混匀蛋黄糊，倒回蛋白盆 J 字快速翻拌均匀，从 15cm 高处倒入阳极铝模，轻震两下。' },
        { title: '4. 170°C 烘烤与倒扣定型', detail: '170°C 烤 32–35 分钟，蛋糕涨至最高点后略微回落即熟。出炉重震一下震出热气，立刻倒扣在晾架上彻底凉透再徒手脱模！' }
      ],
      tips: [
        '出炉没烤透或没倒扣彻底凉透就急着脱模，是戚风“收腰塌底”头号原因！',
        '打发蛋白最后 30 秒转最低速贴盆壁慢转两圈，能把大泡整理得极其细腻。'
      ]
    }
  },

  {
    id: 'cotton-cake',
    itemType: 'cake',
    category: 'cake-sponge',
    photo: '/assets/images/breads/cotton-cake.jpg',
    name: '日式烫面古早棉花蛋糕',
    enName: 'Japanese Cotton Cake',
    tagline: '热油烫面 · 羽毛般绵密零气孔',
    source: '参考日式经典烫面水浴棉花蛋糕（6寸加高模标准配比）',
    difficulty: 2,
    difficultyText: '绵密如棉',
    estTime: '约 3 分钟体验',
    yieldText: '1 个 6 寸圆模/古早方模',
    accentColor: '#E5A84B',
    softBg: '#FFF8E8',
    badge: {
      id: 'badge_cotton',
      name: '暖绒棉花勋章',
      subtitle: '烫面水浴 · 棉花大师',
      ribbonColor: '#E5A84B',
      rimColor: '#F8DA84'
    },
    intro: '75°C 热植物油瞬间烫熟低筋粉降低筋性，配合湿性蛋白霜与 150°C 水浴蒸烤，组织像棉花糖般细腻无孔。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '75°C 热油烫面 · 糊化增柔',
        shortTitle: '烫面',
        instruction: '投入热植物油、低筋粉、温牛奶与蛋黄全蛋，拌成细腻无颗粒烫面糊。',
        proTip: '热油烫熟面粉能阻断面筋形成，让蛋糕比戚风还要细腻柔润！',
        ingredients: [
          { id: 'oil', name: '微沸植物油(75°C)', amount: '40g', color: '#F7D86A', type: 'liquid' },
          { id: 'flour', name: '过筛低筋粉', amount: '50g', color: '#FAF3E3', type: 'powder' },
          { id: 'milk', name: '温牛奶', amount: '50g', color: '#FFFDF7', type: 'liquid' },
          { id: 'egg', name: '4蛋黄+1全蛋', amount: '125g', color: '#F7C95C', type: 'liquid' }
        ],
        targetStir: 100
      },
      {
        id: 'whip',
        type: 'whip',
        mode: 'soft-peak',
        title: '打发蛋白 · 柔润大弯钩',
        shortTitle: '打蛋白',
        instruction: '快速滑动将 4 颗蛋白打发至细腻“湿性大弯钩”（68%–86%）！',
        proTip: '古早与棉花蛋糕切忌蛋白打太硬，湿性弯钩才能烤出平整不开裂的镜面顶！',
        idealMin: 68,
        idealMax: 86,
        overLimit: 93
      },
      {
        id: 'fold',
        type: 'fold',
        title: '轻柔翻拌 · 丝缎面糊入模',
        shortTitle: '翻拌',
        instruction: '慢速画 J 字把蛋白霜与烫面蛋黄糊翻拌成丝滑飘带状。',
        proTip: '拌好的面糊滴落痕迹 3 秒才消失，说明丝毫没有消泡！',
        idealMin: 76,
        idealMax: 98
      },
      {
        id: 'bake',
        type: 'bake',
        title: '150°C 水浴蒸烤 · 抖臀出炉',
        shortTitle: '水浴烤',
        instruction: '设定 150°C 烘烤 55 分钟，记得打开“♨️ 水浴烤盘注水”！',
        proTip: '145°C–155°C 水浴慢烤 50–60 分钟，出炉轻拍会Duang~Duang抖臀！',
        defaultTemp: 175,
        defaultTime: 38,
        minTemp: 130,
        maxTemp: 205,
        minTime: 25,
        maxTime: 75,
        idealTempMin: 145,
        idealTempMax: 156,
        idealTimeMin: 50,
        idealTimeMax: 62,
        needsSteam: false,
        needsWaterBath: true
      }
    ],
    guide: {
      prepTime: '30 分钟',
      proofTime: '出炉即脱模温热享用',
      bakeSpec: '水浴法 · 上下火 150°C · 下层 · 55 分钟',
      ingredients: [
        { name: '玉米油（或无盐黄油）', grams: 40, note: '小火加热至 75°C 出现油丝纹' },
        { name: '低筋面粉', grams: 50, note: '趁热筛入油中烫熟' },
        { name: '全脂牛奶', grams: 50, note: '分次加入降温融合' },
        { name: '4 颗蛋黄 + 1 颗全蛋', grams: 125, note: '全蛋增加支撑力不易缩' },
        { name: '冰蛋白（4 颗鸡蛋）', grams: 140, note: '加几滴柠檬汁稳定' },
        { name: '细砂糖', grams: 50, note: '分 3 次加入蛋白打至大弯钩' }
      ],
      instructions: [
        { title: '1. 75°C 热油烫面', detail: '植物油加热至锅底出现细纹（约 75°C）立刻离火，筛入低筋面粉“滋啦”拌匀糊化。' },
        { title: '2. 融合牛奶与蛋液', detail: '面糊稍降温后加入温牛奶与蛋黄、全蛋液，Z字拌成细腻顺滑无颗粒蛋黄糊。' },
        { title: '3. 湿性蛋白霜翻拌', detail: '蛋白加糖打至细腻有光泽的大弯钩，与蛋黄糊分两次 J 字翻拌均匀，倒入垫油纸固底模。' },
        { title: '4. 150°C 水浴慢烤 55 分钟', detail: '模具坐入盛有 1.5cm 温水的深烤盘，150°C 烤 55 分钟至金黄饱满，出炉轻震直接撕开油纸趁温享用！' }
      ],
      tips: [
        '油温控制在 70°C–80°C 最佳：太低烫不熟面粉，太高会把面粉炸结块！',
        '棉花蛋糕无需倒扣，出炉震模后立刻提着油纸脱模散热即可。'
      ]
    }
  },

  {
    id: 'tiramisu',
    itemType: 'cake',
    category: 'cake-classic',
    photo: '/assets/images/breads/tiramisu.jpg',
    name: '正宗意式提拉米苏',
    enName: 'Classic Italian Tiramisu',
    tagline: '特浓咖啡酒香 · 马斯卡彭丝绒',
    source: '参考意大利厨艺学院（Accademia Italiana della Cucina）传统免吉利丁配方',
    difficulty: 2,
    difficultyText: '意式免烤',
    estTime: '约 3 分钟体验',
    yieldText: '1 盒经典 6 寸方盒（6人份）',
    accentColor: '#7A492B',
    softBg: '#F7EFE8',
    badge: {
      id: 'badge_tiramisu',
      name: '带我走星章',
      subtitle: '微醺咖啡 · 提拉米苏大师',
      ribbonColor: '#7A492B',
      rimColor: '#DFB678'
    },
    intro: '遵循意大利传统不加吉利丁！巴氏杀菌蛋黄乳化马斯卡彭，手指饼干秒蘸特浓咖啡酒液，冷藏后筛满法芙娜可可粉。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '巴氏蛋黄 · 融合马斯卡彭慕斯',
        shortTitle: '芝士糊',
        instruction: '投入杀菌蛋黄、细砂糖、马斯卡彭芝士与淡奶油，轻拌成丝绒慕斯糊。',
        proTip: '马斯卡彭极其娇嫩，拌匀即可，过度搅打会水油分离成渣状！',
        ingredients: [
          { id: 'egg', name: '杀菌蛋黄(3颗)', amount: '55g', color: '#F7C95C', type: 'liquid' },
          { id: 'sugar', name: '细砂糖', amount: '65g', color: '#FFFFFF', type: 'powder' },
          { id: 'creamcheese', name: '马斯卡彭芝士', amount: '250g', color: '#FCF6E8', type: 'butter' },
          { id: 'cream', name: '7分发淡奶油', amount: '150g', color: '#FFFDF7', type: 'liquid' }
        ],
        targetStir: 100
      },
      {
        id: 'shape',
        type: 'shape',
        mode: 'tiramisu-dip',
        title: '手指饼干秒蘸咖啡 · 双层铺抹',
        shortTitle: '秒蘸铺层',
        instruction: '在画布上轻滑将手指饼干快速秒蘸咖啡并铺平（70%–94%，切勿泡过头！）',
        proTip: '手指饼干吸水超快！两面各蘸 1 秒立刻拿起，泡超过 102% 会烂成咖啡汤！',
        needsCore: false
      },
      {
        id: 'topping',
        type: 'topping',
        mode: 'cocoa-dust',
        title: '细筛无糖可可粉 · 天鹅绒表层',
        shortTitle: '筛可可',
        instruction: '手指在表面来回轻扫，均匀筛满一层深棕法芙娜可可粉！',
        proTip: '微苦可可粉完美中和马斯卡彭的浓郁奶香，覆盖 72%–96% 最佳。',
        idealMin: 72,
        idealMax: 96,
        overLimit: 112
      },
      {
        id: 'bake',
        type: 'bake',
        isChillSet: true,
        title: '4°C 恒温冷藏 · 静置凝固定型',
        shortTitle: '冷藏',
        instruction: '提拉米苏无需进烤箱！设冷藏柜 2°C–6°C 静置 6 小时凝固定型！',
        proTip: '正宗提拉米苏靠马斯卡彭乳脂在 4°C 冷藏 5–8 小时自然凝固，风味彻底交融！',
        defaultTemp: 8,
        defaultTime: 3,
        minTemp: 0,
        maxTemp: 16,
        minTime: 1,
        maxTime: 12,
        idealTempMin: 2,
        idealTempMax: 6,
        idealTimeMin: 5,
        idealTimeMax: 9,
        needsSteam: false
      }
    ],
    guide: {
      prepTime: '30 分钟',
      proofTime: '冰箱 4°C 冷藏 6 小时（隔夜最佳）',
      bakeSpec: '免烤箱 · 4°C 冷藏 6 小时定型',
      ingredients: [
        { name: '马斯卡彭芝士（Mascarpone）', grams: 250, note: '提前回温 15 分钟顺滑无颗粒' },
        { name: '新鲜蛋黄（3 颗）', grams: 55, note: '隔水加热至 71°C 巴氏杀菌' },
        { name: '细砂糖', grams: 65, note: '与蛋黄一同隔水打发变白' },
        { name: '动物淡奶油（35%）', grams: 150, note: '打至 7 分软峰流动状' },
        { name: '意式手指饼干（Savoiardi）', grams: 160, note: '约 20–22 根' },
        { name: '冷却特浓浓缩咖啡 + 咖啡力娇酒', grams: 215, note: '200ml Espresso + 15ml 酒' },
        { name: '无糖法芙娜可可粉', grams: 12, note: '开吃前再筛防受潮' }
      ],
      instructions: [
        { title: '1. 71°C 隔水杀菌打发蛋黄糊', detail: '蛋黄加糖坐热水盆上不断搅打至颜色发白浓稠、温度达 71°C 完成杀菌，离火放凉。' },
        { title: '2. 融合马斯卡彭与淡奶油', detail: '软化马斯卡彭按压顺滑后与蛋黄糊拌匀，再分两次翻拌入 7 分发淡奶油成丝滑慕斯糊。' },
        { title: '3. 1 秒快蘸咖啡与双层组装', detail: '手指饼干在冷咖啡酒液中两面各快速蘸 1 秒排入盒底，铺一半芝士糊抹平；再铺一层快蘸饼干与剩余芝士糊。' },
        { title: '4. 4°C 冷藏隔夜与筛可可粉', detail: '盖好保鲜膜 4°C 冷藏至少 6 小时定型，上桌享用前用细网筛均匀筛满无糖可可粉！' }
      ],
      tips: [
        '可可粉一定要在吃之前最后一刻再筛，提前筛进冰箱会吸潮变黑影响颜值。',
        '不喝酒的朋友可直接用纯冷萃浓缩黑咖啡替代，依然香气十足！'
      ]
    }
  },

  {
    id: 'fudge-brownie',
    itemType: 'cake',
    category: 'cake-classic',
    photo: '/assets/images/breads/fudge-brownie.jpg',
    name: '美式脆皮浓巧布朗尼',
    enName: 'Classic Fudge Brownie',
    tagline: '亮面薄脆糖壳 · 湿润生巧内芯',
    source: '参考美国 King Arthur Baking 殿堂级 Fudge Brownies 配方（8寸方盘折算）',
    difficulty: 1,
    difficultyText: '浓巧暴击',
    estTime: '约 3 分钟体验',
    yieldText: '1 盘 8×8 英寸方模（切 9 块）',
    accentColor: '#5C311B',
    softBg: '#F6ECE6',
    badge: {
      id: 'badge_brownie',
      name: '黑金脆壳勋章',
      subtitle: '亮面糖壳 · 浓巧大师',
      ribbonColor: '#5C311B',
      rimColor: '#DFB06A'
    },
    intro: '热黄油激发荷兰可可浓香，全蛋与糖充分搅打融化烤出薄如蝉翼的亮面脆糖衣，内芯却是生巧般湿润浓郁。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '热黄油激香 · 可可糖油融合',
        shortTitle: '激香',
        instruction: '投入融化热黄油、细砂糖、荷兰可可粉与黑巧碎拌匀激发浓香。',
        proTip: '用刚融化的温热黄油冲拌可可粉与砂糖，能瞬间释放深邃可可脂香气！',
        ingredients: [
          { id: 'butter', name: '融化热黄油', amount: '113g', color: '#F9D876', type: 'butter' },
          { id: 'sugar', name: '细砂糖', amount: '200g', color: '#FFFFFF', type: 'powder' },
          { id: 'cocoa', name: '荷兰可可粉', amount: '53g', color: '#59311E', type: 'powder' },
          { id: 'chocolate', name: '黑巧克力豆', amount: '110g', color: '#3D1E0F', type: 'butter' }
        ],
        targetStir: 100
      },
      {
        id: 'whip',
        type: 'whip',
        mode: 'egg-sugar-ribbon',
        title: '搅打全蛋糖液 · 烤出亮面脆皮关键',
        shortTitle: '打亮壳',
        instruction: '快速搅打加入的全蛋液至泛起丝绸般光泽（72%–96%），才会出脆皮！',
        proTip: '布朗尼表面那层“亮面薄脆糖纸壳”全靠鸡蛋把糖充分溶解乳化！',
        idealMin: 72,
        idealMax: 96,
        overLimit: 108
      },
      {
        id: 'fold',
        type: 'fold',
        title: '轻拌面粉入方盘 · 严防起筋',
        shortTitle: '翻拌',
        instruction: '慢速温和翻拌入中筋面粉，不见干粉立刻停手！',
        proTip: '加入面粉后千万别过度搅拌，否则起筋后布朗尼会变硬发干失去流心感。',
        idealMin: 74,
        idealMax: 98
      },
      {
        id: 'bake',
        type: 'bake',
        title: '175°C 精准烘烤 · 保留湿润内芯',
        shortTitle: '烘焙',
        instruction: '设定 175°C 烘烤约 26 分钟，牙签带少许湿润巧屑即出炉！',
        proTip: '布朗尼宁欠勿过！170°C–180°C 烤 24–29 分钟，烤干了就变成普通巧克力发糕啦。',
        defaultTemp: 195,
        defaultTime: 18,
        minTemp: 150,
        maxTemp: 220,
        minTime: 12,
        maxTime: 42,
        idealTempMin: 168,
        idealTempMax: 182,
        idealTimeMin: 24,
        idealTimeMax: 30,
        needsSteam: false
      }
    ],
    guide: {
      prepTime: '20 分钟',
      proofTime: '彻底晾凉 1 小时后切块',
      bakeSpec: '上下火 175°C · 中层 · 26–28 分钟',
      ingredients: [
        { name: '无盐黄油（加热融化）', grams: 113, note: '趁温热冲入砂糖与可可粉' },
        { name: '细砂糖', grams: 200, note: '形成表面亮面脆糖衣的关键' },
        { name: '荷兰碱化可可粉', grams: 53, note: '色泽深邃醇厚不酸涩' },
        { name: '常温全蛋（约 2.5 颗）+ 温水', grams: 165, note: '125g 蛋液 + 40g 温水' },
        { name: '中筋面粉 + 细海盐', grams: 93, note: '90g 面粉 + 3g 盐提味' },
        { name: '65% 黑巧克力豆/核桃碎', grams: 110, note: '半融化爆浆口感' }
      ],
      instructions: [
        { title: '1. 热黄油激发可可与溶糖', detail: '融化热黄油加入细砂糖、可可粉与海盐搅匀（可加入 2g 速溶浓缩咖啡粉放大巧克力风味）。' },
        { title: '2. 充分搅打全蛋至光亮稠厚', detail: '分次加入常温蛋液与少许温水，用蛋抽用力搅打 1–2 分钟至面糊表面如镜面般光亮浓稠。' },
        { title: '3. 轻柔翻拌面粉与黑巧豆', detail: '筛入面粉并倒入黑巧豆，用刮刀轻柔翻拌至刚刚无干粉，铺入垫油纸的 8 寸方盘抹平。' },
        { title: '4. 175°C 烘烤至表面裂出亮壳', detail: '175°C 烤 26–28 分钟，表面结出银亮薄脆裂纹壳、中心牙签带湿润碎屑即出炉，凉透切块！' }
      ],
      tips: [
        '减少糖量会让表面脆壳消失，想要地道美式亮面裂纹壳请保持糖蛋比例！',
        '冷藏一夜后切块边缘最利落，口感宛如生巧克力砖，配冰美式绝配！'
      ]
    }
  }
];

module.exports = {
  CAKES
};

  },
  "data/breads.js": function(require, module, exports) {
/**
 * 小美面包坊 · 全 26 款经典手作面包（20款）+ 经典人气蛋糕（6款）统一数据入口
 * 全部配方配比、温度与工艺均经真实权威食谱校验并标注参考来源
 */
const { EXTRA_BREADS } = require('./breads_extra');
const { CAKES } = require('./cakes');

const CATEGORIES = [
  { id: 'all', name: '全部 26 款' },
  { id: 'cake', name: '🍰 经典蛋糕 (6)' },
  { id: 'butter', name: '🥐 酥香黄油' },
  { id: 'sweet', name: '🥯 软甜调理' },
  { id: 'artisan', name: '🥖 欧包/贝果/碱水' }
];

const CORE_BREADS = [
  {
    id: 'shio-pan',
    category: 'butter',
    photo: '/assets/images/breads/shio-pan.jpg',
    source: '参考日本爱媛县 Pain Maison 元祖海盐面包卷（Shio Pan）经典工艺',
    name: '日式海盐面包卷',
    enName: 'Shio Pan',
    tagline: '黄油脆底 · 蓬松盐香',
    difficulty: 2,
    difficultyText: '新手友好',
    estTime: '约 3 分钟体验',
    yieldText: '6 个（约 70g/个）',
    accentColor: '#E59A4B',
    softBg: '#FFF4E2',
    badge: {
      id: 'badge_shio_pan',
      name: '海风黄金卷勋章',
      subtitle: '黄金脆底 · 盐香大师',
      ribbonColor: '#E59A4B',
      rimColor: '#F5C96B'
    },
    intro: '渗出的有盐黄油把底部煎得金黄咔哧，内里却像云朵般松软空心，点缀几粒马尔顿海盐。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '称量投料 · 拌匀成团',
        shortTitle: '和面',
        instruction: '依次点击下方食材倒入陶盆，再画圈搅拌至无干粉。',
        proTip: '盐不要直接撒在酵母上，先倒面粉和糖隔开，酵母才更有活力哦！',
        ingredients: [
          { id: 'flour', name: '高筋面粉', amount: '250g', color: '#FAF3E3', type: 'powder' },
          { id: 'sugar', name: '细砂糖', amount: '20g', color: '#FFFFFF', type: 'powder' },
          { id: 'yeast', name: '干酵母', amount: '3g', color: '#D7B278', type: 'yeast' },
          { id: 'milk', name: '冰牛奶', amount: '165g', color: '#FFFDF7', type: 'liquid' },
          { id: 'salt', name: '细海盐', amount: '4g', color: '#EBF4F7', type: 'salt' },
          { id: 'butter', name: '软化黄油', amount: '20g', color: '#F9D876', type: 'butter' }
        ],
        targetStir: 100
      },
      {
        id: 'knead',
        type: 'knead',
        mode: 'windowpane',
        title: '手揉面团 · 揉出手套膜',
        shortTitle: '揉面',
        instruction: '来回推揉面团至绿色“光滑手套膜”区间后收手。',
        proTip: '最佳区间 76%–96%：揉太少面筋不够发不起来，超过 100% 会升温断筋！',
        idealMin: 76,
        idealMax: 96,
        overLimit: 103
      },
      {
        id: 'ferment',
        type: 'ferment',
        mode: 'standard',
        title: '一次发酵 · 28°C 温暖醒发',
        shortTitle: '发酵',
        instruction: '调至 28°C 长按加速发酵，随时点面团做“戳洞测试”。',
        proTip: '海盐卷一发推荐 26°C–30°C，发酵至 2 倍大、戳洞缓慢微缩最完美。',
        defaultTemp: 24,
        minTemp: 18,
        maxTemp: 42,
        idealTempMin: 25,
        idealTempMax: 31,
        idealProgressMin: 74,
        idealProgressMax: 96
      },
      {
        id: 'roll',
        type: 'roll',
        mode: 'teardrop',
        title: '擀面开片 · 擀出长水滴',
        shortTitle: '擀面',
        instruction: '上下拖动擀面杖，把水滴面团擀成长长的倒三角面片。',
        proTip: '从中间向两头轻柔用力，擀到约 28cm 长、厚薄均匀（75%–98%）即可。',
        idealMin: 75,
        idealMax: 98,
        overLimit: 108
      },
      {
        id: 'shape',
        type: 'shape',
        mode: 'shio-roll',
        title: '裹入黄油 · 捏卷海盐卷',
        shortTitle: '造型',
        instruction: '先放入冰有盐黄油棒，再顺着从上往下滚动卷紧！',
        proTip: '卷的时候两侧稍微包紧黄油，底部收口朝下压稳，烤的时候黄油才会完美滋润底部。',
        needsCore: true,
        coreName: '冰有盐黄油棒 (8g)'
      },
      {
        id: 'topping',
        type: 'topping',
        mode: 'water-salt',
        title: '喷雾润皮 · 撒马尔顿海盐',
        shortTitle: '配料',
        instruction: '先轻喷清水雾，再轻点生海盐卷撒上 4–8 粒粗海盐。',
        proTip: '喷水能让表皮更脆、也能稳稳粘住海盐；海盐点缀 4–8 粒刚刚好，太多会齁咸哦。',
        idealMinCount: 4,
        idealMaxCount: 9,
        tooManyCount: 13
      },
      {
        id: 'bake',
        type: 'bake',
        title: '高温脆底 · 入炉烘烤',
        shortTitle: '烘焙',
        instruction: '调好上下火温度与时间，按下开始烘烤静待出炉！',
        proTip: '海盐卷需要较高炉温让底部煎脆：推荐 200°C 烘烤 15 分钟左右。',
        defaultTemp: 180,
        defaultTime: 12,
        minTemp: 140,
        maxTemp: 250,
        minTime: 6,
        maxTime: 35,
        idealTempMin: 190,
        idealTempMax: 210,
        idealTimeMin: 13,
        idealTimeMax: 18,
        needsSteam: false
      }
    ],
    guide: {
      prepTime: '40 分钟',
      proofTime: '90 分钟',
      bakeSpec: '上下火 200°C · 中层 · 15 分钟',
      ingredients: [
        { name: '日式高筋面粉', grams: 250, note: '蛋白质含量 12% 以上' },
        { name: '细砂糖', grams: 20, note: '助力上色与风味' },
        { name: '耐低糖干酵母', grams: 3, note: '约 1 小勺' },
        { name: '冰牛奶', grams: 165, note: '夏季用冰奶控制面温' },
        { name: '细海盐', grams: 4, note: '与酵母分开放置' },
        { name: '无盐黄油（揉面用）', grams: 20, note: '室温软化' },
        { name: '有盐黄油（内馅）', grams: 48, note: '切 6 条 8g，冷冻备用' },
        { name: '马尔顿片状海盐（装饰）', grams: 3, note: '表面撒少许提味' }
      ],
      instructions: [
        { title: '1. 混合水合与揉出手套膜', detail: '除黄油外全部材料拌匀成团，揉至粗膜后加入 20g 软化无盐黄油，继续揉至能拉出透光、破口光滑的手套膜（面温不超过 26°C）。' },
        { title: '2. 一次发酵与分割松弛', detail: '28°C、湿度 75% 发酵约 60 分钟至 2 倍大。均分 6 份揉圆搓成水滴状，盖保鲜膜松弛 20 分钟。' },
        { title: '3. 擀成长三角并包入冰黄油', detail: '将水滴面团擀成长约 28cm 的倒三角形，宽头放上 1 条 8g 冰冻有盐黄油，轻柔顺势卷起成海盐卷，收口朝下压紧。' },
        { title: '4. 二次发酵与表面装饰', detail: '32°C 发酵约 40 分钟至 1.8 倍大。入炉前表面喷一层细水雾，撒上 5–6 粒片状海盐。' },
        { title: '5. 高温烘烤煎出黄金脆底', detail: '烤箱提前预热至 200°C，放入中层烤 14–16 分钟，看到黄油在底部滋滋冒泡、表皮呈温暖金棕色即可出炉！' }
      ],
      tips: [
        '包裹用的有盐黄油一定要提前冷冻变硬，这样卷的时候不容易化，二发也不易提前漏出。',
        '烤盘建议垫耐高温油纸而非硅胶垫，导热更快，底部“油煎脆壳”效果更好！',
        '吃不完密封冷冻，复烤前喷一点水 180°C 烤 4 分钟立刻恢复刚出炉的酥脆。'
      ]
    }
  },

  {
    id: 'croissant',
    category: 'butter',
    photo: '/assets/images/breads/croissant.jpg',
    source: '参考法国经典 27 层三折发酵黄油可颂（Croissant au Beurre）标准工艺',
    name: '法式牛角可颂',
    enName: 'French Croissant',
    tagline: '27层酥皮 · 蜂窝奶香',
    difficulty: 3,
    difficultyText: '匠心进阶',
    estTime: '约 4 分钟体验',
    yieldText: '6 个经典牛角',
    accentColor: '#D68438',
    softBg: '#FDF0DF',
    badge: {
      id: 'badge_croissant',
      name: '金酥晨光勋章',
      subtitle: '27层开酥 · 蜂窝大师',
      ribbonColor: '#D68438',
      rimColor: '#F6C65B'
    },
    intro: '低温发酵黄油经层层折叠开酥，在 200°C 炉火中绽放金黄酥脆的 27 层千层蜂窝。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '低温和面 · 拌匀主面团',
        shortTitle: '和面',
        instruction: '依次加入食材，画圈轻拌成团打好低温基础。',
        proTip: '做可颂全程追求低温，冰牛奶与冰水能防止面团提前发酵升温。',
        ingredients: [
          { id: 'flour', name: 'T55/高筋粉', amount: '250g', color: '#FAF2E1', type: 'powder' },
          { id: 'sugar', name: '细砂糖', amount: '28g', color: '#FFFFFF', type: 'powder' },
          { id: 'yeast', name: '耐高糖酵母', amount: '4g', color: '#D7B278', type: 'yeast' },
          { id: 'milk', name: '冰水牛奶液', amount: '135g', color: '#F6FAFD', type: 'liquid' },
          { id: 'salt', name: '细盐', amount: '5g', color: '#EBF4F7', type: 'salt' },
          { id: 'butter', name: '软化黄油', amount: '20g', color: '#F8D672', type: 'butter' }
        ],
        targetStir: 100
      },
      {
        id: 'knead',
        type: 'knead',
        mode: 'smooth',
        title: '适度揉面 · 光滑粗膜即可',
        shortTitle: '揉面',
        instruction: '轻揉至 62%–86% 光滑粗膜即可收手，切勿过度揉面！',
        proTip: '可颂后续要反复擀压开酥，面筋太紧实反而容易回缩断层。',
        idealMin: 62,
        idealMax: 86,
        overLimit: 96
      },
      {
        id: 'roll',
        type: 'roll',
        mode: 'laminate',
        title: '裹油三折 · 低温开酥',
        shortTitle: '开酥',
        instruction: '先放上片状发酵黄油，再轻柔匀速上下擀开三折开酥！',
        proTip: '滑动速度要轻柔均匀，太急太猛会把娇气的黄油层压破造成混酥漏油哦！',
        idealMin: 76,
        idealMax: 98,
        overLimit: 108,
        needsButterSlab: true
      },
      {
        id: 'shape',
        type: 'shape',
        mode: 'croissant-roll',
        title: '裁切三角 · 卷出法式牛角',
        shortTitle: '卷形',
        instruction: '从等腰三角形底边向上轻柔滚动，卷出层叠牛角！',
        proTip: '底边拉开 1.5cm 小切口再轻卷，牛角会更饱满有层次。',
        needsCore: false
      },
      {
        id: 'ferment',
        type: 'ferment',
        mode: 'croissant-proof',
        title: '低温慢醒发 · 严防融油',
        shortTitle: '醒发',
        instruction: '严格将温度设在 24°C–27°C！超过 29°C 黄油会融化。',
        proTip: '黄油熔点约 28°C！温度一旦超过 29°C 就会直接融油混酥，切记宁低勿高！',
        defaultTemp: 28,
        minTemp: 18,
        maxTemp: 38,
        idealTempMin: 23,
        idealTempMax: 27,
        meltTemp: 29,
        idealProgressMin: 74,
        idealProgressMax: 96
      },
      {
        id: 'topping',
        type: 'topping',
        mode: 'egg-wash',
        title: '薄刷蛋液 · 增添琉璃光泽',
        shortTitle: '刷液',
        instruction: '顺着表面来回轻扫，薄薄刷匀一层金黄蛋奶液。',
        proTip: '刷匀即可（72%–96%），刷太厚会让蛋液流进侧面酥层影响起酥！',
        idealMin: 72,
        idealMax: 96,
        overLimit: 108
      },
      {
        id: 'bake',
        type: 'bake',
        title: '高温起酥 · 绽放蜂窝',
        shortTitle: '烘焙',
        instruction: '设定 200°C 上下火烘烤约 18 分钟，欣赏起酥瞬间！',
        proTip: '推荐 195°C–205°C 烤 17–20 分钟，瞬间汽化顶开 27 层酥皮。',
        defaultTemp: 175,
        defaultTime: 14,
        minTemp: 140,
        maxTemp: 250,
        minTime: 8,
        maxTime: 35,
        idealTempMin: 190,
        idealTempMax: 210,
        idealTimeMin: 16,
        idealTimeMax: 21,
        needsSteam: false
      }
    ],
    guide: {
      prepTime: '60 分钟（含冷藏松弛）',
      proofTime: '2.5 小时（26°C）',
      bakeSpec: '上下火 200°C · 中层 · 18 分钟',
      ingredients: [
        { name: '法国 T55 面粉（或高筋+中筋 1:1）', grams: 250, note: '麦香足且延展性好' },
        { name: '细砂糖', grams: 28, note: '平衡微咸奶香' },
        { name: '耐高糖干酵母', grams: 4, note: '提前激活或直接混匀' },
        { name: '冰水 + 冰牛奶', grams: 135, note: '约 70g 水 + 65g 奶' },
        { name: '细盐', grams: 5, note: '增强面筋与风味' },
        { name: '软化黄油（入面团）', grams: 20, note: '增加柔软度' },
        { name: '片状发酵黄油（裹入开酥）', grams: 125, note: '乳脂 ≥ 82%，冷藏至可弯曲不断' },
        { name: '全蛋液 + 牛奶（表面刷液）', grams: 25, note: '1 蛋黄 + 少许全蛋 + 1 勺牛奶' }
      ],
      instructions: [
        { title: '1. 低温搅拌与隔夜冷藏', detail: '主面团揉成光滑粗膜，压扁包膜 4°C 冷藏松弛过夜。' },
        { title: '2. 包入片状发酵黄油', detail: '125g 发酵黄油敲成 15×15cm 均匀方片，面团擀成两倍大包裹黄油捏紧接缝。' },
        { title: '3. 三折 × 3 次（27 层开酥）', detail: '均匀擀长至 45cm 折三折，冷藏松弛 30 分钟，共重复 3 次。' },
        { title: '4. 裁切等腰三角形并卷起', detail: '擀至 4mm 厚裁成 9×24cm 等腰三角形，底边切 1.5cm 小口向上轻卷，尾尖压底。' },
        { title: '5. 26°C 低温慢醒发与烘烤', detail: '25°C–26°C 醒发 2.5 小时至轻晃颤动，薄刷蛋奶液，200°C 烤 18 分钟至琥珀金棕！' }
      ],
      tips: [
        '开酥时感觉黄油变软立刻送回冰箱冷藏 20 分钟，千万别硬擀！',
        '刷蛋液避开侧面千层切口，侧面才能彻底炸开起酥。',
        '出炉晾凉 15 分钟再切开，就能看到完美的蜂窝气孔！'
      ]
    }
  },

  {
    id: 'pineapple-bun',
    category: 'sweet',
    photo: '/assets/images/breads/pineapple-bun.jpg',
    source: '参考港式传统冰火菠萝包（酥皮 1:1 黄油糖粉配比）茶餐厅标准',
    name: '港式冰火菠萝包',
    enName: 'Pineapple Bun',
    tagline: '金黄脆裂酥皮 · 柔软奶香',
    difficulty: 2,
    difficultyText: '茶餐经典',
    estTime: '约 3 分钟体验',
    yieldText: '6 个饱满菠萝包',
    accentColor: '#E8A238',
    softBg: '#FFF5DF',
    badge: {
      id: 'badge_pineapple',
      name: '金酥菠萝王勋章',
      subtitle: '冰火酥壳 · 茶餐大师',
      ribbonColor: '#E8A238',
      rimColor: '#F7D269'
    },
    intro: '顶着金黄酥脆的菱格曲奇酥皮，出炉趁热夹一片冰冻厚黄油，冰火交融幸福感拉满。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '港式甜面团 · 蛋奶拌匀',
        shortTitle: '和面',
        instruction: '依次倒入高筋粉、砂糖、酵母、全蛋液、牛奶与黄油拌匀。',
        proTip: '蛋液与奶粉/牛奶是港式面包极致绵软奶香的秘诀。',
        ingredients: [
          { id: 'flour', name: '高筋面粉', amount: '250g', color: '#FAF3E3', type: 'powder' },
          { id: 'sugar', name: '细砂糖', amount: '35g', color: '#FFFFFF', type: 'powder' },
          { id: 'yeast', name: '耐高糖酵母', amount: '3.5g', color: '#D7B278', type: 'yeast' },
          { id: 'egg', name: '全蛋液', amount: '45g', color: '#F7C95C', type: 'liquid' },
          { id: 'milk', name: '冰牛奶', amount: '115g', color: '#FFFDF7', type: 'liquid' },
          { id: 'butter', name: '软化黄油', amount: '25g', color: '#F9D876', type: 'butter' }
        ],
        targetStir: 100
      },
      {
        id: 'knead',
        type: 'knead',
        mode: 'windowpane',
        title: '手揉拉丝 · 揉出手套膜',
        shortTitle: '揉面',
        instruction: '来回推揉面团至 76%–96% 柔软透光手套膜。',
        proTip: '甜面团油糖偏高，揉出细腻薄膜才能撑住顶部的厚实酥皮。',
        idealMin: 76,
        idealMax: 96,
        overLimit: 104
      },
      {
        id: 'ferment',
        type: 'ferment',
        mode: 'standard',
        title: '28°C 温暖一次发酵',
        shortTitle: '发酵',
        instruction: '调节至 28°C 加速发酵至 2 倍大，戳洞检验不回缩。',
        proTip: '发酵到位后内部才会松软如云，衬托外层香脆曲奇皮。',
        defaultTemp: 25,
        minTemp: 18,
        maxTemp: 42,
        idealTempMin: 26,
        idealTempMax: 31,
        idealProgressMin: 74,
        idealProgressMax: 96
      },
      {
        id: 'shape',
        type: 'shape',
        mode: 'pineapple-crust',
        title: '裹金黄酥皮 · 压菱格花纹',
        shortTitle: '酥皮',
        instruction: '先点下方盖上冰凉酥皮，再斜向交叉划出经典菠萝菱格！',
        proTip: '酥皮覆盖面团 2/3 高度，轻轻压出菱格纹，进炉后会自然裂出漂亮脆纹！',
        needsCore: true,
        coreName: '冰凉曲奇菠萝酥皮 (35g)'
      },
      {
        id: 'topping',
        type: 'topping',
        mode: 'egg-wash',
        title: '薄刷纯蛋黄液 · 焦糖上色',
        shortTitle: '刷液',
        instruction: '用羊毛刷轻扫酥皮表面，刷出金灿灿的蛋黄光泽。',
        proTip: '纯蛋黄液能让菠萝皮烤出诱人的琥珀金红色！',
        idealMin: 70,
        idealMax: 96,
        overLimit: 108
      },
      {
        id: 'bake',
        type: 'bake',
        title: '190°C 烘烤 · 裂出金酥壳',
        shortTitle: '烘焙',
        instruction: '设定 190°C 上下火烘烤 15 分钟，烤出酥脆裂纹！',
        proTip: '推荐 185°C–195°C 烤 14–17 分钟，上色金黄立刻出炉避免酥皮发苦。',
        defaultTemp: 170,
        defaultTime: 12,
        minTemp: 140,
        maxTemp: 240,
        minTime: 8,
        maxTime: 30,
        idealTempMin: 180,
        idealTempMax: 200,
        idealTimeMin: 13,
        idealTimeMax: 18,
        needsSteam: false
      }
    ],
    guide: {
      prepTime: '50 分钟',
      proofTime: '95 分钟',
      bakeSpec: '上下火 190°C · 中层 · 15 分钟',
      ingredients: [
        { name: '主面团：高筋面粉', grams: 250, note: '支撑饱满圆顶' },
        { name: '主面团：细砂糖 + 盐', grams: 38, note: '35g 糖 + 3g 盐' },
        { name: '主面团：耐高糖干酵母', grams: 3.5, note: '约 1 小勺' },
        { name: '主面团：全蛋液 + 冰牛奶', grams: 160, note: '45g 蛋液 + 115g 奶' },
        { name: '主面团：软化黄油', grams: 25, note: '后油法揉入' },
        { name: '菠萝皮：软化黄油 + 糖粉', grams: 110, note: '55g 黄油 + 55g 糖粉打发微白' },
        { name: '菠萝皮：蛋黄 + 低筋粉 + 奶粉', grams: 115, note: '15g 蛋黄 + 85g 低粉 + 15g 奶粉' }
      ],
      instructions: [
        { title: '1. 制作冷藏菠萝酥皮', detail: '软化黄油加糖粉拌匀，分次拌入蛋黄，筛入低粉与奶粉压成团，分成 6 份压扁冷藏变硬备用。' },
        { title: '2. 揉出手套膜并一发', detail: '主面团后油法揉至手套膜，28°C 发酵 60 分钟至 2 倍大，排气分割 6 份滚圆松弛 15 分钟。' },
        { title: '3. 包盖酥皮并压出菱格', detail: '将冰硬酥皮盖在面团顶部轻轻包覆至 2/3 处，用刮板轻压交叉菱格纹。' },
        { title: '4. 二次发酵与刷蛋黄液', detail: '33°C 发酵 35 分钟至酥皮微微裂开，表面薄刷一层纯蛋黄液。' },
        { title: '5. 190°C 烘烤出炉', detail: '预热 190°C 烤 15 分钟至酥皮金黄焦脆，趁热横切一刀夹入冰冻厚切有盐黄油，绝美冰火菠萝油！' }
      ],
      tips: [
        '酥皮里加 15g 全脂奶粉和少许蛋黄，烤出来的香气直接秒杀茶餐厅！',
        '二发温度别超过 34°C，否则酥皮里的黄油化了会往下流。',
        '刚出炉最酥脆，夹冰黄油建议立刻享用！'
      ]
    }
  },

  {
    id: 'cinnamon-roll',
    category: 'sweet',
    photo: '/assets/images/breads/cinnamon-roll.jpg',
    source: '参考美式/北欧锡兰肉桂卷（Cinnamon Roll）高蛋奶甜面团标准配方',
    name: '焦糖肉桂卷',
    enName: 'Cinnamon Roll',
    tagline: '暖香肉桂 · 奶酪糖霜',
    difficulty: 2,
    difficultyText: '治愈甜香',
    estTime: '约 3 分钟体验',
    yieldText: '6 个厚切肉桂卷',
    accentColor: '#B86A3B',
    softBg: '#FBF0E6',
    badge: {
      id: 'badge_cinnamon',
      name: '暖冬肉桂星勋章',
      subtitle: '焦糖暖香 · 治愈大师',
      ribbonColor: '#B86A3B',
      rimColor: '#F0BD70'
    },
    intro: '柔软面片裹满浓郁锡兰肉桂与黑糖黄油，慢火烤出焦糖暖香，再淋厚实奶酪糖霜。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '蛋奶和面 · 融合香甜',
        shortTitle: '和面',
        instruction: '依次投入食材，画圈搅拌至均匀柔软。',
        proTip: '全蛋液与黄油让肉桂卷拥有布里欧修般绵密香甜的口感！',
        ingredients: [
          { id: 'flour', name: '高筋面粉', amount: '260g', color: '#FAF3E3', type: 'powder' },
          { id: 'sugar', name: '细砂糖', amount: '30g', color: '#FFFFFF', type: 'powder' },
          { id: 'yeast', name: '耐高糖酵母', amount: '4g', color: '#D7B278', type: 'yeast' },
          { id: 'egg', name: '全蛋液', amount: '50g', color: '#F7C95C', type: 'liquid' },
          { id: 'milk', name: '温牛奶', amount: '115g', color: '#FFFDF7', type: 'liquid' },
          { id: 'butter', name: '软化黄油', amount: '30g', color: '#F9D876', type: 'butter' }
        ],
        targetStir: 100
      },
      {
        id: 'knead',
        type: 'knead',
        mode: 'windowpane',
        title: '揉出手套膜 · 绵软拉丝',
        shortTitle: '揉面',
        instruction: '来回推揉面团至 76%–96% 柔软手套膜区间。',
        proTip: '高油高糖甜面团揉膜需要一点耐心，揉到光滑不粘手就是完美状态。',
        idealMin: 76,
        idealMax: 96,
        overLimit: 104
      },
      {
        id: 'roll',
        type: 'roll',
        mode: 'rectangle',
        title: '擀平长方形面片',
        shortTitle: '擀面',
        instruction: '用擀面杖来回擀展成厚薄均匀的大长方形。',
        proTip: '长方形越规整，后面卷出来的每一块肉桂卷就越圆润均匀。',
        idealMin: 75,
        idealMax: 98,
        overLimit: 108
      },
      {
        id: 'topping',
        type: 'topping',
        mode: 'cinnamon-spread',
        title: '抹黄油 · 撒肉桂黑糖',
        shortTitle: '抹馅',
        instruction: '在面片上来回涂抹，铺满软化黄油与肉桂黑糖粉。',
        proTip: '铺满 72%–96% 就够香啦，铺太厚烘烤时糖浆会溢出烤焦底部哦。',
        idealMin: 72,
        idealMax: 96,
        overLimit: 108
      },
      {
        id: 'shape',
        type: 'shape',
        mode: 'spiral-slice',
        title: '卷紧长筒 · 切螺旋段',
        shortTitle: '切卷',
        instruction: '先向上滚动卷成长筒，再沿虚线划切出 4 个螺旋卷！',
        proTip: '真实厨房里可以用无味牙线交叉勒断面团，切面超级圆润完全不扁！',
        needsCore: false
      },
      {
        id: 'ferment',
        type: 'ferment',
        mode: 'standard',
        title: '温暖二次发酵 · 胖胖相依',
        shortTitle: '发酵',
        instruction: '调至 30°C–35°C 加速发酵至圆润蓬松彼此轻贴。',
        proTip: '二发到 2 倍大（75%–95%）即可，发过头会导致糖馅流失塌陷。',
        defaultTemp: 26,
        minTemp: 18,
        maxTemp: 42,
        idealTempMin: 29,
        idealTempMax: 35,
        idealProgressMin: 74,
        idealProgressMax: 96
      },
      {
        id: 'bake',
        type: 'bake',
        title: '柔火慢烤 · 出炉淋糖霜',
        shortTitle: '烘焙',
        instruction: '设定 180°C 柔火烘烤约 22 分钟，出炉淋奶酪糖霜！',
        proTip: '甜面包忌高温猛烤！175°C–185°C 慢烤 20–24 分钟最松软。',
        defaultTemp: 200,
        defaultTime: 15,
        minTemp: 140,
        maxTemp: 240,
        minTime: 8,
        maxTime: 35,
        idealTempMin: 170,
        idealTempMax: 190,
        idealTimeMin: 19,
        idealTimeMax: 25,
        needsSteam: false
      }
    ],
    guide: {
      prepTime: '45 分钟',
      proofTime: '100 分钟',
      bakeSpec: '上下火 180°C · 中下层 · 22 分钟',
      ingredients: [
        { name: '高筋面粉', grams: 260, note: '主体面团' },
        { name: '细砂糖', grams: 30, note: '主体面团' },
        { name: '耐高糖干酵母', grams: 4, note: '主体面团' },
        { name: '全蛋液', grams: 50, note: '约 1 个常温鸡蛋' },
        { name: '温牛奶', grams: 115, note: '约 30°C 助发酵' },
        { name: '无盐黄油（面团）', grams: 30, note: '软化后揉入' },
        { name: '肉桂馅：软化黄油', grams: 35, note: '均匀抹在面片上' },
        { name: '肉桂馅：红糖/黑糖', grams: 45, note: '自带焦糖香气' },
        { name: '肉桂馅：锡兰肉桂粉', grams: 8, note: '香气柔和不辛辣' },
        { name: '糖霜：奶油奶酪 + 糖粉 + 牛奶', grams: 75, note: '50g 奶酪 + 15g 糖粉 + 10g 奶拌匀' }
      ],
      instructions: [
        { title: '1. 揉出柔软手套膜并一发', detail: '后油法揉至手套膜，28°C 发酵 60 分钟至 2 倍大，轻拍排气松弛 15 分钟。' },
        { title: '2. 擀成长方形并涂抹肉桂黑糖馅', detail: '擀成 35×25cm 长方形，均匀涂抹 35g 软化黄油与红糖肉桂粉，顶部留 1.5cm 收口。' },
        { title: '3. 卷成长筒并棉线切段', detail: '从底边向上紧紧卷起，用牙线均切 6 个厚约 4cm 的螺旋卷摆入烤盘。' },
        { title: '4. 温暖二次发酵', detail: '33°C、湿度 80% 发酵约 45 分钟，至彼此亲密贴合。' },
        { title: '5. 180°C 烘烤与趁温淋糖霜', detail: '预热 180°C 烤 22 分钟，出炉微温时淋上顺滑的奶油奶酪糖霜！' }
      ],
      tips: [
        '入炉前在缝隙里浇 2 勺温热淡奶油，烤出来会超级湿润拉丝！',
        '推荐锡兰肉桂粉，香气清甜温暖不辛辣。',
        '趁面包微温抹糖霜，半融化的奶酪糖霜渗入螺旋缝最治愈！'
      ]
    }
  },

  {
    id: 'shokupan',
    category: 'sweet',
    photo: '/assets/images/breads/shokupan.jpg',
    source: '参考日本北海道浓奶淡奶油手撕生吐司（450g 山形模标准配方）',
    name: '北海道手撕生吐司',
    enName: 'Hokkaido Shokupan',
    tagline: '云朵拉丝 · 浓郁奶香',
    difficulty: 2,
    difficultyText: '松软拉丝',
    estTime: '约 3 分钟体验',
    yieldText: '1 个 450g 标准山形吐司',
    accentColor: '#DF9B52',
    softBg: '#FFF6E8',
    badge: {
      id: 'badge_shokupan',
      name: '云朵拉丝勋章',
      subtitle: '奶香云朵 · 生吐司大师',
      ribbonColor: '#DF9B52',
      rimColor: '#F6CF7E'
    },
    intro: '纯牛奶与淡奶油揉出极致云朵手套膜，三峰山形饱满长高，出炉直接手撕丝丝奶香。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '浓奶和面 · 充分水合',
        shortTitle: '和面',
        instruction: '依次投入高筋粉、细砂糖、酵母、冰牛奶、细盐与黄油拌匀。',
        proTip: '高含奶量面团前期略黏手，耐心拌匀水合后会变得非常柔顺。',
        ingredients: [
          { id: 'flour', name: '日式高筋粉', amount: '260g', color: '#FAF3E3', type: 'powder' },
          { id: 'sugar', name: '细砂糖', amount: '28g', color: '#FFFFFF', type: 'powder' },
          { id: 'yeast', name: '耐高糖酵母', amount: '3.5g', color: '#D7B278', type: 'yeast' },
          { id: 'milk', name: '冰鲜奶+奶油', amount: '185g', color: '#FFFDF7', type: 'liquid' },
          { id: 'salt', name: '细海盐', amount: '3.5g', color: '#EBF4F7', type: 'salt' },
          { id: 'butter', name: '无盐黄油', amount: '25g', color: '#F9D876', type: 'butter' }
        ],
        targetStir: 100
      },
      {
        id: 'knead',
        type: 'knead',
        mode: 'windowpane',
        title: '极致手套膜 · 拉丝关键',
        shortTitle: '揉面',
        instruction: '反复推揉至 80%–97% 极致透光手套膜，吐司才拉丝！',
        proTip: '生吐司对筋度要求最高！一定要揉出均匀透光且破口光滑的薄膜。',
        idealMin: 80,
        idealMax: 97,
        overLimit: 105
      },
      {
        id: 'roll',
        type: 'roll',
        mode: 'rectangle',
        title: '牛舌擀平 · 细腻排气',
        shortTitle: '擀面',
        instruction: '上下轻柔擀开面团，排掉大气泡让组织绵密如棉。',
        proTip: '排气均匀，烤好的吐司切面才会细腻无大空洞。',
        idealMin: 75,
        idealMax: 98,
        overLimit: 108
      },
      {
        id: 'shape',
        type: 'shape',
        mode: 'shokupan-roll',
        title: '卷出三峰 · 整齐入吐司盒',
        shortTitle: '入模',
        instruction: '顺着向上卷起三个饱满圆润的吐司面卷，排入模具！',
        proTip: '三个面卷卷向一致、松紧相同，入炉才会齐刷刷长出漂亮三座小山！',
        needsCore: false
      },
      {
        id: 'ferment',
        type: 'ferment',
        mode: 'standard',
        title: '34°C 满模二发 · 8.5分满',
        shortTitle: '发酵',
        instruction: '调至 33°C–35°C 发酵至吐司盒 8.5 分满（76%–96%）。',
        proTip: '山形吐司发酵到八九分满最完美，不足会矮墩墩，过头则易塌腰！',
        defaultTemp: 28,
        minTemp: 20,
        maxTemp: 42,
        idealTempMin: 31,
        idealTempMax: 36,
        idealProgressMin: 76,
        idealProgressMax: 96
      },
      {
        id: 'bake',
        type: 'bake',
        title: '175°C 柔火慢烤 · 薄皮拉丝',
        shortTitle: '烘焙',
        instruction: '设定 175°C 慢烤约 28 分钟，烤出金黄薄壳云朵生吐司！',
        proTip: '吐司模具高、面团厚，需要 170°C–180°C 温和烘烤 25–30 分钟透心不焦。',
        defaultTemp: 195,
        defaultTime: 18,
        minTemp: 140,
        maxTemp: 230,
        minTime: 12,
        maxTime: 40,
        idealTempMin: 165,
        idealTempMax: 185,
        idealTimeMin: 25,
        idealTimeMax: 32,
        needsSteam: false
      }
    ],
    guide: {
      prepTime: '50 分钟',
      proofTime: '120 分钟',
      bakeSpec: '上下火 175°C · 下层 · 28 分钟',
      ingredients: [
        { name: '日式高筋面粉（山茶花/凯撒）', grams: 260, note: '吸水性强、麦香清甜' },
        { name: '细砂糖（或炼乳 15g + 糖 15g）', grams: 28, note: '增添奶甜风味' },
        { name: '耐高糖干酵母', grams: 3.5, note: '约 1 小勺' },
        { name: '冰全脂牛奶', grams: 135, note: '控温防提前发酵' },
        { name: '动物淡奶油', grams: 50, note: '生吐司云朵拉丝的灵魂' },
        { name: '细海盐', grams: 3.5, note: '平衡甜度' },
        { name: '无盐黄油', grams: 25, note: '软化后揉入' }
      ],
      instructions: [
        { title: '1. 后油法揉出极致手套膜', detail: '除黄油外揉至粗膜，加软化黄油继续揉至能轻松拉出大片透光手套膜（面温 24–26°C）。' },
        { title: '2. 一次发酵与均分三份', detail: '28°C 发酵 60 分钟至 2 倍大，排气均分 3 份滚圆松弛 15 分钟。' },
        { title: '3. 两次擀卷整形入模', detail: '将每份擀成牛舌状卷起松弛 10 分钟，再次擀长卷成 2.5 圈圆柱，同向排入 450g 吐司盒。' },
        { title: '4. 34°C 二次发酵至 8.5 分满', detail: '34°C、湿度 80% 发酵约 55 分钟，至面团最高点距模具口约 1cm。' },
        { title: '5. 175°C 慢烤与震模脱模', detail: '烤箱下层 175°C 烤 28 分钟（顶部上色后及时盖锡纸），出炉立刻重震一下脱模侧放晾凉！' }
      ],
      tips: [
        '出炉后务必轻震模具震出热气并立刻脱模，不然侧壁会缩腰！',
        '放凉至手温装袋密封，第二天依然像云朵一样直接手撕着吃！',
        '加 15g 蜂蜜或炼乳可以让生吐司保湿更久、奶香更浓。'
      ]
    }
  },

  {
    id: 'bagel',
    category: 'artisan',
    photo: '/assets/images/breads/bagel.jpg',
    source: '参考纽约传统水煮贝果（54% 低水合 + 90°C 糖水烫煮标准工艺）',
    name: '纽约原味贝果',
    enName: 'Classic Bagel',
    tagline: '糖水煮皮 · 弹韧嚼劲',
    difficulty: 2,
    difficultyText: '低油健康',
    estTime: '约 3 分钟体验',
    yieldText: '6 个弹韧圆环贝果',
    accentColor: '#C57B3B',
    softBg: '#FAF0E2',
    badge: {
      id: 'badge_bagel',
      name: '麦香金环勋章',
      subtitle: '糖水煮皮 · 贝果大师',
      ribbonColor: '#C57B3B',
      rimColor: '#ECC374'
    },
    intro: '低油低糖的扎实高筋面团，入炉前在微沸糖水中两面烫煮 30 秒，烤出油亮脆皮与 Q 弹嚼劲。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '低水合和面 · 麦香基底',
        shortTitle: '和面',
        instruction: '倒入高筋粉、砂糖、酵母、温水与细盐，画圈拌匀。',
        proTip: '贝果含水量仅 54% 左右，低水合才能烤出地道扎实的弹韧口感！',
        ingredients: [
          { id: 'flour', name: '高筋面粉', amount: '250g', color: '#FAF3E3', type: 'powder' },
          { id: 'sugar', name: '细砂糖', amount: '12g', color: '#FFFFFF', type: 'powder' },
          { id: 'yeast', name: '干酵母', amount: '3g', color: '#D7B278', type: 'yeast' },
          { id: 'water', name: '常温清水', amount: '135g', color: '#E8F4FA', type: 'liquid' },
          { id: 'salt', name: '细海盐', amount: '4g', color: '#EBF4F7', type: 'salt' }
        ],
        targetStir: 100
      },
      {
        id: 'knead',
        type: 'knead',
        mode: 'smooth',
        title: '扎实揉面 · 光滑紧实',
        shortTitle: '揉面',
        instruction: '反复推揉至 68%–90% 光滑富有韧性即可，不必出薄手套膜。',
        proTip: '贝果追求扎实 Q 弹，揉到表面光滑不粘手、拉起有韧性就达标了！',
        idealMin: 68,
        idealMax: 90,
        overLimit: 100
      },
      {
        id: 'shape',
        type: 'shape',
        mode: 'bagel-ring',
        title: '搓条接环 · 捏紧贝果圈',
        shortTitle: '捏环',
        instruction: '顺着圆形导引滑动，把长面条首尾包裹捏紧成饱满圆环！',
        proTip: '一头压扁包住另一头捏紧收口，煮糖水时才不会散开成“C字形”！',
        needsCore: false
      },
      {
        id: 'ferment',
        type: 'ferment',
        mode: 'standard',
        title: '30°C 短时醒发 · 轻盈微胖',
        shortTitle: '醒发',
        instruction: '调至 30°C 醒发至 1.5 倍大（72%–94%），别发过头！',
        proTip: '贝果只需一次短发，发过头入锅煮会起皱塌陷。',
        defaultTemp: 26,
        minTemp: 18,
        maxTemp: 40,
        idealTempMin: 27,
        idealTempMax: 33,
        idealProgressMin: 72,
        idealProgressMax: 94
      },
      {
        id: 'topping',
        type: 'topping',
        mode: 'bagel-boil',
        title: '90°C 糖水烫面 · 撒白芝麻',
        shortTitle: '煮皮',
        instruction: '务必先点击“糖水两面烫煮 30 秒”，再轻点贝果撒白芝麻！',
        proTip: '烫糖水让表皮淀粉糊化，是贝果亮泽有嚼劲的唯一灵魂，千万别漏！',
        idealMinCount: 4,
        idealMaxCount: 12,
        tooManyCount: 18
      },
      {
        id: 'bake',
        type: 'bake',
        title: '210°C 高温烤出钻石光',
        shortTitle: '烘焙',
        instruction: '设定 210°C 烘烤约 16 分钟，烤出油亮红棕表皮！',
        proTip: '推荐 205°C–215°C 烤 15–18 分钟，表皮会泛出迷人的焦糖光圈。',
        defaultTemp: 180,
        defaultTime: 12,
        minTemp: 150,
        maxTemp: 245,
        minTime: 8,
        maxTime: 30,
        idealTempMin: 200,
        idealTempMax: 220,
        idealTimeMin: 14,
        idealTimeMax: 19,
        needsSteam: false
      }
    ],
    guide: {
      prepTime: '35 分钟',
      proofTime: '35 分钟（仅一次发酵）',
      bakeSpec: '上下火 210°C · 中层 · 16 分钟',
      ingredients: [
        { name: '高筋面粉', grams: 250, note: '高蛋白筋道足' },
        { name: '细砂糖（或蜂蜜）', grams: 12, note: '微甜提香' },
        { name: '低糖干酵母', grams: 3, note: '约 1 小勺' },
        { name: '常温饮用水', grams: 135, note: '54% 低水合更弹韧' },
        { name: '细海盐', grams: 4, note: '增强筋度' },
        { name: '煮贝果糖水：清水 1000g + 细砂糖 40g', grams: 40, note: '小火微沸不剧烈翻滚' },
        { name: '熟白芝麻（装饰）', grams: 8, note: '烫完趁湿粘上' }
      ],
      instructions: [
        { title: '1. 揉至光滑紧实（免一发）', detail: '所有主料揉成光滑有韧性的面团（约 8 分钟），直接均分 6 份滚圆盖膜松弛 15 分钟。' },
        { title: '2. 擀平卷条并首尾捏环', detail: '每份擀成 20cm 长片紧卷成条，一头擀扁成扇形包住另一头，接口死死捏牢成圆环。' },
        { title: '3. 30°C 醒发 30 分钟', detail: '垫小油纸醒发约 30 分钟至体积 1.5 倍、轻按微微回弹。' },
        { title: '4. 90°C 糖水两面各煮 30 秒', detail: '糖水煮至锅底冒小泡（约 90°C），贝果连纸下锅两面各烫 30 秒捞出沥干，趁湿撒白芝麻。' },
        { title: '5. 210°C 烘烤 16 分钟', detail: '预热 210°C 烤 15–17 分钟至表皮红棕发亮，横切抹奶油奶酪加熏三文鱼超满足！' }
      ],
      tips: [
        '煮贝果的水温保持锅底冒小鱼眼泡（约 90°C）即可，大火翻滚会把表皮煮皱。',
        '接环时一定要把扇形尾片彻底包紧捏牢，否则进水一煮就散开。',
        '用红糖或麦芽糖煮水，烤出来的贝果色泽会更深更亮！'
      ]
    }
  },

  {
    id: 'country-boule',
    category: 'artisan',
    photo: '/assets/images/breads/country-boule.jpg',
    source: '参考法式传统高水合乡村欧包（Pain de Campagne 73% 水合蒸汽石板工艺）',
    name: '脆皮乡村欧包',
    enName: 'Country Boule',
    tagline: '高水合气孔 · 蒸汽割包耳',
    difficulty: 3,
    difficultyText: '欧包匠艺',
    estTime: '约 4 分钟体验',
    yieldText: '1 个圆润大欧包（约 480g）',
    accentColor: '#9E6134',
    softBg: '#F6EDE2',
    badge: {
      id: 'badge_boule',
      name: '石炉麦穗勋章',
      subtitle: '蒸汽割包 · 欧包大师',
      ribbonColor: '#9E6134',
      rimColor: '#E5BE76'
    },
    intro: '极简面粉、水与海盐经折叠水合与 45° 斜角割包，在 230°C 蒸汽炉火中烤出焦糖脆耳朵。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '全麦高水合 · 极简拌匀',
        shortTitle: '水合',
        instruction: '倒入高筋粉、全麦粉、清水、酵母与海盐画圈拌匀。',
        proTip: '纯正乡村欧包零油零糖，73% 高含水量是烤出湿润大孔洞的秘密！',
        ingredients: [
          { id: 'flour', name: '高筋面粉', amount: '220g', color: '#FAF3E3', type: 'powder' },
          { id: 'wholewheat', name: '全麦面粉', amount: '60g', color: '#D7B996', type: 'powder' },
          { id: 'water', name: '纯净水', amount: '205g', color: '#E8F4FA', type: 'liquid' },
          { id: 'yeast', name: '鲜酵母/酵种', amount: '4g', color: '#D7B278', type: 'yeast' },
          { id: 'salt', name: '粗海盐', amount: '5g', color: '#EBF4F7', type: 'salt' }
        ],
        targetStir: 100
      },
      {
        id: 'knead',
        type: 'knead',
        mode: 'stretch-fold',
        title: '四向拉伸折叠 · 柔建筋网',
        shortTitle: '折叠',
        instruction: '从四周向中心反复拉起折叠，轻柔建立空气感筋网。',
        proTip: '高含水面团无需暴力搓揉，温柔折叠到 75%–96% 富有弹性即可。',
        idealMin: 75,
        idealMax: 96,
        overLimit: 105
      },
      {
        id: 'ferment',
        type: 'ferment',
        mode: 'standard',
        title: '温和主发酵 · 积蓄麦香',
        shortTitle: '发酵',
        instruction: '调至 25°C–27°C 温和发酵至充满弹性气泡，戳洞检验！',
        proTip: '低温慢发酵能赋予欧包迷人的微酸麦香。',
        defaultTemp: 28,
        minTemp: 18,
        maxTemp: 40,
        idealTempMin: 23,
        idealTempMax: 28,
        idealProgressMin: 74,
        idealProgressMax: 96
      },
      {
        id: 'shape',
        type: 'shape',
        mode: 'boule-round',
        title: '掌心滚圆 · 拉紧表面张力',
        shortTitle: '滚圆',
        instruction: '沿着面团外缘画圈收圆，把表面绷紧成挺立圆球。',
        proTip: '表面张力越紧实，入炉后欧包才会向上高高挺立。',
        needsCore: false
      },
      {
        id: 'topping',
        type: 'topping',
        mode: 'dust-score',
        title: '筛雪白面粉 · 割包划耳朵',
        shortTitle: '割包',
        instruction: '先点“筛雪白粉”，再用割包刀沿弧线虚线果断一刀划开！',
        proTip: '割包为蒸汽留出释放通道，没割口烤时会侧面火山炸裂哦！',
        needsFlourDust: true,
        needsScore: true
      },
      {
        id: 'bake',
        type: 'bake',
        title: '230°C 蒸汽高温石板烤',
        shortTitle: '烘焙',
        instruction: '调至 230°C 烘烤约 26 分钟，千万别忘打开“蒸汽喷雾”！',
        proTip: '欧包灵魂组合：225°C–235°C 高温 + 入炉蒸汽！',
        defaultTemp: 190,
        defaultTime: 18,
        minTemp: 150,
        maxTemp: 255,
        minTime: 10,
        maxTime: 40,
        idealTempMin: 220,
        idealTempMax: 240,
        idealTimeMin: 23,
        idealTimeMax: 30,
        needsSteam: true
      }
    ],
    guide: {
      prepTime: '35 分钟（含 3 次折叠）',
      proofTime: '3.5 小时',
      bakeSpec: '上下火 230°C · 蒸汽石板 · 26 分钟',
      ingredients: [
        { name: '法国 T65 / 高筋面粉', grams: 220, note: '支撑筋度' },
        { name: '石磨全麦面粉', grams: 60, note: '增添坚果般麦香' },
        { name: '常温饮用水', grams: 205, note: '73% 高含水量' },
        { name: '低糖干酵母（或天然酵种 55g）', grams: 4, note: '新手用干酵母更稳妥' },
        { name: '细海盐', grams: 5, note: '水合 30 分钟后加入更佳' },
        { name: '黑麦粉/高筋粉（筛粉装饰）', grams: 8, note: '割包前表面薄筛' }
      ],
      instructions: [
        { title: '1. 混合水合（Autolyse）', detail: '高筋粉、全麦粉与水拌匀静置水合 30 分钟，再揉入酵母与海盐。' },
        { title: '2. 间隔折叠 3 次建立筋度', detail: '每隔 30 分钟手上沾水从四侧向上提拉折叠至中心，共 3 轮。' },
        { title: '3. 室温慢发与整形滚圆', detail: '25°C 发至 2 倍大，轻柔折叠借案板摩擦力收紧滚圆，入藤篮再发 45 分钟。' },
        { title: '4. 筛粉与 45° 斜角割包', detail: '倒扣在烘焙纸上轻筛薄粉，割包刀 45° 斜角流畅划出深约 1cm 弧线。' },
        { title: '5. 230°C 蒸汽高温烘烤', detail: '石板/铸铁锅提前预热 230°C，入炉制造充沛蒸汽烤 15 分钟，撤蒸汽再烤 11 分钟！' }
      ],
      tips: [
        '用带盖铸铁锅效果一样绝！前 15 分钟盖盖锁住水汽，后 12 分钟开盖上色。',
        '欧包出炉后会发出噼啪“唱歌声”，彻底冷却 1 小时再切片内芯才不黏。',
        '抹微咸发酵黄油或蘸橄榄油黑醋，就是最迷人的法式早餐！'
      ]
    }
  },

  {
    id: 'garlic-baguette',
    category: 'artisan',
    photo: '/assets/images/breads/garlic-baguette.jpg',
    source: '参考法国传统 T65 法棍（Baguette de Tradition 69% 水合蒸汽法）',
    name: '法式蒜香脆法棍',
    enName: 'Garlic Baguette',
    tagline: '焦脆麦香壳 · 蒜蓉欧芹油',
    difficulty: 3,
    difficultyText: '咸香脆壳',
    estTime: '约 3 分钟体验',
    yieldText: '2 根修长法式蒜香法棍',
    accentColor: '#8B7436',
    softBg: '#F6F1E1',
    badge: {
      id: 'badge_baguette',
      name: '香蒜脆笛勋章',
      subtitle: '蒸汽脆壳 · 法棍大师',
      ribbonColor: '#8B7436',
      rimColor: '#E5C672'
    },
    intro: '法式高温蒸汽烤出薄如蛋壳的咔滋焦皮，斜割五道经典裂口渗入满溢蒜蓉欧芹黄油。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '传统法粉 · 高水合拌匀',
        shortTitle: '水合',
        instruction: '依次投入高筋粉、纯净水、酵母与粗海盐画圈拌匀。',
        proTip: '纯正法棍只靠面粉、水、盐和酵母，全靠时间与蒸汽激发麦香！',
        ingredients: [
          { id: 'flour', name: 'T65/高筋粉', amount: '260g', color: '#FAF3E3', type: 'powder' },
          { id: 'water', name: '纯净水', amount: '180g', color: '#E8F4FA', type: 'liquid' },
          { id: 'yeast', name: '干酵母', amount: '3g', color: '#D7B278', type: 'yeast' },
          { id: 'salt', name: '粗海盐', amount: '5g', color: '#EBF4F7', type: 'salt' }
        ],
        targetStir: 100
      },
      {
        id: 'knead',
        type: 'knead',
        mode: 'stretch-fold',
        title: '轻柔折叠 · 保留蜂窝气孔',
        shortTitle: '折叠',
        instruction: '四向轻柔拉起折叠至 74%–95%，保留法棍内部大气孔。',
        proTip: '不要暴力揉碎气泡，温柔折叠能让法棍内部充满不规则迷人气孔。',
        idealMin: 74,
        idealMax: 95,
        overLimit: 104
      },
      {
        id: 'ferment',
        type: 'ferment',
        mode: 'standard',
        title: '25°C 低温慢发 · 麦香发酵',
        shortTitle: '发酵',
        instruction: '设定 24°C–26°C 温和慢发，戳洞检验弹性。',
        proTip: '温和低温发酵让法棍麦甜味更浓郁持久。',
        defaultTemp: 27,
        minTemp: 18,
        maxTemp: 38,
        idealTempMin: 22,
        idealTempMax: 27,
        idealProgressMin: 74,
        idealProgressMax: 95
      },
      {
        id: 'shape',
        type: 'shape',
        mode: 'baguette-roll',
        title: '拍平卷紧 · 搓出修长法棍',
        shortTitle: '搓长',
        instruction: '左右来回轻柔搓展，把面团搓成两头微尖的修长法棍！',
        proTip: '掌心从中心向两侧轻柔搓长，保持接缝稳稳压在底部。',
        needsCore: false
      },
      {
        id: 'topping',
        type: 'topping',
        mode: 'baguette-score',
        title: '经典斜割口 · 刷蒜蓉黄油',
        shortTitle: '割刷',
        instruction: '先点下方刷上浓香蒜蓉欧芹黄油，再沿虚线划出法棍斜割口！',
        proTip: '割口彼此重叠 1/3 呈经典法棍叶脉纹，蒜蓉黄油渗进割口香飘满屋！',
        needsGarlicButter: true
      },
      {
        id: 'bake',
        type: 'bake',
        title: '230°C 蒸汽石板脆烤',
        shortTitle: '烘焙',
        instruction: '设定 230°C 烘烤 22 分钟，务必开启“蒸汽喷雾”！',
        proTip: '法棍同样需要 225°C–235°C 高温 + 充沛蒸汽才能烤出薄脆焦壳！',
        defaultTemp: 195,
        defaultTime: 16,
        minTemp: 150,
        maxTemp: 255,
        minTime: 10,
        maxTime: 35,
        idealTempMin: 220,
        idealTempMax: 240,
        idealTimeMin: 19,
        idealTimeMax: 25,
        needsSteam: true
      }
    ],
    guide: {
      prepTime: '40 分钟',
      proofTime: '3 小时',
      bakeSpec: '上下火 230°C · 蒸汽石板 · 22 分钟',
      ingredients: [
        { name: '法国 T65 面粉（或高筋粉）', grams: 260, note: '脆壳麦香之源' },
        { name: '常温饮用水', grams: 180, note: '69% 含水量' },
        { name: '低糖干酵母', grams: 3, note: '约 1 小勺' },
        { name: '粗海盐', grams: 5, note: '提味增筋' },
        { name: '蒜蓉黄油：软化有盐黄油', grams: 40, note: '室温软化' },
        { name: '蒜蓉黄油：新鲜蒜泥 + 欧芹碎', grams: 18, note: '15g 蒜泥 + 3g 欧芹碎拌匀' }
      ],
      instructions: [
        { title: '1. 水合与间隔折叠', detail: '面粉与水拌匀水合 30 分钟，加入酵母与海盐，间隔 30 分钟折叠 3 次。' },
        { title: '2. 发酵与轻柔搓长', detail: '25°C 发至 2 倍大，分割两份轻拍排气，折三折卷紧后从中央向两侧轻搓成 35cm 长法棍。' },
        { title: '3. 发酵布二发', detail: '在撒粉发酵布上 26°C 再发 40 分钟至轻盈鼓起。' },
        { title: '4. 5 道经典法棍斜割与挤蒜蓉黄油', detail: '沿法棍中轴线呈小角度流畅斜划 5 刀（每刀重叠 1/3），割口中挤入或薄刷蒜蓉欧芹黄油。' },
        { title: '5. 230°C 蒸汽高温烘烤', detail: '连石板预热 230°C，入炉打蒸汽烤 12 分钟，撤蒸汽继续烤 10 分钟至金黄酥脆蒜香四溢！' }
      ],
      tips: [
        '割法棍时刀口几乎顺着法棍中轴线微斜划开，而不是垂直横切，烤出来才会有漂亮“鱼嘴”裂口。',
        '如果想表皮更纯粹酥脆，也可以先原味蒸汽烤 18 分钟，出炉前 4 分钟再刷蒜蓉黄油回烤，蒜泥绝不发苦！'
      ]
    }
  }
];

const BREADS = [
  ...CORE_BREADS.map((b) => ({ itemType: 'bread', ...b })),
  ...EXTRA_BREADS,
  ...CAKES
];

function getBreadById(id) {
  return BREADS.find((b) => b.id === id) || BREADS[0];
}

function getAllBreads() {
  return BREADS;
}

function getBreadsByCategory(catId) {
  if (!catId || catId === 'all') return BREADS;
  if (catId === 'cake') return BREADS.filter((b) => b.itemType === 'cake');
  return BREADS.filter((b) => b.category === catId);
}

function getCategories() {
  return CATEGORIES;
}

module.exports = {
  CATEGORIES,
  BREADS,
  getBreadById,
  getAllBreads,
  getBreadsByCategory,
  getCategories
};

  },
  "utils/creative.js": function(require, module, exports) {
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

  },
  "utils/evaluator.js": function(require, module, exports) {
/**
 * 烘焙物理与质量评估引擎
 * 根据用户在每个步骤的真实互动数据，精准判断烘焙成功或具体失败原因
 */

const { getFailureById } = require('../data/failures');
const { applyCreativeChemistry } = require('./creative');

/**
 * 评估整次面包制作过程
 * @param {Object} bread 面包配置
 * @param {Object} metrics 各步骤采集到的真实指标 { mix, knead, ferment, roll, shape, topping, bake }
 * @returns {Object} 完整诊断结果
 */
function evaluateBake(bread, metrics) {
  const stageReports = [];
  const fatalIssues = []; // { priority, failureId, reason, stageName }
  let totalScore = 0;
  let stageCount = 0;

  bread.steps.forEach((step) => {
    const m = metrics[step.id] || {};
    stageCount += 1;

    if (step.type === 'mix') {
      const stir = m.stirProgress || 0;
      const saltOnYeast = !!m.saltOnYeast;
      let score = 100;
      let status = 'perfect';
      let note = '食材比例准确，面团充分水合无干粉。';

      if (stir < 75) {
        score = Math.max(30, Math.round(stir));
        status = 'fail';
        note = `搅拌仅完成 ${Math.round(stir)}%，盆底还残留不少干粉疙瘩。`;
        fatalIssues.push({
          priority: 55,
          failureId: 'under_mixed',
          reason: note,
          stageName: step.shortTitle
        });
      } else if (saltOnYeast) {
        score = 86;
        status = 'warn';
        note = '盐直接接触了酵母，略有抑制发酵活力，下次记得用面粉隔开哦。';
      }
      stageReports.push({ id: step.id, name: step.shortTitle, score, status, note });
      totalScore += score;
    }

    if (step.type === 'knead') {
      const val = m.progress || 0;
      let score = 100;
      let status = 'perfect';
      let note = step.mode === 'stretch-fold'
        ? '四向折叠轻柔均匀，面团光滑充满空气感。'
        : step.mode === 'smooth'
          ? '揉至光滑粗膜恰到好处，为后续开酥留足了延展空间。'
          : '揉出晶莹透光的完美手套膜，拉丝松软预定！';

      if (val < step.idealMin) {
        const gap = step.idealMin - val;
        score = Math.max(25, Math.round(75 - gap * 1.1));
        status = 'fail';
        note = `面筋仅达到 ${Math.round(val)}%（目标 ${step.idealMin}%–${step.idealMax}%），支撑力不足。`;
        fatalIssues.push({
          priority: 82,
          failureId: 'under_kneaded',
          reason: note,
          stageName: step.shortTitle
        });
      } else if (val > step.overLimit) {
        score = 38;
        status = 'fail';
        note = `揉面程度高达 ${Math.round(val)}%，面团升温过度导致断筋出油！`;
        fatalIssues.push({
          priority: 84,
          failureId: 'over_kneaded',
          reason: note,
          stageName: step.shortTitle
        });
      } else if (val > step.idealMax) {
        score = 84;
        status = 'warn';
        note = `略微多揉了一点点（${Math.round(val)}%），还在安全边界内。`;
      }
      stageReports.push({ id: step.id, name: step.shortTitle, score, status, note });
      totalScore += score;
    }

    if (step.type === 'ferment') {
      const temp = m.temp !== undefined ? m.temp : step.defaultTemp;
      const prog = m.progress || 0;
      let score = 100;
      let status = 'perfect';
      let note = `${temp}°C 发酵至 ${Math.round(prog)}%，戳洞微缩饱满有弹性！`;

      if (step.meltTemp && temp >= step.meltTemp) {
        score = 30;
        status = 'fail';
        note = `醒发温度高达 ${temp}°C（高于黄油熔点 ${step.meltTemp}°C），开酥黄油直接融化流油！`;
        fatalIssues.push({
          priority: 92,
          failureId: 'butter_melted',
          reason: note,
          stageName: step.shortTitle
        });
      } else if (prog < step.idealProgressMin) {
        score = Math.max(30, Math.round(prog));
        status = 'fail';
        note = `仅发酵至 ${Math.round(prog)}%，酵母还没充分产气，体积不够蓬松。`;
        fatalIssues.push({
          priority: 80,
          failureId: 'under_proofed',
          reason: note,
          stageName: step.shortTitle
        });
      } else if (prog > step.idealProgressMax + 6) {
        score = 35;
        status = 'fail';
        note = `发酵过度（${Math.round(prog)}%），面筋被撑破泄气，带着微酸酒味。`;
        fatalIssues.push({
          priority: 85,
          failureId: 'over_proofed',
          reason: note,
          stageName: step.shortTitle
        });
      } else if (temp < step.idealTempMin - 3 || temp > step.idealTempMax + 4) {
        score = 82;
        status = 'warn';
        note = `温度设定 ${temp}°C 偏离推荐区间（${step.idealTempMin}°C–${step.idealTempMax}°C），风味略有折扣。`;
      }
      stageReports.push({ id: step.id, name: step.shortTitle, score, status, note });
      totalScore += score;
    }

    if (step.type === 'roll') {
      const val = m.progress || 0;
      const roughRatio = m.roughRatio || 0;
      const butterAdded = step.needsButterSlab ? !!m.butterAdded : true;
      let score = 100;
      let status = 'perfect';
      let note = step.mode === 'laminate'
        ? '片状黄油包覆严密，三折开酥轻柔均匀，27 层层次分明！'
        : '擀面厚薄均匀、延展舒展，造型基础非常漂亮。';

      if (step.mode === 'laminate' && (!butterAdded || roughRatio > 0.38)) {
        score = 32;
        status = 'fail';
        note = !butterAdded
          ? '忘记裹入片状黄油就开酥了，完全没有千层酥皮！'
          : '开酥擀压太猛太急，把娇气的黄油层压破造成混酥漏油！';
        fatalIssues.push({
          priority: 90,
          failureId: 'butter_melted',
          reason: note,
          stageName: step.shortTitle
        });
      } else if (val < step.idealMin) {
        score = Math.max(40, Math.round(val));
        status = 'fail';
        note = `面片只擀到 ${Math.round(val)}%，太厚实不均匀。`;
        fatalIssues.push({
          priority: 65,
          failureId: 'under_rolled',
          reason: note,
          stageName: step.shortTitle
        });
      } else if (val > step.overLimit) {
        score = 52;
        status = 'warn';
        note = '擀得略微偏薄，边缘有一点点回缩，下次见好就收哦。';
      }
      stageReports.push({ id: step.id, name: step.shortTitle, score, status, note });
      totalScore += score;
    }

    if (step.type === 'whip') {
      const val = m.progress || 0;
      let score = 100;
      let status = 'perfect';
      let note = step.mode === 'soft-peak'
        ? '蛋白霜打至细腻丝滑的大弯钩，完美适合水浴慢烤！'
        : step.mode === 'stiff-peak'
          ? '蛋白霜打至挺立短小尖角，支撑力满分！'
          : '全蛋与砂糖充分搅打乳化，烤出薄脆亮面糖壳预定！';

      if (val < step.idealMin) {
        score = Math.max(28, Math.round(70 - (step.idealMin - val)));
        status = 'fail';
        note = `打发仅达到 ${Math.round(val)}%（目标 ${step.idealMin}%–${step.idealMax}%），气泡支撑力不足！`;
        fatalIssues.push({
          priority: 86,
          failureId: 'meringue_deflated',
          reason: note,
          stageName: step.shortTitle
        });
      } else if (step.overLimit && val > step.overLimit) {
        score = 34;
        status = 'fail';
        note = `打发过度（${Math.round(val)}%），蛋白霜结块呈粗糙棉絮状！`;
        fatalIssues.push({
          priority: 87,
          failureId: 'meringue_overwhipped',
          reason: note,
          stageName: step.shortTitle
        });
      } else if (val > step.idealMax) {
        score = 84;
        status = 'warn';
        note = `略微偏硬了一点点（${Math.round(val)}%），还在安全区间边缘。`;
      }
      stageReports.push({ id: step.id, name: step.shortTitle, score, status, note });
      totalScore += score;
    }

    if (step.type === 'fold') {
      const val = m.progress || 0;
      const roughRatio = m.roughRatio || 0;
      let score = 100;
      let status = 'perfect';
      let note = 'J 字轻柔翻拌均匀，完整保留了蓬松气泡！';

      if (roughRatio > 0.42) {
        score = 32;
        status = 'fail';
        note = '翻拌速度太快太猛，把辛苦打发的细腻蛋白霜搅消泡啦！';
        fatalIssues.push({
          priority: 88,
          failureId: 'meringue_deflated',
          reason: note,
          stageName: step.shortTitle
        });
      } else if (val < step.idealMin) {
        score = Math.max(40, Math.round(val));
        status = 'fail';
        note = `翻拌仅完成 ${Math.round(val)}%，蛋白块与面糊还没拌匀！`;
        fatalIssues.push({
          priority: 72,
          failureId: 'under_mixed',
          reason: note,
          stageName: step.shortTitle
        });
      }
      stageReports.push({ id: step.id, name: step.shortTitle, score, status, note });
      totalScore += score;
    }

    if (step.type === 'shape') {
      const val = m.progress || 0;
      const coreAdded = step.needsCore ? !!m.coreAdded : true;
      let score = 100;
      let status = 'perfect';
      let note = '手法利落收口紧实，造型圆润漂亮！';

      if (step.mode === 'tiramisu-dip') {
        if (val > 102) {
          score = 32;
          status = 'fail';
          note = '手指饼干在浓缩咖啡里泡太久啦，吸透液体直接软烂成咖啡泥！';
          fatalIssues.push({
            priority: 90,
            failureId: 'soggy_tiramisu',
            reason: note,
            stageName: step.shortTitle
          });
        } else if (val < 68) {
          score = 45;
          status = 'fail';
          note = '手指饼干几乎没蘸到咖啡液，切开干巴巴没咖啡酒香！';
          fatalIssues.push({
            priority: 70,
            failureId: 'poor_shaping',
            reason: note,
            stageName: step.shortTitle
          });
        } else {
          note = '手指饼干秒蘸浓缩咖啡恰到好处，双层马斯卡彭铺得平整丝滑！';
        }
      } else if (step.needsCore && !coreAdded) {
        score = 52;
        status = 'fail';
        note = step.mode === 'pineapple-crust'
          ? '忘记盖上金黄菠萝酥皮/卡仕达馅啦！'
          : step.mode === 'batter-pour'
            ? '忘了垫揉皱油纸，烤完直接粘死在模具上啦！'
            : '忘记放入核心内馅/黄油，少了这道甜点的灵魂风味！';
        fatalIssues.push({
          priority: 68,
          failureId: 'poor_shaping',
          reason: note,
          stageName: step.shortTitle
        });
      } else if (val < 74) {
        score = Math.max(38, Math.round(val));
        status = 'fail';
        note = `整形仅完成 ${Math.round(val)}%，收口松散，入炉膨胀后会变形。`;
        fatalIssues.push({
          priority: 72,
          failureId: 'poor_shaping',
          reason: note,
          stageName: step.shortTitle
        });
      }
      stageReports.push({ id: step.id, name: step.shortTitle, score, status, note });
      totalScore += score;
    }

    if (step.type === 'topping') {
      let score = 100;
      let status = 'perfect';
      let note = '表面点缀恰到好处，颜值与风味双双在线！';

      if (step.mode === 'water-salt') {
        const count = m.saltCount || 0;
        const sprayed = !!m.sprayed;
        if (count >= step.tooManyCount) {
          score = 35;
          status = 'fail';
          note = `撒了足足 ${count} 粒粗海盐，直接变成海盐刺客，咸到灵魂出窍！`;
          fatalIssues.push({
            priority: 78,
            failureId: 'too_much_topping',
            reason: note,
            stageName: step.shortTitle
          });
        } else if (!sprayed || count < step.idealMinCount) {
          score = 84;
          status = 'warn';
          note = !sprayed
            ? '忘了喷水雾，表皮脆度略打折扣，下次别漏掉哦。'
            : `海盐只撒了 ${count} 粒，味道偏清淡了一点点。`;
        } else {
          note = `轻喷水雾并撒上 ${count} 粒海盐，咸香提味刚刚好！`;
        }
      } else if (step.mode === 'lye-bath') {
        const boiled = !!m.boiled;
        const count = m.saltCount || 0;
        if (!boiled) {
          score = 34;
          status = 'fail';
          note = '忘记把冻硬的碱水结浸入 4% 冰碱水啦！没碱水反应烤不出枣红亮皮和碱香味。';
          fatalIssues.push({
            priority: 91,
            failureId: 'lye_skipped_pale',
            reason: note,
            stageName: step.shortTitle
          });
        } else if (count >= step.tooManyCount) {
          score = 42;
          status = 'fail';
          note = `粗岩盐撒了足足 ${count} 粒，咸度爆表直接变盐巴刺客！`;
          fatalIssues.push({
            priority: 76,
            failureId: 'too_much_topping',
            reason: note,
            stageName: step.shortTitle
          });
        } else {
          note = `4% 冰碱水浸泡到位并点缀 ${count} 粒粗岩盐，枣红亮皮预定！`;
        }
      } else if (step.mode === 'egg-wash' || step.mode === 'cinnamon-spread' || step.mode === 'coffee-pipe' || step.mode === 'pizza-top' || step.mode === 'cocoa-dust') {
        const val = m.progress || 0;
        if (val > step.overLimit) {
          score = 40;
          status = 'fail';
          note = step.mode === 'egg-wash'
            ? '蛋液刷得太厚积在缝隙里，烘烤时粘住层次且局部发焦！'
            : step.mode === 'coffee-pipe'
              ? '咖啡酱挤得太多流满整个烤盘烤焦粘底啦！'
              : step.mode === 'pizza-top'
                ? '番茄酱和芝士堆太厚出水把披萨底泡烂啦！'
                : step.mode === 'cocoa-dust'
                  ? '可可粉堆得像煤山一样厚，一口下去直接呛咳！'
                  : '肉桂红糖堆得太厚啦，甜度爆表且底部糖浆焦糊！';
          fatalIssues.push({
            priority: 76,
            failureId: 'too_much_topping',
            reason: note,
            stageName: step.shortTitle
          });
        } else if (val < step.idealMin) {
          score = 78;
          status = 'warn';
          note = '表面铺抹/涂刷略偏少，风味与色泽稍显清淡。';
        }
      } else if (step.mode === 'bagel-boil') {
        const boiled = !!m.boiled;
        const count = m.saltCount || 0;
        if (!boiled) {
          score = 36;
          status = 'fail';
          note = '忘记在 90°C 糖水里烫煮贝果了！表皮失去光泽与弹韧嚼劲。';
          fatalIssues.push({
            priority: 89,
            failureId: 'no_boil_dull',
            reason: note,
            stageName: step.shortTitle
          });
        } else if (count >= step.tooManyCount) {
          score = 45;
          status = 'fail';
          note = `白芝麻撒了足足 ${count} 撮，整个贝果变成芝麻球啦！`;
          fatalIssues.push({
            priority: 72,
            failureId: 'too_much_topping',
            reason: note,
            stageName: step.shortTitle
          });
        } else {
          note = `90°C 糖水烫煮到位${count > 0 ? `并点缀 ${count} 撮香白芝麻` : ''}，坐等钻石光泽出炉！`;
        }
      } else if (step.mode === 'baguette-score') {
        const garlicBrushed = !!m.dusted;
        const scoreVal = m.scoreProgress || 0;
        if (scoreVal < 72) {
          score = 36;
          status = 'fail';
          note = '法棍斜割口未划到位，高温蒸汽憋在肚子里把表皮炸裂变形！';
          fatalIssues.push({
            priority: 88,
            failureId: 'no_score_burst',
            reason: note,
            stageName: step.shortTitle
          });
        } else if (!garlicBrushed) {
          score = 84;
          status = 'warn';
          note = '法棍裂口很帅，只是忘了刷蒜蓉欧芹黄油，变成了原味法棍。';
        } else {
          note = '经典斜割口配上浓香蒜蓉欧芹黄油，脆香满屋预定！';
        }
      } else if (step.mode === 'dust-score') {
        const dusted = !!m.dusted;
        const scoreVal = m.scoreProgress || 0;
        if (scoreVal < 72) {
          score = 36;
          status = 'fail';
          note = '割包刀口太浅或未完成，烘烤时内部蒸汽无处释放，把面包侧面炸裂！';
          fatalIssues.push({
            priority: 88,
            failureId: 'no_score_burst',
            reason: note,
            stageName: step.shortTitle
          });
        } else if (!dusted) {
          score = 85;
          status = 'warn';
          note = '割包耳朵很漂亮，只是忘了筛雪白面粉，纹路对比度稍弱。';
        } else {
          note = '雪白粉底配上利落斜切割口，坐等完美欧包耳朵绽放！';
        }
      }
      stageReports.push({ id: step.id, name: step.shortTitle, score, status, note });
      totalScore += score;
    }

    if (step.type === 'bake') {
      const temp = m.temp !== undefined ? m.temp : step.defaultTemp;
      const time = m.time !== undefined ? m.time : step.defaultTime;
      const steamOn = !!m.steamOn;
      let score = 100;
      let status = 'perfect';
      let note = step.isChillSet
        ? `${temp}°C 恒温冷藏 ${time} 小时，马斯卡彭丝绒凝固定型完美！`
        : step.isFry
          ? `${temp}°C 恒温油炸 ${time} 分钟，炸出金黄酥松与漂亮白腰线！`
          : `${temp}°C 烘烤 ${time} 分钟${step.needsSteam ? '（含蒸汽）' : ''}${step.needsWaterBath ? '（水浴慢烤）' : ''}，完美出炉！`;

      const tempTooHigh = temp > step.idealTempMax;
      const tempWayTooHigh = temp > step.idealTempMax + 15;
      const tempTooLow = temp < step.idealTempMin;
      const timeTooLong = time > step.idealTimeMax;
      const timeTooShort = time < step.idealTimeMin;

      const idealMidTemp = (step.idealTempMin + step.idealTempMax) / 2;
      const idealMidTime = (step.idealTimeMin + step.idealTimeMax) / 2;
      const heatRatio = (temp / Math.max(1, idealMidTemp)) * (time / Math.max(1, idealMidTime));

      if (step.isChillSet) {
        if (temp > step.idealTempMax + 2 || time < step.idealTimeMin) {
          score = 36;
          status = 'fail';
          note = `${temp}°C 仅冷藏 ${time} 小时（推荐 ${step.idealTempMin}–${step.idealTempMax}°C / ${step.idealTimeMin}–${step.idealTimeMax} 小时），马斯卡彭还没凝固定型，切开直接塌成糊！`;
          fatalIssues.push({
            priority: 96,
            failureId: 'soggy_tiramisu',
            reason: note,
            stageName: step.shortTitle
          });
        }
      } else if (step.isFry) {
        if (tempTooHigh || tempTooLow || timeTooLong || timeTooShort) {
          score = 30;
          status = 'fail';
          note = `油温 ${temp}°C 炸了 ${time} 分钟（黄金油温 ${step.idealTempMin}–${step.idealTempMax}°C / ${step.idealTimeMin}–${step.idealTimeMax} 分钟），不是吸油发腻就是炸黑夹生！`;
          fatalIssues.push({
            priority: 98,
            failureId: 'oil_wrong_temp',
            reason: note,
            stageName: step.shortTitle
          });
        }
      } else if (tempWayTooHigh && timeTooShort) {
        score = 28;
        status = 'fail';
        note = `设定 ${temp}°C 猛火却只烤了 ${time} 分钟，直接烤成外焦里生！`;
        fatalIssues.push({
          priority: 100,
          failureId: 'burnt_outside_raw_inside',
          reason: note,
          stageName: step.shortTitle
        });
      } else if ((tempTooHigh && time >= step.idealTimeMin) || (timeTooLong && temp >= step.idealTempMin) || heatRatio > 1.28) {
        score = 22;
        status = 'fail';
        note = `${temp}°C 烤了 ${time} 分钟（推荐 ${step.idealTempMin}–${step.idealTempMax}°C / ${step.idealTimeMin}–${step.idealTimeMax} 分钟），表面焦黑成炭！`;
        fatalIssues.push({
          priority: 100,
          failureId: 'burnt',
          reason: note,
          stageName: step.shortTitle
        });
      } else if (tempTooLow || timeTooShort || heatRatio < 0.78) {
        score = 32;
        status = 'fail';
        note = `${temp}°C 仅烤 ${time} 分钟（推荐 ${step.idealTempMin}–${step.idealTempMax}°C / ${step.idealTimeMin}–${step.idealTimeMax} 分钟），火候不够导致苍白夹生！`;
        fatalIssues.push({
          priority: 98,
          failureId: 'undercooked',
          reason: note,
          stageName: step.shortTitle
        });
      } else if (step.needsWaterBath && !steamOn) {
        score = 40;
        status = 'fail';
        note = '轻乳酪/棉花蛋糕忘记在烤盘注水做“水浴法”烘烤，娇嫩表皮直接开裂成大峡谷！';
        fatalIssues.push({
          priority: 90,
          failureId: 'no_water_bath_crack',
          reason: note,
          stageName: step.shortTitle
        });
      } else if (step.needsSteam && !steamOn) {
        score = 45;
        status = 'fail';
        note = '烤硬欧/法棍忘记开启蒸汽喷雾，表皮过早结硬壳无法充分膨胀！';
        fatalIssues.push({
          priority: 89,
          failureId: 'no_steam_dry',
          reason: note,
          stageName: step.shortTitle
        });
      }
      stageReports.push({ id: step.id, name: step.shortTitle, score, status, note });
      totalScore += score;
    }
  });

  const avgScore = stageCount > 0 ? Math.round(totalScore / stageCount) : 0;

  // 如果存在致命错误，按优先级选取最主要翻车原因
  if (fatalIssues.length > 0) {
    fatalIssues.sort((a, b) => b.priority - a.priority);
    const primary = fatalIssues[0];
    const failure = getFailureById(primary.failureId);
    const failRes = {
      success: false,
      perfect: false,
      breadId: bread.id,
      breadName: bread.name,
      score: Math.min(68, avgScore),
      stars: avgScore >= 55 ? 2 : 1,
      failureId: failure.id,
      failure,
      primaryReason: primary.reason,
      stageReports,
      headline: `哎呀！烤出了「${failure.title}」`,
      subline: primary.reason
    };
    return bread.isCustom ? applyCreativeChemistry(bread, failRes) : failRes;
  }

  // 无致命错误：成功出炉！
  const perfect = avgScore >= 88;
  const okRes = {
    success: true,
    perfect,
    breadId: bread.id,
    breadName: bread.name,
    score: avgScore,
    stars: perfect ? 3 : 2,
    failureId: null,
    failure: null,
    primaryReason: '',
    stageReports,
    headline: perfect ? `完美出炉！${bread.name}` : `香喷喷出炉！${bread.name}`,
    subline: perfect
      ? '每一个步骤都拿捏得恰到好处，整间小美面包坊都弥漫着幸福麦香！'
      : '整体非常成功，还有一两个小细节稍加打磨就能冲刺满分哦！'
  };
  return bread.isCustom ? applyCreativeChemistry(bread, okRes) : okRes;
}

module.exports = {
  evaluateBake
};

  },
  "utils/renderer.js": function(require, module, exports) {
/**
 * 小美面包坊 · Canvas 2D 写实手作烘焙渲染引擎
 * 以柔和暖光与真实食材肌理（面粉颗粒、砂糖结晶、酵母粒、黄油块、蛋黄光泽、陶盆釉面、橡木案板与美拉德焦糖烤色）
 * 呈现兼具真实美食质感与精致可爱氛围的手作烘焙体验。
 */

function roundRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function lerp(a, b, t) {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}

function lerpColor(hexA, hexB, t) {
  const clamped = Math.max(0, Math.min(1, t));
  const a = parseInt(hexA.slice(1), 16);
  const b = parseInt(hexB.slice(1), 16);
  const r = Math.round(((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * clamped);
  const g = Math.round(((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * clamped);
  const bl = Math.round((a & 255) + ((b & 255) - (a & 255)) * clamped);
  return `rgb(${r},${g},${bl})`;
}

/** 确定性伪随机数（确保食材颗粒在 60fps 渲染中稳定不闪烁） */
function seededRand(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/** 绘制柔和的翻车情绪小表情（仅用于喜剧翻车贴纸，避免生面团/真实食材过于低幼） */
function drawCuteFace(ctx, x, y, scale, mood = 'happy') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const ink = mood === 'burnt' ? 'rgba(248, 238, 228, 0.92)' : 'rgba(74, 46, 27, 0.82)';

  if (mood === 'burnt' || mood === 'dizzy') {
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.1;
    ctx.lineCap = 'round';
    [-11, 11].forEach((ex) => {
      ctx.beginPath();
      ctx.moveTo(ex - 3.5, -4);
      ctx.lineTo(ex + 3.5, 3);
      ctx.moveTo(ex + 3.5, -4);
      ctx.lineTo(ex - 3.5, 3);
      ctx.stroke();
    });
    ctx.beginPath();
    ctx.moveTo(-6, 8);
    ctx.quadraticCurveTo(-2.5, 5, 0, 8);
    ctx.quadraticCurveTo(2.5, 11, 6, 8);
    ctx.stroke();
  } else if (mood === 'sad') {
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.1;
    ctx.lineCap = 'round';
    [-11, 11].forEach((ex) => {
      ctx.beginPath();
      ctx.moveTo(ex - 3.5, -2.5);
      ctx.lineTo(ex + 3.5, -2.5);
      ctx.moveTo(ex, -2.5);
      ctx.lineTo(ex, 3.5);
      ctx.stroke();
    });
    ctx.beginPath();
    ctx.arc(0, 10, 4, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else if (mood === 'pucker') {
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-14, -4);
    ctx.lineTo(-8, -0.5);
    ctx.lineTo(-14, 3);
    ctx.moveTo(14, -4);
    ctx.lineTo(8, -0.5);
    ctx.lineTo(14, 3);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 7, 2.8, 0, Math.PI * 2);
    ctx.stroke();
  } else if (mood === 'sleepy') {
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.arc(-10, -1, 2.5, 0, Math.PI * 2);
    ctx.arc(10, -1, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(-4.5, 6.5);
    ctx.lineTo(4.5, 6.5);
    ctx.stroke();
  }
  ctx.restore();
}

/** 细腻热气 */
function drawSteam(ctx, cx, cy, scale, t, color = 'rgba(255, 250, 242, 0.65)') {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  [-22, -2, 18].forEach((ox, idx) => {
    const phase = (t * 1.35 + idx * 0.85) % 2.2;
    const alpha = Math.sin((phase / 2.2) * Math.PI) * 0.65;
    ctx.globalAlpha = Math.max(0, alpha);
    const dy = -phase * 13;
    ctx.beginPath();
    ctx.moveTo(ox, dy);
    ctx.bezierCurveTo(ox - 5, dy - 9, ox + 6, dy - 18, ox - 1, dy - 28);
    ctx.stroke();
  });
  ctx.restore();
}

/**
 * 绘制 4 款招牌面包的真实美拉德烘焙质感插画
 * @param {number} brownness 0=生面团, 1=完美金棕, 1.45=炭黑
 */
function drawBreadIcon(ctx, cx, cy, scale, breadId, options = {}) {
  const {
    brownness = 1,
    steam = false,
    t = 0,
    frosting = true,
    showToppings = true
  } = options;

  function crustTone(rawHex, goldHex, burntHex = '#231A17') {
    if (brownness <= 1) return lerpColor(rawHex, goldHex, brownness);
    return lerpColor(goldHex, burntHex, (brownness - 1) * 2.15);
  }

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // 真实双层柔光投影（环境光遮蔽 + 桌面漫反射影）
  ctx.fillStyle = 'rgba(92, 54, 24, 0.16)';
  ctx.beginPath();
  ctx.ellipse(2, 36, 62, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(72, 40, 18, 0.12)';
  ctx.beginPath();
  ctx.ellipse(0, 32, 46, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  if (breadId === 'shio-pan') {
    // 日式海盐卷：真实焦脆黄油底裙边 + 立体层叠卷纹 + 光泽烘烤过渡 + 晶莹片状马尔顿海盐
    const mainCol = crustTone('#F6E9D0', '#DF9240');
    const deepCol = crustTone('#D9C39E', '#9C5117');
    const hiCol = crustTone('#FFF9EC', '#F9CF7A');
    const seamCol = crustTone('#E2CCA6', '#B3621E');

    // 底部被黄油煎脆的深琥珀色裙边（生面团未烘烤时不显示焦脆裙边）
    if (brownness > 0.3) {
      const skirtGrad = ctx.createLinearGradient(0, 12, 0, 34);
      skirtGrad.addColorStop(0, crustTone('#EAD6B0', '#C66E1D'));
      skirtGrad.addColorStop(1, crustTone('#D3B98E', '#8F4410'));
      ctx.fillStyle = skirtGrad;
      ctx.beginPath();
      ctx.ellipse(0, 21, 55, 14, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // 绘制从两侧向中央叠加的 5 个立体面卷
    const segments = [
      { x: -42, y: 11, rx: 16, ry: 12, rot: -0.32 },
      { x: 42, y: 11, rx: 16, ry: 12, rot: 0.32 },
      { x: -24, y: 4, rx: 23, ry: 20, rot: -0.16 },
      { x: 24, y: 4, rx: 23, ry: 20, rot: 0.16 },
      { x: 0, y: -1, rx: 30, ry: 27, rot: 0 }
    ];

    segments.forEach((seg, idx) => {
      ctx.save();
      ctx.translate(seg.x, seg.y);
      ctx.rotate(seg.rot);
      const g = ctx.createRadialGradient(-seg.rx * 0.25, -seg.ry * 0.38, 2, 0, 3, seg.rx * 1.2);
      g.addColorStop(0, hiCol);
      g.addColorStop(0.55, mainCol);
      g.addColorStop(1, deepCol);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(0, 0, seg.rx, seg.ry, 0, 0, Math.PI * 2);
      ctx.fill();

      // 细腻卷缝暗影线
      ctx.strokeStyle = seamCol;
      ctx.lineWidth = idx === 4 ? 1.8 : 1.4;
      ctx.stroke();

      // 烘焙油光高光带
      ctx.fillStyle = `rgba(255, 250, 236, ${brownness > 1.2 ? 0.08 : 0.34})`;
      ctx.beginPath();
      ctx.ellipse(-seg.rx * 0.18, -seg.ry * 0.45, seg.rx * 0.42, seg.ry * 0.18, -0.18, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // 真实烘焙微焦斑点纹理（仅烘烤上色后出现）
    if (brownness > 0.32) {
      for (let i = 0; i < 24; i++) {
        const a = seededRand(i * 3.1) * Math.PI * 2;
        const dist = seededRand(i * 7.7) * 42;
        ctx.fillStyle = `rgba(115, 55, 14, ${(0.06 + seededRand(i) * 0.08) * Math.min(1, brownness)})`;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * dist, Math.sin(a) * dist * 0.45, 0.9 + seededRand(i + 2) * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 晶莹半透明马尔顿片状海盐结晶（撒盐步之前不提前画！）
    if (showToppings && brownness > 0.25) {
      const salts = [
        { x: -12, y: -15, s: 4.1, rot: 0.4 },
        { x: 4, y: -19, s: 4.6, rot: -0.3 },
        { x: 16, y: -10, s: 3.6, rot: 0.9 },
        { x: -24, y: -5, s: 3.2, rot: -0.7 },
        { x: 24, y: -2, s: 3.0, rot: 0.2 },
        { x: -2, y: -7, s: 3.3, rot: 0.5 }
      ];
      salts.forEach((s) => {
        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rot);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.beginPath();
        ctx.moveTo(0, -s.s);
        ctx.lineTo(s.s * 0.85, 0);
        ctx.lineTo(0, s.s * 0.72);
        ctx.lineTo(-s.s * 0.85, 0);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = 'rgba(205, 222, 232, 0.5)';
        ctx.beginPath();
        ctx.moveTo(0, -s.s);
        ctx.lineTo(s.s * 0.85, 0);
        ctx.lineTo(0, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });
    }
  } else if (breadId === 'croissant') {
    // 法式牛角可颂：27层酥皮层次 + 蛋液琉璃琥珀光泽 + 细碎酥皮屑
    const mainCol = crustTone('#F7E8C9', '#D57D2A');
    const deepCol = crustTone('#D8BE93', '#8E3F0D');
    const hiCol = crustTone('#FFF9EC', '#F9CA6A');
    const flakeCol = crustTone('#EFE0BE', '#F2B85B');

    // 左弯角与右弯角
    [-1, 1].forEach((dir) => {
      ctx.save();
      ctx.scale(dir, 1);
      const tipGrad = ctx.createLinearGradient(24, -4, 54, 30);
      tipGrad.addColorStop(0, mainCol);
      tipGrad.addColorStop(1, deepCol);
      ctx.fillStyle = tipGrad;
      ctx.beginPath();
      ctx.moveTo(36, 1);
      ctx.bezierCurveTo(58, 12, 60, 28, 44, 31);
      ctx.bezierCurveTo(30, 32, 24, 18, 22, 10);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = deepCol;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // 次层弯瓣
      const midGrad = ctx.createRadialGradient(22, -6, 3, 27, 4, 24);
      midGrad.addColorStop(0, hiCol);
      midGrad.addColorStop(0.55, mainCol);
      midGrad.addColorStop(1, deepCol);
      ctx.fillStyle = midGrad;
      ctx.beginPath();
      ctx.ellipse(26, 3, 21, 18, 0.42, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 酥皮分层边线
      ctx.strokeStyle = flakeCol;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(24, 4, 14, -0.5, 1.3);
      ctx.stroke();
      ctx.restore();
    });

    // 中央高耸饱满酥脊
    const centerGrad = ctx.createRadialGradient(-8, -16, 4, 0, 2, 34);
    centerGrad.addColorStop(0, hiCol);
    centerGrad.addColorStop(0.52, mainCol);
    centerGrad.addColorStop(1, deepCol);
    ctx.fillStyle = centerGrad;
    ctx.beginPath();
    ctx.ellipse(0, -3, 27, 29, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = deepCol;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // 真实蛋液高光与千层起酥纹
    ctx.strokeStyle = `rgba(255, 244, 214, ${brownness > 1.2 ? 0.1 : 0.62})`;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(-5, -13, 14, Math.PI * 1.08, Math.PI * 1.62);
    ctx.stroke();
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(2, -6, 19, Math.PI * 1.15, Math.PI * 1.52);
    ctx.stroke();

    // 盘边几粒金黄酥皮碎屑
    if (brownness > 0.7 && brownness < 1.25) {
      ctx.fillStyle = flakeCol;
      [[-42, 33, 2.2], [-34, 36, 1.5], [38, 34, 2.0], [46, 31, 1.4]].forEach(([fx, fy, fr]) => {
        ctx.beginPath();
        ctx.ellipse(fx, fy, fr * 1.3, fr * 0.7, 0.3, 0, Math.PI * 2);
        ctx.fill();
      });
    }
  } else if (breadId === 'cinnamon-roll') {
    // 焦糖肉桂卷：温润焦糖面身 + 浓郁肉桂黑糖深层漩涡 + 光泽厚奶酪糖霜流心
    const mainCol = crustTone('#F5E6CA', '#CC7D3B');
    const deepCol = crustTone('#D5B990', '#844118');
    const hiCol = crustTone('#FFF8EB', '#EAA761');
    const swirlCol = crustTone('#9B643D', '#5B280D');

    // 圆润厚切侧面
    const bodyGrad = ctx.createLinearGradient(-46, 0, 46, 0);
    bodyGrad.addColorStop(0, deepCol);
    bodyGrad.addColorStop(0.28, hiCol);
    bodyGrad.addColorStop(0.75, mainCol);
    bodyGrad.addColorStop(1, deepCol);
    ctx.fillStyle = bodyGrad;
    roundRectPath(ctx, -45, -20, 90, 50, 22);
    ctx.fill();
    ctx.strokeStyle = deepCol;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // 顶部烘焙椭圆切面
    const topGrad = ctx.createRadialGradient(-10, -20, 4, 0, -14, 46);
    topGrad.addColorStop(0, hiCol);
    topGrad.addColorStop(0.7, mainCol);
    topGrad.addColorStop(1, deepCol);
    ctx.fillStyle = topGrad;
    ctx.beginPath();
    ctx.ellipse(0, -14, 44, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 浓郁焦糖肉桂黑糖螺旋
    ctx.strokeStyle = swirlCol;
    ctx.lineWidth = 4.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let a = 0; a < Math.PI * 4.6; a += 0.14) {
      const ratio = a / (Math.PI * 4.6);
      const px = Math.cos(a) * ratio * 35;
      const py = -14 + Math.sin(a) * ratio * 15.5;
      if (a === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // 肉桂糖光泽微粒
    ctx.strokeStyle = 'rgba(218, 146, 80, 0.45)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let a = 0.2; a < Math.PI * 4.3; a += 0.2) {
      const ratio = a / (Math.PI * 4.6);
      const px = Math.cos(a) * ratio * 35;
      const py = -15 + Math.sin(a) * ratio * 15.5;
      if (a === 0.2) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // 丝滑厚实奶油奶酪糖霜流心
    if (frosting && brownness > 0.7 && brownness < 1.25) {
      const iceGrad = ctx.createLinearGradient(0, -32, 0, 18);
      iceGrad.addColorStop(0, '#FFFFFF');
      iceGrad.addColorStop(1, '#F7EEDB');
      ctx.fillStyle = iceGrad;
      ctx.beginPath();
      ctx.moveTo(-36, -16);
      ctx.bezierCurveTo(-18, -32, 18, -32, 36, -16);
      ctx.bezierCurveTo(40, -6, 30, -2, 26, 11);
      ctx.bezierCurveTo(23, 19, 14, 17, 13, 4);
      ctx.bezierCurveTo(10, -4, 3, 0, -1, 13);
      ctx.bezierCurveTo(-5, 22, -14, 18, -14, 5);
      ctx.bezierCurveTo(-17, -4, -26, 0, -28, 10);
      ctx.bezierCurveTo(-34, 15, -42, 4, -36, -16);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(219, 198, 170, 0.7)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // 糖霜湿润反光
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.beginPath();
      ctx.ellipse(-10, -22, 14, 3.8, -0.1, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (breadId === 'pineapple-bun') {
    // 港式冰火菠萝包：圆润奶香底包 + 金黄菱格脆裂曲奇酥皮
    const baseCol = crustTone('#F8EDD7', '#E3A456');
    const crustCol = crustTone('#FCE7A2', '#E59A2B');
    const deepCol = crustTone('#DFC27E', '#A85C12');
    const hiCol = crustTone('#FFF8DA', '#FAD975');

    ctx.fillStyle = baseCol;
    ctx.beginPath();
    ctx.ellipse(0, 14, 48, 22, 0, 0, Math.PI * 2);
    ctx.fill();

    const capGrad = ctx.createRadialGradient(-12, -16, 6, 0, 0, 52);
    capGrad.addColorStop(0, hiCol);
    capGrad.addColorStop(0.62, crustCol);
    capGrad.addColorStop(1, deepCol);
    ctx.fillStyle = capGrad;
    ctx.beginPath();
    ctx.ellipse(0, 0, 48, 32, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = deepCol;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, 0, 46, 30, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.strokeStyle = crustTone('#DFC27E', '#9A4E0C');
    ctx.lineWidth = 2.1;
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 18 - 30, -34);
      ctx.lineTo(i * 18 + 30, 34);
      ctx.moveTo(i * 18 + 30, -34);
      ctx.lineTo(i * 18 - 30, 34);
      ctx.stroke();
    }
    ctx.restore();
  } else if (breadId === 'bagel' || breadId === 'wholewheat-cheese-bagel') {
    // 纽约原味贝果：油亮糖水红棕圆环 + 烘烤白芝麻
    const mainCol = crustTone('#F6E9D0', '#CC7328');
    const deepCol = crustTone('#D8C098', '#833C0E');
    const hiCol = crustTone('#FFF9EC', '#F6C26B');

    const ringG = ctx.createRadialGradient(-12, -14, 12, 0, 4, 54);
    ringG.addColorStop(0, hiCol);
    ringG.addColorStop(0.58, mainCol);
    ringG.addColorStop(1, deepCol);
    ctx.fillStyle = ringG;
    ctx.beginPath();
    ctx.ellipse(0, 4, 50, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = deepCol;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.fillStyle = '#EFE2CE';
    ctx.beginPath();
    ctx.ellipse(0, 4, 16, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = deepCol;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 248, 232, 0.55)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.ellipse(0, 2, 34, 21, 0, Math.PI * 1.1, Math.PI * 1.72);
    ctx.stroke();

    if (showToppings && brownness > 0.25) {
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        const rr = 28 + (i % 2) * 8;
        ctx.save();
        ctx.translate(Math.cos(a) * rr, 3 + Math.sin(a) * rr * 0.62);
        ctx.rotate(a + 0.5);
        ctx.fillStyle = '#FFF6DF';
        ctx.beginPath();
        ctx.ellipse(0, 0, 3.2, 1.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  } else if (breadId === 'shokupan') {
    // 北海道三峰山形生吐司
    const mainCol = crustTone('#F8EDD7', '#DC9040');
    const deepCol = crustTone('#DBC49C', '#9A5118');
    const hiCol = crustTone('#FFFDF7', '#F9CF7E');

    const bodyG = ctx.createLinearGradient(-46, 0, 46, 0);
    bodyG.addColorStop(0, deepCol);
    bodyG.addColorStop(0.25, mainCol);
    bodyG.addColorStop(0.75, hiCol);
    bodyG.addColorStop(1, deepCol);
    ctx.fillStyle = bodyG;
    roundRectPath(ctx, -46, -6, 92, 38, 10);
    ctx.fill();
    ctx.strokeStyle = deepCol;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    [-28, 0, 28].forEach((px, idx) => {
      const r = idx === 1 ? 21 : 18;
      const g = ctx.createRadialGradient(px - 5, -18, 3, px, -8, r * 1.2);
      g.addColorStop(0, hiCol);
      g.addColorStop(0.6, mainCol);
      g.addColorStop(1, deepCol);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(px, -8, r, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    });

    ctx.fillStyle = 'rgba(255, 248, 232, 0.5)';
    roundRectPath(ctx, -38, 2, 76, 8, 4);
    ctx.fill();
  } else if (breadId === 'garlic-baguette') {
    // 法式蒜香脆法棍
    const mainCol = crustTone('#F3E5CA', '#C77A34');
    const deepCol = crustTone('#D2BA94', '#7C3E12');
    const hiCol = crustTone('#FFF9EC', '#EBB060');

    ctx.save();
    ctx.rotate(-0.18);
    const bg = ctx.createLinearGradient(0, -18, 0, 20);
    bg.addColorStop(0, hiCol);
    bg.addColorStop(0.55, mainCol);
    bg.addColorStop(1, deepCol);
    ctx.fillStyle = bg;
    roundRectPath(ctx, -58, -16, 116, 32, 16);
    ctx.fill();
    ctx.strokeStyle = deepCol;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    [-34, -12, 10, 32].forEach((sx) => {
      ctx.fillStyle = crustTone('#FFF6E3', '#F5CB74');
      ctx.beginPath();
      ctx.ellipse(sx, -2, 11, 4.5, -0.42, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = deepCol;
      ctx.lineWidth = 1.3;
      ctx.stroke();

      if (showToppings) {
        ctx.fillStyle = '#538243';
        ctx.beginPath();
        ctx.arc(sx - 2, -2, 1.8, 0, Math.PI * 2);
        ctx.arc(sx + 3, -1, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    ctx.restore();
  } else if (breadId === 'basque-cheesecake') {
    // 巴斯克烧芝士蛋糕：皱褶烘焙纸 + 乳酪厚体 + 焦糖虎皮黑顶
    ctx.fillStyle = '#F3E7D1';
    ctx.beginPath();
    ctx.moveTo(-48, 22);
    ctx.lineTo(-44, -22);
    ctx.lineTo(-26, -30);
    ctx.lineTo(0, -24);
    ctx.lineTo(28, -30);
    ctx.lineTo(44, -22);
    ctx.lineTo(48, 22);
    ctx.closePath();
    ctx.fill();
    const sideG = ctx.createLinearGradient(-38, 0, 38, 0);
    sideG.addColorStop(0, crustTone('#F4E5BF', '#C78E45'));
    sideG.addColorStop(0.5, crustTone('#FFF6DC', '#F2C679'));
    sideG.addColorStop(1, crustTone('#E7D1A4', '#B57830'));
    ctx.fillStyle = sideG;
    roundRectPath(ctx, -38, -14, 76, 40, 12);
    ctx.fill();
    const topG = ctx.createRadialGradient(-8, -16, 4, 0, -14, 38);
    topG.addColorStop(0, crustTone('#E2BA78', '#7A3512'));
    topG.addColorStop(0.65, crustTone('#BA8A4A', '#4B1D08'));
    topG.addColorStop(1, crustTone('#8A5C28', '#2C0F04'));
    ctx.fillStyle = topG;
    ctx.beginPath();
    ctx.ellipse(0, -14, 38, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3A1708';
    ctx.lineWidth = 1.4;
    ctx.stroke();
  } else if (breadId === 'japanese-cheesecake' || breadId === 'cotton-cake' || breadId === 'chiffon-cake') {
    // 轻乳酪 / 古早棉花 / 戚风蛋糕：鹅黄嫩滑圆蛋糕体 + 琥珀浅金顶
    const bodyG = ctx.createLinearGradient(-42, 0, 42, 0);
    bodyG.addColorStop(0, crustTone('#F5E6B8', '#E7C878'));
    bodyG.addColorStop(0.45, crustTone('#FFF8DC', '#FFF0B8'));
    bodyG.addColorStop(1, crustTone('#EAD69E', '#D9B462'));
    ctx.fillStyle = bodyG;
    roundRectPath(ctx, -40, -12, 80, 40, 14);
    ctx.fill();
    ctx.strokeStyle = crustTone('#D8C085', '#B98A3C');
    ctx.lineWidth = 1.4;
    ctx.stroke();
    const domeG = ctx.createRadialGradient(-10, -18, 4, 0, -12, 42);
    domeG.addColorStop(0, crustTone('#FFF3C6', '#F4C46A'));
    domeG.addColorStop(0.7, crustTone('#F0D493', '#D99438'));
    domeG.addColorStop(1, crustTone('#D9B66D', '#B06A1E'));
    ctx.fillStyle = domeG;
    ctx.beginPath();
    ctx.ellipse(0, -12, 40, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (breadId === 'chiffon-cake') {
      ctx.fillStyle = '#E5D5BE';
      ctx.beginPath();
      ctx.ellipse(0, -12, 11, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#B06A1E';
      ctx.stroke();
    }
  } else if (breadId === 'tiramisu') {
    // 意式提拉米苏：马斯卡彭乳酪 + 咖啡手指饼分层 + 丝绒可可粉顶
    ctx.fillStyle = '#F7EFE0';
    roundRectPath(ctx, -42, -14, 84, 42, 8);
    ctx.fill();
    ctx.fillStyle = '#5D3A22';
    ctx.fillRect(-42, 4, 84, 8);
    ctx.fillRect(-42, 18, 84, 6);
    ctx.fillStyle = '#FFFDF7';
    ctx.fillRect(-42, -8, 84, 12);
    ctx.fillStyle = '#5A2E14';
    roundRectPath(ctx, -43, -22, 86, 16, 7);
    ctx.fill();
    for (let i = 0; i < 18; i++) {
      ctx.fillStyle = 'rgba(130, 74, 38, 0.45)';
      ctx.beginPath();
      ctx.arc(-34 + (i * 19) % 68, -17 + (i % 3) * 3, 1.3, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (breadId === 'fudge-brownie') {
    // 美式浓巧布朗尼：深可可方砖 + 裂纹脆皮
    const bG = ctx.createLinearGradient(-42, -20, 42, 26);
    bG.addColorStop(0, '#5A2D18');
    bG.addColorStop(0.5, '#3E1C0E');
    bG.addColorStop(1, '#261008');
    ctx.fillStyle = bG;
    roundRectPath(ctx, -42, -16, 84, 44, 10);
    ctx.fill();
    ctx.strokeStyle = '#1E0B04';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(182, 134, 104, 0.55)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-26, -8); ctx.lineTo(-4, -2); ctx.lineTo(14, -10);
    ctx.moveTo(-18, 8); ctx.lineTo(6, 4); ctx.lineTo(28, 12);
    ctx.stroke();
  } else if (breadId === 'german-pretzel') {
    // 德国布雷兹碱水结：深枣红双扭环 + 洁白粗海盐粒
    const col = crustTone('#EBD8B7', '#6E2F10');
    const hi = crustTone('#FFF6E3', '#A65222');
    ctx.strokeStyle = col;
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-28, 22);
    ctx.bezierCurveTo(-56, -8, -32, -34, 0, -24);
    ctx.bezierCurveTo(32, -34, 56, -8, 28, 22);
    ctx.bezierCurveTo(8, 34, -8, 34, -28, 22);
    ctx.stroke();
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(-28, 12);
    ctx.quadraticCurveTo(0, -10, 28, 12);
    ctx.moveTo(-22, -16);
    ctx.quadraticCurveTo(0, 6, 22, -16);
    ctx.stroke();
    ctx.strokeStyle = hi;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, -18, 22, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    if (showToppings) {
      ctx.fillStyle = '#FFFFFF';
      [[-24, -14], [-6, -24], [14, -22], [28, -8], [0, 6], [-18, 18]].forEach(([sx, sy]) => {
        ctx.fillRect(sx - 2, sy - 2, 4, 4);
      });
    }
  } else if (breadId === 'pistachio-donut') {
    // 开心果奶油多拿滋：蓬松白糖边金黄胖圆 + 爆浆翠绿开心果奶油
    const dG = ctx.createRadialGradient(-10, -12, 6, 0, 4, 48);
    dG.addColorStop(0, crustTone('#FFF5DC', '#F5C16A'));
    dG.addColorStop(0.62, crustTone('#ECD6AA', '#D68934'));
    dG.addColorStop(1, crustTone('#CCA974', '#985016'));
    ctx.fillStyle = dG;
    ctx.beginPath();
    ctx.ellipse(0, 6, 46, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 250, 238, 0.78)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(0, 6, 44, 10, 0, 0.1, Math.PI - 0.1);
    ctx.stroke();
    // 爆浆开心果奶油花
    ctx.fillStyle = '#8FB969';
    ctx.beginPath();
    ctx.arc(0, -14, 15, 0, Math.PI * 2);
    ctx.arc(-10, -8, 10, 0, Math.PI * 2);
    ctx.arc(10, -8, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4B7432';
    [[-6, -15], [4, -18], [9, -10], [-2, -9]].forEach(([px, py]) => {
      ctx.fillRect(px, py, 3.5, 2.5);
    });
  } else if (breadId === 'neapolitan-pizza') {
    // 意式玛格丽特披萨：豹纹蓬松边 + 红番茄酱 + 马苏里拉 + 罗勒叶
    ctx.fillStyle = crustTone('#F3E4C6', '#D4914A');
    ctx.beginPath();
    ctx.ellipse(0, 4, 52, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = crustTone('#D2BA94', '#8A4718');
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#C93824';
    ctx.beginPath();
    ctx.ellipse(0, 4, 41, 25, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFF9E8';
    [[-18, -2, 10, 7], [14, -4, 11, 7], [-4, 12, 11, 6], [18, 11, 8, 5]].forEach(([mx, my, rx, ry]) => {
      ctx.beginPath();
      ctx.ellipse(mx, my, rx, ry, 0.2, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = '#3E8A3A';
    [[-8, -6], [6, 4], [20, 2]].forEach(([bx, by]) => {
      ctx.beginPath();
      ctx.ellipse(bx, by, 7, 3.5, -0.5, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (breadId === 'matcha-shio-pan') {
    // 宇治抹茶海盐卷
    const mCol = crustTone('#C9D9A7', '#7A994E');
    const mDeep = crustTone('#9AB074', '#4B632B');
    const mHi = crustTone('#E5F0CB', '#A4BF74');
    [-1, 1].forEach((dir) => {
      ctx.save();
      ctx.scale(dir, 1);
      ctx.fillStyle = mCol;
      ctx.beginPath();
      ctx.ellipse(30, 8, 22, 15, 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = mDeep;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
    });
    const mg = ctx.createRadialGradient(-8, -12, 4, 0, 4, 34);
    mg.addColorStop(0, mHi);
    mg.addColorStop(0.6, mCol);
    mg.addColorStop(1, mDeep);
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.ellipse(0, 2, 28, 26, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = mDeep;
    ctx.stroke();
    if (showToppings) {
      ctx.fillStyle = '#FFFFFF';
      [[-8, -10], [4, -13], [12, -4]].forEach(([sx, sy]) => ctx.fillRect(sx, sy, 3.5, 3.5));
    }
  } else if (breadId === 'rotiboy-coffee' || breadId === 'red-bean-anpan' || breadId === 'custard-cream-pan' || breadId === 'ham-cheese-bun') {
    // 咖啡烤包 / 日式红豆包 / 卡仕达包 / 火腿芝士包
    const isCoffee = breadId === 'rotiboy-coffee';
    const mainCol = isCoffee ? crustTone('#D9B996', '#945224') : crustTone('#F8EBD2', '#D98C3E');
    const deepCol = isCoffee ? crustTone('#A8815B', '#58290C') : crustTone('#D8BC8E', '#8F4C16');
    const hiCol = isCoffee ? crustTone('#EED6B8', '#C67B42') : crustTone('#FFF9EC', '#F8CC74');
    const bG = ctx.createRadialGradient(-12, -16, 6, 0, 2, 50);
    bG.addColorStop(0, hiCol);
    bG.addColorStop(0.62, mainCol);
    bG.addColorStop(1, deepCol);
    ctx.fillStyle = bG;
    ctx.beginPath();
    ctx.ellipse(0, 4, 48, 32, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = deepCol;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    if (isCoffee) {
      ctx.strokeStyle = 'rgba(255, 224, 184, 0.45)';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let a = 0; a < Math.PI * 4; a += 0.16) {
        const r = (a / (Math.PI * 4)) * 34;
        const px = Math.cos(a) * r;
        const py = 2 + Math.sin(a) * r * 0.62;
        if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
    } else if (breadId === 'red-bean-anpan') {
      ctx.fillStyle = '#2B221D';
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx.beginPath();
        ctx.ellipse(Math.cos(a) * 8, 2 + Math.sin(a) * 5, 2.2, 1.3, a, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (breadId === 'custard-cream-pan') {
      ctx.strokeStyle = deepCol;
      ctx.lineWidth = 2.2;
      [-18, 0, 18].forEach((ox) => {
        ctx.beginPath();
        ctx.moveTo(ox, 12);
        ctx.lineTo(ox + ox * 0.15, 32);
        ctx.stroke();
      });
    } else if (breadId === 'ham-cheese-bun') {
      ctx.fillStyle = '#F6B93B';
      roundRectPath(ctx, -30, -10, 60, 22, 8);
      ctx.fill();
      ctx.fillStyle = '#E06D6D';
      [[-14, -2], [8, 2], [-2, 6], [16, -4]].forEach(([hx, hy]) => ctx.fillRect(hx, hy, 8, 5));
    }
  } else if (breadId === 'vienna-cream' || breadId === 'nut-energy-stick') {
    // 维也纳奶油条 / 全麦坚果能量棒
    const isNut = breadId === 'nut-energy-stick';
    const mainCol = isNut ? crustTone('#D9C09B', '#9D6231') : crustTone('#F6E8CC', '#D6893A');
    const deepCol = isNut ? crustTone('#A88C67', '#5E3414') : crustTone('#D6BC92', '#8B4916');
    const hiCol = isNut ? crustTone('#EFE0C4', '#C68C52') : crustTone('#FFF9EC', '#F6C770');
    ctx.save();
    ctx.rotate(-0.14);
    const bg = ctx.createLinearGradient(0, -16, 0, 18);
    bg.addColorStop(0, hiCol);
    bg.addColorStop(0.55, mainCol);
    bg.addColorStop(1, deepCol);
    ctx.fillStyle = bg;
    roundRectPath(ctx, -56, -15, 112, 30, 15);
    ctx.fill();
    ctx.strokeStyle = deepCol;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    if (!isNut) {
      ctx.fillStyle = '#FFFDF5';
      roundRectPath(ctx, -44, -4, 88, 7, 3.5);
      ctx.fill();
    } else {
      ctx.fillStyle = '#6B3E26';
      [[-32, -3], [-10, 4], [12, -5], [32, 3]].forEach(([nx, ny]) => {
        ctx.beginPath();
        ctx.arc(nx, ny, 3.6, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = '#9E2A3A';
      [[-20, 4], [4, 2], [22, -3]].forEach(([cx2, cy2]) => {
        ctx.beginPath();
        ctx.arc(cx2, cy2, 2.8, 0, Math.PI * 2);
        ctx.fill();
      });
    }
    ctx.restore();
  } else {
    // 脆皮乡村欧包 (country-boule)：自然石炉烤色 + 真实面粉雾 + 霸气焦脆割包耳朵 + 表皮气泡
    const mainCol = crustTone('#EFE2CC', '#B3622A');
    const deepCol = crustTone('#CCB696', '#6B300E');
    const hiCol = crustTone('#FAF3E4', '#DE934E');

    const grad = ctx.createRadialGradient(-14, -18, 6, 0, 2, 56);
    grad.addColorStop(0, hiCol);
    grad.addColorStop(0.62, mainCol);
    grad.addColorStop(1, deepCol);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, 4, 52, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = deepCol;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // 真实发酵脆壳微气泡纹理
    for (let i = 0; i < 32; i++) {
      const a = seededRand(i * 4.3) * Math.PI * 2;
      const r = seededRand(i * 9.1) * 44;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 236, 200, 0.14)' : 'rgba(84, 36, 10, 0.12)';
      ctx.beginPath();
      ctx.arc(Math.cos(a) * r, 4 + Math.sin(a) * r * 0.6, 1 + seededRand(i + 5) * 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // 自然筛粉雾感（细密粉粒而非色块）
    const flourGrad = ctx.createRadialGradient(-4, -4, 4, 0, 0, 44);
    flourGrad.addColorStop(0, 'rgba(255, 252, 245, 0.56)');
    flourGrad.addColorStop(0.65, 'rgba(255, 250, 240, 0.24)');
    flourGrad.addColorStop(1, 'rgba(255, 250, 240, 0)');
    ctx.fillStyle = flourGrad;
    ctx.beginPath();
    ctx.ellipse(-2, -2, 44, 24, -0.1, 0, Math.PI * 2);
    ctx.fill();

    // 割包裂口内部焦糖柔嫩芯
    const slashGrad = ctx.createLinearGradient(0, -24, 0, -4);
    slashGrad.addColorStop(0, crustTone('#FFF6E3', '#F5CF8B'));
    slashGrad.addColorStop(1, crustTone('#EAD6B4', '#D69545'));
    ctx.fillStyle = slashGrad;
    ctx.beginPath();
    ctx.moveTo(-30, -8);
    ctx.quadraticCurveTo(0, -28, 30, -6);
    ctx.quadraticCurveTo(0, -4, -30, -8);
    ctx.closePath();
    ctx.fill();

    // 翘起的焦脆割包“小耳朵”边沿
    ctx.strokeStyle = crustTone('#C9AF88', '#5E2608');
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-30, -8);
    ctx.quadraticCurveTo(0, -29, 30, -6);
    ctx.stroke();

    // 精致麦穗划纹
    ctx.strokeStyle = 'rgba(255, 248, 236, 0.72)';
    ctx.lineWidth = 1.6;
    [-16, -2, 12].forEach((ox) => {
      ctx.beginPath();
      ctx.moveTo(ox - 4, 8);
      ctx.lineTo(ox + 3, 14);
      ctx.stroke();
    });
  }

  ctx.restore();

  if (steam) {
    drawSteam(ctx, cx, cy - 36 * scale, scale, t);
  }
}

/**
 * 绘制翻车面包的写实喜剧插画（保留幽默感与高辨识度）
 */
function drawFailedBread(ctx, cx, cy, scale, breadId, failureArtType, t = 0) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  if (failureArtType === 'burnt') {
    drawBreadIcon(ctx, 0, 4, 1, breadId, { brownness: 1.5, frosting: false });
    drawCuteFace(ctx, 0, 6, 0.82, 'burnt');
    drawSteam(ctx, 0, -34, 1.05, t, 'rgba(95, 92, 92, 0.58)');
  } else if (failureArtType === 'undercooked') {
    const shake = Math.sin(t * 11) * 1.4;
    drawBreadIcon(ctx, shake, 4, 0.96, breadId, { brownness: 0.06, frosting: false });
    drawCuteFace(ctx, shake, 6, 0.8, 'sleepy');
  } else if (failureArtType === 'brick') {
    ctx.fillStyle = 'rgba(90, 52, 24, 0.18)';
    ctx.beginPath();
    ctx.ellipse(2, 34, 58, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    const g = ctx.createLinearGradient(0, -24, 0, 32);
    g.addColorStop(0, '#C78A56');
    g.addColorStop(1, '#8D5226');
    ctx.fillStyle = g;
    ctx.strokeStyle = '#6B3A16';
    ctx.lineWidth = 2;
    roundRectPath(ctx, -48, -18, 96, 48, 7);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#D69A67';
    roundRectPath(ctx, -45, -24, 90, 12, 4);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#5E3010';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(24, -18);
    ctx.lineTo(18, -5);
    ctx.lineTo(26, 4);
    ctx.stroke();
    drawCuteFace(ctx, 0, 7, 0.8, 'pucker');
  } else if (failureArtType === 'flat') {
    ctx.fillStyle = 'rgba(95, 56, 26, 0.16)';
    ctx.beginPath();
    ctx.ellipse(0, 26, 66, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    const g = ctx.createRadialGradient(-10, 6, 4, 0, 14, 62);
    g.addColorStop(0, '#E8B372');
    g.addColorStop(1, '#A96B32');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(0, 14, 62, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8C5220';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    drawCuteFace(ctx, 0, 14, 0.74, 'sad');
  } else if (failureArtType === 'oily') {
    // 逼真渗出油洼
    const oilGrad = ctx.createRadialGradient(0, 24, 10, 0, 24, 70);
    oilGrad.addColorStop(0, 'rgba(242, 188, 42, 0.82)');
    oilGrad.addColorStop(1, 'rgba(247, 212, 92, 0.35)');
    ctx.fillStyle = oilGrad;
    ctx.beginPath();
    ctx.ellipse(0, 24, 68, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 250, 215, 0.75)';
    ctx.beginPath();
    ctx.ellipse(-28, 28, 12, 3.2, 0, 0, Math.PI * 2);
    ctx.ellipse(30, 21, 9, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();

    const g = ctx.createRadialGradient(-8, 2, 4, 0, 10, 48);
    g.addColorStop(0, '#DFA052');
    g.addColorStop(1, '#9E5C20');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(0, 10, 46, 19, 0, 0, Math.PI * 2);
    ctx.fill();
    drawCuteFace(ctx, 0, 10, 0.76, 'sad');
  } else if (failureArtType === 'burst') {
    drawBreadIcon(ctx, 0, 6, 0.96, 'country-boule', { brownness: 0.95 });
    ctx.fillStyle = '#F7E7C0';
    ctx.strokeStyle = '#6E3210';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(26, -6);
    ctx.lineTo(54, -18);
    ctx.lineTo(44, 0);
    ctx.lineTo(58, 12);
    ctx.lineTo(30, 18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    drawCuteFace(ctx, -6, 12, 0.8, 'dizzy');
  } else if (failureArtType === 'salty') {
    drawBreadIcon(ctx, 0, 6, 0.96, breadId, { brownness: 0.95, frosting: false });
    for (let i = 0; i < 20; i++) {
      const a = seededRand(i * 5.2) * Math.PI * 2;
      const rx = Math.cos(a) * seededRand(i * 2.1) * 34;
      const ry = -14 + Math.sin(a) * seededRand(i * 3.7) * 14;
      ctx.fillStyle = breadId === 'cinnamon-roll' ? '#653010' : 'rgba(255,255,255,0.95)';
      ctx.strokeStyle = 'rgba(180,198,210,0.8)';
      ctx.lineWidth = 1;
      roundRectPath(ctx, rx - 4, ry - 4, 8, 8, 1.5);
      ctx.fill();
      ctx.stroke();
    }
    drawCuteFace(ctx, 0, 8, 0.78, 'pucker');
  } else if (failureArtType === 'cracked') {
    drawBreadIcon(ctx, 0, 6, 0.96, breadId, { brownness: 1.05, frosting: false });
    ctx.strokeStyle = '#532911';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-22, -16);
    ctx.lineTo(-10, -4);
    ctx.lineTo(-16, 6);
    ctx.moveTo(18, -14);
    ctx.lineTo(10, -2);
    ctx.stroke();
    drawCuteFace(ctx, 0, 8, 0.76, 'sad');
  } else {
    ctx.fillStyle = 'rgba(95, 56, 26, 0.15)';
    ctx.beginPath();
    ctx.ellipse(0, 32, 42, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    const g = ctx.createRadialGradient(-8, -6, 4, 0, 6, 44);
    g.addColorStop(0, '#E3AB68');
    g.addColorStop(1, '#9E622B');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-36, 18);
    ctx.bezierCurveTo(-48, -10, -18, -28, 2, -14);
    ctx.bezierCurveTo(22, -26, 46, -2, 34, 18);
    ctx.bezierCurveTo(18, 28, -18, 28, -36, 18);
    ctx.closePath();
    ctx.fill();
    drawCuteFace(ctx, 0, 5, 0.76, 'sad');
  }

  ctx.restore();
}

/**
 * 绘制精致珐琅勋章
 */
function drawBadge(ctx, cx, cy, radius, bread, unlocked = true, t = 0) {
  ctx.save();
  ctx.translate(cx, cy);

  const ribbonColor = unlocked ? bread.badge.ribbonColor : '#CFC3B4';
  const rimOuter = unlocked ? '#EAB844' : '#D9CFC2';
  const rimInner = unlocked ? '#FCE7A2' : '#EFE7DC';
  const faceBg = unlocked ? '#FFFDF6' : '#F3ECE2';

  // 丝带燕尾
  ctx.fillStyle = ribbonColor;
  ctx.strokeStyle = unlocked ? '#864A1B' : '#B5A897';
  ctx.lineWidth = 1.8;
  [-1, 1].forEach((dir) => {
    ctx.save();
    ctx.scale(dir, 1);
    ctx.beginPath();
    ctx.moveTo(radius * 0.45, radius * 0.55);
    ctx.lineTo(radius * 0.65, radius * 1.28);
    ctx.lineTo(radius * 0.3, radius * 1.08);
    ctx.lineTo(radius * 0.08, radius * 1.28);
    ctx.lineTo(radius * 0.05, radius * 0.65);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });

  // 金色花瓣徽章外框
  const scallops = 16;
  ctx.fillStyle = rimOuter;
  ctx.strokeStyle = unlocked ? '#AF6E18' : '#B6A898';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i <= scallops * 4; i++) {
    const a = (i / (scallops * 4)) * Math.PI * 2;
    const r = radius * (0.94 + 0.07 * Math.sin(a * scallops));
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = rimInner;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.82, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = faceBg;
  ctx.strokeStyle = unlocked ? '#D49430' : '#C9BEB0';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.72, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  if (unlocked) {
    drawBreadIcon(ctx, 0, 4, (radius / 58) * 0.6, bread.id, {
      brownness: 1,
      steam: false
    });
    const pulse = 0.65 + 0.35 * Math.sin(t * 3.5);
    ctx.fillStyle = `rgba(255, 224, 115, ${pulse})`;
    drawStar(ctx, -radius * 0.58, -radius * 0.56, 6.5, 2.8);
    drawStar(ctx, radius * 0.6, -radius * 0.44, 5, 2.2);
  } else {
    ctx.fillStyle = '#C2B4A3';
    ctx.font = `bold ${Math.round(radius * 0.6)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('?', 0, 2);
  }

  ctx.restore();
}

function drawStar(ctx, x, y, outerR, innerR) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i * Math.PI) / 4;
    const px = x + Math.cos(a) * r;
    const py = y + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

/** 真实暖光橡木烘焙台面与枫木大案板 */
function drawBakeryTable(ctx, w, h, withBoard = true) {
  // 温暖奶油白橡木台面基底
  const bgGrad = ctx.createRadialGradient(w * 0.25, h * 0.15, 20, w * 0.5, h * 0.5, w * 0.85);
  bgGrad.addColorStop(0, '#FBF3E7');
  bgGrad.addColorStop(0.65, '#F0DFC8');
  bgGrad.addColorStop(1, '#E2CAA9');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // 细腻自然木纹线条
  ctx.strokeStyle = 'rgba(154, 108, 64, 0.08)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 16; i++) {
    const y = (h / 16) * i + 4;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(
      w * 0.3,
      y + (seededRand(i * 2.1) - 0.5) * 8,
      w * 0.7,
      y + (seededRand(i * 4.7) - 0.5) * 8,
      w,
      y
    );
    ctx.stroke();
  }

  if (withBoard) {
    const padX = 16;
    const padY = 14;
    const bw = w - padX * 2;
    const bh = h - padY * 2;

    // 真实多层木板投影
    ctx.fillStyle = 'rgba(105, 62, 26, 0.16)';
    roundRectPath(ctx, padX + 2, padY + 7, bw, bh, 20);
    ctx.fill();

    // 温润实木烘焙案板
    const woodGrad = ctx.createLinearGradient(padX, padY, padX + bw, padY + bh);
    woodGrad.addColorStop(0, '#F4E2C6');
    woodGrad.addColorStop(0.5, '#E9CEAA');
    woodGrad.addColorStop(1, '#DDBB8E');
    ctx.fillStyle = woodGrad;
    roundRectPath(ctx, padX, padY, bw, bh, 20);
    ctx.fill();

    // 案板顶部斜切高光边
    ctx.strokeStyle = 'rgba(255, 248, 236, 0.7)';
    ctx.lineWidth = 2;
    roundRectPath(ctx, padX + 1, padY + 1, bw - 2, bh - 2, 19);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(166, 117, 66, 0.45)';
    ctx.lineWidth = 1.5;
    roundRectPath(ctx, padX, padY, bw, bh, 20);
    ctx.stroke();

    // 案板木纹
    ctx.strokeStyle = 'rgba(150, 102, 54, 0.11)';
    ctx.lineWidth = 1.3;
    for (let i = 0; i < 9; i++) {
      const ly = padY + 20 + i * ((bh - 40) / 8);
      ctx.beginPath();
      ctx.moveTo(padX + 12, ly);
      ctx.bezierCurveTo(w * 0.32, ly - 4, w * 0.68, ly + 4, padX + bw - 12, ly);
      ctx.stroke();
    }
  }
}

/** 绘制散落的真实手粉微粒 */
function drawFlourDustPatch(ctx, cx, cy, rx, ry, seedOffset = 0, opacity = 0.65) {
  const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, rx);
  g.addColorStop(0, `rgba(255, 253, 248, ${opacity * 0.72})`);
  g.addColorStop(0.65, `rgba(255, 252, 245, ${opacity * 0.3})`);
  g.addColorStop(1, 'rgba(255, 252, 245, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 0; i < 42; i++) {
    const a = seededRand(i * 6.1 + seedOffset) * Math.PI * 2;
    const d = Math.pow(seededRand(i * 2.9 + seedOffset), 0.7);
    const px = cx + Math.cos(a) * rx * d;
    const py = cy + Math.sin(a) * ry * d;
    ctx.fillStyle = `rgba(255, 253, 248, ${opacity * (0.35 + seededRand(i) * 0.5)})`;
    ctx.beginPath();
    ctx.arc(px, py, 0.8 + seededRand(i + 1) * 1.4, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawParticles(ctx, particles) {
  if (!particles || !particles.length) return;
  particles.forEach((p) => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = p.color || '#FFFFFF';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r || 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

/**
 * 绘制烘焙工坊每一步的实时写实互动画面
 */
function drawBakeStage(ctx, w, h, bread, step, state, t) {
  ctx.clearRect(0, 0, w, h);
  const cx = w / 2;
  const cy = h / 2;

  if (step.type === 'mix') {
    drawMixStage(ctx, w, h, cx, cy, step, state, t);
  } else if (step.type === 'knead') {
    drawKneadStage(ctx, w, h, cx, cy, step, state, t);
  } else if (step.type === 'whip') {
    drawWhipStage(ctx, w, h, cx, cy, step, state, t);
  } else if (step.type === 'fold') {
    drawFoldStage(ctx, w, h, cx, cy, bread, step, state, t);
  } else if (step.type === 'ferment') {
    drawFermentStage(ctx, w, h, cx, cy, bread, step, state, t);
  } else if (step.type === 'roll') {
    drawRollStage(ctx, w, h, cx, cy, bread, step, state, t);
  } else if (step.type === 'shape') {
    drawShapeStage(ctx, w, h, cx, cy, bread, step, state, t);
  } else if (step.type === 'topping') {
    drawToppingStage(ctx, w, h, cx, cy, bread, step, state, t);
  } else if (step.type === 'bake') {
    drawOvenStage(ctx, w, h, cx, cy, bread, step, state, t);
  }

  drawParticles(ctx, state.particles);
  drawAmbientMotes(ctx, w, h, t);
  drawGestureTrail(ctx, state.trail);
  drawGoldenZoneGlow(ctx, w, h, state.inIdealZone, t);
  drawFloaters(ctx, state.floaters);
}

/** 烘焙坊柔光空气浮尘（营造温暖日光沉浸氛围） */
function drawAmbientMotes(ctx, w, h, t) {
  ctx.save();
  for (let i = 0; i < 10; i++) {
    const bx = seededRand(i * 11.3 + 5) * w;
    const by = ((seededRand(i * 7.9 + 2) * h - t * (5 + (i % 3) * 2)) % h + h) % h;
    const drift = Math.sin(t * 0.9 + i * 1.7) * 8;
    const alpha = 0.16 + 0.14 * Math.sin(t * 1.8 + i);
    ctx.fillStyle = `rgba(255, 250, 236, ${alpha})`;
    ctx.beginPath();
    ctx.arc(bx + drift, by, 1.2 + (i % 2) * 0.8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/** 丝滑暖金色指尖操作拖尾 */
function drawGestureTrail(ctx, trail) {
  if (!trail || trail.length < 2) return;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (let i = 1; i < trail.length; i++) {
    const prev = trail[i - 1];
    const cur = trail[i];
    const ratio = i / trail.length;
    ctx.strokeStyle = `rgba(255, 238, 198, ${ratio * cur.life * 0.52})`;
    ctx.lineWidth = 2 + ratio * 7;
    ctx.beginPath();
    ctx.moveTo(prev.x, prev.y);
    ctx.lineTo(cur.x, cur.y);
    ctx.stroke();
  }
  ctx.restore();
}

/** 进入完美黄金区间时的柔金边缘呼吸光晕 */
function drawGoldenZoneGlow(ctx, w, h, active, t) {
  if (!active) return;
  ctx.save();
  const pulse = 0.32 + 0.22 * Math.sin(t * 4.5);
  ctx.strokeStyle = `rgba(128, 186, 114, ${pulse})`;
  ctx.lineWidth = 5;
  roundRectPath(ctx, 4, 4, w - 8, h - 8, 16);
  ctx.stroke();
  ctx.restore();
}

/** 画布内飘浮反馈动效文字 */
function drawFloaters(ctx, floaters) {
  if (!floaters || !floaters.length) return;
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = 'bold 13px sans-serif';
  floaters.forEach((f) => {
    ctx.globalAlpha = Math.max(0, Math.min(1, f.life));
    ctx.fillStyle = 'rgba(74, 46, 24, 0.22)';
    ctx.fillText(f.text, f.x + 1, f.y + 1);
    ctx.fillStyle = f.color || '#C2641E';
    ctx.fillText(f.text, f.x, f.y);
  });
  ctx.restore();
}

/**
 * 在陶瓷大盆内绘制每种真实肌理的食材（粉堆、麸皮全麦粉、砂糖晶粒、干酵母粒、牛奶液面、蛋黄蛋白、黄油切块、片状海盐）
 */
function drawRealisticBowlIngredient(ctx, ing, idx, bowlR, stir, t) {
  const fade = Math.max(0, 1 - stir * 1.35);
  if (fade <= 0.02) return;

  ctx.save();
  ctx.globalAlpha = fade;

  if (ing.id === 'flour') {
    // 细筛高筋面粉小山：柔光锥形阴影 + 细密粉尘颗粒
    const r = bowlR * 0.62;
    const g = ctx.createRadialGradient(-r * 0.22, -r * 0.22, 4, 0, 0, r);
    g.addColorStop(0, '#FFFFFF');
    g.addColorStop(0.58, '#FAF4E7');
    g.addColorStop(0.88, '#EDE2CF');
    g.addColorStop(1, 'rgba(235, 224, 205, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    // 筛粉自然微粒质感
    for (let i = 0; i < 68; i++) {
      const a = seededRand(i * 3.7 + 1) * Math.PI * 2;
      const d = Math.sqrt(seededRand(i * 8.3 + 2)) * r * 0.92;
      const px = Math.cos(a) * d;
      const py = Math.sin(a) * d;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.85)' : 'rgba(224,210,188,0.55)';
      ctx.beginPath();
      ctx.arc(px, py, 0.9 + seededRand(i) * 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (ing.id === 'wholewheat') {
    // 石磨全麦粉：麦芽暖棕粉堆 + 大量真实坚果色麦麸颗粒
    const r = bowlR * 0.46;
    const ox = bowlR * 0.14;
    const oy = -bowlR * 0.08;
    const g = ctx.createRadialGradient(ox - 8, oy - 8, 3, ox, oy, r);
    g.addColorStop(0, '#EFE0C9');
    g.addColorStop(0.65, '#DFC4A0');
    g.addColorStop(1, 'rgba(216, 186, 148, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(ox, oy, r, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < 72; i++) {
      const a = seededRand(i * 5.1 + 19) * Math.PI * 2;
      const d = Math.sqrt(seededRand(i * 2.7 + 11)) * r * 0.85;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(138, 92, 48, 0.72)' : 'rgba(176, 126, 76, 0.65)';
      ctx.beginPath();
      ctx.ellipse(
        ox + Math.cos(a) * d,
        oy + Math.sin(a) * d,
        1.5,
        0.9,
        seededRand(i) * Math.PI,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  } else if (ing.id === 'milk' || ing.id === 'water') {
    // 真实沿碗壁流淌的液态奶池/清水池（带弯月面高光与柔和涟漪）
    const isMilk = ing.id === 'milk';
    const r = bowlR * 0.78;
    const liqGrad = ctx.createRadialGradient(-r * 0.2, r * 0.15, 6, 0, r * 0.25, r);
    if (isMilk) {
      liqGrad.addColorStop(0, 'rgba(255, 254, 249, 0.92)');
      liqGrad.addColorStop(0.7, 'rgba(248, 243, 232, 0.78)');
      liqGrad.addColorStop(1, 'rgba(232, 224, 210, 0.35)');
    } else {
      liqGrad.addColorStop(0, 'rgba(232, 246, 255, 0.62)');
      liqGrad.addColorStop(0.75, 'rgba(198, 228, 246, 0.42)');
      liqGrad.addColorStop(1, 'rgba(180, 218, 240, 0.18)');
    }
    ctx.fillStyle = liqGrad;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0.05 * Math.PI, 1.15 * Math.PI);
    ctx.bezierCurveTo(-r * 0.35, -r * 0.1 + Math.sin(t * 2) * 3, r * 0.35, r * 0.22, r * Math.cos(0.05 * Math.PI), r * Math.sin(0.05 * Math.PI));
    ctx.closePath();
    ctx.fill();

    // 液面清晰反光弧线
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.82)';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.84, 0.25 * Math.PI, 0.72 * Math.PI);
    ctx.stroke();
  } else if (ing.id === 'sugar') {
    // 晶莹闪烁的细砂糖堆
    const ox = -bowlR * 0.26;
    const oy = -bowlR * 0.18;
    const r = bowlR * 0.27;
    const g = ctx.createRadialGradient(ox - 4, oy - 4, 2, ox, oy, r);
    g.addColorStop(0, '#FFFFFF');
    g.addColorStop(0.7, 'rgba(252, 250, 246, 0.92)');
    g.addColorStop(1, 'rgba(240, 234, 224, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(ox, oy, r, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < 42; i++) {
      const a = seededRand(i * 4.2 + 31) * Math.PI * 2;
      const d = Math.sqrt(seededRand(i * 6.9 + 5)) * r * 0.82;
      const sparkle = 0.55 + 0.45 * Math.sin(t * 4 + i);
      ctx.fillStyle = `rgba(255, 255, 255, ${sparkle})`;
      ctx.fillRect(ox + Math.cos(a) * d, oy + Math.sin(a) * d, 1.8, 1.8);
    }
  } else if (ing.id === 'yeast') {
    // 真实干酵母细小柱状颗粒堆
    const ox = bowlR * 0.28;
    const oy = -bowlR * 0.22;
    const r = bowlR * 0.2;
    ctx.fillStyle = 'rgba(180, 140, 86, 0.22)';
    ctx.beginPath();
    ctx.arc(ox + 1, oy + 2, r, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < 52; i++) {
      const a = seededRand(i * 7.1 + 43) * Math.PI * 2;
      const d = Math.sqrt(seededRand(i * 3.3 + 7)) * r * 0.9;
      const px = ox + Math.cos(a) * d;
      const py = oy + Math.sin(a) * d;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(seededRand(i * 9.2) * Math.PI);
      ctx.fillStyle = i % 3 === 0 ? '#D8B37C' : i % 3 === 1 ? '#C69C60' : '#E2C391';
      roundRectPath(ctx, -2.1, -1.0, 4.2, 2.0, 0.9);
      ctx.fill();
      ctx.restore();
    }
  } else if (ing.id === 'salt') {
    // 半透明菱形海盐结晶
    const ox = -bowlR * 0.28;
    const oy = bowlR * 0.24;
    const r = bowlR * 0.18;
    for (let i = 0; i < 26; i++) {
      const a = seededRand(i * 6.4 + 71) * Math.PI * 2;
      const d = Math.sqrt(seededRand(i * 2.4 + 13)) * r;
      const px = ox + Math.cos(a) * d;
      const py = oy + Math.sin(a) * d;
      const sz = 1.8 + seededRand(i + 9) * 1.6;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(seededRand(i * 5) * Math.PI);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
      ctx.strokeStyle = 'rgba(176, 200, 214, 0.72)';
      ctx.lineWidth = 0.8;
      ctx.fillRect(-sz / 2, -sz / 2, sz, sz);
      ctx.strokeRect(-sz / 2, -sz / 2, sz, sz);
      ctx.restore();
    }
  } else if (ing.id === 'butter') {
    // 3 块立体切好的软化淡黄黄油方块（带柔和投影与奶油光泽）
    const cubes = [
      { x: bowlR * 0.22, y: bowlR * 0.22, s: 17, rot: 0.24 },
      { x: bowlR * 0.36, y: bowlR * 0.12, s: 14, rot: -0.35 },
      { x: bowlR * 0.12, y: bowlR * 0.34, s: 13, rot: 0.65 }
    ];
    cubes.forEach((c) => {
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      ctx.fillStyle = 'rgba(166, 124, 52, 0.22)';
      roundRectPath(ctx, -c.s / 2 + 2, -c.s / 2 + 3, c.s, c.s, 3);
      ctx.fill();

      const bg = ctx.createLinearGradient(-c.s / 2, -c.s / 2, c.s / 2, c.s / 2);
      bg.addColorStop(0, '#FFF2B2');
      bg.addColorStop(0.55, '#F8DC7C');
      bg.addColorStop(1, '#E6BF52');
      ctx.fillStyle = bg;
      roundRectPath(ctx, -c.s / 2, -c.s / 2, c.s, c.s, 3);
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 255, 240, 0.65)';
      roundRectPath(ctx, -c.s / 2 + 2, -c.s / 2 + 2, c.s * 0.45, c.s * 0.25, 1.5);
      ctx.fill();
      ctx.restore();
    });
  } else if (ing.id === 'matcha' || ing.id === 'cocoa') {
    const isMatcha = ing.id === 'matcha';
    const ox = -bowlR * 0.14;
    const oy = -bowlR * 0.12;
    const r = bowlR * 0.34;
    const g = ctx.createRadialGradient(ox - 5, oy - 5, 2, ox, oy, r);
    g.addColorStop(0, isMatcha ? '#88B44E' : '#70422B');
    g.addColorStop(0.7, isMatcha ? '#5D882E' : '#4A2616');
    g.addColorStop(1, 'rgba(60, 40, 20, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(ox, oy, r, 0, Math.PI * 2);
    ctx.fill();
  } else if (ing.id === 'creamcheese' || ing.id === 'cream') {
    const ox = bowlR * 0.08;
    const oy = bowlR * 0.04;
    const r = bowlR * 0.44;
    const g = ctx.createRadialGradient(ox - 8, oy - 8, 4, ox, oy, r);
    g.addColorStop(0, '#FFFFFF');
    g.addColorStop(0.68, '#FAF3E5');
    g.addColorStop(1, 'rgba(232, 220, 198, 0.35)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(ox, oy, r, r * 0.82, 0.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (ing.id === 'oil' || ing.id === 'coffee') {
    const isOil = ing.id === 'oil';
    const r = bowlR * 0.68;
    ctx.fillStyle = isOil ? 'rgba(244, 204, 72, 0.56)' : 'rgba(62, 32, 16, 0.65)';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0.1 * Math.PI, 1.05 * Math.PI);
    ctx.closePath();
    ctx.fill();
  } else if (ing.id === 'chocolate') {
    [[-16, 10], [18, 16], [2, -12], [-22, -8]].forEach(([ox, oy]) => {
      ctx.fillStyle = '#3B1D0E';
      roundRectPath(ctx, ox - 7, oy - 5, 14, 10, 2.5);
      ctx.fill();
    });
  } else if (ing.id === 'egg') {
    // 真实磕入的新鲜鸡蛋：半透明光泽蛋清 + 饱满琥珀金蛋黄 + 柔光窗影反光
    const ox = -bowlR * 0.04;
    const oy = bowlR * 0.16;
    ctx.fillStyle = 'rgba(255, 250, 232, 0.52)';
    ctx.beginPath();
    ctx.ellipse(ox + 2, oy + 2, 26, 20, 0.25, 0, Math.PI * 2);
    ctx.fill();

    // 蛋黄微影
    ctx.fillStyle = 'rgba(186, 108, 22, 0.25)';
    ctx.beginPath();
    ctx.arc(ox + 1.5, oy + 2.5, 14, 0, Math.PI * 2);
    ctx.fill();

    const yolkGrad = ctx.createRadialGradient(ox - 4, oy - 5, 2, ox, oy, 15);
    yolkGrad.addColorStop(0, '#FFDF6B');
    yolkGrad.addColorStop(0.55, '#F5A623');
    yolkGrad.addColorStop(1, '#D67612');
    ctx.fillStyle = yolkGrad;
    ctx.beginPath();
    ctx.arc(ox, oy, 13.5, 0, Math.PI * 2);
    ctx.fill();

    // 逼真湿润蛋黄高光
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.beginPath();
    ctx.ellipse(ox - 4.5, oy - 5, 4.2, 2.2, -0.55, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawMixStage(ctx, w, h, cx, cy, step, state, t) {
  drawBakeryTable(ctx, w, h, false);

  const addedNow = state.addedIngredients || [];
  const allAddedNow = addedNow.length >= step.ingredients.length;
  // 给桌面左右两侧的真实食材小碗留出宽敞摆放空间，全部倒入后大陶盆略微舒展
  const bowlR = allAddedNow ? Math.min(w * 0.32, h * 0.34) : Math.min(w * 0.265, h * 0.29);

  // 真实桌面落影（柔和漫反射影）
  const shadowGrad = ctx.createRadialGradient(cx + 6, cy + 12, bowlR * 0.6, cx + 6, cy + 12, bowlR * 1.15);
  shadowGrad.addColorStop(0, 'rgba(98, 58, 26, 0.24)');
  shadowGrad.addColorStop(1, 'rgba(98, 58, 26, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.arc(cx + 6, cy + 12, bowlR * 1.15, 0, Math.PI * 2);
  ctx.fill();

  // 手作粗陶拌面盆外沿（温润奶白釉面 + 细微陶土斑点）
  const rimGrad = ctx.createLinearGradient(cx - bowlR, cy - bowlR, cx + bowlR, cy + bowlR);
  rimGrad.addColorStop(0, '#FFFDF9');
  rimGrad.addColorStop(0.5, '#F2E7D8');
  rimGrad.addColorStop(1, '#D7C3AA');
  ctx.fillStyle = rimGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, bowlR, 0, Math.PI * 2);
  ctx.fill();

  // 陶盆唇边复古焦糖细边
  ctx.strokeStyle = 'rgba(176, 132, 92, 0.55)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // 陶盆内壁立体凹陷光影（左上窗光 -> 右下柔和内影）
  const innerR = bowlR * 0.86;
  const innerGrad = ctx.createRadialGradient(cx + innerR * 0.22, cy + innerR * 0.22, innerR * 0.1, cx, cy, innerR);
  innerGrad.addColorStop(0, '#FDF8EF');
  innerGrad.addColorStop(0.68, '#EFE3D1');
  innerGrad.addColorStop(1, '#D6C2A8');
  ctx.fillStyle = innerGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
  ctx.fill();

  // 盆沿陶瓷釉面高光
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(cx, cy, bowlR * 0.93, Math.PI * 1.12, Math.PI * 1.48);
  ctx.stroke();

  const added = state.addedIngredients || [];
  const stir = Math.min(100, state.stirProgress || 0) / 100;

  // 在盆内裁剪区域中渲染所有食材与水合面团
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, innerR - 2, 0, Math.PI * 2);
  ctx.clip();

  if (added.length > 0) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(state.stirAngle || 0);

    // 按真实视觉层级排序：底层粉类 -> 液体池 -> 砂糖/海盐/酵母颗粒 -> 黄油切块 & 饱满蛋黄浮于最上层
    const Z_ORDER = {
      flour: 1,
      wholewheat: 2,
      milk: 3,
      water: 3,
      sugar: 4,
      salt: 5,
      yeast: 6,
      butter: 7,
      egg: 8
    };
    const ordered = added.slice().sort((a, b) => (Z_ORDER[a.id] || 5) - (Z_ORDER[b.id] || 5));
    ordered.forEach((ing, idx) => {
      drawRealisticBowlIngredient(ctx, ing, idx, innerR, stir, t);
    });

    // 搅拌水合过程：从絮状湿粉絮逐渐抱团成温润写实面团
    if (stir > 0.14) {
      const doughAlpha = Math.min(1, (stir - 0.14) / 0.55);
      const doughR = lerp(innerR * 0.34, innerR * 0.58, stir);
      ctx.save();
      ctx.globalAlpha = doughAlpha;

      // 面团在盆底的柔影
      ctx.fillStyle = 'rgba(130, 92, 54, 0.18)';
      ctx.beginPath();
      ctx.ellipse(4, 6, doughR, doughR * 0.95, 0, 0, Math.PI * 2);
      ctx.fill();

      const dg = ctx.createRadialGradient(-doughR * 0.25, -doughR * 0.25, 4, 0, 0, doughR);
      dg.addColorStop(0, '#FFFBF0');
      dg.addColorStop(0.65, lerpColor('#F5EAD4', '#F3E3C2', stir));
      dg.addColorStop(1, '#D7BF96');
      ctx.fillStyle = dg;

      ctx.beginPath();
      const bumps = 11;
      for (let i = 0; i <= 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        const shaggy = (1 - stir) * 9 * Math.sin(a * bumps) + (1 - stir) * 4 * Math.cos(a * 17);
        const px = Math.cos(a) * (doughR + shaggy);
        const py = Math.sin(a) * (doughR + shaggy);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();

      // 面团表面的自然面粉纹理点
      for (let i = 0; i < 24; i++) {
        const a = seededRand(i * 5.7) * Math.PI * 2;
        const d = seededRand(i * 3.1) * doughR * 0.78;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.45)' : 'rgba(196,166,124,0.28)';
        ctx.beginPath();
        ctx.arc(Math.cos(a) * d, Math.sin(a) * d, 1.3 + seededRand(i) * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();
  } else {
    ctx.fillStyle = '#A88C70';
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('拖入两侧食材', cx, cy + 4);
  }
  ctx.restore();

  // 全部食材倒入后，画圈搅拌引导 + 写实硅胶木柄刮刀
  const allAdded = added.length >= step.ingredients.length;
  if (allAdded && stir < 0.99) {
    ctx.save();
    ctx.strokeStyle = 'rgba(198, 114, 48, 0.42)';
    ctx.lineWidth = 2.2;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.arc(cx, cy, innerR * 0.64, 0, Math.PI * 1.55);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    const sx = state.pointer ? state.pointer.x : cx + Math.cos(t * 2.4) * innerR * 0.48;
    const sy = state.pointer ? state.pointer.y : cy + Math.sin(t * 2.4) * innerR * 0.48;
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(-0.55);
    // 刮刀投影
    ctx.fillStyle = 'rgba(95, 58, 28, 0.18)';
    roundRectPath(ctx, -4, -34, 10, 56, 5);
    ctx.fill();
    // 榉木手柄
    const handleG = ctx.createLinearGradient(-5, 0, 5, 0);
    handleG.addColorStop(0, '#DFB480');
    handleG.addColorStop(0.5, '#C48D52');
    handleG.addColorStop(1, '#9E6832');
    ctx.fillStyle = handleG;
    roundRectPath(ctx, -4.5, -38, 9, 42, 4.5);
    ctx.fill();
    // 奶白硅胶刮刀头
    ctx.fillStyle = '#FFF9EE';
    ctx.strokeStyle = '#D9C5A8';
    ctx.lineWidth = 1.4;
    roundRectPath(ctx, -11, 1, 22, 19, 6);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

function drawKneadStage(ctx, w, h, cx, cy, step, state, t) {
  drawBakeryTable(ctx, w, h, true);

  const prog = Math.max(0, state.progress || 0);
  const norm = Math.min(1, prog / 100);
  const over = prog > step.overLimit;
  const sx = 1 + (state.squishX || 0);
  const sy = 1 + (state.squishY || 0);

  // 真实撒在案板上的细薄手粉云
  drawFlourDustPatch(ctx, cx, cy + 10, 108, 66, 12, lerp(0.85, 0.42, norm));

  ctx.save();
  ctx.translate(cx, cy + 4);
  ctx.scale(sx, sy);

  const rX = lerp(65, 72, norm);
  const rY = lerp(52, 58, norm);

  // 真实底部环境遮蔽投影
  ctx.fillStyle = 'rgba(108, 66, 30, 0.2)';
  ctx.beginPath();
  ctx.ellipse(3, rY * 0.82, rX * 0.96, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // 面团主体：从粗糙干裂絮面 -> 光滑细腻有次表面柔光的手套膜质感 -> 断筋暗沉出油
  const dg = ctx.createRadialGradient(-rX * 0.28, -rY * 0.35, 6, 0, 6, rX * 1.15);
  if (over) {
    dg.addColorStop(0, '#F5E4BE');
    dg.addColorStop(0.6, '#E2C492');
    dg.addColorStop(1, '#BC9662');
  } else {
    dg.addColorStop(0, '#FFFDF7');
    dg.addColorStop(0.55, lerpColor('#F3E6CE', '#FAF0DA', norm));
    dg.addColorStop(1, lerpColor('#D5BE9A', '#DFC69E', norm));
  }
  ctx.fillStyle = dg;

  ctx.beginPath();
  const roughness = over ? 6.5 : lerp(9.5, 0.6, norm);
  for (let i = 0; i <= 54; i++) {
    const a = (i / 54) * Math.PI * 2;
    const bump = Math.sin(a * 7 + t * 0.5) * roughness * 0.6 + Math.cos(a * 13) * roughness * 0.4;
    const px = Math.cos(a) * (rX + bump);
    const py = Math.sin(a) * (rY + bump * 0.8);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = over ? 'rgba(166, 120, 68, 0.6)' : 'rgba(196, 164, 122, 0.55)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // 未揉匀前的表面褶皱纹理线
  if (norm < 0.65 && !over) {
    ctx.strokeStyle = `rgba(182, 150, 108, ${(1 - norm / 0.65) * 0.45})`;
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-26, -8);
    ctx.quadraticCurveTo(-4, 6, 22, -10);
    ctx.moveTo(-18, 16);
    ctx.quadraticCurveTo(4, 24, 28, 10);
    ctx.stroke();
  }

  // 进入手套膜黄金区间后的温润丝缎光泽
  if (prog >= step.idealMin * 0.68 && !over) {
    const sheenAlpha = lerp(0.18, 0.72, (prog - 45) / 50);
    ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.72, sheenAlpha)})`;
    ctx.beginPath();
    ctx.ellipse(-22, -22, 24, 10, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(16, -28, 8, 3.5, 0.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // 揉过头：真实表面渗油反光与断筋裂口
  if (over) {
    ctx.fillStyle = 'rgba(242, 194, 68, 0.48)';
    ctx.beginPath();
    ctx.ellipse(24, 18, 14, 6, 0.25, 0, Math.PI * 2);
    ctx.ellipse(-28, 16, 11, 5, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(138, 92, 48, 0.65)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-14, -10);
    ctx.lineTo(4, 2);
    ctx.lineTo(18, -6);
    ctx.stroke();
  }

  ctx.restore();

  // 清晰优雅的手势指引
  if (!state.isTouching && prog < step.idealMin) {
    ctx.save();
    ctx.strokeStyle = 'rgba(196, 108, 42, 0.55)';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    const pulse = Math.sin(t * 4) * 7;
    if (step.mode === 'stretch-fold') {
      [
        [cx, cy - 84 + pulse, cx, cy - 56 + pulse],
        [cx, cy + 88 - pulse, cx, cy + 60 - pulse],
        [cx - 102 + pulse, cy, cx - 72 + pulse, cy],
        [cx + 102 - pulse, cy, cx + 72 - pulse, cy]
      ].forEach(([x1, y1, x2, y2]) => {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      });
    } else {
      ctx.beginPath();
      ctx.moveTo(cx - 54 + pulse, cy + 78);
      ctx.lineTo(cx + 54 + pulse, cy + 78);
      ctx.stroke();
      ctx.fillStyle = '#A85C24';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('← 手指在案板上反复推揉面团 →', cx, cy + 96);
    }
    ctx.restore();
  }
}

function drawFermentStage(ctx, w, h, cx, cy, bread, step, state, t) {
  const temp = state.temp !== undefined ? state.temp : step.defaultTemp;
  const warmth = Math.max(0, Math.min(1, (temp - 18) / 22));

  // 写实发酵箱不锈钢与暖光玻璃背景
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, lerpColor('#F1ECE4', '#FCEAD0', warmth));
  bg.addColorStop(1, lerpColor('#E4DDD2', '#F5D6AA', warmth));
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // 玻璃门框
  ctx.strokeStyle = '#C9AE8C';
  ctx.lineWidth = 3.5;
  roundRectPath(ctx, 14, 12, w - 28, h - 24, 20);
  ctx.stroke();

  // 发酵托盘与底光
  const glow = ctx.createLinearGradient(0, h - 60, 0, h - 12);
  glow.addColorStop(0, 'rgba(255, 190, 96, 0)');
  glow.addColorStop(1, `rgba(255, 168, 62, ${0.14 + warmth * 0.25})`);
  ctx.fillStyle = glow;
  ctx.fillRect(16, h - 60, w - 32, 46);

  // 陶瓷发酵碟
  const dishGrad = ctx.createLinearGradient(cx - 98, cy + 40, cx + 98, cy + 68);
  dishGrad.addColorStop(0, '#FFFDF8');
  dishGrad.addColorStop(1, '#DDD0BE');
  ctx.fillStyle = dishGrad;
  ctx.beginPath();
  ctx.ellipse(cx, cy + 54, 98, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#C4B097';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  const prog = state.progress || 0;
  const scaleGrow = lerp(0.72, 1.32, Math.min(1.25, prog / 90));
  const overProof = prog > step.idealProgressMax + 6;
  const melted = step.meltTemp && temp >= step.meltTemp;

  // 若可颂超温，画出渗出的真实融化黄油液
  if (melted) {
    const oil = ctx.createRadialGradient(cx, cy + 50, 12, cx, cy + 50, 76);
    oil.addColorStop(0, 'rgba(245, 194, 46, 0.85)');
    oil.addColorStop(1, 'rgba(247, 214, 94, 0.3)');
    ctx.fillStyle = oil;
    ctx.beginPath();
    ctx.ellipse(cx, cy + 50, 76, 15, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // 面团呼吸膨胀感 + 真实气孔微透光
  const breathe = 1 + Math.sin(t * 2.2) * 0.012;
  ctx.save();
  ctx.translate(cx, cy + 38);
  const rx = 56 * scaleGrow * breathe * (overProof ? 1.16 : 1);
  const ry = 42 * scaleGrow * breathe * (overProof ? 0.66 : 1);

  const dg = ctx.createRadialGradient(-rx * 0.25, -ry * 0.85, 6, 0, -ry * 0.45, rx * 1.15);
  dg.addColorStop(0, '#FFFDF8');
  dg.addColorStop(0.6, melted ? '#F7E1A4' : '#FAF0DA');
  dg.addColorStop(1, '#D7BE96');
  ctx.fillStyle = dg;
  ctx.beginPath();
  ctx.ellipse(0, -ry * 0.52, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(186, 154, 112, 0.55)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // 发酵成熟后表皮下的细微酵母气泡感
  if (prog > 40) {
    const bubAlpha = Math.min(0.45, (prog - 40) / 110);
    for (let i = 0; i < 12; i++) {
      const bx = (seededRand(i * 4.1) - 0.5) * rx * 1.25;
      const by = -ry * 0.55 + (seededRand(i * 8.7) - 0.5) * ry * 0.9;
      ctx.fillStyle = `rgba(255, 255, 255, ${bubAlpha})`;
      ctx.beginPath();
      ctx.arc(bx, by, 2 + seededRand(i) * 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 真实手指戳洞凹陷阴影
  if (state.pokeAlpha > 0.02) {
    const pr = 9 * state.pokeDepth;
    const pg = ctx.createRadialGradient(0, -ry * 0.82 - 2, 1, 0, -ry * 0.82, pr);
    pg.addColorStop(0, `rgba(148, 108, 64, ${state.pokeAlpha * 0.72})`);
    pg.addColorStop(1, 'rgba(196, 162, 118, 0)');
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.arc(0, -ry * 0.82, pr, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();

  // 玻璃凝结细密水汽珠
  ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
  [
    [34, 42, 3.6], [44, 58, 2.4], [30, 74, 2.8],
    [w - 38, 40, 4], [w - 50, 62, 2.5], [w - 32, 82, 3]
  ].forEach(([dx, dy, dr]) => {
    ctx.beginPath();
    ctx.arc(dx, dy, dr, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = melted ? '#C43D30' : '#7D4A21';
  ctx.font = 'bold 12px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`🌡 发酵箱 ${temp}°C${melted ? ' · 黄油正在融化!' : ''}`, 26, 34);

  ctx.fillStyle = '#8A6C56';
  ctx.font = '12px sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('点面团戳洞检验 👆', w - 26, 34);
}

function drawRollStage(ctx, w, h, cx, cy, bread, step, state, t) {
  drawBakeryTable(ctx, w, h, true);
  drawFlourDustPatch(ctx, cx, cy, 118, 86, 28, 0.55);

  const prog = Math.min(115, state.progress || 0);
  const norm = Math.min(1, prog / 100);

  ctx.save();
  ctx.translate(cx, cy);

  const sheetGrad = ctx.createLinearGradient(-80, -80, 80, 80);
  sheetGrad.addColorStop(0, '#FFFDF7');
  sheetGrad.addColorStop(0.55, '#F8EDD7');
  sheetGrad.addColorStop(1, '#E3CCA6');

  if (step.mode === 'teardrop') {
    const topW = lerp(34, 52, norm);
    const botY = lerp(38, 90, norm);
    const topY = lerp(-42, -84, norm);

    // 面片微影
    ctx.fillStyle = 'rgba(115, 72, 34, 0.16)';
    ctx.beginPath();
    ctx.moveTo(-topW + 3, topY + 4);
    ctx.quadraticCurveTo(3, topY - 10, topW + 3, topY + 4);
    ctx.quadraticCurveTo(topW * 0.55 + 3, 4, 12, botY + 4);
    ctx.quadraticCurveTo(3, botY + 12, -8, botY + 4);
    ctx.quadraticCurveTo(-topW * 0.55 + 3, 4, -topW + 3, topY + 4);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = sheetGrad;
    ctx.strokeStyle = 'rgba(196, 165, 122, 0.7)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-topW, topY);
    ctx.quadraticCurveTo(0, topY - 14, topW, topY);
    ctx.quadraticCurveTo(topW * 0.55, 0, 10, botY);
    ctx.quadraticCurveTo(0, botY + 8, -10, botY);
    ctx.quadraticCurveTo(-topW * 0.55, 0, -topW, topY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (step.mode === 'laminate') {
    const rw = lerp(94, 124, norm);
    const rh = lerp(70, 148, norm);

    ctx.fillStyle = 'rgba(115, 72, 34, 0.16)';
    roundRectPath(ctx, -rw / 2 + 3, -rh / 2 + 4, rw, rh, 10);
    ctx.fill();

    ctx.fillStyle = sheetGrad;
    ctx.strokeStyle = 'rgba(194, 160, 114, 0.72)';
    ctx.lineWidth = 1.6;
    roundRectPath(ctx, -rw / 2, -rh / 2, rw, rh, 10);
    ctx.fill();
    ctx.stroke();

    if (state.butterAdded) {
      const leaked = (state.roughRatio || 0) > 0.35;
      const bGrad = ctx.createLinearGradient(-rw * 0.35, -rh * 0.35, rw * 0.35, rh * 0.35);
      bGrad.addColorStop(0, leaked ? 'rgba(248, 200, 56, 0.85)' : 'rgba(250, 224, 124, 0.58)');
      bGrad.addColorStop(1, leaked ? 'rgba(232, 168, 28, 0.75)' : 'rgba(242, 204, 88, 0.42)');
      ctx.fillStyle = bGrad;
      roundRectPath(ctx, -rw * 0.38, -rh * 0.38, rw * 0.76, rh * 0.76, 6);
      ctx.fill();

      // 三折开酥折痕引导线
      ctx.strokeStyle = 'rgba(176, 118, 52, 0.5)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.moveTo(-rw / 2 + 8, -rh / 6);
      ctx.lineTo(rw / 2 - 8, -rh / 6);
      ctx.moveTo(-rw / 2 + 8, rh / 6);
      ctx.lineTo(rw / 2 - 8, rh / 6);
      ctx.stroke();
      ctx.setLineDash([]);
    } else {
      ctx.fillStyle = '#B46928';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('先点下方放上冰片状黄油 🧈', 0, 4);
    }
  } else {
    const rw = lerp(96, 188, norm);
    const rh = lerp(74, 134, norm);
    ctx.fillStyle = 'rgba(115, 72, 34, 0.16)';
    roundRectPath(ctx, -rw / 2 + 3, -rh / 2 + 4, rw, rh, 10);
    ctx.fill();
    ctx.fillStyle = sheetGrad;
    ctx.strokeStyle = 'rgba(194, 160, 114, 0.7)';
    ctx.lineWidth = 1.6;
    roundRectPath(ctx, -rw / 2, -rh / 2, rw, rh, 10);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();

  // 真实立体榉木擀面杖（带滚动木纹条、柱面压痕阴影与案板落影）
  const pinY = state.pointer ? Math.max(44, Math.min(h - 44, state.pointer.y)) : cy + Math.sin(t * 2.6) * 28;
  const pinAngle = state.pinAngle !== undefined ? state.pinAngle : Math.sin(t * 2.6) * 2.2;
  ctx.save();
  ctx.translate(cx, pinY);

  // 擀面杖在面片上压出的柔和凹槽阴影
  const groove = ctx.createLinearGradient(0, -16, 0, 22);
  groove.addColorStop(0, 'rgba(130, 88, 46, 0)');
  groove.addColorStop(0.5, 'rgba(116, 74, 34, 0.22)');
  groove.addColorStop(1, 'rgba(130, 88, 46, 0)');
  ctx.fillStyle = groove;
  ctx.fillRect(-74, -14, 148, 34);

  ctx.fillStyle = 'rgba(92, 54, 22, 0.22)';
  roundRectPath(ctx, -84, 9, 168, 14, 7);
  ctx.fill();

  const handleGrad = ctx.createLinearGradient(0, -6, 0, 8);
  handleGrad.addColorStop(0, '#D49A62');
  handleGrad.addColorStop(0.5, '#AF713A');
  handleGrad.addColorStop(1, '#7F4A1E');
  ctx.fillStyle = handleGrad;
  roundRectPath(ctx, -98, -5, 24, 13, 6);
  ctx.fill();
  roundRectPath(ctx, 74, -5, 24, 13, 6);
  ctx.fill();

  const pinGrad = ctx.createLinearGradient(0, -11, 0, 13);
  pinGrad.addColorStop(0, '#F7DFBA');
  pinGrad.addColorStop(0.28, '#E7C18E');
  pinGrad.addColorStop(0.75, '#C4925B');
  pinGrad.addColorStop(1, '#9E6D3B');
  ctx.fillStyle = pinGrad;
  roundRectPath(ctx, -76, -10, 152, 23, 8);
  ctx.fill();

  // 随滚动角度真实转动位移的榉木年轮木纹
  ctx.save();
  roundRectPath(ctx, -76, -10, 152, 23, 8);
  ctx.clip();
  ctx.strokeStyle = 'rgba(126, 76, 32, 0.26)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 4; i++) {
    const phase = ((pinAngle * 0.5 + i * 1.57) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
    if (phase < Math.PI) {
      const gy = -9 + Math.sin(phase) * 20;
      ctx.beginPath();
      ctx.moveTo(-74, gy);
      ctx.bezierCurveTo(-24, gy - 1.5, 24, gy + 1.5, 74, gy);
      ctx.stroke();
    }
  }
  ctx.restore();

  ctx.fillStyle = 'rgba(255, 252, 244, 0.45)';
  roundRectPath(ctx, -70, -7, 140, 4, 2);
  ctx.fill();
  ctx.restore();
}

/**
 * 物理真实感生面团卷筒渲染器：
 * 随着滚动进度与旋转角度，逐圈叠加生面团阶梯层次、滚动接缝与底部真实压影
 */
function drawSteppedRawDoughRoll(ctx, cy, prog, rollAngle, options = {}) {
  const {
    maxHalfWidth = 54,
    minRadius = 11,
    maxRadius = 24,
    laminated = false,
    curve = 0
  } = options;

  const rad = lerp(minRadius, maxRadius, prog);
  const layers = Math.max(1, Math.min(4, Math.floor(prog * 3.8) + 1));

  // 卷筒在下方未卷面片/案板上投下的真实接触阴影
  const shGrad = ctx.createLinearGradient(0, cy + rad * 0.25, 0, cy + rad + 15);
  shGrad.addColorStop(0, 'rgba(116, 74, 36, 0.28)');
  shGrad.addColorStop(1, 'rgba(116, 74, 36, 0)');
  ctx.fillStyle = shGrad;
  ctx.beginPath();
  ctx.ellipse(0, cy + rad * 0.85, maxHalfWidth * (0.72 + prog * 0.34), rad * 0.55, 0, 0, Math.PI * 2);
  ctx.fill();

  // 从外侧最宽初卷 -> 中央最厚新卷逐层绘制立体生面团柱体
  for (let i = 0; i < layers; i++) {
    const frac = layers === 1 ? 1 : i / (layers - 1);
    const halfW = lerp(maxHalfWidth * (0.85 + prog * 0.18), maxHalfWidth * 0.42, frac);
    const layerR = lerp(rad * 0.68, rad, Math.pow(frac, 0.65));
    const yOff = curve * (1 - frac) * 10;

    ctx.save();
    ctx.translate(0, cy + yOff);

    // 真实生面团圆柱顶->底漫反射光影（哑光奶白生面团，绝无烤色与盐粒）
    const g = ctx.createLinearGradient(0, -layerR, 0, layerR);
    g.addColorStop(0, '#FFFDF8');
    g.addColorStop(0.28, laminated ? '#FBF0D6' : '#F9F0DF');
    g.addColorStop(0.75, laminated ? '#ECD8B0' : '#E9D7BA');
    g.addColorStop(1, '#CCB38B');

    ctx.fillStyle = g;
    ctx.strokeStyle = 'rgba(186, 152, 110, 0.65)';
    ctx.lineWidth = 1.4;
    roundRectPath(ctx, -halfW, -layerR, halfW * 2, layerR * 2, layerR);
    ctx.fill();
    ctx.stroke();

    // 圆柱体滚动接缝线：随着 rollAngle 持续跨过卷筒表面，呈现真实“滚动”而非平移
    ctx.save();
    roundRectPath(ctx, -halfW, -layerR, halfW * 2, layerR * 2, layerR);
    ctx.clip();

    const seamPhase = ((rollAngle + i * 1.1) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
    if (seamPhase < Math.PI) {
      const sy = -layerR * 0.82 + (seamPhase / Math.PI) * (layerR * 1.64);
      ctx.strokeStyle = `rgba(176, 140, 96, ${Math.sin(seamPhase) * 0.48})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-halfW + 3, sy);
      ctx.quadraticCurveTo(0, sy + (curve ? -3 : 2.5), halfW - 3, sy);
      ctx.stroke();
    }

    // 生面团柔软哑光高光带
    ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
    ctx.beginPath();
    ctx.ellipse(-halfW * 0.15, -layerR * 0.45, halfW * 0.65, layerR * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();

    // 若是法式可颂，侧面隐约可见层叠黄油开酥条纹
    if (laminated && i === 0) {
      [-halfW + 5, halfW - 5].forEach((ex) => {
        ctx.strokeStyle = 'rgba(232, 184, 72, 0.55)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(ex, 0, layerR * 0.45, 0, Math.PI * 1.6);
        ctx.stroke();
      });
    }
    ctx.restore();
    ctx.restore();
  }
}

/**
 * 蛋糕专属步骤：不锈钢打蛋盆高速打发蛋白霜（大弯钩/小尖角/全蛋亮面）
 */
function drawWhipStage(ctx, w, h, cx, cy, step, state, t) {
  drawBakeryTable(ctx, w, h, false);
  const bowlR = Math.min(w, h) * 0.39;
  const prog = Math.max(0, state.progress || 0);
  const norm = Math.min(1, prog / 100);
  const over = step.overLimit && prog > step.overLimit;
  const isBrownie = step.mode === 'egg-sugar-ribbon';

  ctx.fillStyle = 'rgba(92, 58, 28, 0.22)';
  ctx.beginPath();
  ctx.arc(cx + 4, cy + 8, bowlR + 4, 0, Math.PI * 2);
  ctx.fill();

  const steelRim = ctx.createLinearGradient(cx - bowlR, cy - bowlR, cx + bowlR, cy + bowlR);
  steelRim.addColorStop(0, '#F5F7FA');
  steelRim.addColorStop(0.5, '#CFD7DF');
  steelRim.addColorStop(1, '#9BA5B0');
  ctx.fillStyle = steelRim;
  ctx.beginPath();
  ctx.arc(cx, cy, bowlR, 0, Math.PI * 2);
  ctx.fill();

  const innerR = bowlR * 0.87;
  const innerG = ctx.createRadialGradient(cx, cy, innerR * 0.15, cx, cy, innerR);
  if (isBrownie) {
    innerG.addColorStop(0, lerpColor('#542A16', '#7A4224', norm));
    innerG.addColorStop(1, '#33170A');
  } else if (over) {
    innerG.addColorStop(0, '#F4F1EA');
    innerG.addColorStop(1, '#DCD6CA');
  } else {
    innerG.addColorStop(0, '#FFFFFF');
    innerG.addColorStop(0.7, lerpColor('#F8F2DF', '#FFFFFF', norm));
    innerG.addColorStop(1, lerpColor('#E9DFC5', '#EAE6DE', norm));
  }
  ctx.fillStyle = innerG;
  ctx.beginPath();
  ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(state.stirAngle || t * 0.8);
  const swirls = isBrownie ? 5 : Math.max(2, Math.round(norm * 7));
  ctx.strokeStyle = isBrownie ? 'rgba(182, 122, 82, 0.45)' : over ? 'rgba(190, 184, 174, 0.7)' : 'rgba(218, 212, 200, 0.65)';
  ctx.lineWidth = over ? 4 : 2.6;
  ctx.lineCap = 'round';
  for (let s = 0; s < swirls; s++) {
    const a = (s / swirls) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(0, 0, innerR * (0.28 + (s % 3) * 0.18), a, a + 1.25);
    ctx.stroke();
  }
  if (over && !isBrownie) {
    for (let i = 0; i < 18; i++) {
      const a = seededRand(i * 4.7) * Math.PI * 2;
      const d = seededRand(i * 3.1) * innerR * 0.65;
      ctx.fillStyle = 'rgba(225, 220, 210, 0.85)';
      ctx.beginPath();
      ctx.arc(Math.cos(a) * d, Math.sin(a) * d, 4 + seededRand(i) * 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  const wx = state.pointer ? state.pointer.x : cx + Math.cos(t * 5) * 28;
  const wy = state.pointer ? state.pointer.y : cy + Math.sin(t * 5) * 24;
  ctx.save();
  ctx.translate(wx, wy);
  ctx.rotate(t * 8);
  ctx.strokeStyle = '#7E8894';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    ctx.rotate(Math.PI / 4);
    ctx.beginPath();
    ctx.ellipse(0, 0, 18, 6, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#E58E44';
  ctx.beginPath();
  ctx.arc(0, 0, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * 蛋糕专属步骤：J 字轻柔翻拌蛋白霜与蛋黄糊（太快会消泡！）
 */
function drawFoldStage(ctx, w, h, cx, cy, bread, step, state, t) {
  drawBakeryTable(ctx, w, h, false);
  const bowlR = Math.min(w, h) * 0.39;
  const prog = Math.min(100, state.progress || 0) / 100;
  const isChoc = bread.id === 'fudge-brownie';

  ctx.fillStyle = 'rgba(92, 58, 28, 0.2)';
  ctx.beginPath();
  ctx.arc(cx + 4, cy + 8, bowlR + 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFFDF8';
  ctx.strokeStyle = '#D9C2A6';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, bowlR, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  const innerR = bowlR * 0.86;
  const baseCol = isChoc ? '#4B2412' : '#F6D988';
  const foamCol = isChoc ? '#FAF1DF' : '#FFFFFF';
  const mergedCol = isChoc ? '#572C16' : '#FDF1C8';

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
  ctx.clip();

  ctx.fillStyle = lerpColor(baseCol, mergedCol, prog);
  ctx.fillRect(cx - innerR, cy - innerR, innerR * 2, innerR * 2);

  if (prog < 0.92) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(state.stirAngle || 0);
    ctx.globalAlpha = 1 - prog * 0.88;
    ctx.fillStyle = foamCol;
    for (let i = 0; i < 4; i++) {
      const a = i * 1.55;
      ctx.beginPath();
      ctx.ellipse(Math.cos(a) * innerR * 0.36, Math.sin(a) * innerR * 0.36, innerR * 0.38, innerR * 0.24, a, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  ctx.restore();

  if (prog < 0.86) {
    ctx.strokeStyle = 'rgba(196, 108, 42, 0.52)';
    ctx.lineWidth = 2.4;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.moveTo(cx + 12, cy - 42);
    ctx.lineTo(cx + 12, cy + 26);
    ctx.arc(cx - 10, cy + 26, 22, 0, Math.PI * 0.9);
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

function drawShapeStage(ctx, w, h, cx, cy, bread, step, state, t) {
  drawBakeryTable(ctx, w, h, true);
  drawFlourDustPatch(ctx, cx, cy, 114, 84, 41, 0.48);
  const prog = Math.min(100, state.progress || 0) / 100;
  const rollAngle = state.rollAngle !== undefined ? state.rollAngle : prog * Math.PI * 6;

  ctx.save();
  ctx.translate(cx, cy);

  const doughGrad = ctx.createLinearGradient(-56, -86, 56, 86);
  doughGrad.addColorStop(0, '#FFFDF8');
  doughGrad.addColorStop(0.55, '#F7ECD7');
  doughGrad.addColorStop(1, '#DFC8A2');

  if (step.mode === 'shio-roll') {
    const startY = -74;
    const tipY = 86;
    const rollY = lerp(startY + 6, 36, prog);
    const curHalfW = lerp(52, 16, Math.min(1, prog * 0.92));

    // 1. 尚未卷起的倒三角形生面片尾巴（随滚动真实缩短）
    if (prog < 0.96) {
      ctx.fillStyle = 'rgba(116, 74, 34, 0.14)';
      ctx.beginPath();
      ctx.moveTo(-curHalfW + 3, rollY + 4);
      ctx.lineTo(curHalfW + 3, rollY + 4);
      ctx.quadraticCurveTo(curHalfW * 0.45 + 3, (rollY + tipY) * 0.52, 9, tipY + 4);
      ctx.quadraticCurveTo(2, tipY + 9, -7, tipY + 4);
      ctx.quadraticCurveTo(-curHalfW * 0.45 + 3, (rollY + tipY) * 0.52, -curHalfW + 3, rollY + 4);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = doughGrad;
      ctx.strokeStyle = 'rgba(190, 158, 116, 0.72)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-curHalfW, rollY);
      ctx.lineTo(curHalfW, rollY);
      ctx.quadraticCurveTo(curHalfW * 0.46, (rollY + tipY) * 0.5, 8, tipY);
      ctx.quadraticCurveTo(0, tipY + 6, -8, tipY);
      ctx.quadraticCurveTo(-curHalfW * 0.46, (rollY + tipY) * 0.5, -curHalfW, rollY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 未卷面片上细微手粉颗粒
      for (let i = 0; i < 18; i++) {
        const py = lerp(rollY + 8, tipY - 8, seededRand(i * 4.3));
        const wAtY = lerp(curHalfW * 0.75, 6, (py - rollY) / Math.max(10, tipY - rollY));
        const px = (seededRand(i * 7.1) - 0.5) * 2 * wAtY;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.beginPath();
        ctx.arc(px, py, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 2. 顶部宽边放上的冰冷有盐黄油棒（在 0~22% 被面皮自然包裹进去）
    if (state.coreAdded && prog < 0.24) {
      const tuck = prog / 0.24;
      const by = rollY - 2;
      ctx.save();
      ctx.globalAlpha = 1 - tuck * 0.75;
      ctx.fillStyle = 'rgba(130, 92, 32, 0.2)';
      roundRectPath(ctx, -31, by - 5, 64, 15, 3.5);
      ctx.fill();

      const bg = ctx.createLinearGradient(0, by - 9, 0, by + 7);
      bg.addColorStop(0, '#FFF7C2');
      bg.addColorStop(0.5, '#FAE07D');
      bg.addColorStop(1, '#E2B948');
      ctx.fillStyle = bg;
      roundRectPath(ctx, -32, by - 8, 64, 15, 3.5);
      ctx.fill();
      ctx.strokeStyle = 'rgba(196, 152, 48, 0.65)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 255, 244, 0.7)';
      roundRectPath(ctx, -28, by - 6, 56, 3.5, 1.5);
      ctx.fill();
      ctx.restore();
    }

    // 3. 物理真实感生面团卷筒（随手指下拉真实滚动叠加 1->4 层）
    if (prog > 0.03) {
      drawSteppedRawDoughRoll(ctx, rollY, prog, rollAngle, {
        maxHalfWidth: 52,
        minRadius: 11,
        maxRadius: 25,
        laminated: false,
        curve: 0.2
      });
    }

    // 4. 顺向向下滚动的柔和触控引导
    if (prog < 0.88 && (state.coreAdded || !step.needsCore)) {
      const ay = Math.min(82, rollY + 34 + Math.sin(t * 4) * 5);
      ctx.fillStyle = '#B05B20';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('↓ 按住面卷顺着向下滚动卷紧 ↓', 0, ay + 14);
    }
  } else if (step.mode === 'croissant-roll') {
    const tipY = -88;
    const baseY = 76;
    const rollY = lerp(baseY - 6, -12, prog);
    const curHalfW = lerp(56, 14, Math.min(1, prog * 0.92));

    // 1. 尚未卷起的等腰开酥三角形生面片（底边带真实 1.5cm 切口）
    if (prog < 0.96) {
      ctx.fillStyle = 'rgba(116, 74, 34, 0.14)';
      ctx.beginPath();
      ctx.moveTo(3, tipY + 4);
      ctx.lineTo(curHalfW + 3, rollY + 4);
      ctx.lineTo(-curHalfW + 3, rollY + 4);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#FBF0D6';
      ctx.strokeStyle = 'rgba(194, 158, 108, 0.72)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, tipY);
      ctx.lineTo(curHalfW, rollY);
      if (prog < 0.08) {
        // 真实可颂底边中央 1.5cm 拉开小缺口
        ctx.lineTo(6, rollY);
        ctx.lineTo(0, rollY - 12);
        ctx.lineTo(-6, rollY);
      }
      ctx.lineTo(-curHalfW, rollY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // 2. 物理真实感生可颂层叠卷筒（向上滚动并轻微弯成牛角弧度）
    if (prog > 0.03) {
      drawSteppedRawDoughRoll(ctx, rollY, prog, -rollAngle, {
        maxHalfWidth: 56,
        minRadius: 11,
        maxRadius: 26,
        laminated: true,
        curve: prog * 0.95
      });
    }

    if (prog < 0.88) {
      ctx.fillStyle = '#B05B20';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('↑ 从底边向上轻柔滚动卷出牛角 ↑', 0, 88);
    }
  } else if (step.mode === 'spiral-slice') {
    if (prog < 0.55) {
      const p1 = prog / 0.55;
      const topEdge = -66;
      const rollY = lerp(66, -12, p1);

      // 顶部留白收口边 + 颗粒感浓郁肉桂黑糖黄油面片
      ctx.fillStyle = doughGrad;
      roundRectPath(ctx, -86, topEdge, 172, Math.max(14, rollY - topEdge), 8);
      ctx.fill();

      const cinH = Math.max(4, rollY - (topEdge + 12));
      if (cinH > 6) {
        const cinGrad = ctx.createLinearGradient(0, topEdge + 12, 0, rollY);
        cinGrad.addColorStop(0, '#995224');
        cinGrad.addColorStop(1, '#6E3310');
        ctx.fillStyle = cinGrad;
        roundRectPath(ctx, -82, topEdge + 12, 164, cinH, 5);
        ctx.fill();

        for (let i = 0; i < 36; i++) {
          const px = -76 + seededRand(i * 4.7) * 152;
          const py = topEdge + 14 + seededRand(i * 8.1) * Math.max(4, cinH - 4);
          ctx.fillStyle = i % 2 === 0 ? 'rgba(66, 28, 8, 0.55)' : 'rgba(196, 132, 68, 0.42)';
          ctx.fillRect(px, py, 2, 2);
        }
      }

      // 向上滚动的厚实肉桂面筒（带转动接缝与两端肉桂螺旋断面！）
      const logR = lerp(12, 24, p1);
      ctx.fillStyle = 'rgba(105, 62, 26, 0.24)';
      roundRectPath(ctx, -88, rollY - logR + 5, 176, logR * 2 + 4, logR);
      ctx.fill();

      const logG = ctx.createLinearGradient(0, rollY - logR, 0, rollY + logR);
      logG.addColorStop(0, '#FFFDF8');
      logG.addColorStop(0.35, '#F8EDD7');
      logG.addColorStop(0.8, '#E4CCA5');
      logG.addColorStop(1, '#C9AC82');
      ctx.fillStyle = logG;
      roundRectPath(ctx, -88, rollY - logR, 176, logR * 2, logR * 0.75);
      ctx.fill();
      ctx.strokeStyle = 'rgba(182, 146, 102, 0.7)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // 滚动接缝线
      const sp = ((Math.abs(rollAngle)) % (Math.PI * 2));
      if (sp < Math.PI) {
        const sy = rollY - logR * 0.78 + (sp / Math.PI) * (logR * 1.56);
        ctx.strokeStyle = `rgba(176, 140, 96, ${Math.sin(sp) * 0.5})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-82, sy);
        ctx.lineTo(82, sy);
        ctx.stroke();
      }

      // 左右开放断面的螺旋肉桂纹（收在卷筒内侧更贴合）
      [-76, 76].forEach((ex) => {
        ctx.strokeStyle = '#733814';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.arc(ex, rollY, logR * 0.36, 0, Math.PI * 1.65);
        ctx.stroke();
      });

      ctx.fillStyle = '#B05B20';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('↑ 向上滚动卷成紧实肉桂长筒 ↑', 0, -78);
    } else {
      const cuts = state.cutsDone || 0;
      const slicePositions = [-44, 0, 44];
      const gap = cuts * 4.5;
      for (let i = 0; i < 4; i++) {
        const sx = -66 + i * 44 + (i - 1.5) * gap;
        ctx.fillStyle = 'rgba(105, 62, 26, 0.16)';
        roundRectPath(ctx, sx - 19, -24, 40, 56, 12);
        ctx.fill();

        const sg = ctx.createLinearGradient(sx - 20, -28, sx + 20, 28);
        sg.addColorStop(0, '#FFFDF6');
        sg.addColorStop(0.55, '#F6E8CE');
        sg.addColorStop(1, '#DCC196');
        ctx.fillStyle = sg;
        ctx.strokeStyle = 'rgba(176, 140, 96, 0.7)';
        ctx.lineWidth = 1.5;
        roundRectPath(ctx, sx - 20, -28, 40, 56, 12);
        ctx.fill();
        ctx.stroke();

        // 切面多圈真实肉桂黑糖螺旋
        ctx.strokeStyle = '#733814';
        ctx.lineWidth = 2.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let a = 0; a < Math.PI * 3.8; a += 0.2) {
          const rr = (a / (Math.PI * 3.8)) * 13;
          const px = sx + Math.cos(a) * rr;
          const py = Math.sin(a) * rr * 1.15;
          if (a === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      slicePositions.forEach((lx, idx) => {
        if (idx >= cuts) {
          ctx.strokeStyle = '#D46028';
          ctx.lineWidth = 2.2;
          ctx.setLineDash([5, 5]);
          ctx.beginPath();
          ctx.moveTo(lx, -56);
          ctx.lineTo(lx, 56);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      });
      if (cuts < 3) {
        ctx.fillStyle = '#B05B20';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`✂️ 沿虚线上下划切出螺旋卷（${cuts}/3 刀）`, 0, -74);
      }
    }
  } else if (step.mode === 'pineapple-crust') {
    // 港式菠萝包：圆胖生甜面团 + 盖上金黄曲奇酥皮 + 斜向交叉划出经典菠萝菱格
    ctx.fillStyle = 'rgba(105, 64, 28, 0.2)';
    ctx.beginPath();
    ctx.ellipse(2, 46, 68, 15, 0, 0, Math.PI * 2);
    ctx.fill();

    const baseG = ctx.createRadialGradient(-16, -16, 6, 0, 4, 70);
    baseG.addColorStop(0, '#FFFDF7');
    baseG.addColorStop(0.65, '#F5E7CE');
    baseG.addColorStop(1, '#D5BA90');
    ctx.fillStyle = baseG;
    ctx.beginPath();
    ctx.ellipse(0, 4, 66, 48, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(182, 150, 108, 0.6)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    if (state.coreAdded) {
      const capG = ctx.createRadialGradient(-14, -18, 6, 0, -2, 62);
      capG.addColorStop(0, '#FFF5C2');
      capG.addColorStop(0.6, '#F6D36B');
      capG.addColorStop(1, '#D9A438');
      ctx.fillStyle = capG;
      ctx.beginPath();
      ctx.ellipse(0, -2, 60, 42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#C48D22';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.save();
      ctx.beginPath();
      ctx.ellipse(0, -2, 58, 40, 0, 0, Math.PI * 2);
      ctx.clip();
      const lines = Math.round(prog * 8);
      ctx.strokeStyle = '#B87616';
      ctx.lineWidth = 2.4;
      for (let i = 0; i < lines; i++) {
        const k = (i % 4) - 1.5;
        ctx.beginPath();
        if (i < 4) {
          ctx.moveTo(k * 24 - 44, -46);
          ctx.lineTo(k * 24 + 44, 44);
        } else {
          ctx.moveTo(k * 24 + 44, -46);
          ctx.lineTo(k * 24 - 44, 44);
        }
        ctx.stroke();
      }
      ctx.restore();

      if (prog < 0.85) {
        ctx.fillStyle = '#B05B20';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('✕ 斜向来回划出菠萝酥皮菱格纹 ✕', 0, 74);
      }
    } else {
      ctx.fillStyle = '#B05B20';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('先点下方盖上冰凉菠萝酥皮 ↓', 0, 74);
    }
  } else if (step.mode === 'bagel-ring') {
    const needsCoreFirst = !!(step.needsCore && !state.coreAdded);
    if (needsCoreFirst) {
      // 全麦奶酪贝果：先平铺长方形面片，等待把右下角奶油奶酪拖上来
      ctx.fillStyle = 'rgba(105, 64, 28, 0.16)';
      roundRectPath(ctx, -84, -40, 168, 86, 18);
      ctx.fill();
      const sg = ctx.createLinearGradient(0, -44, 0, 42);
      sg.addColorStop(0, '#F5E5CB');
      sg.addColorStop(1, '#DFC49C');
      ctx.fillStyle = sg;
      ctx.strokeStyle = '#C7A579';
      ctx.lineWidth = 1.8;
      roundRectPath(ctx, -86, -44, 172, 84, 18);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = 'rgba(198, 108, 42, 0.55)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      roundRectPath(ctx, -64, -14, 128, 28, 12);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#B05B20';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('① 先把右下角内馅拖到面片上 ↖', 0, 74);
    } else {
      // 贝果经典包环过程：清晰展示“扁扇头 + 细尾”沿顺时针虚线轨迹绕圈包紧
      ctx.fillStyle = 'rgba(105, 64, 28, 0.16)';
      ctx.beginPath();
      ctx.ellipse(2, 52, 76, 18, 0, 0, Math.PI * 2);
      ctx.fill();

      const ringR = 50;
      const startA = -Math.PI / 2;
      const span = lerp(Math.PI * 0.82, Math.PI * 2.02, prog);
      const endA = startA + span;

      // 剩余路径虚线导轨 + 动态旋转引导光点与箭头
      if (prog < 0.92) {
        ctx.strokeStyle = 'rgba(198, 108, 42, 0.48)';
        ctx.lineWidth = 2.6;
        ctx.setLineDash([7, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, ringR, endA, startA + Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // 顶部“扁扇头收口”闪烁目标圈
        const pulse = 1 + 0.14 * Math.sin(t * 5);
        ctx.strokeStyle = 'rgba(198, 108, 42, 0.72)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, -ringR, 18 * pulse, 0, Math.PI * 2);
        ctx.stroke();

        // 沿剩余虚线弧线前进的引导手势光点
        const rem = Math.max(0.15, startA + Math.PI * 2 - endA);
        const guideA = endA + ((t * 0.75) % 1) * rem;
        const gx = Math.cos(guideA) * ringR;
        const gy = Math.sin(guideA) * ringR;
        ctx.fillStyle = 'rgba(224, 122, 42, 0.92)';
        ctx.beginPath();
        ctx.arc(gx, gy, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(gx, gy, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // 顶部按扁的“扇形接头”
      if (prog < 0.95) {
        ctx.fillStyle = '#F5E7CE';
        ctx.strokeStyle = '#D4B68C';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(-4, -ringR, 20, 14, -0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // 贝果条面身（立体阴影 + 奶白面身 + 高光）
      ctx.strokeStyle = '#DEC398';
      ctx.lineWidth = 32;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 1.5, ringR, startA, endA);
      ctx.stroke();

      ctx.strokeStyle = '#FBF2E0';
      ctx.lineWidth = 25;
      ctx.beginPath();
      ctx.arc(0, -1, ringR, startA, endA);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.62)';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(0, -4, ringR, startA + 0.15, Math.max(startA + 0.2, endA - 0.15));
      ctx.stroke();

      // 如包含奶酪夹心，显示一点柔和奶酪标志
      if (step.needsCore && state.coreAdded && prog < 0.9) {
        ctx.fillStyle = 'rgba(255, 248, 224, 0.85)';
        ctx.beginPath();
        ctx.arc(Math.cos(startA + span * 0.45) * ringR, Math.sin(startA + span * 0.45) * ringR, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = prog >= 0.85 ? '#4A8242' : '#B05B20';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        prog >= 0.85 ? '✨ 贝果环首尾已捏紧，圆润饱满！' : '↻ 顺着光点沿虚线画圈，把尾部包进头部 ↻',
        0,
        92
      );
    }
  } else if (step.mode === 'shokupan-roll') {
    ctx.fillStyle = '#4A3C31';
    ctx.strokeStyle = '#C8A165';
    ctx.lineWidth = 2.4;
    roundRectPath(ctx, -98, -42, 196, 84, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#382D24';
    roundRectPath(ctx, -92, -36, 184, 72, 7);
    ctx.fill();

    [-58, 0, 58].forEach((mx, idx) => {
      const pLocal = Math.max(0, Math.min(1, prog * 1.15 - idx * 0.08));
      const ry = lerp(38, 0, pLocal);
      const rad = lerp(14, 27, pLocal);
      const dg = ctx.createRadialGradient(mx - 6, ry - 8, 3, mx, ry, rad * 1.1);
      dg.addColorStop(0, '#FFFDF8');
      dg.addColorStop(0.65, '#F6EAD2');
      dg.addColorStop(1, '#D7BE96');
      ctx.fillStyle = dg;
      ctx.strokeStyle = 'rgba(182, 148, 106, 0.7)';
      ctx.lineWidth = 1.4;
      roundRectPath(ctx, mx - 25, ry - rad, 50, rad * 2, 16);
      ctx.fill();
      ctx.stroke();

      const sp = ((rollAngle + idx) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
      if (sp < Math.PI) {
        const sy = ry - rad * 0.7 + (sp / Math.PI) * rad * 1.4;
        ctx.strokeStyle = 'rgba(176, 140, 96, 0.45)';
        ctx.beginPath();
        ctx.moveTo(mx - 20, sy);
        ctx.lineTo(mx + 20, sy);
        ctx.stroke();
      }
    });

    if (prog < 0.85) {
      ctx.fillStyle = '#B05B20';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('↑ 向上滑动卷紧三峰面卷入吐司盒 ↑', 0, 74);
    }
  } else if (step.mode === 'baguette-roll') {
    const halfLen = lerp(52, 114, prog);
    const halfH = lerp(32, 19, prog);

    ctx.fillStyle = 'rgba(105, 64, 28, 0.18)';
    roundRectPath(ctx, -halfLen + 3, -halfH + 6, halfLen * 2, halfH * 2, halfH);
    ctx.fill();

    const bg = ctx.createLinearGradient(0, -halfH, 0, halfH);
    bg.addColorStop(0, '#FFFDF7');
    bg.addColorStop(0.45, '#F6EAD3');
    bg.addColorStop(1, '#D5BC94');
    ctx.fillStyle = bg;
    ctx.strokeStyle = 'rgba(182, 150, 108, 0.65)';
    ctx.lineWidth = 1.5;
    roundRectPath(ctx, -halfLen, -halfH, halfLen * 2, halfH * 2, halfH);
    ctx.fill();
    ctx.stroke();

    if (prog < 0.85) {
      ctx.fillStyle = '#B05B20';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('← 左右来回轻搓拉长法棍坯 →', 0, 68);
    }
  } else if (step.mode === 'batter-pour') {
    ctx.fillStyle = 'rgba(95, 56, 26, 0.22)';
    ctx.beginPath();
    ctx.arc(3, 6, 70, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#3E3632';
    ctx.beginPath();
    ctx.arc(0, 0, 68, 0, Math.PI * 2);
    ctx.fill();

    if (state.coreAdded) {
      ctx.fillStyle = '#FAF2E1';
      ctx.strokeStyle = '#DFCEB2';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let i = 0; i <= 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        const rr = 64 + Math.sin(a * 12) * 5;
        const px = Math.cos(a) * rr;
        const py = Math.sin(a) * rr;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      if (prog > 0.04) {
        const r = lerp(22, 56, prog);
        const cg = ctx.createRadialGradient(-10, -10, 4, 0, 0, r);
        cg.addColorStop(0, '#FFFDF7');
        cg.addColorStop(0.7, '#F9EED2');
        cg.addColorStop(1, '#E6D4AA');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (prog < 0.85) {
        ctx.fillStyle = '#B05B20';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('↓ 滑动过筛倒入巴斯克芝士糊并震泡 ↓', 0, 86);
      }
    } else {
      ctx.fillStyle = '#B05B20';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('先点下方铺上揉皱烘焙油纸 ↓', 0, 86);
    }
  } else if (step.mode === 'tiramisu-dip') {
    ctx.fillStyle = 'rgba(95, 56, 26, 0.16)';
    roundRectPath(ctx, -90, -56, 184, 120, 14);
    ctx.fill();

    ctx.fillStyle = '#FFFDF9';
    ctx.strokeStyle = '#C9BBA8';
    ctx.lineWidth = 3;
    roundRectPath(ctx, -92, -60, 184, 120, 14);
    ctx.fill();
    ctx.stroke();

    const soggy = (state.progress || 0) > 102;
    const count = Math.min(6, Math.floor(prog * 7));
    for (let i = 0; i < count; i++) {
      const bx = -72 + i * 28;
      ctx.fillStyle = soggy ? '#4A2814' : '#B98249';
      roundRectPath(ctx, bx - 10, -44, 20, 88, 9);
      ctx.fill();
    }

    if (prog > 0.45) {
      const mAlpha = Math.min(0.92, (prog - 0.45) * 1.9);
      ctx.fillStyle = soggy ? `rgba(196, 166, 134, ${mAlpha})` : `rgba(255, 250, 238, ${mAlpha})`;
      roundRectPath(ctx, -84, -52, 168, 104, 10);
      ctx.fill();
    }
    if (prog < 0.85) {
      ctx.fillStyle = '#8F4D22';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('👆 轻滑秒蘸浓缩咖啡并铺平（别泡过头！）', 0, 82);
    }
  } else if (step.mode === 'pretzel-twist') {
    ctx.strokeStyle = '#DFC69E';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 22;
    ctx.beginPath();
    ctx.arc(0, 12, 48, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    ctx.strokeStyle = '#FBF2E0';
    ctx.lineWidth = 17;
    ctx.stroke();

    if (prog > 0.15) {
      ctx.strokeStyle = '#DFC69E';
      ctx.lineWidth = 13;
      ctx.beginPath();
      ctx.moveTo(-42, 34);
      ctx.bezierCurveTo(-70, -18, -22, -62, lerp(-20, 28, prog), lerp(-22, 10, prog));
      ctx.moveTo(42, 34);
      ctx.bezierCurveTo(70, -18, 22, -62, lerp(20, -28, prog), lerp(-22, 10, prog));
      ctx.stroke();
      ctx.strokeStyle = '#FBF2E0';
      ctx.lineWidth = 9;
      ctx.stroke();
    }
    if (prog < 0.85) {
      ctx.fillStyle = '#B05B20';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('∞ 交叉拧两圈贴合打成巴伐利亚碱水结 ∞', 0, 84);
    }
  } else if (step.mode === 'pizza-stretch') {
    const outerR = lerp(46, 78, prog);
    ctx.fillStyle = 'rgba(105, 64, 28, 0.16)';
    ctx.beginPath();
    ctx.arc(3, 5, outerR, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#F9EED7';
    ctx.strokeStyle = '#D5BC94';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, outerR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#EFE1C4';
    ctx.beginPath();
    ctx.arc(0, 0, outerR * 0.76, 0, Math.PI * 2);
    ctx.fill();

    if (prog < 0.85) {
      ctx.fillStyle = '#B05B20';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('↻ 绕圈手拍推开薄底，留出蓬松外圈气鼓边 ↻', 0, 92);
    }
  } else {
    // 乡村欧包掌心滚圆：带真实随手转动的褶皱与表皮张力拉紧效果
    const r = lerp(66, 58, prog);
    ctx.fillStyle = 'rgba(105, 64, 28, 0.2)';
    ctx.beginPath();
    ctx.ellipse(3, r * 0.72, r * 0.94, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.rotate(rollAngle * 0.35);
    const bg = ctx.createRadialGradient(-r * 0.28, -r * 0.3, 6, 0, 4, r * 1.1);
    bg.addColorStop(0, '#FFFDF7');
    bg.addColorStop(0.6, '#F2E3C9');
    bg.addColorStop(1, '#CEB38B');
    ctx.fillStyle = bg;
    ctx.beginPath();
    for (let i = 0; i <= 44; i++) {
      const a = (i / 44) * Math.PI * 2;
      const wobble = (1 - prog) * 9 * Math.sin(a * 5);
      const px = Math.cos(a) * (r + wobble);
      const py = Math.sin(a) * (r * 0.88 + wobble);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(176, 144, 104, 0.6)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // 随滚圆转动并逐渐被收紧抚平的生面团褶皱
    if (prog < 0.88) {
      ctx.strokeStyle = `rgba(176, 142, 98, ${(1 - prog) * 0.55})`;
      ctx.lineWidth = 1.5;
      for (let k = 0; k < 3; k++) {
        const ka = k * 2.1;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.62, ka, ka + 0.85);
        ctx.stroke();
      }
    }
    ctx.restore();

    // 紧绷表皮高光
    ctx.fillStyle = `rgba(255, 255, 255, ${0.18 + prog * 0.44})`;
    ctx.beginPath();
    ctx.ellipse(-18, -18, 20, 9, -0.35, 0, Math.PI * 2);
    ctx.fill();

    if (prog < 0.85) {
      ctx.strokeStyle = 'rgba(198, 108, 42, 0.55)';
      ctx.lineWidth = 2.2;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.arc(0, 0, 78, t % (Math.PI * 2), (t % (Math.PI * 2)) + Math.PI * 1.4);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#B05B20';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('↻ 绕着面团画圈收圆拉紧表皮 ↻', 0, 96);
    }
  }
  ctx.restore();
}

function drawToppingStage(ctx, w, h, cx, cy, bread, step, state, t) {
  drawBakeryTable(ctx, w, h, true);

  if (step.mode === 'water-salt') {
    // 生海盐卷面团（不提前画盐粒和烤脆底，所有海盐均由用户亲手点撒！）
    drawBreadIcon(ctx, cx, cy + 4, 1.32, 'shio-pan', { brownness: 0.08, showToppings: false });

    // 细腻晶莹水雾珠
    if (state.sprayed) {
      [
        [-40, -12, 3], [-14, -26, 2.5], [18, -20, 3.2], [40, -4, 2.6], [-6, 12, 2.8], [26, 8, 2.4]
      ].forEach(([dx, dy, dr]) => {
        ctx.fillStyle = 'rgba(215, 240, 255, 0.72)';
        ctx.beginPath();
        ctx.arc(cx + dx, cy + dy, dr, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx + dx - 0.8, cy + dy - 0.8, dr * 0.35, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // 用户真实点撒的片状马尔顿海盐结晶
    (state.saltPoints || []).forEach((pt) => {
      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.rotate(pt.rot || 0.3);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
      ctx.strokeStyle = 'rgba(182, 204, 218, 0.8)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, -4.5);
      ctx.lineTo(4.2, 0);
      ctx.lineTo(0, 3.6);
      ctx.lineTo(-4.2, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });
  } else if (step.mode === 'bagel-boil') {
    // 贝果专属清晰两步走：① 先把右下角生贝果拖入 90°C 糖水铜锅烫煮 → ② 捞出放在烤网上，点击表面撒白芝麻
    const boiled = !!state.boiled;
    const saltCount = (state.saltPoints || []).length;

    if (!boiled) {
      // 阶段 ①：90°C 微沸糖水铜锅居中，等待生贝果下锅烫煮！
      // 铜锅双耳把手
      ctx.strokeStyle = '#8C5B34';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(cx - 92, cy - 4, 16, Math.PI * 0.6, Math.PI * 1.4);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + 92, cy - 4, 16, -Math.PI * 0.4, Math.PI * 0.4);
      ctx.stroke();

      // 铜锅外沿与锅体落影
      ctx.fillStyle = 'rgba(84, 48, 18, 0.22)';
      ctx.beginPath();
      ctx.arc(cx + 5, cy + 8, 92, 0, Math.PI * 2);
      ctx.fill();

      const rimG = ctx.createLinearGradient(cx - 90, cy - 90, cx + 90, cy + 90);
      rimG.addColorStop(0, '#B97A46');
      rimG.addColorStop(0.5, '#7D4E2B');
      rimG.addColorStop(1, '#58341B');
      ctx.fillStyle = rimG;
      ctx.beginPath();
      ctx.arc(cx, cy - 4, 92, 0, Math.PI * 2);
      ctx.fill();

      // 90°C 温热微沸糖水（琥珀蜜色）
      const waterG = ctx.createRadialGradient(cx - 18, cy - 22, 10, cx, cy - 4, 82);
      waterG.addColorStop(0, '#FFF1CA');
      waterG.addColorStop(0.65, '#E9C77E');
      waterG.addColorStop(1, '#C59A4E');
      ctx.fillStyle = waterG;
      ctx.beginPath();
      ctx.arc(cx, cy - 4, 82, 0, Math.PI * 2);
      ctx.fill();

      // 锅边细密微沸小气泡
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2 + t * 0.45;
        const r = 54 + (i % 3) * 8;
        const br = 2 + Math.abs(Math.sin(t * 3.4 + i)) * 2.8;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * r, cy - 4 + Math.sin(a) * r, br, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 锅内柔和蒸气
      drawSteam(ctx, cx, cy - 58, 0.9, t);

      // 锅中央脉动虚线目标圈（明确告诉用户：把贝果拖进锅里烫煮！）
      const pulse = 1 + 0.05 * Math.sin(t * 4);
      ctx.strokeStyle = 'rgba(130, 68, 18, 0.65)';
      ctx.lineWidth = 2.4;
      ctx.setLineDash([7, 6]);
      ctx.beginPath();
      ctx.arc(cx, cy - 4, 48 * pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#754114';
      ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('90°C 糖水锅', cx, cy - 10);
      ctx.font = '11px sans-serif';
      ctx.fillText('拖入右下角生贝果下锅', cx, cy + 10);

      // 底部两步清晰提示胶囊
      ctx.fillStyle = '#B05B20';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText('① 先拖右下角「下锅烫煮」进锅 → ② 再点贝果撒芝麻', cx, cy + 114);
    } else {
      // 阶段 ②：已烫煮完成！贝果泛着糖水光泽放在沥水烘焙纸上，提示轻点表面撒白芝麻
      ctx.fillStyle = 'rgba(255, 250, 240, 0.92)';
      ctx.strokeStyle = '#DFC9AA';
      ctx.lineWidth = 1.6;
      roundRectPath(ctx, cx - 104, cy - 72, 208, 144, 16);
      ctx.fill();
      ctx.stroke();

      // 烫亮饱满的贝果（带着微温热气）
      drawBreadIcon(ctx, cx, cy - 2, 1.32, 'bagel', {
        brownness: 0.42,
        showToppings: false,
        steam: true,
        t
      });

      // 如果还没撒够芝麻，在贝果表面显示柔和点按引导涟漪
      if (saltCount < 4) {
        const rip = (t * 1.4) % 1;
        ctx.strokeStyle = `rgba(224, 134, 46, ${(1 - rip) * 0.72})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx - 26, cy - 14, 8 + rip * 16, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx + 28, cy + 6, 8 + ((rip + 0.5) % 1) * 16, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 用户真实点击撒上的香白芝麻
      (state.saltPoints || []).forEach((pt) => {
        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.rot || 0.3);
        ctx.fillStyle = '#FFF9E8';
        ctx.strokeStyle = '#C9A874';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(0, 0, 4.2, 2.0, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });

      ctx.fillStyle = saltCount >= 4 ? '#4A8242' : '#B05B20';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        saltCount >= 4 ? `✨ 烫煮发亮 · 已撒 ${saltCount} 撮白芝麻，可以入炉啦！` : '② 烫煮完成！直接轻点贝果表面撒上白芝麻 👆',
        cx,
        cy + 104
      );
    }
  } else if (step.mode === 'baguette-score') {
    ctx.save();
    ctx.translate(cx, cy + 4);
    ctx.fillStyle = 'rgba(105, 64, 28, 0.18)';
    roundRectPath(ctx, -112, -18, 224, 42, 20);
    ctx.fill();

    const bg = ctx.createLinearGradient(0, -22, 0, 22);
    bg.addColorStop(0, state.dusted ? '#FFF4BE' : '#FFFDF7');
    bg.addColorStop(0.55, state.dusted ? '#F6DE84' : '#F4E6CD');
    bg.addColorStop(1, '#CEB184');
    ctx.fillStyle = bg;
    roundRectPath(ctx, -114, -22, 228, 44, 22);
    ctx.fill();
    ctx.strokeStyle = 'rgba(176, 144, 102, 0.7)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    if (state.dusted) {
      for (let i = 0; i < 28; i++) {
        const px = -92 + seededRand(i * 4.1) * 184;
        const py = -12 + seededRand(i * 7.3) * 24;
        ctx.fillStyle = i % 2 === 0 ? '#508040' : '#FAF0C0';
        ctx.beginPath();
        ctx.arc(px, py, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const sp = Math.min(1, (state.scoreProgress || 0) / 100);
    const slashes = [-72, -24, 24, 72];
    slashes.forEach((sx, idx) => {
      const done = sp >= (idx + 1) / 4.2;
      ctx.save();
      ctx.translate(sx, 0);
      ctx.rotate(-0.42);
      if (done) {
        ctx.fillStyle = '#FFF9EC';
        ctx.strokeStyle = '#BA8950';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, 0, 17, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.strokeStyle = 'rgba(196, 108, 42, 0.65)';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(-16, 0);
        ctx.lineTo(16, 0);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();
    });
    ctx.restore();
  } else if (step.mode === 'lye-bath') {
    // 德国碱水结清晰两步走：① 拖右下角生碱水结浸入 4% 冰碱水盆 → ② 捞出放在烘焙纸上轻点撒粗粒岩盐
    const dipped = !!state.boiled;
    const saltCount = (state.saltPoints || []).length;

    if (!dipped) {
      ctx.fillStyle = 'rgba(72, 92, 112, 0.16)';
      ctx.beginPath();
      ctx.arc(cx + 4, cy + 8, 90, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#B8CAD6';
      ctx.beginPath();
      ctx.arc(cx, cy - 4, 90, 0, Math.PI * 2);
      ctx.fill();
      const lyeG = ctx.createRadialGradient(cx - 16, cy - 20, 10, cx, cy - 4, 80);
      lyeG.addColorStop(0, '#F3FAFD');
      lyeG.addColorStop(1, '#CFE2EE');
      ctx.fillStyle = lyeG;
      ctx.beginPath();
      ctx.arc(cx, cy - 4, 80, 0, Math.PI * 2);
      ctx.fill();

      const pulse = 1 + 0.05 * Math.sin(t * 4);
      ctx.strokeStyle = 'rgba(56, 108, 152, 0.62)';
      ctx.lineWidth = 2.4;
      ctx.setLineDash([7, 6]);
      ctx.beginPath();
      ctx.arc(cx, cy - 4, 48 * pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#335E82';
      ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('4% 冰烘焙碱水盆', cx, cy - 10);
      ctx.font = '11px sans-serif';
      ctx.fillText('拖入右下角生碱水结浸 20s', cx, cy + 10);

      ctx.fillStyle = '#3B6A91';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText('① 先拖右下角「浸 4% 碱水」入盆 → ② 再点表面撒粗岩盐', cx, cy + 114);
    } else {
      ctx.fillStyle = 'rgba(255, 250, 240, 0.92)';
      ctx.strokeStyle = '#DFC9AA';
      ctx.lineWidth = 1.6;
      roundRectPath(ctx, cx - 106, cy - 72, 212, 144, 16);
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy + 4);
      ctx.strokeStyle = '#D9A75A';
      ctx.lineWidth = 18;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 8, 44, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
      ctx.lineWidth = 11;
      ctx.beginPath();
      ctx.moveTo(-38, 28);
      ctx.bezierCurveTo(-64, -18, -18, -56, 26, 8);
      ctx.moveTo(38, 28);
      ctx.bezierCurveTo(64, -18, 18, -56, -26, 8);
      ctx.stroke();
      ctx.restore();

      (state.saltPoints || []).forEach((pt) => {
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#BAC8D2';
        ctx.lineWidth = 1;
        roundRectPath(ctx, pt.x - 3.8, pt.y - 3.8, 7.6, 7.6, 1.5);
        ctx.fill();
        ctx.stroke();
      });

      ctx.fillStyle = saltCount >= 4 ? '#4A8242' : '#B05B20';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        saltCount >= 4 ? `✨ 碱水浴完成 · 已撒 ${saltCount} 粒粗岩盐！` : '② 浸碱完成！轻点碱水结表面撒粗粒岩盐 👆',
        cx,
        cy + 104
      );
    }
  } else if (step.mode === 'coffee-pipe' || step.mode === 'pizza-top' || step.mode === 'cocoa-dust') {
    const isPizza = step.mode === 'pizza-top';
    const isCocoa = step.mode === 'cocoa-dust';
    ctx.save();
    ctx.translate(cx, cy + 4);
    if (isCocoa) {
      ctx.fillStyle = '#FFF9EC';
      ctx.strokeStyle = '#D5C3AA';
      ctx.lineWidth = 3;
      roundRectPath(ctx, -86, -56, 172, 112, 14);
      ctx.fill();
      ctx.stroke();
    } else if (isPizza) {
      ctx.fillStyle = '#F7EAD2';
      ctx.strokeStyle = '#D5BC94';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 76, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      const dg = ctx.createRadialGradient(-14, -14, 6, 0, 0, 68);
      dg.addColorStop(0, '#FFFDF7');
      dg.addColorStop(1, '#DFC79E');
      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.ellipse(0, 0, 68, 52, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    (state.brushStrokes || []).forEach((pt, idx) => {
      if (isPizza) {
        ctx.fillStyle = 'rgba(204, 52, 34, 0.58)';
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 17, 0, Math.PI * 2);
        ctx.fill();
        if (idx % 3 === 0) {
          ctx.fillStyle = '#FFFDF5';
          ctx.beginPath();
          ctx.arc(pt.x + 5, pt.y - 3, 6.5, 0, Math.PI * 2);
          ctx.fill();
        }
        if (idx % 5 === 0) {
          ctx.fillStyle = '#4B823B';
          ctx.beginPath();
          ctx.ellipse(pt.x - 4, pt.y + 4, 6, 3.2, 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (isCocoa) {
        ctx.fillStyle = 'rgba(84, 42, 22, 0.42)';
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 18, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = 'rgba(138, 86, 46, 0.72)';
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 12, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  } else if (step.mode === 'egg-wash') {
    const prog = Math.min(120, state.progress || 0);
    drawBreadIcon(ctx, cx, cy + 4, 1.36, bread.id === 'pineapple-bun' ? 'pineapple-bun' : 'croissant', {
      brownness: lerp(0.1, 0.44, Math.min(1, prog / 100))
    });

    (state.brushStrokes || []).forEach((pt) => {
      ctx.fillStyle = 'rgba(248, 198, 56, 0.28)';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 14, 0, Math.PI * 2);
      ctx.fill();
    });

    // 真实木柄羊毛刷
    const bx = state.pointer ? state.pointer.x : cx + Math.sin(t * 2.8) * 44;
    const by = state.pointer ? state.pointer.y : cy - 18;
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(-0.45);
    const hg = ctx.createLinearGradient(-5, 0, 5, 0);
    hg.addColorStop(0, '#DFB37F');
    hg.addColorStop(1, '#A66F3B');
    ctx.fillStyle = hg;
    roundRectPath(ctx, -4.5, -42, 9, 31, 4);
    ctx.fill();
    ctx.fillStyle = '#C9CFD4';
    roundRectPath(ctx, -10, -12, 20, 6, 1.5);
    ctx.fill();
    ctx.fillStyle = '#F2E7D3';
    roundRectPath(ctx, -10, -6, 20, 14, 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(246, 192, 46, 0.85)';
    roundRectPath(ctx, -10, 2, 20, 6, 2);
    ctx.fill();
    ctx.restore();
  } else if (step.mode === 'cinnamon-spread') {
    const sg = ctx.createLinearGradient(cx - 96, cy - 64, cx + 96, cy + 64);
    sg.addColorStop(0, '#FFFDF7');
    sg.addColorStop(1, '#E6CFA9');
    ctx.fillStyle = sg;
    ctx.strokeStyle = 'rgba(192, 160, 118, 0.72)';
    ctx.lineWidth = 1.6;
    roundRectPath(ctx, cx - 96, cy - 64, 192, 128, 10);
    ctx.fill();
    ctx.stroke();

    // 真实肉桂黑糖黄油涂抹质感
    (state.brushStrokes || []).forEach((pt, idx) => {
      const g = ctx.createRadialGradient(pt.x, pt.y, 2, pt.x, pt.y, 20);
      g.addColorStop(0, 'rgba(136, 68, 26, 0.56)');
      g.addColorStop(1, 'rgba(164, 92, 40, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 20, 0, Math.PI * 2);
      ctx.fill();

      // 细腻黑糖与肉桂粉颗粒
      ctx.fillStyle = 'rgba(84, 38, 12, 0.72)';
      ctx.fillRect(pt.x + (seededRand(idx * 3.1) - 0.5) * 18, pt.y + (seededRand(idx * 5.2) - 0.5) * 18, 2.2, 2.2);
      ctx.fillStyle = 'rgba(186, 118, 54, 0.68)';
      ctx.fillRect(pt.x + (seededRand(idx * 7.4) - 0.5) * 16, pt.y + (seededRand(idx * 2.3) - 0.5) * 16, 1.8, 1.8);
    });

    if ((state.progress || 0) < 30) {
      ctx.fillStyle = '#9E5528';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('👆 在面片上来回抹匀软化黄油与肉桂黑糖', cx, cy + 84);
    }
  } else {
    // 乡村欧包：细密雪白筛粉 + 真实割包刀划开内芯
    ctx.save();
    ctx.translate(cx, cy + 4);

    ctx.fillStyle = 'rgba(105, 64, 28, 0.2)';
    ctx.beginPath();
    ctx.ellipse(3, 46, 72, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    const bg = ctx.createRadialGradient(-18, -18, 6, 0, 4, 78);
    bg.addColorStop(0, '#FAF0DC');
    bg.addColorStop(0.65, '#E9D6B6');
    bg.addColorStop(1, '#C5A77E');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.ellipse(0, 0, 74, 54, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(170, 138, 98, 0.65)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    if (state.dusted) {
      drawFlourDustPatch(ctx, 0, -3, 66, 46, 99, 0.92);
    }

    ctx.strokeStyle = 'rgba(196, 108, 42, 0.62)';
    ctx.lineWidth = 2.4;
    ctx.setLineDash([7, 6]);
    ctx.beginPath();
    ctx.moveTo(-42, -8);
    ctx.quadraticCurveTo(0, -34, 42, -8);
    ctx.stroke();
    ctx.setLineDash([]);

    const sp = Math.min(1, (state.scoreProgress || 0) / 100);
    if (sp > 0.04) {
      const endX = lerp(-42, 42, sp);
      const ctrlX = lerp(-42, 0, sp);
      const ctrlY = lerp(-8, -34, sp);

      ctx.strokeStyle = '#B88952';
      ctx.lineWidth = 9;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-42, -8);
      ctx.quadraticCurveTo(ctrlX, ctrlY, endX, -8);
      ctx.stroke();

      ctx.strokeStyle = '#FFF9EC';
      ctx.lineWidth = 4.5;
      ctx.stroke();
    }
    ctx.restore();

    if (state.pointer) {
      ctx.save();
      ctx.translate(state.pointer.x, state.pointer.y);
      ctx.rotate(-0.6);
      ctx.fillStyle = '#A86734';
      roundRectPath(ctx, 4, -3.5, 36, 7, 3.5);
      ctx.fill();
      ctx.fillStyle = '#E6EDF2';
      ctx.strokeStyle = '#899BA8';
      ctx.lineWidth = 1.2;
      roundRectPath(ctx, -14, -6.5, 20, 13, 1.5);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }
}

function drawOvenStage(ctx, w, h, cx, cy, bread, step, state, t) {
  ctx.fillStyle = '#EFE2D1';
  ctx.fillRect(0, 0, w, h);

  const ovenW = w - 20;
  const ovenH = h - 20;
  const ox = 10;
  const oy = 10;

  // 复古奶油搪瓷石板烤箱外壳（右侧预留真实旋钮控制面板区）
  const shellGrad = ctx.createLinearGradient(ox, oy, ox, oy + ovenH);
  shellGrad.addColorStop(0, '#FFFBF3');
  shellGrad.addColorStop(1, '#EFE0CC');
  ctx.fillStyle = shellGrad;
  ctx.strokeStyle = '#C9A882';
  ctx.lineWidth = 2.6;
  roundRectPath(ctx, ox, oy, ovenW, ovenH, 22);
  ctx.fill();
  ctx.stroke();

  // 左侧观察舱 + 右侧旋钮金属控制面板
  const panelW = Math.max(96, Math.round(ovenW * 0.31));
  const winX = ox + 14;
  const winW = ovenW - panelW - 34;
  const winCX = winX + winW / 2;
  const panelX = winX + winW + 10;

  // 右侧拉丝香槟金旋钮背板（物理旋钮直接镶嵌在此区域上）
  const bezelGrad = ctx.createLinearGradient(panelX, oy + 12, panelX + panelW, oy + ovenH - 12);
  bezelGrad.addColorStop(0, '#F5EBDC');
  bezelGrad.addColorStop(1, '#E6D4BC');
  ctx.fillStyle = bezelGrad;
  ctx.strokeStyle = '#D5BC9A';
  ctx.lineWidth = 1.6;
  roundRectPath(ctx, panelX, oy + 12, panelW, ovenH - 24, 16);
  ctx.fill();
  ctx.stroke();

  // 顶部拉丝黄铜数显条（位于左观察窗上方）
  ctx.fillStyle = '#E5D3BC';
  roundRectPath(ctx, winX, oy + 12, winW, 28, 9);
  ctx.fill();

  const temp = state.temp !== undefined ? state.temp : step.defaultTemp;
  const time = state.time !== undefined ? state.time : step.defaultTime;
  const baking = !!state.isBaking;
  const bakeProgress = state.bakeProgress || 0;

  ctx.fillStyle = baking ? '#E6513C' : '#6FA364';
  ctx.beginPath();
  ctx.arc(winX + 14, oy + 26, 4.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#573620';
  ctx.font = 'bold 11.5px sans-serif';
  ctx.textAlign = 'center';
  const unit = step.isChillSet ? '时' : '分';
  const modePrefix = step.isChillSet ? '❄️ 冷藏' : step.isFry ? '🍳 油炸' : '🔥 烘烤';
  const extraTag = state.steamOn ? (step.needsWaterBath ? ' · ♨️水浴' : ' · 💨蒸汽') : '';
  ctx.fillText(
    baking
      ? `${modePrefix} ${temp}°C · ${Math.round(bakeProgress * time)}/${time}${unit}`
      : `${temp}°C · ${time}${unit}${extraTag}`,
    winCX + 6,
    oy + 30
  );

  // 复古不锈钢炉门横把手
  const handleGrad = ctx.createLinearGradient(0, oy + 46, 0, oy + 54);
  handleGrad.addColorStop(0, '#FBF7F0');
  handleGrad.addColorStop(0.5, '#D7C3AA');
  handleGrad.addColorStop(1, '#A98B68');
  ctx.fillStyle = handleGrad;
  roundRectPath(ctx, winX + 14, oy + 46, winW - 28, 7, 3.5);
  ctx.fill();

  // 烤箱耐高温玻璃视窗
  const winY = oy + 60;
  const winH = ovenH - 76;
  const heatGlow = baking ? 0.5 + 0.14 * Math.sin(t * 4.5) : (step.isChillSet ? 0.08 : 0.14);
  const winGrad = ctx.createLinearGradient(0, winY, 0, winY + winH);
  if (step.isChillSet) {
    winGrad.addColorStop(0, 'rgba(150, 210, 245, 0.34)');
    winGrad.addColorStop(0.55, '#2A4357');
    winGrad.addColorStop(1, 'rgba(130, 196, 238, 0.25)');
  } else {
    winGrad.addColorStop(0, `rgba(255, 134, 58, ${heatGlow})`);
    winGrad.addColorStop(0.5, '#3E271A');
    winGrad.addColorStop(1, `rgba(255, 118, 42, ${heatGlow * 0.85})`);
  }

  ctx.fillStyle = winGrad;
  ctx.strokeStyle = '#62402C';
  ctx.lineWidth = 3.5;
  roundRectPath(ctx, winX, winY, winW, winH, 14);
  ctx.fill();
  ctx.stroke();

  if (baking && !step.isChillSet) {
    ctx.strokeStyle = 'rgba(255, 118, 52, 0.92)';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(winX + 16, winY + 13);
    ctx.lineTo(winX + winW - 16, winY + 13);
    ctx.stroke();
  }

  // 烘焙石板/金属烤盘
  ctx.fillStyle = '#4A3930';
  roundRectPath(ctx, winX + 14, winY + winH - 26, winW - 28, 9, 3.5);
  ctx.fill();

  const idealMidTemp = (step.idealTempMin + step.idealTempMax) / 2;
  const idealMidTime = (step.idealTimeMin + step.idealTimeMax) / 2;
  const targetBrown = (temp / Math.max(1, idealMidTemp)) * (time / Math.max(1, idealMidTime));
  const currentBrown = lerp(0.08, Math.min(1.52, targetBrown), bakeProgress);
  const riseScale = lerp(0.84, 1.12, Math.min(1, bakeProgress * 1.25));

  drawBreadIcon(ctx, winCX, winY + winH - 56, riseScale, bread.id, {
    brownness: currentBrown,
    steam: baking && state.steamOn,
    frosting: false,
    t
  });

  if (baking && state.steamOn) {
    ctx.fillStyle = step.needsWaterBath
      ? 'rgba(165, 218, 248, 0.35)'
      : `rgba(255, 255, 255, ${0.18 + 0.07 * Math.sin(t * 3.8)})`;
    roundRectPath(
      ctx,
      winX + 4,
      step.needsWaterBath ? winY + winH - 38 : winY + 4,
      winW - 8,
      step.needsWaterBath ? 32 : winH - 8,
      10
    );
    ctx.fill();
  }

  // 玻璃反光条
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(winX + 18, winY + 24);
  ctx.lineTo(winX + 48, winY + 54);
  ctx.stroke();
}

module.exports = {
  roundRectPath,
  drawCuteFace,
  drawBreadIcon,
  drawFailedBread,
  drawBadge,
  drawBakeStage
};

  }
  };
  const __cache = {};
  function __resolve(from, req) {
    const base = from.split('/').slice(0, -1);
    const parts = req.split('/');
    for (const p of parts) {
      if (!p || p === '.') continue;
      if (p === '..') base.pop();
      else base.push(p);
    }
    let key = base.join('/');
    if (!key.endsWith('.js')) key += '.js';
    return key;
  }
  function __require(id) {
    if (__cache[id]) return __cache[id].exports;
    if (!__defs[id]) throw new Error('Module not found: ' + id);
    const mod = { exports: {} };
    __cache[id] = mod;
    __defs[id]((req) => __require(__resolve(id, req)), mod, mod.exports);
    return mod.exports;
  }
  global.BakeryCore = {
    breads: __require('data/breads.js'),
    failures: __require('data/failures.js'),
    creative: __require('utils/creative.js'),
    evaluator: __require('utils/evaluator.js'),
    renderer: __require('utils/renderer.js')
  };
})(window);
