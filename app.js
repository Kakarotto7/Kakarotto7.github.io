"use strict";
const $ = s => document.querySelector(s);
const cats = ["ALL", "MEDIA", "AI TOOLS", "GAMES", "RESEARCH", "LABS"];
const names = ["全部", "影音娱乐", "AI 工具", "互动游戏", "科研效率", "灵感实验"];
const catLabel = c => names[cats.indexOf(c)] || c;

function read(k, f) {
  try { return JSON.parse(localStorage.getItem("xy." + k)) ?? f; } catch { return f; }
}
function save(k, v) {
  try { localStorage.setItem("xy." + k, JSON.stringify(v)); return true; }
  catch { alert("浏览器无法保存本地数据，请导出 items.js 备份。"); return false; }
}

let extra = read("items", []), stars = read("stars", {}), cat = "ALL";
const items = [...extra.filter(x => !ITEMS.some(y => y.id === x.id)), ...ITEMS];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");

function cover(x, idx) {
  if (x.coverImage) {
    return '<div class="cover-wrap"><img class="cover real-cover" src="' + esc(x.coverImage) + '" alt="' + esc(x.title) + '" loading="lazy"></div>';
  }
  const accent = /^#[0-9a-f]{6}$/i.test(x.color) ? x.color : "#B84A32";
  const paper = "#F4F0E8";
  const ink = "#2A2724";
  let art = "";
  if (x.category === "GAMES") {
    art = '<g transform="translate(154 26) matrix(.88 .32 -.64 .56 0 0)">' + repeat(16, i => {
      const a = (i % 4) * 35, b = Math.floor(i / 4) * 35;
      return '<g transform="translate(' + a + ' ' + b + ')"><rect width="31" height="31" rx="5" fill="' + ["#EDE6DA", "#E3D6C3", "#D9B99B", "#C87D62"][(i * 3 + Math.floor(i / 4)) % 4] + '" stroke="#C7BAA7" stroke-width=".7"/></g>';
    }) + "</g>";
  } else if (x.category === "RESEARCH") {
    art = repeat(4, i => '<g transform="translate(' + (158 + i * 3) + ' ' + (114 - i * 8) + ') matrix(.9 -.34 .62 .46 0 0)"><rect x="-60" y="-66" width="120" height="132" rx="3" fill="' + ["#ECE6DC", "#F2EDE4", "#F8F5EF", "#FFFFFF"][i] + '" stroke="#CFC5B7" stroke-width=".9"/><g stroke="#B8AEA0" stroke-width=".8">' + repeat(6, j => '<path d="M-42 ' + (-38 + j * 14) + 'h' + (j % 2 ? 72 : 48) + '"/>') + "</g></g>");
  } else {
    art = '<g transform="translate(160 98)" fill="none">' +
      repeat(4, i => '<ellipse rx="' + (48 + i * 13) + '" ry="' + (17 + i * 5) + '" transform="rotate(' + (-28 + i * 22) + ')" stroke="' + ink + '" stroke-width=".75" opacity="' + (0.28 - i * 0.04) + '"/>') +
      '<circle r="44" stroke="' + accent + '" stroke-width=".8" stroke-dasharray="2 5" opacity=".55"/>' +
      '<circle cx="-54" cy="18" r="3.5" fill="' + ink + '" opacity=".65"/>' +
      '<circle cx="46" cy="-30" r="4" fill="' + accent + '"/>' +
      '<circle cx="14" cy="38" r="3" fill="' + ink + '" opacity=".45"/>' +
      '<circle r="13" fill="' + accent + '" opacity=".16"/>' +
      '<circle r="5.5" fill="' + accent + '"/>' +
      "</g>";
  }
  const num = "No. " + String(idx + 1).padStart(2, "0");
  return '<div class="cover-wrap"><svg class="cover" aria-hidden="true" viewBox="0 0 320 200">' +
    '<rect width="320" height="200" fill="' + paper + '"/>' +
    '<g stroke="#D8D0C3" stroke-width=".5" opacity=".45">' + repeat(10, i => '<path d="M' + (i * 36) + ' 0v200M0 ' + (i * 36) + 'h320"/>') + "</g>" +
    art +
    '<g fill="#7A7369" font-family="system-ui, sans-serif" font-size="8.5" letter-spacing="1.2">' +
    '<text x="16" y="21">' + num + "</text>" +
    '<text x="304" y="185" text-anchor="end">' + esc(catLabel(x.category)) + "</text>" +
    "</g></svg></div>";
}

