const TAU = Math.PI * 2;

function fmt(n, digits = 2) {
  if (!Number.isFinite(n)) return "tidak terdefinisi";
  const rounded = Math.abs(n) < 0.00001 ? 0 : n;
  return rounded.toFixed(digits).replace(/\.?0+$/, "");
}

function byId(id) {
  return document.getElementById(id);
}

function drawGrid(ctx, w, h, scale = 28) {
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.strokeStyle = "#e4eaee";
  ctx.lineWidth = 1;
  for (let x = -w; x <= w; x += scale) {
    ctx.beginPath();
    ctx.moveTo(x, -h);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = -h; y <= h; y += scale) {
    ctx.beginPath();
    ctx.moveTo(-w, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.strokeStyle = "#9aa7b2";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-w, 0);
  ctx.lineTo(w, 0);
  ctx.moveTo(0, -h);
  ctx.lineTo(0, h);
  ctx.stroke();
  ctx.restore();
}

function arrow(ctx, x1, y1, x2, y2, color, label) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - 13 * Math.cos(angle - 0.45), y2 - 13 * Math.sin(angle - 0.45));
  ctx.lineTo(x2 - 13 * Math.cos(angle + 0.45), y2 - 13 * Math.sin(angle + 0.45));
  ctx.closePath();
  ctx.fill();
  if (label) {
    ctx.font = "700 16px Inter, sans-serif";
    ctx.fillText(label, x2 + 8, y2 - 8);
  }
}

function drawPoint(ctx, x, y, color, label) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, 5, 0, TAU);
  ctx.fill();
  if (label) {
    ctx.font = "700 14px Inter, sans-serif";
    ctx.fillText(label, x + 8, y - 8);
  }
}

