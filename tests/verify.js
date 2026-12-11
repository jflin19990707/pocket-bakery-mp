#!/usr/bin/env node
/**
 * 小美面包坊 · 全量自动化验证脚本
 * 校验：JSON结构、JS语法、烘焙评估引擎(成功+全部翻车分支)、Canvas 2D渲染零异常
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const { getAllBreads, getBreadById, getCategories, getBreadsByCategory } = require('../data/breads');
const { getAllFailures } = require('../data/failures');
const { evaluateBake } = require('../utils/evaluator');
const creative = require('../utils/creative');
const renderer = require('../utils/renderer');

let passed = 0;
function test(name, fn) {
  try {
    fn();
    passed += 1;
    console.log(`  ✓ ${name}`);
  } catch (err) {
    console.error(`  ✗ ${name}`);
    console.error(err);
    process.exitCode = 1;
  }
}

console.log('\n1. 配置文件与语法校验');

test('app.json 与所有页面/组件配置完整有效', () => {
  const appJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'app.json'), 'utf8'));
  assert(Array.isArray(appJson.pages) && appJson.pages.length === 6, 'Expected 6 pages');
  appJson.pages.forEach((p) => {
    ['.js', '.json', '.wxml', '.wxss'].forEach((ext) => {
      const full = path.join(ROOT, p + ext);
      assert(fs.existsSync(full), `Missing file: ${p + ext}`);
    });
    const pj = JSON.parse(fs.readFileSync(path.join(ROOT, p + '.json'), 'utf8'));
    if (pj.usingComponents) {
      Object.values(pj.usingComponents).forEach((compPath) => {
        const rel = compPath.replace(/^\//, '');
        assert(fs.existsSync(path.join(ROOT, rel + '.json')), `Missing component: ${rel}`);
      });
    }
  });
});

test('所有 .js 文件通过 Node 语法检查', () => {
  const walk = (dir) => {
    let files = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) files = files.concat(walk(full));
      else if (entry.name.endsWith('.js')) files.push(full);
    }
    return files;
  };
  const jsFiles = walk(ROOT);
  assert(jsFiles.length >= 10, 'Expected at least 10 JS files');
  jsFiles.forEach((f) => {
    execFileSync(process.execPath, ['--check', f]);
  });
});

test('8 个离线音效、16 张写实食材图与 26 张实拍面包/蛋糕照完整同步且含权威来源', () => {
  const all = getAllBreads();
  assert.strictEqual(all.length, 26, `Expected 26 total items (20 breads + 6 cakes), got ${all.length}`);
  const expectedAudio = ['tap.wav', 'squish.wav', 'roll.wav', 'sprinkle.wav', 'slice.wav', 'ding.wav', 'success.wav', 'fail.wav'];
  expectedAudio.forEach((name) => {
    const stat = fs.statSync(path.join(ROOT, 'assets/audio', name));
    assert(stat.size > 1000, `Audio too small: ${name}`);
  });
  const expectedImgs = [
    'flour.png', 'wholewheat.png', 'sugar.png', 'yeast.png', 'milk.png',
    'water.png', 'salt.png', 'butter.png', 'egg.png', 'creamcheese.png',
    'cream.png', 'cocoa.png', 'matcha.png', 'oil.png', 'chocolate.png', 'coffee.png'
  ];
  expectedImgs.forEach((name) => {
    const stat = fs.statSync(path.join(ROOT, 'assets/images/ingredients', name));
    assert(stat.size > 3000, `Ingredient image too small: ${name}`);
    assert(fs.existsSync(path.join(ROOT, 'docs/assets/images/ingredients', name)), `Missing in docs/: ${name}`);
  });
  all.forEach((b) => {
    assert(b.source && b.source.length > 6, `Missing authoritative source for ${b.id}`);
    const rel = b.photo.replace(/^\//, '');
    const stat = fs.statSync(path.join(ROOT, rel));
    assert(stat.size > 10000, `Bread/cake photo too small: ${rel}`);
    assert(fs.existsSync(path.join(ROOT, 'docs', rel)), `Missing photo in docs/: ${rel}`);
    b.steps.forEach((s) => {
      if (s.type === 'mix' && Array.isArray(s.ingredients)) {
        s.ingredients.forEach((ing) => {
          const p = path.join(ROOT, 'assets/images/ingredients', `${ing.id}.png`);
          assert(fs.existsSync(p), `Missing ingredient PNG for ${b.id} -> ${ing.id}`);
        });
      }
    });
  });
});

test('所有首页分类 Tab 均有内容展示且经典蛋糕 Tab 返回全部 6 款蛋糕', () => {
  const cats = getCategories();
  assert(cats.length >= 5, 'Expected at least 5 categories');
  cats.forEach((c) => {
    const items = getBreadsByCategory(c.id);
    assert(items.length > 0, `Category "${c.id}" (${c.name}) returned 0 items!`);
  });
  assert.strictEqual(getBreadsByCategory('all').length, 26);
  assert.strictEqual(getBreadsByCategory('cake').length, 6);
});

console.log('\n2. 烘焙物理与判定引擎测试');

function makePerfectMetrics(bread) {
  const m = {};
  bread.steps.forEach((step) => {
    if (step.type === 'mix') {
      m[step.id] = { addedCount: step.ingredients.length, stirProgress: 100, saltOnYeast: false };
    } else if (step.type === 'knead') {
      m[step.id] = { progress: Math.round((step.idealMin + step.idealMax) / 2) };
    } else if (step.type === 'whip') {
      m[step.id] = { progress: Math.round((step.idealMin + step.idealMax) / 2) };
    } else if (step.type === 'fold') {
      m[step.id] = { progress: 92, roughRatio: 0.05 };
    } else if (step.type === 'ferment') {
      m[step.id] = {
        temp: Math.round((step.idealTempMin + step.idealTempMax) / 2),
        progress: Math.round((step.idealProgressMin + step.idealProgressMax) / 2)
      };
    } else if (step.type === 'roll') {
      m[step.id] = { progress: 88, butterAdded: true, roughRatio: 0.05 };
    } else if (step.type === 'shape') {
      m[step.id] = { progress: step.mode === 'tiramisu-dip' ? 88 : 96, coreAdded: true };
    } else if (step.type === 'topping') {
      m[step.id] = {
        sprayed: true,
        saltCount: 6,
        progress: 86,
        dusted: true,
        boiled: true,
        scoreProgress: 95
      };
    } else if (step.type === 'bake') {
      m[step.id] = {
        temp: Math.round((step.idealTempMin + step.idealTempMax) / 2),
        time: Math.round((step.idealTimeMin + step.idealTimeMax) / 2),
        steamOn: !!(step.needsSteam || step.needsWaterBath)
      };
    }
  });
  return m;
}

getAllBreads().forEach((bread) => {
  test(`[${bread.name}] 完美流程 -> 成功出炉并达标颁发勋章`, () => {
    const res = evaluateBake(bread, makePerfectMetrics(bread));
    assert.strictEqual(res.success, true);
    assert.strictEqual(res.perfect, true);
    assert(res.score >= 95, `Expected score >= 95, got ${res.score}`);
    assert.strictEqual(res.stageReports.length, bread.steps.length);
  });
});

test('揉面不足 -> 触发 under_kneaded (实心小砖头)', () => {
  const bread = getBreadById('shio-pan');
  const m = makePerfectMetrics(bread);
  m.knead.progress = 30;
  const res = evaluateBake(bread, m);
  assert.strictEqual(res.success, false);
  assert.strictEqual(res.failureId, 'under_kneaded');
});

test('揉面过头 -> 触发 over_kneaded (断筋干裂包)', () => {
  const bread = getBreadById('shio-pan');
  const m = makePerfectMetrics(bread);
  m.knead.progress = 115;
  const res = evaluateBake(bread, m);
  assert.strictEqual(res.success, false);
  assert.strictEqual(res.failureId, 'over_kneaded');
});

test('发酵不足 -> 触发 under_proofed (紧实矮冬瓜)', () => {
  const bread = getBreadById('cinnamon-roll');
  const m = makePerfectMetrics(bread);
  m.ferment.progress = 35;
  const res = evaluateBake(bread, m);
  assert.strictEqual(res.success, false);
  assert.strictEqual(res.failureId, 'under_proofed');
});

test('发酵过头 -> 触发 over_proofed (塌陷酸面饼)', () => {
  const bread = getBreadById('cinnamon-roll');
  const m = makePerfectMetrics(bread);
  m.ferment.progress = 115;
  const res = evaluateBake(bread, m);
  assert.strictEqual(res.success, false);
  assert.strictEqual(res.failureId, 'over_proofed');
});

test('可颂醒发超温 >= 29°C -> 触发 butter_melted (流油混酥饼)', () => {
  const bread = getBreadById('croissant');
  const m = makePerfectMetrics(bread);
  m.ferment.temp = 32;
  const res = evaluateBake(bread, m);
  assert.strictEqual(res.success, false);
  assert.strictEqual(res.failureId, 'butter_melted');
});

test('可颂开酥用力过猛 -> 触发 butter_melted (流油混酥饼)', () => {
  const bread = getBreadById('croissant');
  const m = makePerfectMetrics(bread);
  m.roll.roughRatio = 0.6;
  const res = evaluateBake(bread, m);
  assert.strictEqual(res.success, false);
  assert.strictEqual(res.failureId, 'butter_melted');
});

test('海盐卷撒太多海盐 -> 触发 too_much_topping (重口味刺客包)', () => {
  const bread = getBreadById('shio-pan');
  const m = makePerfectMetrics(bread);
  m.topping.saltCount = 15;
  const res = evaluateBake(bread, m);
  assert.strictEqual(res.success, false);
  assert.strictEqual(res.failureId, 'too_much_topping');
});

test('乡村欧包忘记割包 -> 触发 no_score_burst (火山侧裂欧包)', () => {
  const bread = getBreadById('country-boule');
  const m = makePerfectMetrics(bread);
  m.topping.scoreProgress = 10;
  const res = evaluateBake(bread, m);
  assert.strictEqual(res.success, false);
  assert.strictEqual(res.failureId, 'no_score_burst');
});

test('乡村欧包忘记开蒸汽 -> 触发 no_steam_dry (厚壳干硬包)', () => {
  const bread = getBreadById('country-boule');
  const m = makePerfectMetrics(bread);
  m.bake.steamOn = false;
  const res = evaluateBake(bread, m);
  assert.strictEqual(res.success, false);
  assert.strictEqual(res.failureId, 'no_steam_dry');
});

test('纽约贝果忘记糖水烫煮 -> 触发 no_boil_dull (哑光干硬圈)', () => {
  const bread = getBreadById('bagel');
  const m = makePerfectMetrics(bread);
  m.topping.boiled = false;
  const res = evaluateBake(bread, m);
  assert.strictEqual(res.success, false);
  assert.strictEqual(res.failureId, 'no_boil_dull');
});

test('烤箱高温过久 -> 触发 burnt (炭烤黑煤球)', () => {
  const bread = getBreadById('shio-pan');
  const m = makePerfectMetrics(bread);
  m.bake.temp = 240;
  m.bake.time = 25;
  const res = evaluateBake(bread, m);
  assert.strictEqual(res.success, false);
  assert.strictEqual(res.failureId, 'burnt');
});

test('烤箱低温时间短 -> 触发 undercooked (苍白夹生团)', () => {
  const bread = getBreadById('shio-pan');
  const m = makePerfectMetrics(bread);
  m.bake.temp = 150;
  m.bake.time = 8;
  const res = evaluateBake(bread, m);
  assert.strictEqual(res.success, false);
  assert.strictEqual(res.failureId, 'undercooked');
});

test('烤箱极高温 + 短时间 -> 触发 burnt_outside_raw_inside (外焦里生包)', () => {
  const bread = getBreadById('shio-pan');
  const m = makePerfectMetrics(bread);
  m.bake.temp = 245;
  m.bake.time = 8;
  const res = evaluateBake(bread, m);
  assert.strictEqual(res.success, false);
  assert.strictEqual(res.failureId, 'burnt_outside_raw_inside');
});

test('戚风蛋糕翻拌太猛 -> 触发 meringue_deflated (塌陷蛋饼蛋糕)', () => {
  const cake = getBreadById('chiffon-cake');
  const m = makePerfectMetrics(cake);
  m.fold.roughRatio = 0.65;
  const res = evaluateBake(cake, m);
  assert.strictEqual(res.success, false);
  assert.strictEqual(res.failureId, 'meringue_deflated');
});

test('戚风蛋糕蛋白打过头 -> 触发 meringue_overwhipped (粗糙棉絮渣蛋糕)', () => {
  const cake = getBreadById('chiffon-cake');
  const m = makePerfectMetrics(cake);
  m.whip.progress = 116;
  const res = evaluateBake(cake, m);
  assert.strictEqual(res.success, false);
  assert.strictEqual(res.failureId, 'meringue_overwhipped');
});

test('日式轻乳酪忘记水浴 -> 触发 no_water_bath_crack (大裂谷爆顶乳酪)', () => {
  const cake = getBreadById('japanese-cheesecake');
  const m = makePerfectMetrics(cake);
  m.bake.steamOn = false;
  const res = evaluateBake(cake, m);
  assert.strictEqual(res.success, false);
  assert.strictEqual(res.failureId, 'no_water_bath_crack');
});

test('德国碱水结跳过 4% 冰碱水 -> 触发 lye_skipped_pale (惨白无魂碱水结)', () => {
  const bread = getBreadById('german-pretzel');
  const m = makePerfectMetrics(bread);
  m.topping.boiled = false;
  const res = evaluateBake(bread, m);
  assert.strictEqual(res.success, false);
  assert.strictEqual(res.failureId, 'lye_skipped_pale');
});

test('开心果多拿滋油温失控 -> 触发 oil_wrong_temp (吸油腻口/焦壳多拿滋)', () => {
  const bread = getBreadById('pistachio-donut');
  const m = makePerfectMetrics(bread);
  m.bake.temp = 195;
  const res = evaluateBake(bread, m);
  assert.strictEqual(res.success, false);
  assert.strictEqual(res.failureId, 'oil_wrong_temp');
});

test('提拉米苏手指饼干浸过久 -> 触发 soggy_tiramisu (坍塌咖啡糊)', () => {
  const cake = getBreadById('tiramisu');
  const m = makePerfectMetrics(cake);
  m.shape.progress = 114;
  const res = evaluateBake(cake, m);
  assert.strictEqual(res.success, false);
  assert.strictEqual(res.failureId, 'soggy_tiramisu');
});

test('创意探索模式：预设配方编译、完美试做成功并可渲染全部步骤', () => {
  const ctx = createMockCtx();
  creative.LAB_PRESETS.forEach((p) => {
    const custom = creative.buildCustomRecipe({
      customName: p.name,
      ingredients: p.ingredients,
      steps: p.steps
    });
    assert.strictEqual(custom.isCustom, true);
    const m = makePerfectMetrics(custom);
    const res = evaluateBake(custom, m);
    assert.strictEqual(res.success, true, `Preset ${p.name} should succeed: ${res.headline}`);
    custom.steps.forEach((st) => {
      renderer.drawBakeStage(ctx, 320, 400, custom, st, {
        particles: [], trail: [], floaters: [], addedIngredients: st.ingredients || [],
        progress: 80, stirProgress: 90, temp: 200, time: 18, steamOn: true, boiled: true, dusted: true
      }, 1.0);
    });
  });
});

test('创意探索模式：加酵母却跳过发酵 -> 触发真实化学翻车（沉睡酵母实心饼）', () => {
  const custom = creative.buildCustomRecipe({
    customName: '忘发酵实验包',
    ingredients: [
      { id: 'flour', grams: 220 },
      { id: 'water', grams: 140 },
      { id: 'yeast', grams: 4 }
    ],
    steps: [
      { key: 'mix', mode: 'standard' },
      { key: 'knead', mode: 'windowpane' },
      { key: 'bake', mode: 'oven' }
    ]
  });
  const m = makePerfectMetrics(custom);
  const res = evaluateBake(custom, m);
  assert.strictEqual(res.success, false);
  assert.strictEqual(res.failure.id, 'lab_no_ferment');
});

test('创意探索模式：零面粉零奶酪 -> 触发真实化学翻车（热腾腾甜品奶昔）', () => {
  const custom = creative.buildCustomRecipe({
    customName: '纯液体实验',
    ingredients: [
      { id: 'milk', grams: 180 },
      { id: 'sugar', grams: 50 },
      { id: 'coffee', grams: 40 }
    ],
    steps: [
      { key: 'mix', mode: 'standard' },
      { key: 'bake', mode: 'oven' }
    ]
  });
  const m = makePerfectMetrics(custom);
  const res = evaluateBake(custom, m);
  assert.strictEqual(res.success, false);
  assert.strictEqual(res.failure.id, 'lab_no_base');
});

console.log('\n3. Canvas 2D 渲染引擎兼容性校验（不含 roundRect 依赖）');

function createMockCtx() {
  const grad = { addColorStop() {} };
  return {
    save() {},
    restore() {},
    translate() {},
    scale() {},
    rotate() {},
    clearRect() {},
    fillRect() {},
    beginPath() {},
    closePath() {},
    moveTo() {},
    lineTo() {},
    arc() {},
    arcTo() {},
    ellipse() {},
    quadraticCurveTo() {},
    bezierCurveTo() {},
    fill() {},
    stroke() {},
    clip() {},
    strokeRect() {},
    setLineDash() {},
    fillText() {},
    createLinearGradient() { return grad; },
    createRadialGradient() { return grad; }
    // 注意：刻意不提供 roundRect，确保兼容低版本微信基础库！
  };
}

test('全部面包、翻车图鉴、勋章与全部步骤画面零报错渲染', () => {
  const ctx = createMockCtx();
  getAllBreads().forEach((bread) => {
    renderer.drawBreadIcon(ctx, 100, 100, 1, bread.id, { steam: true, t: 1.2 });
    renderer.drawBadge(ctx, 80, 80, 45, bread, true, 1.2);
    renderer.drawBadge(ctx, 80, 80, 45, bread, false, 1.2);

    bread.steps.forEach((step) => {
      renderer.drawBakeStage(
        ctx,
        320,
        230,
        bread,
        step,
        {
          particles: [{ x: 100, y: 100, r: 3, life: 0.8 }],
          trail: [{ x: 100, y: 100, life: 0.5 }, { x: 130, y: 120, life: 0.9 }],
          floaters: [{ x: 150, y: 80, text: '✨ 完美!', color: '#4A8242', life: 0.8 }],
          inIdealZone: true,
          pointer: { x: 150, y: 120 },
          boiled: true,
          addedIngredients: step.ingredients || [],
          stirProgress: 60,
          progress: 65,
          temp: 28,
          pokeAlpha: 0.5,
          pokeDepth: 1,
          butterAdded: true,
          coreAdded: true,
          cutsDone: 2,
          sprayed: true,
          saltPoints: [{ x: 120, y: 110, rot: 0.3 }],
          brushStrokes: [{ x: 120, y: 110 }],
          dusted: true,
          scoreProgress: 80,
          time: 18,
          steamOn: true,
          isBaking: true,
          bakeProgress: 0.6
        },
        1.5
      );
    });
  });

  getAllFailures().forEach((f) => {
    renderer.drawFailedBread(ctx, 100, 100, 1, 'shio-pan', f.artType, 1.2);
  });
});

if (!process.exitCode) {
  console.log(`\n🎉 全部 ${passed} 项自动化校验通过！\n`);
}