function tags(x) {
  return '<div class="tags">' + (x.tags || []).map(t => "<span>" + esc(t) + "</span>").join("") + "</div>";
}

function render() {
  const q = $("#query").value.trim().toLowerCase();
  const shown = items.filter(x => (cat === "ALL" || x.category === cat) && [x.title, x.summary, x.category, catLabel(x.category), ...(x.tags || [])].join(" ").toLowerCase().includes(q));
  $("#stat").textContent = "收录 " + String(items.length).padStart(2, "0") + " 件";
  $("#grid").innerHTML = shown.map((x, i) =>
    '<button class="card card-reveal" style="transition-delay:' + (i * 0.11).toFixed(2) + 's" data-index="' + i + '">' +
    cover(x, i) +
    '<div class="copy"><div class="meta"><b>' + esc(catLabel(x.category)) + "</b><span>" + esc(x.date) + "</span></div>" +
    '<div class="card-title-row">' + (x.icon ? '<img class="card-icon" src="' + esc(x.icon) + '" alt="" aria-hidden="true">' : "") + "<h3>" + esc(x.title) + "</h3></div>" +
    "<p>" + esc(x.summary) + "</p>" + tags(x) + "</div></button>"
  ).join("") || '<p class="empty-note">这一分类下暂时还没有作品。</p>';
  $("#grid").onclick = e => {
    const b = e.target.closest(".card");
    if (b) detail(shown[b.dataset.index]);
  };
  if (typeof window.__observeCards === "function") window.__observeCards();
}

function select(i) {
  cat = cats[i];
  const btns = $("#tabs").querySelectorAll("button");
  btns.forEach((v, j) => v.setAttribute("aria-pressed", j === i));
  $("#line").style.cssText = "width:" + btns[i].offsetWidth + "px;transform:translateX(" + btns[i].offsetLeft + "px)";
  render();
}

cats.forEach((c, i) => {
  const b = document.createElement("button");
  b.textContent = names[i];
  b.onclick = () => select(i);
  $("#tabs").append(b);
});
select(0);
$("#query").oninput = render;

const dlg = $("dialog"), body = $("article");
function modal(html) {
  body.innerHTML = html;
  dlg.setAttribute("aria-label", body.querySelector("h2").textContent);
  dlg.showModal();
}
$(".close").onclick = () => dlg.close();
dlg.onclick = e => {
  if (e.target === dlg) {
    const r = dlg.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dlg.close();
  }
};