function initHome() {
  const canvas = byId("homeCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let t = 0;
  function frame() {
    const w = canvas.width;
    const h = canvas.height;
    drawGrid(ctx, w, h, 36);
    ctx.save();
    ctx.translate(w / 2, h / 2);
    const ax = 125 * Math.cos(t);
    const ay = 88 * Math.sin(t * 0.8);
    const bx = 80 * Math.cos(t + 1.3);
    const by = 118 * Math.sin(t + 1.3);
    arrow(ctx, 0, 0, ax, -ay, "#0f766e", "a");
    arrow(ctx, 0, 0, bx, -by, "#b7791f", "b");
    arrow(ctx, 0, 0, ax + bx, -(ay + by), "#2563a7", "a+b");
    ctx.strokeStyle = "#c44d3c";
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = -280; x <= 280; x += 8) {
      const y = 0.008 * (x * x) - 65;
      if (x === -280) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    drawPoint(ctx, 0, -65, "#c44d3c", "limit");
    ctx.restore();
    t += 0.012;
    requestAnimationFrame(frame);
  }
  frame();
}

function initVector() {
  const canvas = byId("vectorCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const inputs = ["vecAx", "vecAy", "vecBx", "vecBy"].map(byId);
  const readout = byId("vectorReadout");

  function update() {
    const [ax, ay, bx, by] = inputs.map((input) => Number(input.value));
    const w = canvas.width;
    const h = canvas.height;
    const s = 28;
    drawGrid(ctx, w, h, s);
    ctx.save();
    ctx.translate(w / 2, h / 2);
    const A = { x: ax * s, y: -ay * s };
    const B = { x: bx * s, y: -by * s };
    const SUM = { x: (ax + bx) * s, y: -(ay + by) * s };
    arrow(ctx, 0, 0, A.x, A.y, "#0f766e", "a");
    arrow(ctx, 0, 0, B.x, B.y, "#b7791f", "b");
    arrow(ctx, 0, 0, SUM.x, SUM.y, "#2563a7", "a+b");
    const projectionDot = ax * bx + ay * by;
    const lenB2 = bx * bx + by * by;
    if (lenB2 > 0) {
      const k = projectionDot / lenB2;
      const px = k * bx * s;
      const py = -k * by * s;
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = "#c44d3c";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(A.x, A.y);
      ctx.lineTo(px, py);
      ctx.stroke();
      ctx.setLineDash([]);
      arrow(ctx, 0, 0, px, py, "#c44d3c", "proj");
    }
    ctx.restore();

    const lenA = Math.hypot(ax, ay);
    const lenB = Math.hypot(bx, by);
    const dot = ax * bx + ay * by;
    const angle = lenA && lenB ? Math.acos(Math.max(-1, Math.min(1, dot / (lenA * lenB)))) * 180 / Math.PI : NaN;
    const proj = lenB ? dot / lenB : NaN;
    const relation = dot === 0 ? "tegak lurus" : dot > 0 ? "sudut lancip" : "sudut tumpul";
    readout.innerHTML = `
      <div><strong>a</strong><br>(${ax}, ${ay}) dengan |a| = ${fmt(lenA)}</div>
      <div><strong>b</strong><br>(${bx}, ${by}) dengan |b| = ${fmt(lenB)}</div>
      <div><strong>a · b</strong><br>${fmt(dot)} → ${relation}</div>
      <div><strong>Sudut θ</strong><br>${fmt(angle)}°</div>
      <div><strong>a+b</strong><br>(${ax + bx}, ${ay + by})</div>
      <div><strong>Proyeksi skalar</strong><br>${fmt(proj)}</div>
    `;
  }
  inputs.forEach((input) => input.addEventListener("input", update));
  update();

  const button = byId("checkColinear");
  if (button) {
    button.addEventListener("click", () => {
      const ax = Number(byId("colAx").value);
      const ay = Number(byId("colAy").value);
      const bx = Number(byId("colBx").value);
      const by = Number(byId("colBy").value);
      const cross = ax * by - ay * bx;
      const result = byId("colinearResult");
      if (Math.abs(cross) < 0.00001) {
        const k = Math.abs(ax) > 0.00001 ? bx / ax : by / ay;
        result.textContent = `Segaris. Vektor b = ${fmt(k)} kali vektor a.`;
      } else {
        result.textContent = `Tidak segaris. Nilai silang 2D = ${fmt(cross)}, jadi rasionya tidak sama.`;
      }
    });
    button.click();
  }
}

function initTrig() {
  const canvas = byId("trigCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const slider = byId("angleSlider");
  const label = byId("angleLabel");
  const readout = byId("trigReadout");

  function drawTrig() {
    const deg = Number(slider.value);
    label.textContent = `${deg}°`;
    const rad = deg * Math.PI / 180;
    const w = canvas.width;
    const h = canvas.height;
    const r = 170;
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.strokeStyle = "#d7dde3";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = "#9aa7b2";
    ctx.beginPath();
    ctx.moveTo(-230, 0);
    ctx.lineTo(230, 0);
    ctx.moveTo(0, -210);
    ctx.lineTo(0, 210);
    ctx.stroke();
    const x = Math.cos(rad) * r;
    const y = -Math.sin(rad) * r;
    arrow(ctx, 0, 0, x, y, "#0f766e", "r=1");
    ctx.strokeStyle = "#b7791f";
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, 0);
    ctx.lineTo(0, 0);
    ctx.stroke();
    ctx.setLineDash([]);
    drawPoint(ctx, x, y, "#c44d3c", "(cos θ, sin θ)");
    ctx.fillStyle = "#1f2933";
    ctx.font = "700 16px Inter, sans-serif";
    ctx.fillText("cos θ", x / 2 - 22, 24);
    ctx.fillText("sin θ", x + 10, y / 2);
    ctx.restore();

    const sin = Math.sin(rad);
    const cos = Math.cos(rad);
    const tan = Math.abs(cos) < 0.00001 ? NaN : sin / cos;
    const quadrant = deg === 0 || deg === 360 ? "sumbu x positif" :
      deg === 90 ? "sumbu y positif" :
      deg === 180 ? "sumbu x negatif" :
      deg === 270 ? "sumbu y negatif" :
      deg < 90 ? "Kuadran I" :
      deg < 180 ? "Kuadran II" :
      deg < 270 ? "Kuadran III" : "Kuadran IV";
    readout.innerHTML = `
      <div><strong>sin θ</strong><br>${fmt(sin, 3)}</div>
      <div><strong>cos θ</strong><br>${fmt(cos, 3)}</div>
      <div><strong>tan θ</strong><br>${fmt(tan, 3)}</div>
      <div><strong>Posisi</strong><br>${quadrant}</div>
    `;
  }
  slider.addEventListener("input", drawTrig);
  drawTrig();

  const triCanvas = byId("triangleCanvas");
  const triCtx = triCanvas.getContext("2d");
  const sideA = byId("sideA");
  const sideB = byId("sideB");
  const angleC = byId("angleC");
  const areaReadout = byId("areaReadout");

  function drawTriangle() {
    const a = Number(sideA.value);
    const b = Number(sideB.value);
    const cDeg = Number(angleC.value);
    const cRad = cDeg * Math.PI / 180;
    const area = 0.5 * a * b * Math.sin(cRad);
    triCtx.clearRect(0, 0, triCanvas.width, triCanvas.height);
    const origin = { x: 90, y: 350 };
    const scale = 28;
    const p1 = { x: origin.x + b * scale, y: origin.y };
    const p2 = { x: origin.x + Math.cos(cRad) * a * scale, y: origin.y - Math.sin(cRad) * a * scale };
    triCtx.fillStyle = "rgba(15, 118, 110, 0.12)";
    triCtx.strokeStyle = "#0f766e";
    triCtx.lineWidth = 3;
    triCtx.beginPath();
    triCtx.moveTo(origin.x, origin.y);
    triCtx.lineTo(p1.x, p1.y);
    triCtx.lineTo(p2.x, p2.y);
    triCtx.closePath();
    triCtx.fill();
    triCtx.stroke();
    triCtx.fillStyle = "#1f2933";
    triCtx.font = "700 16px Inter, sans-serif";
    triCtx.fillText(`b = ${b}`, (origin.x + p1.x) / 2 - 20, origin.y + 24);
    triCtx.fillText(`a = ${a}`, (origin.x + p2.x) / 2 - 20, (origin.y + p2.y) / 2 - 8);
    triCtx.fillText(`C = ${cDeg}°`, origin.x + 18, origin.y - 18);
    areaReadout.textContent = `L = ½ × ${a} × ${b} × sin ${cDeg}° = ${fmt(area)} satuan luas.`;
  }
  [sideA, sideB, angleC].forEach((input) => input.addEventListener("input", drawTriangle));
  drawTriangle();

  byId("solveTrig").addEventListener("click", () => {
    const type = byId("trigType").value;
    const val = Number(byId("trigValue").value);
    let solutions = [];
    if (type === "sin") {
      if (val >= -1 && val <= 1) {
        const a = Math.asin(val) * 180 / Math.PI;
        solutions = [a >= 0 ? a : 360 + a, 180 - a].map((x) => (x + 360) % 360);
      }
    } else if (type === "cos") {
      if (val >= -1 && val <= 1) {
        const a = Math.acos(val) * 180 / Math.PI;
        solutions = [a, 360 - a].map((x) => (x + 360) % 360);
      }
    } else {
      const a = Math.atan(val) * 180 / Math.PI;
      solutions = [a, a + 180].map((x) => (x + 360) % 360);
    }
    const unique = [...new Set(solutions.map((x) => Math.round(x * 1000) / 1000))].sort((a, b) => a - b);
    byId("trigSolveResult").textContent = `Solusi: x = ${unique.map((x) => `${fmt(x, 3)}°`).join(", ")}.`;
  });
  byId("solveTrig").click();
}

function graphAxes(ctx, w, h, xScale, yScale) {
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.strokeStyle = "#e4eaee";
  ctx.lineWidth = 1;
  for (let x = -w; x <= w; x += xScale) {
    ctx.beginPath();
    ctx.moveTo(x, -h);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = -h; y <= h; y += yScale) {
    ctx.beginPath();
    ctx.moveTo(-w, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.strokeStyle = "#9aa7b2";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-w, 0);
  ctx.lineTo(w, 0);
  ctx.moveTo(0, -h);
  ctx.lineTo(0, h);
  ctx.stroke();
  ctx.restore();
}

function plot(ctx, fn, color, xMin, xMax, yMin, yMax) {
  const w = ctx.canvas.width;
  const h = ctx.canvas.height;
  const xToPx = (x) => (x - xMin) / (xMax - xMin) * w;
  const yToPx = (y) => h - (y - yMin) / (yMax - yMin) * h;
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  let started = false;
  for (let i = 0; i <= w; i++) {
    const x = xMin + (i / w) * (xMax - xMin);
    const y = fn(x);
    if (!Number.isFinite(y) || y < yMin - 10 || y > yMax + 10) {
      started = false;
      continue;
    }
    const px = xToPx(x);
    const py = yToPx(y);
    if (!started) {
      ctx.moveTo(px, py);
      started = true;
    } else {
      ctx.lineTo(px, py);
    }
  }
  ctx.stroke();
}

function initFunction() {
  const canvas = byId("functionCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const select = byId("functionType");
  const readout = byId("functionReadout");

  function render() {
    const type = select.value;
    graphAxes(ctx, canvas.width, canvas.height, 40, 40);
    ctx.save();
    let fn;
    let notes;
    if (type === "rational") {
      fn = (x) => Math.abs(x - 1) < 0.01 ? NaN : (x * x - 1) / (x - 1);
      notes = [
        ["Bentuk", "(x²−1)/(x−1)"],
        ["Domain", "semua real kecuali x = 1"],
        ["Sifat", "grafik seperti y = x+1, tetapi punya lubang"],
        ["Jebakan", "faktor dicoret tidak menghapus larangan domain"]
      ];
    } else if (type === "root") {
      fn = (x) => x + 3 >= 0 ? Math.sqrt(x + 3) : NaN;
      notes = [["Bentuk", "√(x+3)"], ["Domain", "x ≥ −3"], ["Range", "y ≥ 0"], ["Sifat", "mulai dari titik (−3,0)"]];
    } else if (type === "absolute") {
      fn = (x) => Math.abs(x - 2) - 1;
      notes = [["Bentuk", "|x−2|−1"], ["Domain", "semua real"], ["Puncak", "(2,−1)"], ["Sifat", "grafik V"]];
    } else if (type === "exponential") {
      fn = (x) => Math.pow(2, x);
      notes = [["Bentuk", "2ˣ"], ["Domain", "semua real"], ["Range", "y > 0"], ["Sifat", "naik cepat"]];
    } else {
      fn = (x) => x > 0 ? Math.log2(x) : NaN;
      notes = [["Bentuk", "log₂(x)"], ["Domain", "x > 0"], ["Asimtot", "x = 0"], ["Sifat", "invers dari 2ˣ"]];
    }
    plot(ctx, fn, "#0f766e", -8, 8, -6, 8);
    if (type === "rational") {
      const w = canvas.width;
      const h = canvas.height;
      const xToPx = (x) => (x + 8) / 16 * w;
      const yToPx = (y) => h - (y + 6) / 14 * h;
      ctx.fillStyle = "#fbfcfd";
      ctx.strokeStyle = "#c44d3c";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(xToPx(1), yToPx(2), 8, 0, TAU);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
    readout.innerHTML = notes.map(([a, b]) => `<div><strong>${a}</strong><br>${b}</div>`).join("");
  }
  select.addEventListener("change", render);
  render();

  const pieceCanvas = byId("pieceCanvas");
  const pieceCtx = pieceCanvas.getContext("2d");
  const pieceK = byId("pieceK");
  const pieceKLabel = byId("pieceKLabel");
  const pieceReadout = byId("pieceReadout");
  function renderPiece() {
    const k = Number(pieceK.value);
    pieceKLabel.textContent = k;
    graphAxes(pieceCtx, pieceCanvas.width, pieceCanvas.height, 40, 40);
    plot(pieceCtx, (x) => x < 1 ? x + 1 : NaN, "#0f766e", -5, 6, -4, 6);
    plot(pieceCtx, (x) => x >= 1 ? k - x : NaN, "#b7791f", -5, 6, -4, 6);
    const left = 2;
    const right = k - 1;
    const continuous = Math.abs(left - right) < 0.00001;
    pieceReadout.textContent = `Di x=1: limit kiri = 2, limit kanan = ${right}. ${continuous ? "Kontinu, karena kiri = kanan = nilai fungsi." : "Tidak kontinu, karena kiri dan kanan berbeda."}`;
  }
  pieceK.addEventListener("input", renderPiece);
  renderPiece();
}

function initLimit() {
  const canvas = byId("limitCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const slider = byId("limitX");
  const label = byId("limitXLabel");
  const readout = byId("limitReadout");
  function f(x) {
    return Math.abs(x - 1) < 0.00001 ? NaN : (x * x - 1) / (x - 1);
  }
  function renderLimit() {
    const x = Number(slider.value) / 100;
    label.textContent = fmt(x, 2);
    graphAxes(ctx, canvas.width, canvas.height, 40, 40);
    plot(ctx, f, "#0f766e", -4, 5, -2, 6);
    const xToPx = (v) => (v + 4) / 9 * canvas.width;
    const yToPx = (v) => canvas.height - (v + 2) / 8 * canvas.height;
    ctx.strokeStyle = "#c44d3c";
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 7]);
    ctx.beginPath();
    ctx.moveTo(xToPx(1), 0);
    ctx.lineTo(xToPx(1), canvas.height);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#fbfcfd";
    ctx.strokeStyle = "#c44d3c";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(xToPx(1), yToPx(2), 8, 0, TAU);
    ctx.fill();
    ctx.stroke();
    if (Math.abs(x - 1) > 0.03) {
      drawPoint(ctx, xToPx(x), yToPx(f(x)), "#2563a7", "x");
    }
    readout.textContent = Math.abs(x - 1) < 0.03
      ? "Tepat di dekat x=1 rumus asli tidak nyaman dipakai, tetapi grafik mendekati y=2."
      : `f(${fmt(x, 2)}) = ${fmt(f(x), 3)}. Saat x makin dekat ke 1, nilai ini makin dekat ke 2.`;
  }
  slider.addEventListener("input", renderLimit);
  renderLimit();

  const approach = [-0.5, 0, 0.5, 0.9, 0.99, 1.01, 1.1, 1.5, 2];
  byId("approachTable").innerHTML = approach.map((x) => `<div>x=${fmt(x, 2)} → f(x)=${fmt(f(x), 3)}</div>`).join("");

  const jumpCanvas = byId("jumpCanvas");
  const jumpCtx = jumpCanvas.getContext("2d");
  graphAxes(jumpCtx, jumpCanvas.width, jumpCanvas.height, 44, 44);
  plot(jumpCtx, (x) => x < 0 ? 1 : NaN, "#0f766e", -5, 5, -1, 5);
  plot(jumpCtx, (x) => x >= 0 ? 3 : NaN, "#b7791f", -5, 5, -1, 5);
  jumpCtx.fillStyle = "#fbfcfd";
  jumpCtx.strokeStyle = "#0f766e";
  jumpCtx.lineWidth = 3;
  jumpCtx.beginPath();
  jumpCtx.arc(jumpCanvas.width / 2, jumpCanvas.height - (1 + 1) / 6 * jumpCanvas.height, 7, 0, TAU);
  jumpCtx.fill();
  jumpCtx.stroke();
  drawPoint(jumpCtx, jumpCanvas.width / 2, jumpCanvas.height - (3 + 1) / 6 * jumpCanvas.height, "#b7791f", "f(0)");

  const inftyCanvas = byId("inftyCanvas");
  const inftyCtx = inftyCanvas.getContext("2d");
  const inftyX = byId("inftyX");
  const inftyXLabel = byId("inftyXLabel");
  const inftyReadout = byId("inftyReadout");
  function rational(x) {
    return (3 * x * x - 4 * x - 1) / (2 * x * x + 4 * x - 5);
  }
  function renderInfty() {
    const x = Number(inftyX.value);
    inftyXLabel.textContent = x;
    graphAxes(inftyCtx, inftyCanvas.width, inftyCanvas.height, 40, 40);
    plot(inftyCtx, rational, "#0f766e", 0.2, 100, -1, 3);
    const xToPx = (v) => (v - 0.2) / 99.8 * inftyCanvas.width;
    const yToPx = (v) => inftyCanvas.height - (v + 1) / 4 * inftyCanvas.height;
    inftyCtx.strokeStyle = "#c44d3c";
    inftyCtx.setLineDash([6, 6]);
    inftyCtx.beginPath();
    inftyCtx.moveTo(0, yToPx(1.5));
    inftyCtx.lineTo(inftyCanvas.width, yToPx(1.5));
    inftyCtx.stroke();
    inftyCtx.setLineDash([]);
    drawPoint(inftyCtx, xToPx(x), yToPx(rational(x)), "#2563a7", "x");
    inftyReadout.textContent = `Saat x=${x}, nilai fungsi ≈ ${fmt(rational(x), 4)}. Garis putus-putus adalah 3/2.`;
  }
  inftyX.addEventListener("input", renderInfty);
  renderInfty();
}

function initProblemBank() {
  const bank = byId("problemBank");
  const tabs = byId("problemTabs");
  const count = byId("problemCount");
  if (!bank || !tabs || !window.problemSets) return;

  let activeSet = "all";
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  }[char]));

  function allProblems() {
    return window.problemSets.flatMap((set) =>
      set.problems.map((problem) => ({ ...problem, setTitle: set.title, source: set.source, accent: set.accent }))
    );
  }

  function selectedProblems() {
    if (activeSet === "all") return allProblems();
    const set = window.problemSets.find((item) => item.id === activeSet);
    return set ? set.problems.map((problem) => ({ ...problem, setTitle: set.title, source: set.source, accent: set.accent })) : [];
  }

  function renderTabs() {
    const total = allProblems().length;
    const buttons = [
      `<button class="${activeSet === "all" ? "active" : ""}" data-set="all">Semua <span>${total}</span></button>`,
      ...window.problemSets.map((set) =>
        `<button class="${activeSet === set.id ? "active" : ""}" data-set="${set.id}">${set.title.replace("Latihan ", "")} <span>${set.problems.length}</span></button>`
      )
    ];
    tabs.innerHTML = buttons.join("");
  }

  function renderProblems() {
    const problems = selectedProblems();
    count.textContent = `${problems.length} soal ditampilkan`;
    bank.innerHTML = problems.map((problem, index) => `
      <article class="problem-card ${problem.accent}" data-steps='${escapeHtml(JSON.stringify(problem.steps))}' data-answer="${escapeHtml(problem.answer)}">
        <div class="problem-meta">
          <span>${escapeHtml(problem.setTitle)}</span>
          <span>${escapeHtml(problem.source)}</span>
        </div>
        <h2>${escapeHtml(problem.id)}. ${escapeHtml(problem.question)}</h2>
        <div class="step-panel" hidden>
          <div class="step-label">Langkah <span class="step-now">1</span> dari <span class="step-total">${problem.steps.length}</span></div>
          <p class="step-text"></p>
          <p class="final-answer" hidden></p>
        </div>
        <div class="problem-actions">
          <button class="primary-link reveal-step" type="button">Lihat cara</button>
          <button class="ghost-link next-step" type="button" hidden>Next</button>
          <button class="ghost-link reset-step" type="button" hidden>Ulang</button>
        </div>
      </article>
    `).join("");
    bank.dataset.total = problems.length;
    bank.querySelectorAll(".problem-card").forEach((card, index) => {
      card.dataset.stepIndex = "-1";
      card.style.setProperty("--delay", `${Math.min(index, 12) * 35}ms`);
    });
  }

  function showStep(card, nextIndex) {
    const steps = JSON.parse(card.dataset.steps);
    const index = Math.min(nextIndex, steps.length - 1);
    const panel = card.querySelector(".step-panel");
    const text = card.querySelector(".step-text");
    const final = card.querySelector(".final-answer");
    const now = card.querySelector(".step-now");
    const reveal = card.querySelector(".reveal-step");
    const next = card.querySelector(".next-step");
    const reset = card.querySelector(".reset-step");
    panel.hidden = false;
    text.textContent = steps[index];
    now.textContent = index + 1;
    card.dataset.stepIndex = String(index);
    reveal.hidden = true;
    reset.hidden = false;
    next.hidden = index >= steps.length - 1;
    final.hidden = index < steps.length - 1;
    final.textContent = `Jawaban akhir: ${card.dataset.answer}`;
  }

  tabs.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-set]");
    if (!button) return;
    activeSet = button.dataset.set;
    renderTabs();
    renderProblems();
  });

  bank.addEventListener("click", (event) => {
    const card = event.target.closest(".problem-card");
    if (!card) return;
    if (event.target.closest(".reveal-step")) {
      showStep(card, 0);
    }
    if (event.target.closest(".next-step")) {
      showStep(card, Number(card.dataset.stepIndex) + 1);
    }
    if (event.target.closest(".reset-step")) {
      card.dataset.stepIndex = "-1";
      card.querySelector(".step-panel").hidden = true;
      card.querySelector(".reveal-step").hidden = false;
      card.querySelector(".next-step").hidden = true;
      card.querySelector(".reset-step").hidden = true;
    }
  });

  renderTabs();
  renderProblems();
}

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  if (page === "home") initHome();
  if (page === "vektor") initVector();
  if (page === "trigonometri") initTrig();
  if (page === "fungsi") initFunction();
  if (page === "limit") initLimit();
  if (page === "soal") initProblemBank();
});
