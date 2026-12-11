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
