/**
 * 烘焙物理与质量评估引擎
 * 根据用户在每个步骤的真实互动数据，精准判断烘焙成功或具体失败原因
 */

const { getFailureById } = require('../data/failures');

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

    if (step.type === 'shape') {
      const val = m.progress || 0;
      const coreAdded = step.needsCore ? !!m.coreAdded : true;
      let score = 100;
      let status = 'perfect';
      let note = '手法利落收口紧实，面团轮廓圆润可爱！';

      if (step.needsCore && !coreAdded) {
        score = 52;
        status = 'fail';
        note = step.mode === 'pineapple-crust'
          ? '忘记盖上金黄菠萝酥皮啦，烤成了普通小餐包！'
          : '海盐卷忘记包入核心黄油条，少了灵魂风味与造型支撑。';
        fatalIssues.push({
          priority: 68,
          failureId: 'poor_shaping',
          reason: note,
          stageName: step.shortTitle
        });
      } else if (val < 78) {
        score = Math.max(38, Math.round(val));
        status = 'fail';
        note = `整形仅完成 ${Math.round(val)}%，收口松散，入炉膨胀后会散开变形。`;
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
      } else if (step.mode === 'egg-wash' || step.mode === 'cinnamon-spread') {
        const val = m.progress || 0;
        if (val > step.overLimit) {
          score = 40;
          status = 'fail';
          note = step.mode === 'egg-wash'
            ? '蛋液刷得太厚积在缝隙里，烘烤时把酥层粘住且局部发焦！'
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
          note = step.mode === 'egg-wash'
            ? '蛋液刷得不够均匀，表皮光泽稍显斑驳。'
            : '肉桂红糖抹得偏少，螺旋香甜感略有不足。';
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
      let note = `${temp}°C 烘烤 ${time} 分钟${step.needsSteam ? '（含蒸汽）' : ''}，上色金黄酥香完美出炉！`;

      const tempTooHigh = temp > step.idealTempMax;
      const tempWayTooHigh = temp > step.idealTempMax + 15;
      const tempTooLow = temp < step.idealTempMin;
      const timeTooLong = time > step.idealTimeMax;
      const timeTooShort = time < step.idealTimeMin;

      // 计算综合热负荷偏差
      const idealMidTemp = (step.idealTempMin + step.idealTempMax) / 2;
      const idealMidTime = (step.idealTimeMin + step.idealTimeMax) / 2;
      const heatRatio = (temp / idealMidTemp) * (time / idealMidTime);

      if (tempWayTooHigh && timeTooShort) {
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
      } else if (step.needsSteam && !steamOn) {
        score = 45;
        status = 'fail';
        note = '烤欧包忘记开启蒸汽喷雾，表皮过早结硬壳无法充分膨胀！';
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
    return {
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
  }

  // 无致命错误：成功出炉！
  const perfect = avgScore >= 88;
  return {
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
      ? '每一个步骤都拿捏得恰到好处，整间小馆都弥漫着幸福麦香！'
      : '整体非常成功，还有一两个小细节稍加打磨就能冲刺满分哦！'
  };
}

module.exports = {
  evaluateBake
};