function detail(x) {
  dlg.classList.add("wide");
  const aud = (x.audience || []).length
    ? '<section class="d-sec"><h3>适合什么样的人群</h3><div class="aud-grid">' +
      x.audience.map(a => '<div class="aud-card"><strong>' + esc(a.title) + "</strong><p>" + esc(a.desc) + "</p></div>").join("") +
      "</div></section>"
    : "";
  const pts = (x.points || []).length
    ? '<section class="d-sec"><h3>它是做什么的 · 核心亮点</h3><ul class="feat-list">' +
      x.points.map(v => "<li>" + esc(v) + "</li>").join("") +
      "</ul></section>"
    : "";
  const usage = (x.usage || []).length
    ? '<section class="d-sec"><h3>使用指南 · 快速上手</h3><ul class="feat-list">' +
      x.usage.map(v => "<li>" + esc(v) + "</li>").join("") +
      "</ul></section>"
    : "";
  const feedback = x.feedback
    ? '<section class="d-sec"><h3>开发进展与反馈通道</h3><p>' + esc(x.feedback) + "</p></section>"
    : "";
  const gal = (x.gallery || []).length
    ? '<section class="d-sec"><h3>界面与功能图解</h3><div class="gal-list">' +
      x.gallery.map(g => '<figure class="gal-item"><img src="' + esc(g.src) + '" alt="' + esc(g.caption) + '" loading="lazy"><figcaption>' + esc(g.caption) + "</figcaption></figure>").join("") +
      "</div></section>"
    : "";
  const attr = x.attribution
    ? '<section class="d-sec attr-box"><h3>' + esc(x.attribution.title || '开源来源与版权声明') + '</h3><p>' + esc(x.attribution.note) +
      '</p><div class="attr-meta"><span>上游项目：<a target="_blank" rel="noopener noreferrer" href="' + esc(x.attribution.upstreamUrl) + '">' + esc(x.attribution.upstreamName) + ' ↗</a></span><span>原作者：' + esc(x.attribution.upstreamAuthor) + "</span><span>协议：" + esc(x.attribution.license) + "</span></div></section>"
    : "";
  const hasRepo = /^https?:\/\//i.test(x.link);
  const upUrl = x.attribution?.upstreamUrl;
  modal(
    '<div class="kicker"><span></span>' + esc(catLabel(x.category)) + " · " + esc(x.date) + "</div>" +
    '<div class="detail-title-row">' + (x.icon ? '<img class="detail-icon" src="' + esc(x.icon) + '" alt="" aria-hidden="true">' : "") + "<h2>" + esc(x.title) + "</h2></div>" +
    '<p class="lead">' + esc(x.summary) + "</p>" +
    '<div class="actions top-actions">' +
    (hasRepo ? '<a target="_blank" rel="noopener noreferrer" href="' + esc(x.link) + '">前往 GitHub 仓库下载 ↗</a>' : '<span class="pending-badge">我的 GitHub 仓库链接待绑定（上传后即可一键跳转）</span>') +
    (upUrl ? '<a class="secondary-link" target="_blank" rel="noopener noreferrer" href="' + esc(upUrl) + '">访问上游开源项目 ↗</a>' : "") +
    '<button id="star" class="secondary"></button></div>' +
    '<section class="d-sec"><h3>这是什么</h3><p>' + esc(x.what || x.detail || "") + "</p></section>" +
    aud + pts + usage + gal + feedback + attr +
    '<div class="d-tags">' + tags(x) + "</div>"
  );
  const star = $("#star");
  const update = () => {
    star.textContent = stars[x.id] ? "已收藏 · 1" : "收藏 · 0";
    star.setAttribute("aria-pressed", !!stars[x.id]);
  };
  update();
  star.onclick = () => { stars[x.id] = !stars[x.id]; save("stars", stars); update(); };
}

