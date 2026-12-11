/**
 * 麦香小馆 · Canvas 2D 日系绘本风渲染引擎
 * 负责绘制：4款手作面包、翻车喜剧面包、珐琅勋章，以及全部互动烘焙工坊场景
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

/** 绘制温馨的小表情 */
function drawCuteFace(ctx, x, y, scale, mood = 'happy') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const ink = mood === 'burnt' ? '#F5EAE0' : '#4A2E1B';

  if (mood === 'happy' || mood === 'bliss') {
    // 软萌腮红
    ctx.fillStyle = 'rgba(244, 138, 128, 0.55)';
    ctx.beginPath();
    ctx.ellipse(-18, 4, 6.5, 4, 0, 0, Math.PI * 2);
    ctx.ellipse(18, 4, 6.5, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // 水灵眼睛
    ctx.fillStyle = ink;
    if (mood === 'bliss') {
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(-11, -1, 4.5, Math.PI, 0);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(11, -1, 4.5, Math.PI, 0);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(-11, -2, 3.6, 0, Math.PI * 2);
      ctx.arc(11, -2, 3.6, 0, Math.PI * 2);
      ctx.fill();
      // 高光
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-12.2, -3.2, 1.3, 0, Math.PI * 2);
      ctx.arc(9.8, -3.2, 1.3, 0, Math.PI * 2);
      ctx.fill();
    }

    // 可爱小猫嘴 ω
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(-3.5, 4, 3.5, 0.1 * Math.PI, 0.92 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(3.5, 4, 3.5, 0.08 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
  } else if (mood === 'burnt' || mood === 'dizzy') {
    // 晕乎乎蚊香眼
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    [-12, 12].forEach((ex) => {
      ctx.beginPath();
      ctx.moveTo(ex - 4, -5);
      ctx.lineTo(ex + 4, 3);
      ctx.moveTo(ex + 4, -5);
      ctx.lineTo(ex - 4, 3);
      ctx.stroke();
    });
    // 波浪嘴
    ctx.beginPath();
    ctx.moveTo(-7, 8);
    ctx.quadraticCurveTo(-3, 5, 0, 8);
    ctx.quadraticCurveTo(3, 11, 7, 8);
    ctx.stroke();
  } else if (mood === 'sad') {
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    // T_T 眼
    [-12, 12].forEach((ex) => {
      ctx.beginPath();
      ctx.moveTo(ex - 4, -3);
      ctx.lineTo(ex + 4, -3);
      ctx.moveTo(ex, -3);
      ctx.lineTo(ex, 4);
      ctx.stroke();
    });
    // 小哭嘴
    ctx.beginPath();
    ctx.arc(0, 10, 4.5, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else if (mood === 'pucker') {
    // >_< 表情（太咸/硬砖头）
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-16, -5);
    ctx.lineTo(-9, -1);
    ctx.lineTo(-16, 3);
    ctx.moveTo(16, -5);
    ctx.lineTo(9, -1);
    ctx.lineTo(16, 3);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 7, 3.2, 0, Math.PI * 2);
    ctx.stroke();
  } else if (mood === 'sleepy') {
    // 苍白生面团困惑眼
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.arc(-11, -1, 2.8, 0, Math.PI * 2);
    ctx.arc(11, -1, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-5, 7);
    ctx.lineTo(5, 7);
    ctx.stroke();
  }

  ctx.restore();
}

/** 柔和热气 */
function drawSteam(ctx, cx, cy, scale, t, color = 'rgba(255, 255, 255, 0.72)') {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  [-22, 0, 22].forEach((ox, idx) => {
    const phase = (t * 1.5 + idx * 0.9) % 2;
    const alpha = Math.sin((phase / 2) * Math.PI) * 0.75;
    ctx.globalAlpha = Math.max(0, alpha);
    const dy = -phase * 14;
    ctx.beginPath();
    ctx.moveTo(ox, dy);
    ctx.bezierCurveTo(ox - 6, dy - 10, ox + 6, dy - 18, ox - 2, dy - 28);
    ctx.stroke();
  });
  ctx.restore();
}

/**
 * 绘制 4 款招牌面包的精致绘本插画
 * @param {number} brownness 0=生面团, 1=完美金棕, 1.45=炭黑
 */
function drawBreadIcon(ctx, cx, cy, scale, breadId, options = {}) {
  const {
    brownness = 1,
    cuteFace = true,
    faceMood = 'happy',
    steam = false,
    t = 0,
    frosting = true
  } = options;

  // 颜色插值（生面团 -> 完美金黄 -> 炭黑）
  function crustTone(rawHex, goldHex, burntHex = '#2C211D') {
    if (brownness <= 1) return lerpColor(rawHex, goldHex, brownness);
    return lerpColor(goldHex, burntHex, (brownness - 1) * 2.1);
  }

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // 底部柔和投影
  ctx.fillStyle = 'rgba(130, 82, 42, 0.14)';
  ctx.beginPath();
  ctx.ellipse(0, 38, 62, 13, 0, 0, Math.PI * 2);
  ctx.fill();

  if (breadId === 'shio-pan') {
    // 日式海盐卷：胖嘟嘟的金黄层叠新月 + 底部脆黄油边 + 晶莹海盐
    const mainCol = crustTone('#F7E8CC', '#E59B49');
    const darkCol = crustTone('#DFC7A1', '#B86A22');
    const lightCol = crustTone('#FFF6E6', '#F8CE7B');

    // 酥脆黄油底裙边
    ctx.fillStyle = crustTone('#EED5A3', '#C97422');
    ctx.beginPath();
    ctx.ellipse(0, 22, 54, 15, 0, 0, Math.PI * 2);
    ctx.fill();

    // 左右两端小角
    ctx.fillStyle = mainCol;
    ctx.strokeStyle = darkCol;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(-44, 10, 17, 14, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(44, 10, 17, 14, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 次层叠卷
    ctx.beginPath();
    ctx.ellipse(-26, 4, 24, 21, -0.18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(26, 4, 24, 21, 0.18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 中央最胖主卷
    const grad = ctx.createRadialGradient(-8, -14, 6, 0, 2, 38);
    grad.addColorStop(0, lightCol);
    grad.addColorStop(0.7, mainCol);
    grad.addColorStop(1, darkCol);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, 0, 31, 29, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 顶部可爱高光
    ctx.fillStyle = 'rgba(255, 252, 240, 0.45)';
    ctx.beginPath();
    ctx.ellipse(-8, -15, 11, 5, -0.25, 0, Math.PI * 2);
    ctx.fill();

    // 晶莹马尔顿片状海盐
    const salts = [
      { x: -12, y: -16, r: 3.3 },
      { x: 4, y: -20, r: 3.8 },
      { x: 16, y: -12, r: 3.1 },
      { x: -24, y: -7, r: 2.7 },
      { x: 24, y: -5, r: 2.6 }
    ];
    salts.forEach((s) => {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(0.4);
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = 'rgba(180, 195, 205, 0.7)';
      ctx.lineWidth = 1;
      roundRectPath(ctx, -s.r, -s.r * 0.75, s.r * 2, s.r * 1.5, 1.5);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });

    if (cuteFace) {
      drawCuteFace(ctx, 0, 4, 0.85, faceMood);
    }
  } else if (breadId === 'croissant') {
    // 法式牛角可颂：弯弯月牙形 + 层次分明的5瓣千层酥节 + 琥珀光泽
    const mainCol = crustTone('#F8E7C4', '#DC8532');
    const darkCol = crustTone('#DCC194', '#9E4D14');
    const lightCol = crustTone('#FFF6E3', '#F9C96B');

    ctx.lineJoin = 'round';
    ctx.lineWidth = 3;
    ctx.strokeStyle = darkCol;

    // 左弯角
    ctx.fillStyle = mainCol;
    ctx.beginPath();
    ctx.moveTo(-42, 4);
    ctx.quadraticCurveTo(-60, 22, -46, 31);
    ctx.quadraticCurveTo(-30, 32, -26, 14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 右弯角
    ctx.beginPath();
    ctx.moveTo(42, 4);
    ctx.quadraticCurveTo(60, 22, 46, 31);
    ctx.quadraticCurveTo(30, 32, 26, 14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 左中瓣
    ctx.beginPath();
    ctx.ellipse(-28, 3, 21, 19, -0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 右中瓣
    ctx.beginPath();
    ctx.ellipse(28, 3, 21, 19, 0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 中央饱满酥脊
    const grad = ctx.createLinearGradient(0, -32, 0, 26);
    grad.addColorStop(0, lightCol);
    grad.addColorStop(0.55, mainCol);
    grad.addColorStop(1, darkCol);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, -3, 27, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 千层酥皮纹路高光
    ctx.strokeStyle = 'rgba(255, 245, 220, 0.65)';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(-8, -14, 12, Math.PI * 1.1, Math.PI * 1.65);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-26, -2, 8, Math.PI * 1.15, Math.PI * 1.75);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(24, -4, 8, Math.PI * 1.25, Math.PI * 1.85);
    ctx.stroke();

    if (cuteFace) {
      drawCuteFace(ctx, 0, 1, 0.8, faceMood);
    }
  } else if (breadId === 'cinnamon-roll') {
    // 焦糖肉桂卷：饱满圆卷 + 浓郁肉桂螺旋 + 垂坠奶酪糖霜
    const mainCol = crustTone('#F6E5C8', '#D18242');
    const darkCol = crustTone('#D8BD96', '#8E491E');
    const swirlCol = crustTone('#A36D45', '#6B3414');

    // 圆胖侧面
    const grad = ctx.createLinearGradient(0, -34, 0, 32);
    grad.addColorStop(0, crustTone('#FFF4DF', '#E8A460'));
    grad.addColorStop(1, mainCol);
    ctx.fillStyle = grad;
    ctx.strokeStyle = darkCol;
    ctx.lineWidth = 3;
    roundRectPath(ctx, -46, -24, 92, 54, 24);
    ctx.fill();
    ctx.stroke();

    // 顶部椭圆形螺旋面
    ctx.fillStyle = crustTone('#FAF0DC', '#E29A52');
    ctx.beginPath();
    ctx.ellipse(0, -14, 44, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 肉桂红糖螺旋纹
    ctx.strokeStyle = swirlCol;
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let a = 0; a < Math.PI * 4.5; a += 0.16) {
      const rx = (a / (Math.PI * 4.5)) * 34;
      const ry = (a / (Math.PI * 4.5)) * 15;
      const px = Math.cos(a) * rx;
      const py = -14 + Math.sin(a) * ry;
      if (a === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // 丝滑奶油奶酪糖霜流心
    if (frosting && brownness > 0.7 && brownness < 1.25) {
      ctx.fillStyle = 'rgba(255, 253, 248, 0.94)';
      ctx.beginPath();
      ctx.moveTo(-34, -18);
      ctx.bezierCurveTo(-18, -32, 18, -32, 34, -18);
      ctx.bezierCurveTo(38, -8, 28, -4, 24, 8);
      ctx.bezierCurveTo(21, 16, 13, 14, 12, 2);
      ctx.bezierCurveTo(9, -6, 2, -2, -2, 10);
      ctx.bezierCurveTo(-6, 18, -14, 15, -14, 3);
      ctx.bezierCurveTo(-17, -6, -26, -2, -28, 7);
      ctx.bezierCurveTo(-33, 12, -40, 2, -34, -18);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(232, 214, 189, 0.85)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    if (cuteFace) {
      drawCuteFace(ctx, 0, 14, 0.78, faceMood);
    }
  } else {
    // 脆皮乡村欧包 (country-boule)：圆润大拱形 + 雪白面粉 + 霸气割包耳朵
    const mainCol = crustTone('#EFE2CC', '#B76A32');
    const darkCol = crustTone('#CEBA9B', '#7C3E16');
    const lightCol = crustTone('#FAF3E4', '#DE9552');

    // 圆润欧包主体
    const grad = ctx.createRadialGradient(-12, -16, 8, 0, 0, 56);
    grad.addColorStop(0, lightCol);
    grad.addColorStop(0.65, mainCol);
    grad.addColorStop(1, darkCol);
    ctx.fillStyle = grad;
    ctx.strokeStyle = darkCol;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, 4, 52, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 雪白筛粉雾感
    ctx.fillStyle = 'rgba(255, 251, 244, 0.42)';
    ctx.beginPath();
    ctx.ellipse(-6, -6, 38, 20, -0.15, 0, Math.PI * 2);
    ctx.fill();

    // 割包裂口与脆耳朵
    ctx.fillStyle = crustTone('#F8EFE0', '#F0C47B');
    ctx.strokeStyle = darkCol;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-28, -10);
    ctx.quadraticCurveTo(0, -28, 28, -8);
    ctx.quadraticCurveTo(2, -10, -28, -10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 麦穗装饰细纹
    ctx.strokeStyle = 'rgba(255, 250, 242, 0.75)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    [-16, 0, 16].forEach((ox) => {
      ctx.beginPath();
      ctx.moveTo(ox - 4, -20);
      ctx.lineTo(ox + 2, -14);
      ctx.stroke();
    });

    if (cuteFace) {
      drawCuteFace(ctx, 0, 12, 0.85, faceMood);
    }
  }

  ctx.restore();

  if (steam) {
    drawSteam(ctx, cx, cy - 38 * scale, scale, t);
  }
}

/**
 * 绘制翻车面包的专属可爱喜剧插画
 */
function drawFailedBread(ctx, cx, cy, scale, breadId, failureArtType, t = 0) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  if (failureArtType === 'burnt') {
    // 炭黑面包 + 升起的小灰烟
    drawBreadIcon(ctx, 0, 4, 1, breadId, {
      brownness: 1.48,
      cuteFace: true,
      faceMood: 'burnt',
      frosting: false
    });
    drawSteam(ctx, 0, -34, 1.05, t, 'rgba(110, 105, 105, 0.55)');
  } else if (failureArtType === 'undercooked') {
    // 苍白生面团 + 抖动冷线
    const shake = Math.sin(t * 12) * 1.5;
    drawBreadIcon(ctx, shake, 4, 0.96, breadId, {
      brownness: 0.08,
      cuteFace: true,
      faceMood: 'sleepy',
      frosting: false
    });
    ctx.strokeStyle = '#9BBAD0';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-62, -10);
    ctx.lineTo(-56, -4);
    ctx.lineTo(-62, 2);
    ctx.moveTo(62, -10);
    ctx.lineTo(56, -4);
    ctx.lineTo(62, 2);
    ctx.stroke();
  } else if (failureArtType === 'brick') {
    // 实心小砖头
    ctx.fillStyle = 'rgba(120, 75, 40, 0.16)';
    ctx.beginPath();
    ctx.ellipse(0, 34, 58, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#B87846';
    ctx.strokeStyle = '#7A4620';
    ctx.lineWidth = 3;
    roundRectPath(ctx, -50, -18, 100, 48, 8);
    ctx.fill();
    ctx.stroke();
    // 顶部棱面
    ctx.fillStyle = '#CC8D5A';
    roundRectPath(ctx, -46, -24, 92, 14, 5);
    ctx.fill();
    ctx.stroke();
    // 裂纹
    ctx.strokeStyle = '#6D3D1A';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(26, -18);
    ctx.lineTo(20, -6);
    ctx.lineTo(28, 2);
    ctx.stroke();
    drawCuteFace(ctx, 0, 7, 0.85, 'pucker');
  } else if (failureArtType === 'flat') {
    // 塌陷酸面饼
    ctx.fillStyle = 'rgba(130, 82, 42, 0.15)';
    ctx.beginPath();
    ctx.ellipse(0, 26, 66, 14, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#D99E5C';
    ctx.strokeStyle = '#9D652E';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, 14, 62, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 凹陷褶皱
    ctx.strokeStyle = '#B0743A';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 4, 24, 0.25 * Math.PI, 0.75 * Math.PI);
    ctx.stroke();
    drawCuteFace(ctx, 0, 14, 0.78, 'sad');
  } else if (failureArtType === 'oily') {
    // 漏油混酥饼：坐在一大滩明黄油洼里
    ctx.fillStyle = 'rgba(247, 202, 68, 0.65)';
    ctx.beginPath();
    ctx.ellipse(0, 24, 68, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 238, 158, 0.8)';
    ctx.beginPath();
    ctx.ellipse(-28, 28, 14, 4, 0, 0, Math.PI * 2);
    ctx.ellipse(32, 22, 10, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    // 扁塌的面饼
    ctx.fillStyle = '#CE873D';
    ctx.strokeStyle = '#8F521B';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, 10, 46, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    drawCuteFace(ctx, 0, 10, 0.8, 'sad');
  } else if (failureArtType === 'burst') {
    // 火山侧裂欧包
    drawBreadIcon(ctx, 0, 6, 0.96, 'country-boule', {
      brownness: 0.95,
      cuteFace: false
    });
    // 侧面炸裂火山口
    ctx.fillStyle = '#F7E5B9';
    ctx.strokeStyle = '#7E3D16';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(26, -6);
    ctx.lineTo(54, -18);
    ctx.lineTo(44, 0);
    ctx.lineTo(58, 12);
    ctx.lineTo(30, 18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    drawCuteFace(ctx, -6, 12, 0.82, 'dizzy');
  } else if (failureArtType === 'salty') {
    // 埋在配料山下的面包
    drawBreadIcon(ctx, 0, 6, 0.96, breadId, {
      brownness: 0.95,
      cuteFace: true,
      faceMood: 'pucker',
      frosting: false
    });
    // 夸张的超大结晶堆
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const rx = Math.cos(a * 1.7) * 32;
      const ry = -16 + Math.sin(a * 2.3) * 14;
      ctx.fillStyle = breadId === 'cinnamon-roll' ? '#703814' : '#FFFFFF';
      ctx.strokeStyle = '#C9D6DF';
      ctx.lineWidth = 1.2;
      roundRectPath(ctx, rx - 4, ry - 4, 8, 8, 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (failureArtType === 'cracked') {
    // 干裂包 + 可爱创可贴
    drawBreadIcon(ctx, 0, 6, 0.96, breadId, {
      brownness: 1.05,
      cuteFace: true,
      faceMood: 'sad',
      frosting: false
    });
    ctx.strokeStyle = '#5E3219';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-22, -16);
    ctx.lineTo(-10, -4);
    ctx.lineTo(-16, 6);
    ctx.moveTo(18, -14);
    ctx.lineTo(10, -2);
    ctx.stroke();
    // 创可贴
    ctx.save();
    ctx.translate(18, -14);
    ctx.rotate(0.5);
    ctx.fillStyle = '#FAD8B8';
    ctx.strokeStyle = '#C9956B';
    ctx.lineWidth = 1.5;
    roundRectPath(ctx, -12, -5, 24, 10, 4);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else {
    // dense / lumpy: 歪扭小疙瘩
    ctx.fillStyle = 'rgba(130, 82, 42, 0.14)';
    ctx.beginPath();
    ctx.ellipse(0, 32, 42, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#D19352';
    ctx.strokeStyle = '#8F5824';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-36, 18);
    ctx.bezierCurveTo(-48, -10, -18, -28, 2, -14);
    ctx.bezierCurveTo(22, -26, 46, -2, 34, 18);
    ctx.bezierCurveTo(18, 28, -18, 28, -36, 18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    drawCuteFace(ctx, 0, 4, 0.78, 'sad');
  }

  ctx.restore();
}

/**
 * 绘制精致珐琅勋章（带缎带、金边与中心面包浮雕）
 */
function drawBadge(ctx, cx, cy, radius, bread, unlocked = true, t = 0) {
  ctx.save();
  ctx.translate(cx, cy);

  const ribbonColor = unlocked ? bread.badge.ribbonColor : '#CFC3B4';
  const rimOuter = unlocked ? '#F5C451' : '#D9CFC2';
  const rimInner = unlocked ? '#FFE9A3' : '#EFE7DC';
  const faceBg = unlocked ? '#FFF9ED' : '#F3ECE2';

  // 下方丝带燕尾
  ctx.fillStyle = ribbonColor;
  ctx.strokeStyle = unlocked ? '#8B4D1D' : '#B5A897';
  ctx.lineWidth = 2;
  // 左缎带
  ctx.beginPath();
  ctx.moveTo(-radius * 0.45, radius * 0.55);
  ctx.lineTo(-radius * 0.65, radius * 1.28);
  ctx.lineTo(-radius * 0.3, radius * 1.08);
  ctx.lineTo(-radius * 0.08, radius * 1.28);
  ctx.lineTo(-radius * 0.05, radius * 0.65);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 右缎带
  ctx.beginPath();
  ctx.moveTo(radius * 0.45, radius * 0.55);
  ctx.lineTo(radius * 0.65, radius * 1.28);
  ctx.lineTo(radius * 0.3, radius * 1.08);
  ctx.lineTo(radius * 0.08, radius * 1.28);
  ctx.lineTo(radius * 0.05, radius * 0.65);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 花瓣波浪外框
  const scallops = 16;
  ctx.fillStyle = rimOuter;
  ctx.strokeStyle = unlocked ? '#B9781D' : '#B6A898';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  for (let i = 0; i <= scallops * 4; i++) {
    const a = (i / (scallops * 4)) * Math.PI * 2;
    const r = radius * (0.94 + 0.08 * Math.sin(a * scallops));
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 内环金色浮雕圈
  ctx.fillStyle = rimInner;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.82, 0, Math.PI * 2);
  ctx.fill();

  // 中心珐琅底盘
  ctx.fillStyle = faceBg;
  ctx.strokeStyle = unlocked ? '#D99B38' : '#C9BEB0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.72, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  if (unlocked) {
    // 中心绘制精致小面包
    drawBreadIcon(ctx, 0, 4, (radius / 58) * 0.58, bread.id, {
      brownness: 1,
      cuteFace: true,
      faceMood: 'bliss',
      steam: false
    });

    // 顶部星光点缀
    const pulse = 0.75 + 0.25 * Math.sin(t * 3.5);
    ctx.fillStyle = `rgba(255, 224, 115, ${pulse})`;
    drawStar(ctx, -radius * 0.58, -radius * 0.58, 7, 3);
    drawStar(ctx, radius * 0.62, -radius * 0.44, 5.5, 2.5);
  } else {
    // 未解锁：温柔的问号与虚线剪影
    ctx.fillStyle = '#C2B4A3';
    ctx.font = `bold ${Math.round(radius * 0.62)}px sans-serif`;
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

/** 烘焙木案板背景 */
function drawBakeryTable(ctx, w, h, withBoard = true) {
  // 温柔条纹亚麻桌布
  ctx.fillStyle = '#FDF4E5';
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = 'rgba(235, 206, 170, 0.26)';
  for (let x = 0; x < w; x += 28) {
    ctx.fillRect(x, 0, 12, h);
  }

  if (withBoard) {
    const padX = 18;
    const padY = 16;
    const bw = w - padX * 2;
    const bh = h - padY * 2;
    // 木板投影
    ctx.fillStyle = 'rgba(138, 86, 42, 0.14)';
    roundRectPath(ctx, padX, padY + 6, bw, bh, 24);
    ctx.fill();

    // 暖橡木案板
    const woodGrad = ctx.createLinearGradient(0, padY, 0, padY + bh);
    woodGrad.addColorStop(0, '#F3DEC0');
    woodGrad.addColorStop(1, '#E7C89E');
    ctx.fillStyle = woodGrad;
    ctx.strokeStyle = '#D0A978';
    ctx.lineWidth = 2.5;
    roundRectPath(ctx, padX, padY, bw, bh, 24);
    ctx.fill();
    ctx.stroke();

    // 细腻木纹
    ctx.strokeStyle = 'rgba(182, 134, 82, 0.14)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 6; i++) {
      const ly = padY + 32 + i * ((bh - 64) / 5);
      ctx.beginPath();
      ctx.moveTo(padX + 16, ly);
      ctx.bezierCurveTo(w * 0.35, ly - 5, w * 0.65, ly + 5, padX + bw - 16, ly);
      ctx.stroke();
    }
  }
}

/** 渲染飘散的面粉/水雾/星光粒子 */
function drawParticles(ctx, particles) {
  if (!particles || !particles.length) return;
  particles.forEach((p) => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = p.color || '#FFFFFF';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r || 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

/**
 * 绘制烘焙工坊每一步的实时互动画面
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

function drawMixStage(ctx, w, h, cx, cy, step, state, t) {
  drawBakeryTable(ctx, w, h, false);

  const bowlR = Math.min(w, h) * 0.36;
  // 陶瓷大碗投影
  ctx.fillStyle = 'rgba(135, 86, 46, 0.14)';
  ctx.beginPath();
  ctx.arc(cx, cy + 8, bowlR + 6, 0, Math.PI * 2);
  ctx.fill();

  // 碗外沿（温柔奶白陶瓷 + 焦糖描边）
  ctx.fillStyle = '#FFFDF8';
  ctx.strokeStyle = '#DEC5A3';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, bowlR, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // 碗内壁阴影
  const innerGrad = ctx.createRadialGradient(cx, cy, bowlR * 0.2, cx, cy, bowlR * 0.88);
  innerGrad.addColorStop(0, '#F7EFE3');
  innerGrad.addColorStop(1, '#E7D8C3');
  ctx.fillStyle = innerGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, bowlR * 0.86, 0, Math.PI * 2);
  ctx.fill();

  const added = state.addedIngredients || [];
  const stir = Math.min(100, state.stirProgress || 0) / 100;

  // 绘制已倒入的食材层
  if (added.length > 0) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(state.stirAngle || 0);

    if (stir < 0.72) {
      // 尚未完全成团：分层食材慢慢融合
      added.forEach((ing, idx) => {
        const angle = idx * 1.15;
        const dist = (1 - stir) * bowlR * 0.24;
        const ox = Math.cos(angle) * dist;
        const oy = Math.sin(angle) * dist;
        ctx.fillStyle = ing.color;
        ctx.beginPath();
        const r = ing.type === 'powder' ? bowlR * 0.56 : ing.type === 'liquid' ? bowlR * 0.44 : bowlR * 0.22;
        ctx.arc(ox, oy, r * (1 - stir * 0.12), 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // 搅拌逐渐汇聚成光滑面团
    if (stir > 0.12) {
      const doughR = lerp(bowlR * 0.32, bowlR * 0.52, stir);
      ctx.fillStyle = lerpColor('#FAF3E4', '#F5E4C3', stir);
      ctx.strokeStyle = '#DFC498';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      const bumps = 10;
      for (let i = 0; i <= 40; i++) {
        const a = (i / 40) * Math.PI * 2;
        const wobble = (1 - stir) * 7 * Math.sin(a * bumps);
        const px = Math.cos(a) * (doughR + wobble);
        const py = Math.sin(a) * (doughR + wobble);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      if (stir >= 0.85) {
        drawCuteFace(ctx, 0, 2, 0.72, 'happy');
      }
    }
    ctx.restore();
  } else {
    ctx.fillStyle = '#B89B7C';
    ctx.font = '14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('先点击下方食材入盆 ↓', cx, cy + 4);
  }

  // 所有食材加入后，画圈搅拌引导 + 可爱木刮刀
  const allAdded = added.length >= step.ingredients.length;
  if (allAdded && stir < 1) {
    ctx.save();
    ctx.strokeStyle = 'rgba(212, 120, 52, 0.42)';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.arc(cx, cy, bowlR * 0.62, 0, Math.PI * 1.65);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // 随手指或自动旋转的木刮刀
    const spoonX = state.pointer ? state.pointer.x : cx + Math.cos(t * 2.6) * bowlR * 0.46;
    const spoonY = state.pointer ? state.pointer.y : cy + Math.sin(t * 2.6) * bowlR * 0.46;
    ctx.save();
    ctx.translate(spoonX, spoonY);
    ctx.rotate(-0.5);
    ctx.fillStyle = '#C9894B';
    ctx.strokeStyle = '#8F5623';
    ctx.lineWidth = 2;
    roundRectPath(ctx, -5, -36, 10, 42, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFF2DA';
    roundRectPath(ctx, -11, 2, 22, 18, 6);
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

  // 案板上的薄薄手粉
  ctx.fillStyle = 'rgba(255, 253, 248, 0.45)';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 10, 102, 62, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(cx, cy + 4);
  ctx.scale(sx, sy);

  const rX = lerp(64, 70, norm);
  const rY = lerp(52, 58, norm);

  // 面团影子
  ctx.fillStyle = 'rgba(138, 86, 42, 0.16)';
  ctx.beginPath();
  ctx.ellipse(0, rY * 0.85, rX * 0.96, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // 面团主体：随着揉面进度从粗糙干瘪变得光滑圆润发亮；过头变暗出油
  const doughColor = over ? '#E7CFA3' : lerpColor('#F3E6CE', '#FFF6E3', norm);
  const strokeColor = over ? '#C19660' : '#D9BE94';
  ctx.fillStyle = doughColor;
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 3;

  ctx.beginPath();
  const roughness = over ? 7 : lerp(9, 0.8, norm);
  for (let i = 0; i <= 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const bump = Math.sin(a * 7 + t * 0.8) * roughness * 0.6 + Math.cos(a * 11) * roughness * 0.4;
    const px = Math.cos(a) * (rX + bump);
    const py = Math.sin(a) * (rY + bump * 0.8);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 手套膜光泽高光（进入黄金区间闪烁柔光）
  if (prog >= step.idealMin * 0.7 && !over) {
    const sheenAlpha = lerp(0.15, 0.65, (prog - 40) / 55);
    ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.68, sheenAlpha)})`;
    ctx.beginPath();
    ctx.ellipse(-20, -20, 22, 10, -0.35, 0, Math.PI * 2);
    ctx.fill();
  }

  // 揉过头油珠与裂纹提示
  if (over) {
    ctx.fillStyle = 'rgba(242, 196, 75, 0.55)';
    ctx.beginPath();
    ctx.ellipse(26, 20, 10, 5, 0.2, 0, Math.PI * 2);
    ctx.ellipse(-30, 18, 8, 4, -0.2, 0, Math.PI * 2);
    ctx.fill();
    drawCuteFace(ctx, 0, 4, 0.78, 'dizzy');
  } else if (prog >= step.idealMin && prog <= step.idealMax) {
    drawCuteFace(ctx, 0, 4, 0.82, 'bliss');
  } else {
    drawCuteFace(ctx, 0, 4, 0.78, 'happy');
  }
  ctx.restore();

  // 手势引导：欧包四向折叠箭头 / 常规左右揉面箭头
  if (!state.isTouching && prog < step.idealMin) {
    ctx.save();
    ctx.strokeStyle = 'rgba(212, 120, 52, 0.55)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    const pulse = Math.sin(t * 4) * 8;
    if (step.mode === 'stretch-fold') {
      // 四向向内折叠箭头
      [
        [cx, cy - 82 + pulse, cx, cy - 52 + pulse],
        [cx, cy + 88 - pulse, cx, cy + 58 - pulse],
        [cx - 98 + pulse, cy, cx - 68 + pulse, cy],
        [cx + 98 - pulse, cy, cx + 68 - pulse, cy]
      ].forEach(([x1, y1, x2, y2]) => {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      });
    } else {
      // 来回搓揉虚线
      ctx.beginPath();
      ctx.moveTo(cx - 56 + pulse, cy + 78);
      ctx.lineTo(cx + 56 + pulse, cy + 78);
      ctx.stroke();
      ctx.fillStyle = '#D47834';
      ctx.font = '12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('← 手指来回搓揉面团 →', cx, cy + 98);
    }
    ctx.restore();
  }
}

function drawFermentStage(ctx, w, h, cx, cy, bread, step, state, t) {
  // 温暖发酵箱背景
  const temp = state.temp !== undefined ? state.temp : step.defaultTemp;
  const warmth = Math.max(0, Math.min(1, (temp - 18) / 22));
  ctx.fillStyle = lerpColor('#F5EFE7', '#FDEBD2', warmth);
  ctx.fillRect(0, 0, w, h);

  // 发酵箱玻璃柜框
  ctx.strokeStyle = '#D8B78E';
  ctx.lineWidth = 4;
  roundRectPath(ctx, 16, 14, w - 32, h - 28, 22);
  ctx.stroke();

  // 底部暖光灯带
  const glow = ctx.createLinearGradient(0, h - 55, 0, h - 14);
  glow.addColorStop(0, 'rgba(255, 196, 102, 0)');
  glow.addColorStop(1, `rgba(255, 176, 72, ${0.18 + warmth * 0.25})`);
  ctx.fillStyle = glow;
  ctx.fillRect(18, h - 55, w - 36, 40);

  // 发酵碗/烤盘
  ctx.fillStyle = '#EFE3D3';
  ctx.strokeStyle = '#C9AE8B';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(cx, cy + 54, 96, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  const prog = state.progress || 0;
  const scaleGrow = lerp(0.72, 1.32, Math.min(1.25, prog / 90));
  const overProof = prog > step.idealProgressMax + 6;
  const melted = step.meltTemp && temp >= step.meltTemp;

  // 若可颂超温，画出渗出的黄油油洼警告！
  if (melted) {
    ctx.fillStyle = 'rgba(247, 202, 68, 0.72)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 50, 74, 15, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // 面团膨胀呼吸感
  const breathe = 1 + Math.sin(t * 2.5) * 0.015;
  ctx.save();
  ctx.translate(cx, cy + 36);
  const rx = 56 * scaleGrow * breathe * (overProof ? 1.15 : 1);
  const ry = 42 * scaleGrow * breathe * (overProof ? 0.68 : 1);

  ctx.fillStyle = melted ? '#F7E1A4' : '#FFF4DC';
  ctx.strokeStyle = '#D9BA8A';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(0, -ry * 0.55, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // 戳洞测试凹坑动画
  if (state.pokeAlpha > 0.02) {
    ctx.fillStyle = `rgba(195, 154, 102, ${state.pokeAlpha * 0.7})`;
    ctx.beginPath();
    ctx.arc(0, -ry * 0.85, 8 * state.pokeDepth, 0, Math.PI * 2);
    ctx.fill();
  }

  const faceMood = melted || overProof ? 'sad' : prog >= step.idealProgressMin ? 'bliss' : 'happy';
  drawCuteFace(ctx, 0, -ry * 0.48, 0.78, faceMood);
  ctx.restore();

  // 水汽小水珠
  ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
  [
    [38, 42, 4],
    [48, 56, 3],
    [w - 42, 38, 4.5],
    [w - 54, 62, 3]
  ].forEach(([dx, dy, dr]) => {
    ctx.beginPath();
    ctx.arc(dx, dy, dr, 0, Math.PI * 2);
    ctx.fill();
  });

  // 温度角标
  ctx.fillStyle = melted ? '#C94435' : '#8C5123';
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`🌡 发酵箱 ${temp}°C${melted ? ' (黄油正在融化!)' : ''}`, 28, 36);

  ctx.fillStyle = '#8B6B56';
  ctx.font = '12px sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('轻点面团可戳洞测试 👆', w - 28, 36);
}

function drawRollStage(ctx, w, h, cx, cy, bread, step, state, t) {
  drawBakeryTable(ctx, w, h, true);

  const prog = Math.min(115, state.progress || 0);
  const norm = Math.min(1, prog / 100);

  ctx.save();
  ctx.translate(cx, cy);

  if (step.mode === 'teardrop') {
    // 海盐卷水滴擀成长倒三角
    const topW = lerp(34, 52, norm);
    const botY = lerp(36, 90, norm);
    const topY = lerp(-42, -84, norm);

    ctx.fillStyle = '#FFF4DC';
    ctx.strokeStyle = '#D9BA8C';
    ctx.lineWidth = 3;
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
    // 可颂开酥长方形面片 + 内部片状黄油 + 三折折痕
    const rw = lerp(92, 122, norm);
    const rh = lerp(68, 146, norm);
    ctx.fillStyle = '#FFF4DC';
    ctx.strokeStyle = '#D8B788';
    ctx.lineWidth = 3;
    roundRectPath(ctx, -rw / 2, -rh / 2, rw, rh, 14);
    ctx.fill();
    ctx.stroke();

    if (state.butterAdded) {
      // 透过薄面皮隐约可见的金黄发酵黄油片
      const leaked = (state.roughRatio || 0) > 0.35;
      ctx.fillStyle = leaked ? 'rgba(247, 198, 62, 0.78)' : 'rgba(248, 214, 110, 0.45)';
      roundRectPath(ctx, -rw * 0.38, -rh * 0.38, rw * 0.76, rh * 0.76, 8);
      ctx.fill();
      // 三折开酥虚线
      ctx.strokeStyle = 'rgba(186, 120, 50, 0.45)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.moveTo(-rw / 2 + 8, -rh / 6);
      ctx.lineTo(rw / 2 - 8, -rh / 6);
      ctx.moveTo(-rw / 2 + 8, rh / 6);
      ctx.lineTo(rw / 2 - 8, rh / 6);
      ctx.stroke();
      ctx.setLineDash([]);
    } else {
      ctx.fillStyle = '#C47733';
      ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('先点击下方放上片状黄油 🧈', 0, 4);
    }
  } else {
    // 肉桂卷规整大长方形面片
    const rw = lerp(96, 186, norm);
    const rh = lerp(74, 134, norm);
    ctx.fillStyle = '#FFF4DC';
    ctx.strokeStyle = '#D8B788';
    ctx.lineWidth = 3;
    roundRectPath(ctx, -rw / 2, -rh / 2, rw, rh, 14);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();

  // 可爱实木擀面杖（跟随手指上下滚动！）
  const pinY = state.pointer ? Math.max(46, Math.min(h - 46, state.pointer.y)) : cy + Math.sin(t * 3.2) * 34;
  ctx.save();
  ctx.translate(cx, pinY);
  // 投影
  ctx.fillStyle = 'rgba(120, 74, 34, 0.18)';
  roundRectPath(ctx, -76, 8, 152, 16, 8);
  ctx.fill();
  // 左右手柄
  ctx.fillStyle = '#BA753C';
  ctx.strokeStyle = '#854B1D';
  ctx.lineWidth = 2;
  roundRectPath(ctx, -96, -5, 24, 14, 6);
  ctx.fill();
  ctx.stroke();
  roundRectPath(ctx, 72, -5, 24, 14, 6);
  ctx.fill();
  ctx.stroke();
  // 擀面杖主体
  const pinGrad = ctx.createLinearGradient(0, -11, 0, 13);
  pinGrad.addColorStop(0, '#F5D6A8');
  pinGrad.addColorStop(0.5, '#DCAC72');
  pinGrad.addColorStop(1, '#BA8349');
  ctx.fillStyle = pinGrad;
  roundRectPath(ctx, -74, -10, 148, 24, 9);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawShapeStage(ctx, w, h, cx, cy, bread, step, state, t) {
  drawBakeryTable(ctx, w, h, true);
  const prog = Math.min(100, state.progress || 0) / 100;

  ctx.save();
  ctx.translate(cx, cy);

  if (step.mode === 'shio-roll') {
    // 剩余未卷三角面片
    const rollY = lerp(-72, 46, prog);
    ctx.fillStyle = '#FFF4DC';
    ctx.strokeStyle = '#D8B788';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-48 * (1 - prog * 0.45), rollY);
    ctx.lineTo(48 * (1 - prog * 0.45), rollY);
    ctx.lineTo(10, 82);
    ctx.lineTo(-10, 82);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 冰黄油条
    if (state.coreAdded && prog < 0.35) {
      ctx.fillStyle = '#FCE076';
      ctx.strokeStyle = '#D5A738';
      ctx.lineWidth = 2;
      roundRectPath(ctx, -30, rollY - 12, 60, 16, 6);
      ctx.fill();
      ctx.stroke();
    }

    // 越卷越胖的海盐卷本体
    if (prog > 0.05) {
      const rw = lerp(34, 52, prog);
      const rh = lerp(13, 28, prog);
      ctx.fillStyle = '#FAF0D6';
      ctx.strokeStyle = '#C9A26E';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.ellipse(0, rollY, rw, rh, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // 层叠纹理
      ctx.beginPath();
      ctx.ellipse(0, rollY, rw * 0.62, rh * 0.92, 0, 0, Math.PI * 2);
      ctx.stroke();
      if (prog > 0.78) drawCuteFace(ctx, 0, rollY + 2, 0.72, 'happy');
    }

    // 向下卷动箭头提示
    if (prog < 0.85 && (state.coreAdded || !step.needsCore)) {
      const ay = rollY + 28 + Math.sin(t * 4) * 5;
      ctx.fillStyle = '#D47834';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('↓ 手指顺着向下卷起 ↓', 0, ay + 24);
    }
  } else if (step.mode === 'croissant-roll') {
    // 倒着从底部向上卷出法式牛角
    const rollY = lerp(74, -18, prog);
    ctx.fillStyle = '#FFF1CE';
    ctx.strokeStyle = '#D5AD6F';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -86);
    ctx.lineTo(56 * (1 - prog * 0.35), rollY);
    ctx.lineTo(-56 * (1 - prog * 0.35), rollY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (prog > 0.05) {
      drawBreadIcon(ctx, 0, rollY, lerp(0.5, 0.92, prog), 'croissant', {
        brownness: 0.12,
        cuteFace: prog > 0.8,
        faceMood: 'happy'
      });
    }
    if (prog < 0.85) {
      ctx.fillStyle = '#D47834';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('↑ 从底边向上轻柔卷起 ↑', 0, -96);
    }
  } else if (step.mode === 'spiral-slice') {
    // 阶段1：卷成长筒 (0~55%)，阶段2：横切3刀变4块肉桂卷 (55%~100%)
    if (prog < 0.55) {
      const p1 = prog / 0.55;
      const topEdge = -64;
      const rollY = lerp(66, -16, p1);
      // 抹了肉桂糖的面片
      ctx.fillStyle = '#A86232';
      ctx.strokeStyle = '#D5B07E';
      ctx.lineWidth = 3;
      roundRectPath(ctx, -84, topEdge, 168, Math.max(12, rollY - topEdge), 10);
      ctx.fill();
      ctx.stroke();
      // 卷筒
      ctx.fillStyle = '#FAF0D8';
      ctx.strokeStyle = '#C9A26E';
      roundRectPath(ctx, -88, rollY - 18, 176, lerp(24, 42, p1), 16);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#D47834';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('↑ 向上卷成肉桂长筒 ↑', 0, -78);
    } else {
      const cuts = state.cutsDone || 0;
      const slicePositions = [-44, 0, 44];
      // 画4段螺旋卷
      const gap = cuts * 4;
      for (let i = 0; i < 4; i++) {
        const sx = -66 + i * 44 + (i - 1.5) * gap;
        ctx.fillStyle = '#FAF0D8';
        ctx.strokeStyle = '#C8A06C';
        ctx.lineWidth = 2.5;
        roundRectPath(ctx, sx - 20, -28, 40, 56, 12);
        ctx.fill();
        ctx.stroke();
        // 肉桂切面螺旋点缀
        ctx.strokeStyle = '#8A481E';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(sx, 0, 10, 0, Math.PI * 1.7);
        ctx.stroke();
      }
      // 未切的虚线
      slicePositions.forEach((lx, idx) => {
        if (idx >= cuts) {
          ctx.strokeStyle = '#E06834';
          ctx.lineWidth = 2.5;
          ctx.setLineDash([5, 5]);
          ctx.beginPath();
          ctx.moveTo(lx, -56);
          ctx.lineTo(lx, 56);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      });
      if (cuts < 3) {
        ctx.fillStyle = '#D47834';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`✂️ 沿虚线上下划切（${cuts}/3 刀）`, 0, -74);
      }
    }
  } else {
    // 乡村欧包：画圈收圆拉紧表皮
    const r = lerp(64, 58, prog);
    ctx.fillStyle = '#F7EAD2';
    ctx.strokeStyle = '#CFAF82';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const a = (i / 40) * Math.PI * 2;
      const wobble = (1 - prog) * 10 * Math.sin(a * 5);
      const px = Math.cos(a) * (r + wobble);
      const py = Math.sin(a) * (r * 0.88 + wobble);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 张力高光
    ctx.fillStyle = `rgba(255, 255, 255, ${0.15 + prog * 0.4})`;
    ctx.beginPath();
    ctx.ellipse(-18, -18, 18, 9, -0.35, 0, Math.PI * 2);
    ctx.fill();

    if (prog > 0.72) drawCuteFace(ctx, 0, 4, 0.82, 'happy');

    if (prog < 0.85) {
      ctx.strokeStyle = 'rgba(212, 120, 52, 0.55)';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.arc(0, 0, 78, t % (Math.PI * 2), (t % (Math.PI * 2)) + Math.PI * 1.4);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#D47834';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('↻ 绕着面团画圈收圆 ↻', 0, 96);
    }
  }
  ctx.restore();
}

function drawToppingStage(ctx, w, h, cx, cy, bread, step, state, t) {
  drawBakeryTable(ctx, w, h, true);

  if (step.mode === 'water-salt') {
    // 海盐卷喷水 + 撒海盐
    drawBreadIcon(ctx, cx, cy + 4, 1.32, 'shio-pan', {
      brownness: 0.14,
      cuteFace: true,
      faceMood: 'happy'
    });

    // 喷水雾水珠
    if (state.sprayed) {
      ctx.fillStyle = 'rgba(135, 206, 250, 0.55)';
      [
        [-38, -14], [-14, -28], [18, -22], [40, -6], [-6, 12], [26, 8]
      ].forEach(([dx, dy]) => {
        ctx.beginPath();
        ctx.arc(cx + dx, cy + dy, 3.2, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // 用户精准撒上的每一粒粗海盐
    (state.saltPoints || []).forEach((pt) => {
      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.rotate(pt.rot || 0.3);
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#B8CBD6';
      ctx.lineWidth = 1.2;
      roundRectPath(ctx, -4, -3, 8, 6, 1.5);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });
  } else if (step.mode === 'egg-wash') {
    // 可颂薄刷蛋奶液
    const prog = Math.min(120, state.progress || 0);
    drawBreadIcon(ctx, cx, cy + 4, 1.35, 'croissant', {
      brownness: lerp(0.12, 0.42, Math.min(1, prog / 100)),
      cuteFace: true,
      faceMood: prog > step.overLimit ? 'dizzy' : 'happy'
    });

    // 蛋液光泽涂抹痕迹
    (state.brushStrokes || []).forEach((pt) => {
      ctx.fillStyle = 'rgba(255, 208, 72, 0.36)';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 14, 0, Math.PI * 2);
      ctx.fill();
    });

    // 羊毛刷跟随手指
    const bx = state.pointer ? state.pointer.x : cx + Math.sin(t * 3) * 44;
    const by = state.pointer ? state.pointer.y : cy - 18;
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(-0.45);
    ctx.fillStyle = '#C9894B';
    roundRectPath(ctx, -5, -42, 10, 32, 4);
    ctx.fill();
    ctx.fillStyle = '#E3D5C0';
    roundRectPath(ctx, -11, -12, 22, 16, 3);
    ctx.fill();
    ctx.fillStyle = '#F7C948';
    roundRectPath(ctx, -11, 0, 22, 6, 2);
    ctx.fill();
    ctx.restore();
  } else if (step.mode === 'cinnamon-spread') {
    // 肉桂卷面片抹黄油撒肉桂黑糖
    ctx.fillStyle = '#FFF4DC';
    ctx.strokeStyle = '#D8B788';
    ctx.lineWidth = 3;
    roundRectPath(ctx, cx - 96, cy - 64, 192, 128, 14);
    ctx.fill();
    ctx.stroke();

    // 绘制已涂抹的肉桂黄油糖点
    (state.brushStrokes || []).forEach((pt) => {
      ctx.fillStyle = 'rgba(155, 86, 40, 0.48)';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(110, 54, 20, 0.65)';
      ctx.beginPath();
      ctx.arc(pt.x + 5, pt.y - 4, 2.2, 0, Math.PI * 2);
      ctx.arc(pt.x - 6, pt.y + 5, 2, 0, Math.PI * 2);
      ctx.fill();
    });

    if ((state.progress || 0) < 30) {
      ctx.fillStyle = '#B86A3B';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('👆 来回涂抹黄油与肉桂红糖', cx, cy + 84);
    }
  } else {
    // 乡村欧包：筛面粉 + 割包刀沿弧线划出耳朵
    ctx.save();
    ctx.translate(cx, cy + 4);
    ctx.fillStyle = '#F4E5CA';
    ctx.strokeStyle = '#CFAF82';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, 0, 74, 54, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 雪白面粉层
    if (state.dusted) {
      ctx.fillStyle = 'rgba(255, 253, 248, 0.72)';
      ctx.beginPath();
      ctx.ellipse(0, -4, 62, 42, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // 割包引导弧线
    ctx.strokeStyle = 'rgba(212, 120, 52, 0.58)';
    ctx.lineWidth = 3;
    ctx.setLineDash([7, 6]);
    ctx.beginPath();
    ctx.moveTo(-42, -8);
    ctx.quadraticCurveTo(0, -34, 42, -8);
    ctx.stroke();
    ctx.setLineDash([]);

    // 用户真实划出的割包切口
    const sp = Math.min(1, (state.scoreProgress || 0) / 100);
    if (sp > 0.04) {
      ctx.strokeStyle = '#C9985A';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-42, -8);
      const endX = lerp(-42, 42, sp);
      const ctrlY = lerp(-8, -34, sp);
      ctx.quadraticCurveTo(lerp(-42, 0, sp), ctrlY, endX, lerp(-8, -8, sp));
      ctx.stroke();

      ctx.strokeStyle = '#FFF8EC';
      ctx.lineWidth = 3.5;
      ctx.stroke();
    }

    drawCuteFace(ctx, 0, 18, 0.8, 'happy');
    ctx.restore();

    // 割包刀跟随手指
    if (state.pointer) {
      ctx.save();
      ctx.translate(state.pointer.x, state.pointer.y);
      ctx.rotate(-0.6);
      ctx.fillStyle = '#B8743B';
      roundRectPath(ctx, 4, -4, 34, 8, 4);
      ctx.fill();
      ctx.fillStyle = '#E4ECF2';
      ctx.strokeStyle = '#8FA0AD';
      ctx.lineWidth = 1.5;
      roundRectPath(ctx, -14, -7, 20, 14, 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }
}

function drawOvenStage(ctx, w, h, cx, cy, bread, step, state, t) {
  ctx.fillStyle = '#F7EAD8';
  ctx.fillRect(0, 0, w, h);

  const ovenW = w - 28;
  const ovenH = h - 22;
  const ox = 14;
  const oy = 11;

  // 复古奶油色石板烤箱外壳
  ctx.fillStyle = '#FFF7EA';
  ctx.strokeStyle = '#D5B289';
  ctx.lineWidth = 3.5;
  roundRectPath(ctx, ox, oy, ovenW, ovenH, 24);
  ctx.fill();
  ctx.stroke();

  // 顶部控制条装饰灯
  ctx.fillStyle = '#E8D5BC';
  roundRectPath(ctx, ox + 16, oy + 12, ovenW - 32, 26, 10);
  ctx.fill();

  const temp = state.temp !== undefined ? state.temp : step.defaultTemp;
  const time = state.time !== undefined ? state.time : step.defaultTime;
  const baking = !!state.isBaking;
  const bakeProgress = state.bakeProgress || 0; // 0..1

  // 指示灯
  ctx.fillStyle = baking ? '#F05B45' : '#85B378';
  ctx.beginPath();
  ctx.arc(ox + 34, oy + 25, 5.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#5C3A23';
  ctx.font = 'bold 12px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    baking
      ? `🔥 正在烘烤 ${temp}°C · ${Math.round(bakeProgress * time)}/${time} 分钟`
      : `预设 ${temp}°C · ${time} 分钟${state.steamOn ? ' · 💨蒸汽开启' : ''}`,
    cx + 6,
    oy + 29
  );

  // 烤箱玻璃视窗
  const winX = ox + 20;
  const winY = oy + 48;
  const winW = ovenW - 40;
  const winH = ovenH - 68;
  const heatGlow = baking ? 0.45 + 0.15 * Math.sin(t * 5) : 0.14;
  const winGrad = ctx.createLinearGradient(0, winY, 0, winY + winH);
  winGrad.addColorStop(0, `rgba(255, 130, 56, ${heatGlow})`);
  winGrad.addColorStop(0.5, '#543523');
  winGrad.addColorStop(1, `rgba(255, 118, 42, ${heatGlow * 0.9})`);

  ctx.fillStyle = winGrad;
  ctx.strokeStyle = '#704B34';
  ctx.lineWidth = 4;
  roundRectPath(ctx, winX, winY, winW, winH, 16);
  ctx.fill();
  ctx.stroke();

  // 顶部发红加热管
  if (baking) {
    ctx.strokeStyle = 'rgba(255, 116, 54, 0.85)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(winX + 20, winY + 14);
    ctx.lineTo(winX + winW - 20, winY + 14);
    ctx.stroke();
  }

  // 烤盘托架
  ctx.fillStyle = '#4B3A32';
  roundRectPath(ctx, winX + 18, winY + winH - 26, winW - 36, 9, 4);
  ctx.fill();

  // 计算烘烤实时上色（精准反映温度和时间是否过头/不足！）
  const idealMidTemp = (step.idealTempMin + step.idealTempMax) / 2;
  const idealMidTime = (step.idealTimeMin + step.idealTimeMax) / 2;
  const targetBrown = (temp / idealMidTemp) * (time / idealMidTime);
  const currentBrown = lerp(0.1, Math.min(1.5, targetBrown), bakeProgress);
  const riseScale = lerp(0.82, 1.12, Math.min(1, bakeProgress * 1.25));

  drawBreadIcon(ctx, cx, winY + winH - 54, riseScale, bread.id, {
    brownness: currentBrown,
    cuteFace: true,
    faceMood: currentBrown > 1.25 ? 'burnt' : baking ? 'bliss' : 'happy',
    steam: baking && state.steamOn,
    frosting: false,
    t
  });

  // 蒸汽雾气效果
  if (baking && state.steamOn) {
    ctx.fillStyle = `rgba(255, 255, 255, ${0.18 + 0.08 * Math.sin(t * 4)})`;
    roundRectPath(ctx, winX + 6, winY + 6, winW - 12, winH - 12, 12);
    ctx.fill();
  }

  // 玻璃斜高光
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(winX + 24, winY + 26);
  ctx.lineTo(winX + 60, winY + 62);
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
