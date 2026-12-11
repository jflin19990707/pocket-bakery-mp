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