$("#share").onclick = () => {
  dlg.classList.remove("wide");
  modal(
    '<div class="kicker"><span></span>新增收录</div><h2>分享新好物</h2><form>' +
    '<label>标题<input required name="title" placeholder="例如：我的新效率工具"></label>' +
    '<label>分类<select name="category">' + cats.slice(1).map((v, i) => '<option value="' + v + '">' + names[i + 1] + "</option>").join("") + "</select></label>" +
    '<label>一句话简介<input required name="summary"></label>' +
    '<label>详细介绍<textarea required name="detail"></textarea></label>' +
    '<label>标签（逗号分隔）<input name="tags" placeholder="工具, 效率, 原创"></label>' +
    '<label>体验链接（可选）<input name="link" type="url" pattern="https?://.+" placeholder="https://"></label>' +
    '<label>点缀色<input type="color" name="color" value="#B84A32"></label>' +
    '<div class="actions"><button>发布好物</button><button type="button" id="export" class="secondary">导出 items.js</button></div></form>'
  );
  $("#export").onclick = () => {
    const url = URL.createObjectURL(new Blob(["window.ITEMS = " + JSON.stringify(items, null, 2) + ";\n"], { type: "text/javascript" }));
    const a = document.createElement("a"); a.href = url; a.download = "items.js"; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  $("form").onsubmit = e => {
    e.preventDefault();
    const x = Object.fromEntries(new FormData(e.target));
    for (const k of ["title", "detail", "summary"]) {
      x[k] = x[k].trim();
      if (!x[k]) { e.target.elements[k].focus(); return; }
    }
    x.tags = x.tags.split(/[,，、]/).map(s => s.trim()).filter(Boolean);
    x.points = [];
    x.id = "item" + Date.now() + Math.random().toString(36).slice(2);
    const d = new Date();
    x.date = d.getFullYear() + "." + String(d.getMonth() + 1).padStart(2, "0");
    items.unshift(x); extra.unshift(x); save("items", extra);
    buildOrbitPlanets();
    dlg.close(); $("#query").value = ""; select(0); $("#collection").scrollIntoView();
  };
};

/* 1. Radial Breathing Wave Particle Field (Google Antigravity inspired: crisp pinpoint -> plump radial pills following mouse) */
const sky = $("#cosmosCanvas"), ctx = sky.getContext("2d"), motion = matchMedia("(prefers-reduced-motion: reduce)");
let w = 0, h = 0, frame = 0;
let targetX = 0.68, targetY = 0.48, curX = 0.68, curY = 0.48;
let pointerActive = false;
let fieldDots = [];

function buildField() {
  fieldDots = [];
  const step = w < 640 ? 40 : 44;
  const cols = Math.ceil(w / step) + 2;
  const rows = Math.ceil(h / step) + 2;
  for (let r = -1; r < rows; r++) {
    for (let c = -1; c < cols; c++) {
      // Relaxed, organic multi-seed jitter so no grid tension is ever visible
      const h1 = Math.sin(r * 127.1 + c * 311.7) * 43758.5453;
      const h2 = Math.sin(r * 269.5 + c * 183.3) * 43758.5453;
      const h3 = Math.sin(r * 419.2 + c * 97.4) * 43758.5453;
      const f1 = h1 - Math.floor(h1);
      const f2 = h2 - Math.floor(h2);
      const f3 = h3 - Math.floor(h3);
      const jx = (f1 - 0.5) * step * 0.88;
      const jy = (f2 - 0.5) * step * 0.88;
      fieldDots.push({
        bx: c * step + jx,
        by: r * step + jy,
        phase: f1 * Math.PI * 2,
        driftPhase: f2 * Math.PI * 2,
        sizeScale: 0.68 + f3 * 0.62,
        angleBias: (f3 - 0.5) * 0.22
      });
    }
  }
}

// Exact Google Antigravity 360-degree cyclic aurora palette (blue-dominant ~40% arc -> violet -> rose -> orange-gold -> blue)
function waveSpectrum(u) {
  const stops = [
    [0.00, 47, 107, 255],  // Google bright blue (#2F6BFF)
    [0.34, 59, 113, 254],  // Extended cobalt blue arc (#3B71FE)
    [0.50, 123, 82, 211],  // Iris violet (#7B52D3)
    [0.65, 206, 66, 114],  // Rose magenta (#CE4272)
    [0.78, 240, 72, 56],   // Coral red (#F04838)
    [0.88, 249, 146, 22],  // Warm orange-gold (#F99216)
    [1.00, 47, 107, 255]   // Seamless wrap back to Google blue
  ];
  const w = ((u % 1) + 1) % 1;
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i], b = stops[i + 1];
    if (w >= a[0] && w <= b[0]) {
      const f = (w - a[0]) / Math.max(0.0001, b[0] - a[0]);
      return `rgb(${Math.round(a[1] + (b[1] - a[1]) * f)},${Math.round(a[2] + (b[2] - a[2]) * f)},${Math.round(a[3] + (b[3] - a[3]) * f)})`;
    }
  }
  return "rgb(47,107,255)";
}

