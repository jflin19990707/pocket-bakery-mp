#!/usr/bin/env python3
"""
Render 9 cohesive, realistic, studio-lit Japanese culinary ingredient icons (200x200 PNG)
plus a 3x3 preview contact sheet using HTML5 Canvas 2D with pixel-level organic noise
and realistic soft studio lighting via headless Chrome.
"""
import os
import subprocess
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "assets", "images", "ingredients")
os.makedirs(OUT_DIR, exist_ok=True)
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

INGREDIENTS = [
    "flour",
    "wholewheat",
    "sugar",
    "yeast",
    "milk",
    "water",
    "salt",
    "butter",
    "egg",
    "creamcheese",
    "cream",
    "cocoa",
    "matcha",
    "oil",
    "chocolate",
    "coffee",
]

HTML_TEMPLATE = r"""<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  html, body { margin: 0; padding: 0; width: 200px; height: 200px; overflow: hidden; background: #FFFBF3; }
  canvas { display: block; width: 200px; height: 200px; }
</style>
</head>
<body>
<canvas id="c" width="400" height="400"></canvas>
<script>
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
const W = 400, H = 400, CX = 200, CY = 200;

let seed = 1337;
function rand() {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
}

function drawStudioBg() {
  const bg = ctx.createRadialGradient(135, 110, 20, 200, 200, 290);
  bg.addColorStop(0, '#FFFDF9');
  bg.addColorStop(0.65, '#FDF6EA');
  bg.addColorStop(1, '#F3E7D4');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
}

function softShadow(x, y, rx, ry, alpha = 0.22, blur = 18) {
  ctx.save();
  ctx.filter = `blur(${blur}px)`;
  ctx.fillStyle = `rgba(102, 66, 34, ${alpha})`;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawCeramicDish(cx, cy, rx, ry, rimColor = '#D8C5AE') {
  softShadow(cx + 8, cy + 20, rx * 1.02, ry * 0.95, 0.24, 16);
  // Outer stoneware body
  const outer = ctx.createLinearGradient(cx - rx, cy - ry, cx + rx, cy + ry);
  outer.addColorStop(0, '#FFFFFF');
  outer.addColorStop(0.55, '#F2EAE0');
  outer.addColorStop(1, '#CFC0AC');
  ctx.fillStyle = outer;
  ctx.beginPath();
  ctx.ellipse(cx, cy + 12, rx, ry * 0.94, 0, 0, Math.PI * 2);
  ctx.fill();

  // Top rim
  ctx.fillStyle = '#FFFDF9';
  ctx.strokeStyle = rimColor;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Concave interior shadow
  const inner = ctx.createRadialGradient(cx + rx * 0.18, cy + ry * 0.18, 10, cx, cy, rx * 0.9);
  inner.addColorStop(0, '#FCF8F1');
  inner.addColorStop(0.72, '#EAE0D2');
  inner.addColorStop(1, '#D3C3AE');
  ctx.fillStyle = inner;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx * 0.87, ry * 0.84, 0, 0, Math.PI * 2);
  ctx.fill();

  // Subtle clay speckles on ceramic
  for (let i = 0; i < 45; i++) {
    const a = rand() * Math.PI * 2;
    const d = 0.86 + rand() * 0.12;
    ctx.fillStyle = 'rgba(135, 104, 74, 0.25)';
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * rx * d, cy + Math.sin(a) * ry * d, 1.1 + rand() * 1.1, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawWoodScoop(cx, cy, angle = -0.35) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  // Handle shadow
  ctx.save();
  ctx.filter = 'blur(8px)';
  ctx.fillStyle = 'rgba(92, 56, 26, 0.24)';
  ctx.beginPath();
  ctx.roundRect(45, -8, 95, 24, 12);
  ctx.fill();
  ctx.restore();

  // Wooden handle
  const hg = ctx.createLinearGradient(40, -14, 40, 14);
  hg.addColorStop(0, '#E3B986');
  hg.addColorStop(0.45, '#C89258');
  hg.addColorStop(1, '#966130');
  ctx.fillStyle = hg;
  ctx.beginPath();
  ctx.roundRect(42, -11, 92, 22, 11);
  ctx.fill();

  // Wood scoop bowl
  const bg = ctx.createRadialGradient(-16, -16, 8, 0, 0, 68);
  bg.addColorStop(0, '#E8C292');
  bg.addColorStop(0.65, '#C58F56');
  bg.addColorStop(1, '#8D5829');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.ellipse(-6, 0, 64, 54, 0, 0, Math.PI * 2);
  ctx.fill();

  // Inner carved wood cavity
  const cg = ctx.createRadialGradient(8, 8, 6, -6, 0, 52);
  cg.addColorStop(0, '#B9824A');
  cg.addColorStop(0.75, '#D8AB76');
  cg.addColorStop(1, '#8A5426');
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.ellipse(-8, 0, 52, 43, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawFlour(isWholeWheat) {
  seed = isWholeWheat ? 909 : 101;
  // Soft powdery halo spilled around base
  const spill = ctx.createRadialGradient(CX - 10, CY + 26, 20, CX - 10, CY + 26, 155);
  spill.addColorStop(0, isWholeWheat ? 'rgba(226, 200, 165, 0.65)' : 'rgba(255, 253, 249, 0.92)');
  spill.addColorStop(0.65, isWholeWheat ? 'rgba(226, 200, 165, 0.22)' : 'rgba(255, 252, 246, 0.4)');
  spill.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = spill;
  ctx.beginPath();
  ctx.ellipse(CX - 10, CY + 26, 155, 112, 0, 0, Math.PI * 2);
  ctx.fill();

  // Scattered flour dust specks
  for (let i = 0; i < 240; i++) {
    const a = rand() * Math.PI * 2;
    const d = Math.pow(rand(), 0.6) * 145;
    const px = CX - 8 + Math.cos(a) * d;
    const py = CY + 22 + Math.sin(a) * d * 0.72;
    ctx.fillStyle = isWholeWheat
      ? (rand() < 0.35 ? 'rgba(135, 90, 48, 0.5)' : 'rgba(232, 208, 176, 0.65)')
      : 'rgba(255, 254, 250, 0.85)';
    ctx.beginPath();
    ctx.arc(px, py, 0.8 + rand() * 2.1, 0, Math.PI * 2);
    ctx.fill();
  }

  // Wooden scoop behind/under mound
  softShadow(CX + 2, CY + 42, 118, 66, 0.22, 16);
  drawWoodScoop(CX + 14, CY + 12, -0.32);

  // Sculpted realistic 3D flour cone mound
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(CX - 115, CY + 48);
  ctx.bezierCurveTo(CX - 98, CY - 24, CX - 42, CY - 96, CX - 6, CY - 102);
  ctx.bezierCurveTo(CX + 38, CY - 94, CX + 88, CY - 16, CX + 104, CY + 48);
  ctx.bezierCurveTo(CX + 56, CY + 82, CX - 62, CY + 82, CX - 115, CY + 48);
  ctx.closePath();

  const mg = ctx.createRadialGradient(CX - 34, CY - 44, 12, CX, CY + 4, 130);
  if (isWholeWheat) {
    mg.addColorStop(0, '#F6E8D3');
    mg.addColorStop(0.55, '#E2C69E');
    mg.addColorStop(0.88, '#C8A274');
    mg.addColorStop(1, '#B1885A');
  } else {
    mg.addColorStop(0, '#FFFFFF');
    mg.addColorStop(0.55, '#FAF4E8');
    mg.addColorStop(0.88, '#EAE0CF');
    mg.addColorStop(1, '#D8CBB8');
  }
  ctx.fillStyle = mg;
  ctx.fill();
  ctx.clip();

  // Sifted soft folds & micro grain texture
  for (let i = 0; i < 800; i++) {
    const px = CX - 115 + rand() * 225;
    const py = CY - 105 + rand() * 195;
    if (isWholeWheat) {
      const r = rand();
      ctx.fillStyle = r < 0.24 ? 'rgba(116, 72, 32, 0.65)'
        : r < 0.55 ? 'rgba(166, 116, 66, 0.45)'
        : 'rgba(255, 248, 236, 0.45)';
      ctx.beginPath();
      ctx.ellipse(px, py, 1.2 + rand() * 2.2, 0.8 + rand() * 1.4, rand() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = rand() < 0.5 ? 'rgba(255,255,255,0.55)' : 'rgba(206, 192, 172, 0.28)';
      ctx.beginPath();
      ctx.arc(px, py, 0.8 + rand() * 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawSugar() {
  seed = 202;
  drawCeramicDish(CX, CY + 24, 126, 94);

  // Crystalline sugar mound
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(CX - 94, CY + 36);
  ctx.bezierCurveTo(CX - 76, CY - 28, CX - 30, CY - 82, CX, CY - 86);
  ctx.bezierCurveTo(CX + 34, CY - 80, CX + 76, CY - 22, CX + 94, CY + 36);
  ctx.bezierCurveTo(CX + 46, CY + 68, CX - 46, CY + 68, CX - 94, CY + 36);
  ctx.closePath();

  const sg = ctx.createRadialGradient(CX - 28, CY - 34, 8, CX, CY + 8, 112);
  sg.addColorStop(0, '#FFFFFF');
  sg.addColorStop(0.65, '#F9F7F3');
  sg.addColorStop(1, '#E3DDD2');
  ctx.fillStyle = sg;
  ctx.fill();
  ctx.clip();

  // Hundreds of faceted sparkling caster sugar crystals
  for (let i = 0; i < 650; i++) {
    const px = CX - 96 + rand() * 192;
    const py = CY - 88 + rand() * 160;
    const sz = 1.6 + rand() * 2.4;
    const bright = rand();
    ctx.fillStyle = bright > 0.72
      ? 'rgba(255, 255, 255, 0.98)'
      : bright > 0.35
        ? 'rgba(232, 236, 240, 0.62)'
        : 'rgba(198, 194, 188, 0.42)';
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(rand() * Math.PI);
    ctx.fillRect(-sz / 2, -sz / 2, sz, sz);
    ctx.restore();
  }
  ctx.restore();

  // Tiny sunlit specular glints
  [[CX - 26, CY - 34, 9], [CX + 18, CY - 16, 7], [CX - 6, CY + 12, 6]].forEach(([x, y, r]) => {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.lineTo(x + 2, y - 2);
    ctx.lineTo(x + r, y);
    ctx.lineTo(x + 2, y + 2);
    ctx.lineTo(x, y + r);
    ctx.lineTo(x - 2, y + 2);
    ctx.lineTo(x - r, y);
    ctx.lineTo(x - 2, y - 2);
    ctx.closePath();
    ctx.fill();
  });
}

function drawYeast() {
  seed = 303;
  softShadow(CX + 4, CY + 36, 118, 62, 0.22, 16);
  drawWoodScoop(CX - 6, CY + 12, -0.34);

  // Mound of realistic granular instant dry yeast pellets
  const pellets = [];
  for (let i = 0; i < 420; i++) {
    const a = rand() * Math.PI * 2;
    const d = Math.pow(rand(), 0.62);
    const rx = 74 * d;
    const ry = 56 * d;
    const heightLift = (1 - d) * 34;
    pellets.push({
      x: CX - 18 + Math.cos(a) * rx,
      y: CY + 16 + Math.sin(a) * ry - heightLift,
      rot: rand() * Math.PI,
      len: 7 + rand() * 5,
      rad: 2.2 + rand() * 1.1,
      shade: rand()
    });
  }
  pellets.sort((a, b) => a.y - b.y);

  pellets.forEach((p) => {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    // Micro shadow
    ctx.fillStyle = 'rgba(110, 76, 36, 0.34)';
    ctx.beginPath();
    ctx.roundRect(-p.len / 2 + 1, -p.rad + 1.5, p.len, p.rad * 2, p.rad);
    ctx.fill();
    // Yeast granule gradient
    const g = ctx.createLinearGradient(0, -p.rad, 0, p.rad);
    g.addColorStop(0, p.shade > 0.5 ? '#EBD2A3' : '#E0C18C');
    g.addColorStop(0.55, p.shade > 0.5 ? '#CFA66A' : '#C19555');
    g.addColorStop(1, '#9E7339');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.roundRect(-p.len / 2, -p.rad, p.len, p.rad * 2, p.rad);
    ctx.fill();
    ctx.restore();
  });
}

function drawSalt() {
  seed = 404;
  drawCeramicDish(CX, CY + 22, 122, 92, '#C8B8A2');

  // Translucent faceted Maldon pyramid sea salt crystals
  const crystals = [];
  for (let i = 0; i < 115; i++) {
    const a = rand() * Math.PI * 2;
    const d = Math.pow(rand(), 0.65);
    crystals.push({
      x: CX + Math.cos(a) * 82 * d,
      y: CY + 18 + Math.sin(a) * 56 * d - (1 - d) * 26,
      s: 9 + rand() * 12,
      rot: rand() * Math.PI * 2
    });
  }
  crystals.sort((a, b) => a.y - b.y);

  crystals.forEach((c) => {
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(c.rot);
    // Drop shadow
    ctx.fillStyle = 'rgba(130, 122, 112, 0.22)';
    ctx.beginPath();
    ctx.moveTo(2, -c.s * 0.7 + 3);
    ctx.lineTo(c.s * 0.8 + 2, 3);
    ctx.lineTo(2, c.s * 0.6 + 3);
    ctx.lineTo(-c.s * 0.8 + 2, 3);
    ctx.closePath();
    ctx.fill();

    // Faceted translucent crystal body
    ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
    ctx.beginPath();
    ctx.moveTo(0, -c.s * 0.72);
    ctx.lineTo(c.s * 0.82, 0);
    ctx.lineTo(0, c.s * 0.62);
    ctx.lineTo(-c.s * 0.82, 0);
    ctx.closePath();
    ctx.fill();

    // Cool refracted crystal facet
    ctx.fillStyle = 'rgba(204, 224, 236, 0.48)';
    ctx.beginPath();
    ctx.moveTo(0, -c.s * 0.72);
    ctx.lineTo(c.s * 0.82, 0);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();
  });
}

function drawButter() {
  seed = 505;
  // Unbleached parchment paper square underneath
  softShadow(CX + 4, CY + 40, 126, 72, 0.16, 16);
  ctx.save();
  ctx.translate(CX, CY + 24);
  ctx.rotate(-0.08);
  const pg = ctx.createLinearGradient(-120, -80, 120, 80);
  pg.addColorStop(0, '#FFFDF7');
  pg.addColorStop(1, '#F1E5D0');
  ctx.fillStyle = pg;
  ctx.strokeStyle = '#DFCDBA';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-124, -68);
  ctx.quadraticCurveTo(0, -78, 126, -60);
  ctx.quadraticCurveTo(132, 10, 118, 76);
  ctx.quadraticCurveTo(0, 84, -126, 70);
  ctx.quadraticCurveTo(-132, 0, -124, -68);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  function drawButterCube(cx, cy, w, h, d, angle) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    softShadow(6, h * 0.45, w * 0.65, h * 0.35, 0.24, 10);

    // Top glossy creamy face
    const topG = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
    topG.addColorStop(0, '#FFF8CB');
    topG.addColorStop(0.55, '#FBE58C');
    topG.addColorStop(1, '#F1CE66');
    ctx.fillStyle = topG;
    ctx.beginPath();
    ctx.moveTo(-w / 2, -d * 0.4);
    ctx.lineTo(0, -h * 0.72);
    ctx.lineTo(w / 2, -d * 0.4);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fill();

    // Left sunlit face
    const leftG = ctx.createLinearGradient(-w / 2, -d * 0.4, 0, h * 0.55);
    leftG.addColorStop(0, '#F7DC76');
    leftG.addColorStop(1, '#DFB648');
    ctx.fillStyle = leftG;
    ctx.beginPath();
    ctx.moveTo(-w / 2, -d * 0.4);
    ctx.lineTo(0, 0);
    ctx.lineTo(0, h * 0.64);
    ctx.lineTo(-w / 2, h * 0.26);
    ctx.closePath();
    ctx.fill();

    // Right shaded face
    const rightG = ctx.createLinearGradient(0, 0, w / 2, h * 0.55);
    rightG.addColorStop(0, '#E3B94C');
    rightG.addColorStop(1, '#C5952C');
    ctx.fillStyle = rightG;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w / 2, -d * 0.4);
    ctx.lineTo(w / 2, h * 0.26);
    ctx.lineTo(0, h * 0.64);
    ctx.closePath();
    ctx.fill();

    // Soft butter knife bevel highlight along top ridge
    ctx.strokeStyle = 'rgba(255, 255, 240, 0.85)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-w / 2 + 4, -d * 0.4 + 1);
    ctx.lineTo(0, -1);
    ctx.lineTo(w / 2 - 4, -d * 0.4 + 1);
    ctx.stroke();
    ctx.restore();
  }

  drawButterCube(CX - 46, CY - 14, 94, 72, 56, -0.05);
  drawButterCube(CX + 50, CY - 8, 86, 66, 52, 0.08);
  drawButterCube(CX + 2, CY + 36, 98, 74, 58, -0.02);
}

function drawGlassPitcher(isMilk) {
  seed = isMilk ? 606 : 707;
  softShadow(CX + 6, CY + 116, 98, 28, 0.22, 16);

  // Glass handle on right
  ctx.strokeStyle = 'rgba(182, 206, 222, 0.82)';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(CX + 78, CY + 6, 46, -Math.PI * 0.45, Math.PI * 0.45);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.88)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(CX + 76, CY + 4, 46, -Math.PI * 0.4, Math.PI * 0.35);
  ctx.stroke();

  // Pitcher glass silhouette path
  function pitcherPath() {
    ctx.beginPath();
    ctx.moveTo(CX - 76, CY - 88);
    ctx.bezierCurveTo(CX - 94, CY - 82, CX - 78, CY - 58, CX - 74, CY - 42);
    ctx.bezierCurveTo(CX - 92, CY + 18, CX - 92, CY + 82, CX - 66, CY + 112);
    ctx.bezierCurveTo(CX - 28, CY + 128, CX + 28, CY + 128, CX + 66, CY + 112);
    ctx.bezierCurveTo(CX + 90, CY + 82, CX + 90, CY + 18, CX + 74, CY - 42);
    ctx.lineTo(CX + 76, CY - 88);
    ctx.closePath();
  }

  // Outer clear glass base tint
  ctx.save();
  pitcherPath();
  const glassBg = ctx.createLinearGradient(CX - 86, 0, CX + 86, 0);
  glassBg.addColorStop(0, 'rgba(208, 228, 240, 0.42)');
  glassBg.addColorStop(0.3, 'rgba(255, 255, 255, 0.28)');
  glassBg.addColorStop(0.75, 'rgba(230, 242, 249, 0.22)');
  glassBg.addColorStop(1, 'rgba(182, 208, 226, 0.48)');
  ctx.fillStyle = glassBg;
  ctx.fill();
  ctx.clip();

  // Liquid volume inside
  const liqTop = CY - 26;
  const liqGrad = ctx.createLinearGradient(CX - 85, liqTop, CX + 85, CY + 120);
  if (isMilk) {
    liqGrad.addColorStop(0, '#FFFFFF');
    liqGrad.addColorStop(0.5, '#FDFBF4');
    liqGrad.addColorStop(0.85, '#EDE5D6');
    liqGrad.addColorStop(1, '#DCD2C0');
  } else {
    liqGrad.addColorStop(0, 'rgba(214, 242, 255, 0.65)');
    liqGrad.addColorStop(0.5, 'rgba(176, 224, 248, 0.48)');
    liqGrad.addColorStop(1, 'rgba(130, 196, 232, 0.62)');
  }
  ctx.fillStyle = liqGrad;
  ctx.fillRect(CX - 100, liqTop, 200, 170);

  // Liquid surface meniscus ellipse
  const menGrad = ctx.createRadialGradient(CX - 20, liqTop - 4, 8, CX, liqTop, 82);
  if (isMilk) {
    menGrad.addColorStop(0, '#FFFFFF');
    menGrad.addColorStop(1, '#F1EBDD');
  } else {
    menGrad.addColorStop(0, 'rgba(255, 255, 255, 0.82)');
    menGrad.addColorStop(1, 'rgba(165, 220, 248, 0.55)');
  }
  ctx.fillStyle = menGrad;
  ctx.beginPath();
  ctx.ellipse(CX, liqTop, 78, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Measuring ticks for water measuring cup
  if (!isMilk) {
    ctx.strokeStyle = 'rgba(104, 146, 176, 0.55)';
    ctx.lineWidth = 2.2;
    [CY + 6, CY + 36, CY + 66, CY + 94].forEach((ty, idx) => {
      ctx.beginPath();
      ctx.moveTo(CX - 48, ty);
      ctx.lineTo(CX - (idx % 2 === 0 ? 18 : 30), ty);
      ctx.stroke();
    });
  }

  // Thick glass specular vertical highlight streaks
  ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.beginPath();
  ctx.roundRect(CX - 62, CY - 70, 16, 166, 8);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.beginPath();
  ctx.roundRect(CX + 46, CY - 60, 10, 152, 5);
  ctx.fill();

  // Cold condensation droplets on milk pitcher
  if (isMilk) {
    for (let i = 0; i < 24; i++) {
      const dx = CX - 60 + rand() * 120;
      const dy = CY - 8 + rand() * 105;
      const dr = 2 + rand() * 3.2;
      ctx.fillStyle = 'rgba(186, 208, 222, 0.45)';
      ctx.beginPath();
      ctx.arc(dx + 1, dy + 1.5, dr, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.beginPath();
      ctx.arc(dx - dr * 0.25, dy - dr * 0.25, dr * 0.45, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // Glass outline & rim ellipse
  pitcherPath();
  ctx.strokeStyle = 'rgba(162, 192, 210, 0.85)';
  ctx.lineWidth = 3.2;
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(CX, CY - 88, 76, 18, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(162, 192, 210, 0.72)';
  ctx.lineWidth = 1.8;
  ctx.stroke();
}

function drawEgg() {
  seed = 808;
  drawCeramicDish(CX, CY + 14, 126, 106, '#D6C6B4');

  // Glossy translucent viscous egg white (albumen)
  const alb = ctx.createRadialGradient(CX - 12, CY + 6, 18, CX, CY + 14, 102);
  alb.addColorStop(0, 'rgba(255, 253, 245, 0.88)');
  alb.addColorStop(0.68, 'rgba(248, 241, 222, 0.65)');
  alb.addColorStop(1, 'rgba(232, 222, 198, 0.15)');
  ctx.fillStyle = alb;
  ctx.beginPath();
  ctx.ellipse(CX + 2, CY + 16, 94, 74, 0.08, 0, Math.PI * 2);
  ctx.fill();

  // Soft albumen highlight crescent
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.82)';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(CX, CY + 16, 72, Math.PI * 1.1, Math.PI * 1.48);
  ctx.stroke();

  // Yolk shadow on white
  softShadow(CX + 8, CY + 22, 54, 48, 0.28, 12);

  // Plump glossy golden-orange yolk
  const yg = ctx.createRadialGradient(CX - 18, CY - 10, 6, CX, CY + 10, 58);
  yg.addColorStop(0, '#FFE474');
  yg.addColorStop(0.35, '#FFB834');
  yg.addColorStop(0.75, '#EB8714');
  yg.addColorStop(1, '#C65E08');
  ctx.fillStyle = yg;
  ctx.beginPath();
  ctx.ellipse(CX, CY + 10, 54, 49, 0, 0, Math.PI * 2);
  ctx.fill();

  // Bright natural window reflection on yolk dome
  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.beginPath();
  ctx.ellipse(CX - 20, CY - 12, 16, 8.5, -0.52, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.beginPath();
  ctx.arc(CX - 34, CY + 2, 4.2, 0, Math.PI * 2);
  ctx.fill();
}

function drawPowderVariant(kind) {
  seed = kind === 'matcha' ? 1111 : 1212;
  const isMatcha = kind === 'matcha';
  const spill = ctx.createRadialGradient(CX - 10, CY + 26, 20, CX - 10, CY + 26, 155);
  spill.addColorStop(0, isMatcha ? 'rgba(116, 158, 76, 0.45)' : 'rgba(96, 56, 36, 0.42)');
  spill.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = spill;
  ctx.beginPath();
  ctx.ellipse(CX - 10, CY + 26, 150, 108, 0, 0, Math.PI * 2);
  ctx.fill();

  softShadow(CX + 2, CY + 42, 118, 66, 0.22, 16);
  drawWoodScoop(CX + 14, CY + 12, -0.32);

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(CX - 110, CY + 46);
  ctx.bezierCurveTo(CX - 94, CY - 22, CX - 40, CY - 92, CX - 4, CY - 98);
  ctx.bezierCurveTo(CX + 36, CY - 90, CX + 84, CY - 14, CX + 100, CY + 46);
  ctx.bezierCurveTo(CX + 52, CY + 78, CX - 58, CY + 78, CX - 110, CY + 46);
  ctx.closePath();

  const mg = ctx.createRadialGradient(CX - 30, CY - 40, 12, CX, CY + 4, 126);
  if (isMatcha) {
    mg.addColorStop(0, '#96BF5E');
    mg.addColorStop(0.55, '#6F9B3D');
    mg.addColorStop(1, '#496E23');
  } else {
    mg.addColorStop(0, '#7D4B32');
    mg.addColorStop(0.55, '#59311E');
    mg.addColorStop(1, '#3B1E11');
  }
  ctx.fillStyle = mg;
  ctx.fill();
  ctx.clip();

  for (let i = 0; i < 700; i++) {
    const px = CX - 112 + rand() * 220;
    const py = CY - 100 + rand() * 185;
    ctx.fillStyle = isMatcha
      ? (rand() < 0.5 ? 'rgba(176, 212, 118, 0.35)' : 'rgba(52, 82, 24, 0.35)')
      : (rand() < 0.5 ? 'rgba(138, 86, 58, 0.35)' : 'rgba(40, 18, 8, 0.4)');
    ctx.beginPath();
    ctx.arc(px, py, 0.9 + rand() * 1.9, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawCreamCheese() {
  seed = 1313;
  drawCeramicDish(CX, CY + 20, 126, 96, '#D8C8B4');
  // Smooth whipped/softened ivory cream cheese swirl mound
  const cg = ctx.createRadialGradient(CX - 26, CY - 18, 10, CX, CY + 8, 98);
  cg.addColorStop(0, '#FFFFFF');
  cg.addColorStop(0.58, '#FCF6E8');
  cg.addColorStop(1, '#DFD2BC');
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.ellipse(CX, CY + 10, 88, 62, 0, 0, Math.PI * 2);
  ctx.fill();

  // Spatula swoop ridges
  ctx.strokeStyle = 'rgba(208, 194, 170, 0.7)';
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(CX - 4, CY + 8, 52, Math.PI * 0.95, Math.PI * 1.95);
  ctx.stroke();
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(CX - 4, CY + 5, 48, Math.PI * 1.0, Math.PI * 1.85);
  ctx.stroke();
}

function drawLiquidCup(kind) {
  seed = kind === 'oil' ? 1414 : kind === 'coffee' ? 1515 : 1616;
  softShadow(CX + 6, CY + 112, 92, 26, 0.22, 15);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(CX - 72, CY - 78, 144, 188, [12, 12, 54, 54]);
  const gBg = ctx.createLinearGradient(CX - 72, 0, CX + 72, 0);
  gBg.addColorStop(0, 'rgba(206, 224, 236, 0.45)');
  gBg.addColorStop(0.5, 'rgba(255, 255, 255, 0.25)');
  gBg.addColorStop(1, 'rgba(182, 204, 220, 0.48)');
  ctx.fillStyle = gBg;
  ctx.fill();
  ctx.clip();

  const topY = CY - 18;
  const lg = ctx.createLinearGradient(0, topY, 0, CY + 110);
  if (kind === 'oil') {
    lg.addColorStop(0, '#FCE992');
    lg.addColorStop(0.6, '#F2CA4B');
    lg.addColorStop(1, '#D8A422');
  } else if (kind === 'coffee') {
    lg.addColorStop(0, '#BA7B43'); // golden espresso crema
    lg.addColorStop(0.18, '#4E2814');
    lg.addColorStop(1, '#241006');
  } else {
    // heavy cream
    lg.addColorStop(0, '#FFFDF7');
    lg.addColorStop(0.6, '#F8EFE0');
    lg.addColorStop(1, '#E5D6BE');
  }
  ctx.fillStyle = lg;
  ctx.fillRect(CX - 80, topY, 160, 140);

  ctx.fillStyle = kind === 'oil' ? '#FFF4B8' : kind === 'coffee' ? '#C98A4B' : '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(CX, topY, 68, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.beginPath();
  ctx.roundRect(CX - 56, CY - 62, 14, 150, 7);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = 'rgba(166, 192, 210, 0.85)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(CX - 72, CY - 78, 144, 188, [12, 12, 54, 54]);
  ctx.stroke();
}

function drawChocolate() {
  seed = 1717;
  drawCeramicDish(CX, CY + 22, 124, 94, '#D3C2AE');
  const chunks = [
    [-36, 12, 44, 32, -0.25], [28, 8, 42, 30, 0.32], [-4, -12, 46, 34, 0.12],
    [-22, 32, 38, 28, 0.45], [22, 30, 40, 28, -0.18]
  ];
  chunks.forEach(([ox, oy, w, h, rot]) => {
    ctx.save();
    ctx.translate(CX + ox, CY + oy);
    ctx.rotate(rot);
    softShadow(3, 8, w * 0.55, h * 0.5, 0.28, 6);
    const g = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
    g.addColorStop(0, '#5E341E');
    g.addColorStop(0.5, '#3D1E0F');
    g.addColorStop(1, '#261006');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.roundRect(-w / 2, -h / 2, w, h, 5);
    ctx.fill();
    ctx.strokeStyle = 'rgba(148, 96, 68, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-w * 0.34, -h * 0.3, w * 0.68, h * 0.6);
    ctx.restore();
  });
}

drawStudioBg();
const TARGET = "__TARGET__";
if (TARGET === 'flour') drawFlour(false);
else if (TARGET === 'wholewheat') drawFlour(true);
else if (TARGET === 'sugar') drawSugar();
else if (TARGET === 'yeast') drawYeast();
else if (TARGET === 'salt') drawSalt();
else if (TARGET === 'butter') drawButter();
else if (TARGET === 'milk') drawGlassPitcher(true);
else if (TARGET === 'water') drawGlassPitcher(false);
else if (TARGET === 'egg') drawEgg();
else if (TARGET === 'matcha') drawPowderVariant('matcha');
else if (TARGET === 'cocoa') drawPowderVariant('cocoa');
else if (TARGET === 'creamcheese') drawCreamCheese();
else if (TARGET === 'cream') drawLiquidCup('cream');
else if (TARGET === 'oil') drawLiquidCup('oil');
else if (TARGET === 'coffee') drawLiquidCup('coffee');
else if (TARGET === 'chocolate') drawChocolate();
</script>
</body>
</html>
"""

