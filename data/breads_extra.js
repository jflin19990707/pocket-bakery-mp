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
