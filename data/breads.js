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