/* 2. Interactive Earth-Centric Orbiting Product Planets (pure orb at rest, breathes open card on hover) */
const orbitHost = $("#orbitPlanets");
let orbitPaused = false;
let orbitSpeedFactor = 1;
const planetNodes = [];

function buildOrbitPlanets() {
  if (!orbitHost) return;
  orbitHost.innerHTML = "";
  planetNodes.length = 0;

  items.forEach((item, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "orbit-planet";
    btn.setAttribute("aria-label", item.title);
    btn.innerHTML =
      '<span class="planet-orb">' +
      (item.icon ? '<img src="' + esc(item.icon) + '" alt="" aria-hidden="true">' : '<i class="p-dot"></i>') +
      "</span>" +
      '<div class="planet-card" aria-hidden="true">' +
      '<span class="planet-card-tag">' + esc(catLabel(item.category)) + "</span>" +
      "<strong>" + esc(item.title) + "</strong>" +
      "<p>" + esc(item.summary) + "</p>" +
      "<em>点击查看详情 ↗</em>" +
      "</div>";
    btn.onclick = () => { btn.blur(); detail(item); };
    orbitHost.append(btn);
    planetNodes.push({
      el: btn,
      rx: 0.39 + (idx % 2) * 0.08,
      ry: 0.22 + (idx % 2) * 0.06,
      tilt: idx % 2 === 0 ? -0.24 : 0.21,
      speed: idx % 2 === 0 ? 0.32 : -0.24,
      angle: idx * 2.1 + 0.65
    });
  });

  // Two subtle pure glowing micro-moons (no text clutter)
  const stubs = [
    { rx: 0.47, ry: 0.28, tilt: 0.21, speed: -0.22, angle: 3.6 },
    { rx: 0.38, ry: 0.21, tilt: -0.24, speed: 0.26, angle: 4.3 }
  ];
  stubs.slice(0, Math.max(0, 3 - items.length)).forEach(st => {
    const span = document.createElement("span");
    span.className = "orbit-planet moon-stub";
    span.setAttribute("aria-hidden", "true");
    span.innerHTML = '<i class="p-dot"></i>';
    orbitHost.append(span);
    planetNodes.push({ el: span, ...st });
  });
}
buildOrbitPlanets();