with tempfile.TemporaryDirectory() as tmpdir:
    for ing in INGREDIENTS:
        html_path = os.path.join(tmpdir, f"{ing}.html")
        out_path = os.path.join(OUT_DIR, f"{ing}.png")
        with open(html_path, "w", encoding="utf-8") as f:
            f.write(HTML_TEMPLATE.replace("__TARGET__", ing))
        subprocess.run(
            [
                CHROME,
                "--headless=new",
                "--disable-gpu",
                "--no-sandbox",
                "--window-size=200,200",
                "--hide-scrollbars",
                f"--screenshot={out_path}",
                f"file://{html_path}",
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )

    # Also build a 3x3 contact sheet in scratch dir so we can visually inspect all 9 icons at once!
    sheet_html = os.path.join(tmpdir, "sheet.html")
    imgs_html = "".join(
        f'<div class="cell"><img src="file://{os.path.join(OUT_DIR, ing + ".png")}" /><span>{ing}</span></div>'
        for ing in INGREDIENTS
    )
    with open(sheet_html, "w", encoding="utf-8") as f:
        f.write(
            f"""<!doctype html><html><body style="margin:0;background:#F4E8D6;font-family:sans-serif;">
            <div style="display:grid;grid-template-columns:repeat(3,180px);gap:12px;padding:12px;">
            {imgs_html}
            </div>
            <style>.cell{{background:#FFFBF3;border-radius:16px;padding:8px;text-align:center;}}
            .cell img{{width:160px;height:160px;border-radius:12px;display:block;margin:0 auto;}}
            .cell span{{font-size:13px;font-weight:700;color:#5C3920;}}</style></body></html>"""
        )
    sheet_png = "/Users/bytedance/.gemini/antigravity/brain/0bb22837-b8ac-4c8c-bbb1-fb9dac3db30a/scratch/ingredients_sheet.png"
    os.makedirs(os.path.dirname(sheet_png), exist_ok=True)
    subprocess.run(
        [
            CHROME,
            "--headless=new",
            "--disable-gpu",
            "--no-sandbox",
            "--window-size=600,660",
            "--hide-scrollbars",
            f"--screenshot={sheet_png}",
            f"file://{sheet_html}",
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

print("Rendered 9 ingredient icons to", OUT_DIR)
