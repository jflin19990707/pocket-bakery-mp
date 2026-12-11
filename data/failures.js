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
