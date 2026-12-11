/**
 * 麦香小馆 · 4款经典手作面包完整数据
 * 包含真实烘焙步骤配置、互动参数、判定标准、专属勋章及完整厨房制作指南
 */

const BREADS = [
  {
    id: 'shio-pan',
    name: '日式海盐面包卷',
    enName: 'Shio Pan',
    tagline: '黄油脆底 · 蓬松盐香',
    difficulty: 2,
    difficultyText: '新手友好',
    estTime: '约 3 分钟体验 · 厨房实操 3 小时',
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
    intro: '外层咔哧酥脆、底部被渗出的有盐黄油煎得金黄焦香，撕开却是云朵般的空心柔嫩组织，点缀几粒马尔顿海盐，一口沦陷。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '称量投料 · 拌匀成团',
        shortTitle: '和面',
        instruction: '依次点击下方食材倒入面盆，再用手指在盆内画圈搅拌至无干粉。',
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
        instruction: '用手指在案板上反复来回搓揉面团，揉到“光滑手套膜”区间后点击完成。',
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
        instruction: '将发酵箱调至约 28°C，长按加速发酵，随时点面团做“戳洞测试”！',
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
        instruction: '用手指握住擀面杖上下反复来回擀压，把水滴面团擀成长长的倒三角面片！',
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
        instruction: '先点击放入冰凉有盐黄油条，再用手指从上往下顺着卷起并轻捏收口！',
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
        instruction: '先点喷雾给表皮轻喷水雾，再轻点面团撒上 4–8 粒晶莹粗海盐！',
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
        instruction: '调节上下火温度与烘烤时间，按下“开始烘烤”，静待金黄脆底出炉！',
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
        {
          title: '1. 混合水合与揉出手套膜',
          detail: '除黄油外全部材料拌匀成团，揉至粗膜后加入 20g 软化无盐黄油，继续揉至能拉出透光、破口光滑的手套膜（面温不超过 26°C）。'
        },
        {
          title: '2. 一次发酵与分割松弛',
          detail: '28°C、湿度 75% 发酵约 60 分钟至 2 倍大（手指沾粉戳洞缓慢微缩）。均分 6 份揉圆，搓成水滴状，盖保鲜膜松弛 20 分钟。'
        },
        {
          title: '3. 擀成长三角并包入冰黄油',
          detail: '将水滴面团擀成长约 28cm 的倒三角形，宽头放上 1 条 8g 冰冻有盐黄油，轻柔顺势卷起成海盐卷，收口朝下压紧。'
        },
        {
          title: '4. 二次发酵与表面装饰',
          detail: '32°C 发酵约 40 分钟至 1.8 倍大（不要发过头，否则底部漏油严重）。入炉前表面喷一层细水雾，撒上 5–6 粒片状海盐。'
        },
        {
          title: '5. 高温烘烤煎出黄金脆底',
          detail: '烤箱提前预热至 200°C，放入中层烤 14–16 分钟，看到黄油在底部滋滋冒泡、表皮呈温暖金棕色即可出炉，趁微温享用最香！'
        }
      ],
      tips: [
        '包裹用的有盐黄油一定要提前冷冻变硬，这样卷的时候不容易化，二发也不易提前漏出。',
        '烤盘上建议垫耐高温油纸而非硅胶垫，导热更快，底部“油煎脆壳”效果更好！',
        '当天吃不完可密封冷冻保存，吃前喷一点水，180°C 复烤 4 分钟立刻恢复刚出炉的酥脆。'
      ]
    }
  },

  {
    id: 'croissant',
    name: '法式牛角可颂',
    enName: 'French Croissant',
    tagline: '27层酥皮 · 蜂窝奶香',
    difficulty: 3,
    difficultyText: '匠心进阶',
    estTime: '约 4 分钟体验 · 厨房实操 12 小时',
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
    intro: '面团与冰凉发酵黄油经历层层折叠开酥，在 200°C 炉火中绽放出金黄酥脆的 27 层千层酥壳与轻盈蜂窝内芯。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '低温和面 · 拌匀主面团',
        shortTitle: '和面',
        instruction: '依次加入食材，手指画圈轻拌成团，为开酥打好低温基础。',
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
        instruction: '来回搓揉至面团光滑有弹性即可收手，切记不要过度揉面！',
        proTip: '可颂后续要反复擀压开酥，现在只需揉到 62%–86% 粗膜，太紧实反而容易回缩断层。',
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
        instruction: '先点击放上冰凉片状发酵黄油，再轻柔匀速上下擀开并完成三折开酥！',
        proTip: '关键！滑动速度要轻柔均匀，太急太猛会把娇气的黄油层压破造成混酥漏油哦！',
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
        instruction: '从等腰三角形底边向上顺滑卷起，卷出层层叠叠的优雅牛角造型！',
        proTip: '底边拉一个小切口再轻卷，牛角会更饱满有层次，最后尾尖压在正下方。',
        needsCore: false
      },
      {
        id: 'ferment',
        type: 'ferment',
        mode: 'croissant-proof',
        title: '低温慢醒发 · 严防融油',
        shortTitle: '醒发',
        instruction: '严格将温度设在 24°C–27°C！长按醒发，看面团膨胀并出现清晰酥层。',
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
        instruction: '用手指当羊毛刷，在牛角表面来回轻扫，薄薄刷匀一层金黄蛋奶液。',
        proTip: '刷匀即可（72%–96%），刷太厚会让蛋液流进侧面酥层，粘住层次影响起酥！',
        idealMin: 72,
        idealMax: 96,
        overLimit: 108
      },
      {
        id: 'bake',
        type: 'bake',
        title: '高温起酥 · 绽放蜂窝',
        shortTitle: '烘焙',
        instruction: '设定 200°C 上下火烘烤约 18 分钟，欣赏牛角瞬间膨胀起酥！',
        proTip: '入炉高温能让黄油水分瞬间汽化顶开 27 层酥皮，推荐 195°C–205°C 烤 17–20 分钟。',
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
        { name: '片状发酵黄油（裹入开酥）', grams: 125, note: '乳脂含量 ≥ 82%，冷藏至可弯曲不断' },
        { name: '全蛋液 + 牛奶（表面刷液）', grams: 25, note: '1 蛋黄 + 少许全蛋 + 1 勺牛奶' }
      ],
      instructions: [
        {
          title: '1. 低温搅拌与隔夜冷藏',
          detail: '将主面团材料揉成光滑粗膜（切勿揉至完全扩展），压扁成方形包保鲜膜，放冰箱 4°C 冷藏松弛过夜（或冷冻 30 分钟+冷藏 1 小时）。'
        },
        {
          title: '2. 包入片状发酵黄油',
          detail: '将 125g 发酵黄油敲成 15×15cm 均匀方片，软硬度与面团一致（手指轻压有印但不化）。面团擀成黄油两倍大，把黄油包裹在中间捏紧接缝。'
        },
        {
          title: '3. 三折 × 3 次（27 层开酥）',
          detail: '顺着接缝方向均匀擀长至约 45cm，像叠被子一样折三折，冷藏松弛 30 分钟；重复此过程共 3 次（3×3×3 = 27 层）。'
        },
        {
          title: '4. 擀平裁切等腰三角形并卷起',
          detail: '将面团擀至 4mm 厚，裁成底边 9cm、高 24cm 的等腰三角形。底边中央切 1.5cm 小口，双手轻拉着向上卷成牛角，尾尖压在底部。'
        },
        {
          title: '5. 26°C 低温慢醒发与烘烤',
          detail: '在 25°C–26°C、湿度 75% 环境醒发约 2–2.5 小时，至体积膨大 2.5 倍、轻晃烤盘像布丁一样颤动。薄刷蛋奶液，200°C 烤 18 分钟至琥珀金棕色！'
        }
      ],
      tips: [
        '如果开酥时感觉黄油开始变软粘案板，立刻停下送回冰箱冷藏 20 分钟，千万别硬擀！',
        '刷蛋液时尽量只刷表皮正面，避开侧面的千层切口，侧面才能像风琴一样彻底炸开。',
        '刚出炉的可颂内部仍在定型，耐心晾凉 15 分钟再切开，就能看到完美的蜂窝气孔！'
      ]
    }
  },

  {
    id: 'cinnamon-roll',
    name: '焦糖肉桂卷',
    enName: 'Cinnamon Roll',
    tagline: '暖香肉桂 · 奶酪糖霜',
    difficulty: 2,
    difficultyText: '治愈甜香',
    estTime: '约 3 分钟体验 · 厨房实操 3 小时',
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
    intro: '柔软奶香面片裹满浓郁锡兰肉桂与黑糖黄油，切出饱满螺旋花纹，慢火烘烤出焦糖香气，再淋上丝滑奶油奶酪糖霜。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '蛋奶和面 · 融合香甜',
        shortTitle: '和面',
        instruction: '依次投入高筋粉、鸡蛋、牛奶、酵母和黄油，画圈搅拌至均匀柔软。',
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
        instruction: '来回推揉面团，直到面筋进入 76%–96% 柔软手套膜区间。',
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
        instruction: '用擀面杖来回擀展，把面团擀成厚薄均匀的大长方形！',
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
        instruction: '手指在面片上来回涂抹，铺满软化黄油与芳香肉桂黑糖粉！',
        proTip: '铺满 72%–96% 均匀覆盖就够香啦，铺得太厚烘烤时糖浆会溢出烤焦底部哦。',
        idealMin: 72,
        idealMax: 96,
        overLimit: 108
      },
      {
        id: 'shape',
        type: 'shape',
        mode: 'spiral-slice',
        title: '卷成紧实长筒 · 切螺旋段',
        shortTitle: '切卷',
        instruction: '先向上滑动卷成长筒，再沿着三条虚线横划切出 4 个螺旋肉桂卷！',
        proTip: '真实厨房里可以用牙线交叉勒断面团，切面超级圆润完全不扁！',
        needsCore: false
      },
      {
        id: 'ferment',
        type: 'ferment',
        mode: 'standard',
        title: '温暖二次发酵 · 胖胖相依',
        shortTitle: '发酵',
        instruction: '把发酵箱调至 30°C–35°C，加速发酵至肉桂卷圆润蓬松彼此轻贴！',
        proTip: '二发到 2 倍大（75%–95%）即可，发酵过度会导致肉桂糖馅流失、螺旋塌陷。',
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
        instruction: '肉桂红糖含糖高易上色，设 180°C 烘烤约 22 分钟，出炉自动淋上奶酪糖霜！',
        proTip: '甜面包忌高温猛烤！175°C–185°C 慢烤 20–24 分钟，中心松软、外沿焦糖微脆。',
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
        {
          title: '1. 揉出柔软手套膜并一发',
          detail: '后油法将面团揉至手套膜，28°C 发酵 60 分钟至 2 倍大，轻拍排气后盖膜松弛 15 分钟。'
        },
        {
          title: '2. 擀成长方形并涂抹肉桂黑糖馅',
          detail: '将面团擀成约 35×25cm 的长方形，均匀涂抹 35g 软化黄油，再将红糖与肉桂粉拌匀后铺满，顶部留 1.5cm 空白方便收口。'
        },
        {
          title: '3. 卷成长筒并棉线切段',
          detail: '从底边向上紧紧卷成圆柱，收口捏牢。用无味牙线或锋利锯齿刀均切成 6 个约 4cm 厚的螺旋卷，间隔摆入烤盘。'
        },
        {
          title: '4. 温暖二次发酵',
          detail: '33°C、湿度 80% 发酵约 45 分钟，直到肉桂卷膨大到彼此亲密贴合。'
        },
        {
          title: '5. 180°C 烘烤与趁温淋糖霜',
          detail: '预热 180°C 烤 22 分钟（第 14 分钟上色满意可盖锡纸）。出炉稍凉 5 分钟仍有余温时，淋上顺滑的奶油奶酪糖霜，让糖霜自然融进螺旋缝隙！'
        }
      ],
      tips: [
        '进烤箱前在肉桂卷缝隙里浇上 2 勺温热的淡奶油，烤出来会超级湿润拉丝（网红秘籍）！',
        '推荐选用锡兰肉桂粉，香气清甜温暖，比普通桂皮粉更适合做甜点。',
        '一定要趁面包微温时抹糖霜，半融化的奶酪糖霜渗入肉桂层最让人幸福！'
      ]
    }
  },

  {
    id: 'country-boule',
    name: '脆皮乡村欧包',
    enName: 'Country Boule',
    tagline: '高水合气孔 · 蒸汽割包耳',
    difficulty: 3,
    difficultyText: '欧包匠艺',
    estTime: '约 4 分钟体验 · 厨房实操 5 小时',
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
    intro: '极简的面粉、水与海盐，以多次折叠唤出轻盈大孔洞，筛雪白面粉、果断划出割包弧线，在 230°C 蒸汽炉火中烤出咔嚓酥脆的焦糖耳朵。',
    steps: [
      {
        id: 'mix',
        type: 'mix',
        title: '全麦高水合 · 极简拌匀',
        shortTitle: '水合',
        instruction: '倒入高筋粉、全麦粉、清水、酵母与海盐，画圈拌匀至无干粉。',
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
        instruction: '从面团四周向中心反复拉起折叠，轻柔建立充满空气感的面筋网络！',
        proTip: '高含水面团无需暴力搓揉，温柔折叠到 75%–96% 富有弹性与气泡即可。',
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
        instruction: '调节至 25°C–27°C 温和发酵，观察面团鼓起饱满气泡，戳洞检验！',
        proTip: '低温慢发酵能赋予欧包迷人的微酸麦香，温度太高反而失了风味层次。',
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
        instruction: '用手指沿着面团外缘画圈收圆，把表面绷紧成光滑挺立的大圆球！',
        proTip: '表面张力越紧实，入炉后欧包才会向上高高挺立，而不是摊成扁饼。',
        needsCore: false
      },
      {
        id: 'topping',
        type: 'topping',
        mode: 'dust-score',
        title: '筛雪白面粉 · 割包划耳朵',
        shortTitle: '割包',
        instruction: '先点“筛面粉”铺出雪白底色，再用割包刀沿着弧线虚线果断一刀划开！',
        proTip: '割包为蒸汽留出释放通道，划完整弧线才能在烤箱里翻出漂亮的“小耳朵”！',
        needsFlourDust: true,
        needsScore: true
      },
      {
        id: 'bake',
        type: 'bake',
        title: '230°C 蒸汽高温石板烤',
        shortTitle: '烘焙',
        instruction: '调至 230°C 烘烤约 26 分钟，别忘了打开“蒸汽喷雾”按钮！',
        proTip: '欧包灵魂组合：225°C–235°C 高温 + 入炉蒸汽！没有蒸汽表皮会立刻结死壳哦。',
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
        {
          title: '1. 混合水合（Autolyse）',
          detail: '将高筋粉、全麦粉与水拌匀至无干粉，盖湿布静置水合 30 分钟，再揉入酵母与海盐。'
        },
        {
          title: '2. 间隔折叠 3 次建立筋度',
          detail: '每隔 30 分钟手上沾水，从面团上下左右四侧向上提拉并折叠至中心，共折叠 3 轮，面团会变得光滑有弹性且布满气泡。'
        },
        {
          title: '3. 室温慢发与整形滚圆',
          detail: '25°C 发酵至 2 倍大。倒出轻柔折叠收圆，借案板摩擦力向怀里拉动滚圆，收紧表皮张力后放入撒粉的藤篮，室温再发 45 分钟（或冷藏过夜）。'
        },
        {
          title: '4. 筛粉与 45° 斜角割包',
          detail: '将面团倒扣在烘焙纸上，表面轻筛一层薄面粉。割包刀倾斜 45° 角，手腕稳而快地划出一道深约 1cm 的弧线。'
        },
        {
          title: '5. 230°C 蒸汽高温烘烤',
          detail: '烤箱提前连同烘焙石板/铸铁锅预热至 230°C（至少 30 分钟）。入炉瞬间向底层热烤盘浇沸水制造蒸汽，230°C 烤 15 分钟，撤去蒸汽再烤 11 分钟至深焦糖色！'
        }
      ],
      tips: [
        '没有石板？用带盖铸铁锅效果一样绝！前 15 分钟盖盖锁住水汽，后 12 分钟开盖上色。',
        '欧包出炉后表皮会发出噼啪的“唱歌声”，务必彻底冷却 1 小时再切片，不然内芯会发黏哦。',
        '抹上一层微咸发酵黄油或蘸橄榄油黑醋，就是最迷人的法式早餐！'
      ]
    }
  }
];

function getBreadById(id) {
  return BREADS.find((b) => b.id === id) || BREADS[0];
}

function getAllBreads() {
  return BREADS;
}

module.exports = {
  BREADS,
  getBreadById,
  getAllBreads
};