let lastTick = performance.now();
function paint(t) {
  frame = 0;
  const dt = Math.min(0.05, Math.max(0.001, (t - lastTick) / 1000));
  lastTick = t;
  const still = motion.matches;
  const sec = still ? 0 : t * 0.001;

  // Always-alive gentle autonomous drift, smoothly blended with mouse cursor when active
  const driftX = Math.sin(sec * 0.45) * 0.055 + Math.cos(sec * 0.23) * 0.025;
  const driftY = Math.cos(sec * 0.36) * 0.055 + Math.sin(sec * 0.19) * 0.025;
  const goalX = (pointerActive ? targetX : 0.66) + driftX * (pointerActive ? 0.55 : 1);
  const goalY = (pointerActive ? targetY : 0.48) + driftY * (pointerActive ? 0.55 : 1);
  curX += (goalX - curX) * 0.048;
  curY += (goalY - curY) * 0.048;

  const cx = w * curX;
  const cy = h * curY;
  const minDim = Math.min(w, h);
  const ringR = minDim * (0.46 + Math.sin(sec * 0.65) * 0.055);
  const band = minDim * 0.30;

  ctx.clearRect(0, 0, w, h);

  for (let i = 0; i < fieldDots.length; i++) {
    const d = fieldDots[i];
    // Continuous soft organic wander so every speck breathes freely even when mouse is still
    const wx = d.bx + Math.sin(sec * 0.55 + d.driftPhase) * 7.5;
    const wy = d.by + Math.cos(sec * 0.48 + d.phase) * 7.5;

    const dx = wx - cx;
    const dy = wy - cy;
    const dist = Math.hypot(dx, dy);
    const ang = Math.atan2(dy, dx);

    // Sharp-yet-fluid Gaussian ring + travelling breathing ripple: shrinks to tiny 0.7px specks in quiet zones, blooms into crisp jewel-like pills on crest!
    const delta = (dist - ringR) / (band * 0.92);
    const baseWave = Math.exp(-0.5 * delta * delta);
    const breathWave = 0.5 + 0.5 * Math.sin(sec * 1.9 - dist * 0.015 + d.phase * 0.45);
    const localPulse = 0.5 + 0.5 * Math.sin(sec * 1.3 + d.driftPhase);
    const rawWave = baseWave * (0.18 + 0.82 * breathWave) * (0.72 + 0.28 * localPulse);
    const sizeWave = Math.pow(rawWave, 1.15);

    // Subtle fluid radial swell along the wave crest
    const push = sizeWave * 15;
    const px = wx + Math.cos(ang) * push;
    const py = wy + Math.sin(ang) * push;

    // Gentle fade behind left wordmark so typography stays crisp and airy
    const textMask = Math.max(0.24, Math.min(1, (px - w * 0.08) / (w * 0.28)));

    // Dramatic jewel-like size range: microscopic pinpoint (0.7px) -> crisp plump pill (3.2x8.2px)
    const len = (0.75 + sizeWave * 8.0) * d.sizeScale;
    const thick = (0.75 + sizeWave * 2.7) * d.sizeScale;
    const alpha = (0.28 + sizeWave * 0.70) * textMask;

    // 360-degree cyclic aurora hue around the wave center, drifting slowly over time (blue right/top-right, violet/rose left, orange-gold bottom)
    const huePos = (ang / (Math.PI * 2)) + 0.12 - sec * 0.018;

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(ang + d.angleBias * (1 - sizeWave * 0.7));
    ctx.globalAlpha = alpha;
    ctx.fillStyle = waveSpectrum(huePos);
    ctx.beginPath();
    ctx.roundRect(-len * 0.5, -thick * 0.5, len, thick, thick * 0.5);
    ctx.fill();
    ctx.restore();
  }

  // Update 3D Earth-orbiting product planets with silky velocity damping on live hover
  if (orbitHost && planetNodes.length) {
    const isHoveringPlanet = !!orbitHost.querySelector(".orbit-planet:hover, .orbit-planet:focus-visible");
    orbitSpeedFactor += ((isHoveringPlanet ? 0 : 1) - orbitSpeedFactor) * 0.085;
    const stageRect = orbitHost.getBoundingClientRect();
    const sw = stageRect.width, sh = stageRect.height;
    for (const p of planetNodes) {
      if (!still) p.angle += p.speed * dt * orbitSpeedFactor;
      const x0 = Math.cos(p.angle) * sw * p.rx;
      const y0 = Math.sin(p.angle) * sh * p.ry;
      const x = x0 * Math.cos(p.tilt) - y0 * Math.sin(p.tilt);
      const y = x0 * Math.sin(p.tilt) + y0 * Math.cos(p.tilt);
      const depth = (Math.sin(p.angle) + 1) * 0.5; // 0 = behind Earth, 1 = in front of Earth
      const sc = 0.86 + depth * 0.18;
      p.el.style.transform = `translate(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px)) scale(${sc.toFixed(3)})`;
      p.el.style.zIndex = depth > 0.45 ? "15" : "5";
      p.el.style.opacity = (0.74 + depth * 0.26).toFixed(2);
    }
  }

  if (!still && !document.hidden) frame = requestAnimationFrame(paint);
}

function resize() {
  const box = sky.getBoundingClientRect();
  w = box.width; h = box.height;
  const d = Math.min(devicePixelRatio, 2);
  sky.width = Math.round(w * d);
  sky.height = Math.round(h * d);
  ctx.setTransform(d, 0, 0, d, 0, 0);
  buildField();
  cancelAnimationFrame(frame);
  paint(performance.now());
}

