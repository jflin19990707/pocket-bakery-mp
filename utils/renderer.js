/**
 * 麦香小馆 · Canvas 2D 写实手作烘焙渲染引擎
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
    frosting = true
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

    // 底部被黄油煎脆的深琥珀色裙边
    const skirtGrad = ctx.createLinearGradient(0, 12, 0, 34);
    skirtGrad.addColorStop(0, crustTone('#EAD6B0', '#C66E1D'));
    skirtGrad.addColorStop(1, crustTone('#D3B98E', '#8F4410'));
    ctx.fillStyle = skirtGrad;
    ctx.beginPath();
    ctx.ellipse(0, 21, 55, 14, 0, 0, Math.PI * 2);
    ctx.fill();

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

    // 真实烘焙微焦斑点纹理
    for (let i = 0; i < 24; i++) {
      const a = seededRand(i * 3.1) * Math.PI * 2;
      const dist = seededRand(i * 7.7) * 42;
      ctx.fillStyle = `rgba(115, 55, 14, ${0.06 + seededRand(i) * 0.08})`;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * dist, Math.sin(a) * dist * 0.45, 0.9 + seededRand(i + 2) * 1.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // 晶莹半透明马尔顿片状海盐结晶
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

  const bowlR = Math.min(w, h) * 0.39;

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
    ctx.font = '13px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('依次点击下方食材倒入陶盆 ↓', cx, cy + 4);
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

  // 真实立体榉木擀面杖（带柱面反光与案板落影）
  const pinY = state.pointer ? Math.max(44, Math.min(h - 44, state.pointer.y)) : cy + Math.sin(t * 3) * 32;
  ctx.save();
  ctx.translate(cx, pinY);
  ctx.fillStyle = 'rgba(92, 54, 22, 0.22)';
  roundRectPath(ctx, -84, 8, 168, 15, 7);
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
  ctx.fillStyle = 'rgba(255, 252, 244, 0.45)';
  roundRectPath(ctx, -70, -7, 140, 4, 2);
  ctx.fill();
  ctx.restore();
}

function drawShapeStage(ctx, w, h, cx, cy, bread, step, state, t) {
  drawBakeryTable(ctx, w, h, true);
  drawFlourDustPatch(ctx, cx, cy, 112, 82, 41, 0.45);
  const prog = Math.min(100, state.progress || 0) / 100;

  ctx.save();
  ctx.translate(cx, cy);

  const doughGrad = ctx.createLinearGradient(-50, -60, 50, 60);
  doughGrad.addColorStop(0, '#FFFDF7');
  doughGrad.addColorStop(0.6, '#F7EBD5');
  doughGrad.addColorStop(1, '#DEC59D');

  if (step.mode === 'shio-roll') {
    const rollY = lerp(-72, 46, prog);
    ctx.fillStyle = doughGrad;
    ctx.strokeStyle = 'rgba(192, 160, 118, 0.72)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-48 * (1 - prog * 0.45), rollY);
    ctx.lineTo(48 * (1 - prog * 0.45), rollY);
    ctx.lineTo(10, 82);
    ctx.lineTo(-10, 82);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 冰冷有盐黄油棒（真实淡黄色长方黄油条）
    if (state.coreAdded && prog < 0.35) {
      const bg = ctx.createLinearGradient(0, rollY - 12, 0, rollY + 4);
      bg.addColorStop(0, '#FFF4B8');
      bg.addColorStop(1, '#EBC558');
      ctx.fillStyle = bg;
      roundRectPath(ctx, -30, rollY - 12, 60, 15, 4);
      ctx.fill();
      ctx.strokeStyle = 'rgba(196, 152, 48, 0.65)';
      ctx.stroke();
    }

    if (prog > 0.05) {
      drawBreadIcon(ctx, 0, rollY, lerp(0.55, 1.0, prog), 'shio-pan', {
        brownness: 0.08
      });
    }

    if (prog < 0.85 && (state.coreAdded || !step.needsCore)) {
      const ay = rollY + 28 + Math.sin(t * 4) * 5;
      ctx.fillStyle = '#B66022';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('↓ 手指顺着向下卷紧海盐卷 ↓', 0, ay + 24);
    }
  } else if (step.mode === 'croissant-roll') {
    const rollY = lerp(74, -14, prog);
    ctx.fillStyle = '#FBF0D6';
    ctx.strokeStyle = 'rgba(194, 158, 108, 0.72)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, -86);
    ctx.lineTo(56 * (1 - prog * 0.35), rollY);
    ctx.lineTo(-56 * (1 - prog * 0.35), rollY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (prog > 0.05) {
      drawBreadIcon(ctx, 0, rollY, lerp(0.52, 0.96, prog), 'croissant', {
        brownness: 0.1
      });
    }
    if (prog < 0.85) {
      ctx.fillStyle = '#B66022';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('↑ 从底边向上轻柔卷出牛角 ↑', 0, -96);
    }
  } else if (step.mode === 'spiral-slice') {
    if (prog < 0.55) {
      const p1 = prog / 0.55;
      const topEdge = -64;
      const rollY = lerp(66, -16, p1);

      // 铺满颗粒感肉桂黑糖黄油馅的面片
      const cinGrad = ctx.createLinearGradient(0, topEdge, 0, rollY);
      cinGrad.addColorStop(0, '#9A5427');
      cinGrad.addColorStop(1, '#783B15');
      ctx.fillStyle = cinGrad;
      roundRectPath(ctx, -84, topEdge, 168, Math.max(12, rollY - topEdge), 8);
      ctx.fill();
      ctx.strokeStyle = '#DFC49B';
      ctx.lineWidth = 3;
      ctx.stroke();

      // 逐渐卷厚的肉桂面筒
      const logG = ctx.createLinearGradient(0, rollY - 18, 0, rollY + 24);
      logG.addColorStop(0, '#FFF9EC');
      logG.addColorStop(1, '#DFC49A');
      ctx.fillStyle = logG;
      roundRectPath(ctx, -88, rollY - 18, 176, lerp(24, 42, p1), 16);
      ctx.fill();
      ctx.strokeStyle = 'rgba(182, 146, 102, 0.7)';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.fillStyle = '#B66022';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('↑ 向上卷成紧实肉桂长筒 ↑', 0, -78);
    } else {
      const cuts = state.cutsDone || 0;
      const slicePositions = [-44, 0, 44];
      const gap = cuts * 4;
      for (let i = 0; i < 4; i++) {
        const sx = -66 + i * 44 + (i - 1.5) * gap;
        const sg = ctx.createLinearGradient(sx - 20, -28, sx + 20, 28);
        sg.addColorStop(0, '#FFFBF0');
        sg.addColorStop(1, '#E2C89F');
        ctx.fillStyle = sg;
        ctx.strokeStyle = 'rgba(176, 140, 96, 0.7)';
        ctx.lineWidth = 1.6;
        roundRectPath(ctx, sx - 20, -28, 40, 56, 12);
        ctx.fill();
        ctx.stroke();

        // 切面肉桂螺旋
        ctx.strokeStyle = '#733814';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.arc(sx, 0, 10, 0, Math.PI * 1.75);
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
        ctx.fillStyle = '#B66022';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`✂️ 沿虚线上下划切（${cuts}/3 刀）`, 0, -74);
      }
    }
  } else {
    // 乡村欧包掌心滚圆：紧致面团张力高光
    const r = lerp(65, 58, prog);
    ctx.fillStyle = 'rgba(105, 64, 28, 0.18)';
    ctx.beginPath();
    ctx.ellipse(3, r * 0.72, r * 0.94, 16, 0, 0, Math.PI * 2);
    ctx.fill();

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

    // 紧绷表皮高光
    ctx.fillStyle = `rgba(255, 255, 255, ${0.18 + prog * 0.42})`;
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
      ctx.fillStyle = '#B66022';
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
    drawBreadIcon(ctx, cx, cy + 4, 1.32, 'shio-pan', { brownness: 0.12 });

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
  } else if (step.mode === 'egg-wash') {
    const prog = Math.min(120, state.progress || 0);
    drawBreadIcon(ctx, cx, cy + 4, 1.36, 'croissant', {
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

  const ovenW = w - 26;
  const ovenH = h - 20;
  const ox = 13;
  const oy = 10;

  // 复古奶油搪瓷石板烤箱外壳
  const shellGrad = ctx.createLinearGradient(ox, oy, ox, oy + ovenH);
  shellGrad.addColorStop(0, '#FFFBF3');
  shellGrad.addColorStop(1, '#EFE0CC');
  ctx.fillStyle = shellGrad;
  ctx.strokeStyle = '#C9A882';
  ctx.lineWidth = 2.6;
  roundRectPath(ctx, ox, oy, ovenW, ovenH, 22);
  ctx.fill();
  ctx.stroke();

  // 顶部拉丝黄铜面板条
  ctx.fillStyle = '#E5D3BC';
  roundRectPath(ctx, ox + 16, oy + 12, ovenW - 32, 26, 9);
  ctx.fill();

  const temp = state.temp !== undefined ? state.temp : step.defaultTemp;
  const time = state.time !== undefined ? state.time : step.defaultTime;
  const baking = !!state.isBaking;
  const bakeProgress = state.bakeProgress || 0;

  ctx.fillStyle = baking ? '#E6513C' : '#6FA364';
  ctx.beginPath();
  ctx.arc(ox + 32, oy + 25, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#573620';
  ctx.font = 'bold 12px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    baking
      ? `🔥 炉内烘烤 ${temp}°C · ${Math.round(bakeProgress * time)}/${time} 分钟`
      : `预设 ${temp}°C · ${time} 分钟${state.steamOn ? ' · 💨蒸汽开启' : ''}`,
    cx + 6,
    oy + 29
  );

  // 烤箱耐高温玻璃视窗
  const winX = ox + 18;
  const winY = oy + 46;
  const winW = ovenW - 36;
  const winH = ovenH - 64;
  const heatGlow = baking ? 0.5 + 0.14 * Math.sin(t * 4.5) : 0.12;
  const winGrad = ctx.createLinearGradient(0, winY, 0, winY + winH);
  winGrad.addColorStop(0, `rgba(255, 134, 58, ${heatGlow})`);
  winGrad.addColorStop(0.5, '#3E271A');
  winGrad.addColorStop(1, `rgba(255, 118, 42, ${heatGlow * 0.85})`);

  ctx.fillStyle = winGrad;
  ctx.strokeStyle = '#62402C';
  ctx.lineWidth = 3.5;
  roundRectPath(ctx, winX, winY, winW, winH, 14);
  ctx.fill();
  ctx.stroke();

  if (baking) {
    ctx.strokeStyle = 'rgba(255, 118, 52, 0.9)';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(winX + 18, winY + 13);
    ctx.lineTo(winX + winW - 18, winY + 13);
    ctx.stroke();
  }

  // 烘焙石板/金属烤盘
  ctx.fillStyle = '#4A3930';
  roundRectPath(ctx, winX + 16, winY + winH - 24, winW - 32, 9, 3.5);
  ctx.fill();

  const idealMidTemp = (step.idealTempMin + step.idealTempMax) / 2;
  const idealMidTime = (step.idealTimeMin + step.idealTimeMax) / 2;
  const targetBrown = (temp / idealMidTemp) * (time / idealMidTime);
  const currentBrown = lerp(0.08, Math.min(1.52, targetBrown), bakeProgress);
  const riseScale = lerp(0.84, 1.14, Math.min(1, bakeProgress * 1.25));

  drawBreadIcon(ctx, cx, winY + winH - 52, riseScale, bread.id, {
    brownness: currentBrown,
    steam: baking && state.steamOn,
    frosting: false,
    t
  });

  if (baking && state.steamOn) {
    ctx.fillStyle = `rgba(255, 255, 255, ${0.18 + 0.07 * Math.sin(t * 3.8)})`;
    roundRectPath(ctx, winX + 4, winY + 4, winW - 8, winH - 8, 10);
    ctx.fill();
  }

  // 玻璃反光条
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(winX + 22, winY + 24);
  ctx.lineTo(winX + 56, winY + 58);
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