const heroEl = $(".hero");
heroEl.onpointermove = e => {
  const rect = sky.getBoundingClientRect();
  targetX = (e.clientX - rect.left) / Math.max(1, w);
  targetY = (e.clientY - rect.top) / Math.max(1, h);
  pointerActive = true;
};
heroEl.onpointerleave = () => { pointerActive = false; };
new ResizeObserver(resize).observe(sky);
motion.addEventListener("change", resize);
document.addEventListener("visibilitychange", resize);

/* 3. Real-Time Damped Scroll-Scrubbed Emergence (Apple-style silky glide as you scroll!) */
(() => {
  if (motion.matches) return;
  const heroGrid = $(".hero-grid");
  const states = new WeakMap();
  let targets = [];
  let animRaf = 0;

  function collectTargets() {
    targets = [
      ...document.querySelectorAll("#collection .sectionhead, #collection .filters, footer"),
      ...document.querySelectorAll(".card.card-reveal")
    ];
    targets.forEach((el, idx) => {
      if (!states.has(el)) {
        const isCard = el.classList.contains("card-reveal");
        states.set(el, { cur: 0, isCard, stagger: isCard ? (idx % 3) * 0.07 : 0, hovered: false });
        if (isCard) {
          el.addEventListener("mouseenter", () => { states.get(el).hovered = true; kick(); });
          el.addEventListener("mouseleave", () => { states.get(el).hovered = false; kick(); });
        }
      }
    });
    kick();
  }
  window.__observeCards = collectTargets;

  function targetProgress(el, st) {
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const atBottom = (window.scrollY + vh) >= (document.documentElement.scrollHeight - 24);
    if (atBottom && rect.top < vh) return 1;
    const isFooter = el.tagName === "FOOTER";
    const startY = vh * (isFooter ? 1.02 : (0.98 - st.stagger));
    const endY = vh * (isFooter ? 0.80 : (0.52 - st.stagger * 0.5));
    const raw = (startY - rect.top) / Math.max(90, startY - endY);
    const clamped = Math.max(0, Math.min(1, raw));
    return clamped * clamped * (3 - 2 * clamped);
  }

  let heroCur = 0;
  function tickScroll() {
    animRaf = 0;
    const y = window.scrollY || 0;
    const heroH = Math.max(420, heroEl.offsetHeight || 640);
    const heroGoal = Math.max(0, Math.min(1, y / (heroH * 0.85)));
    heroCur += (heroGoal - heroCur) * 0.12;
    let moving = Math.abs(heroGoal - heroCur) > 0.0015;

    if (heroGrid) {
      heroGrid.style.transform = `translateY(${(heroCur * 36).toFixed(1)}px) scale(${(1 - heroCur * 0.035).toFixed(4)})`;
      heroGrid.style.opacity = (1 - heroCur * 0.82).toFixed(3);
    }

    for (const el of targets) {
      const st = states.get(el);
      if (!st) continue;
      const goal = targetProgress(el, st);
      st.cur += (goal - st.cur) * 0.11;
      if (Math.abs(goal - st.cur) > 0.002) moving = true;
      const p = st.cur;
      const lift = (1 - p) * (st.isCard ? 74 : 40) - (st.hovered && p > 0.85 ? 5 : 0);
      const sc = st.isCard ? (0.90 + p * 0.10) : (0.97 + p * 0.03);
      const blur = (1 - p) * (st.isCard ? 10 : 5);
      el.style.opacity = p.toFixed(3);
      el.style.transform = `translate3d(0, ${lift.toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
      el.style.filter = blur > 0.15 ? `blur(${blur.toFixed(2)}px)` : "none";
    }

    if (moving) animRaf = requestAnimationFrame(tickScroll);
  }

  function kick() {
    if (!animRaf) animRaf = requestAnimationFrame(tickScroll);
  }

  window.addEventListener("scroll", kick, { passive: true });
  window.addEventListener("resize", kick, { passive: true });
  collectTargets();
})();
