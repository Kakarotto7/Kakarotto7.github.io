"use strict";
const $ = s => document.querySelector(s);
const cats = ["ALL", "AI TOOLS", "GAMES", "RESEARCH", "LABS"];
const names = ["全部", "AI 工具", "互动游戏", "科研效率", "灵感实验"];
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
    '<button class="card" data-index="' + i + '">' +
    cover(x, i) +
    '<div class="copy"><div class="meta"><b>' + esc(catLabel(x.category)) + "</b><span>" + esc(x.date) + "</span></div>" +
    '<div class="card-title-row">' + (x.icon ? '<img class="card-icon" src="' + esc(x.icon) + '" alt="" aria-hidden="true">' : "") + "<h3>" + esc(x.title) + "</h3></div>" +
    "<p>" + esc(x.summary) + "</p>" + tags(x) + "</div></button>"
  ).join("") || '<p class="empty-note">这一分类下暂时还没有作品。</p>';
  $("#grid").onclick = e => {
    const b = e.target.closest(".card");
    if (b) detail(shown[b.dataset.index]);
  };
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
  const gal = (x.gallery || []).length
    ? '<section class="d-sec"><h3>界面与功能图解</h3><div class="gal-list">' +
      x.gallery.map(g => '<figure class="gal-item"><img src="' + esc(g.src) + '" alt="' + esc(g.caption) + '" loading="lazy"><figcaption>' + esc(g.caption) + "</figcaption></figure>").join("") +
      "</div></section>"
    : "";
  const attr = x.attribution
    ? '<section class="d-sec attr-box"><h3>开源来源与版权声明（MIT License）</h3><p>' + esc(x.attribution.note) +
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
    aud + pts + gal + attr +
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
    dlg.close(); $("#query").value = ""; select(0); $("#collection").scrollIntoView();
  };
};

/* Light-paper copperplate orbital engraving with silky damped parallax */
const sky = $("canvas"), ctx = sky.getContext("2d"), motion = matchMedia("(prefers-reduced-motion: reduce)");
let w, h, px = 0, py = 0, mx = 0, my = 0, frame = 0;

function paint(t) {
  frame = 0;
  ctx.clearRect(0, 0, w, h);
  const still = motion.matches;
  mx += (px - mx) * 0.04;
  my += (py - my) * 0.04;

  ctx.save();
  const r = Math.min(h * 0.34, w * 0.14);
  const cx = w * (w < 620 ? 0.82 : 0.74) + (still ? 0 : mx * 14);
  const cy = h * 0.52 + (still ? 0 : my * 10);
  ctx.translate(cx, cy);
  ctx.rotate(-0.22);

  function ring(a, b, ang, stroke, dash = []) {
    ctx.beginPath();
    ctx.setLineDash(dash);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 0.85;
    ctx.ellipse(0, 0, a * r, b * r, ang, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  ring(2.35, 0.92, -0.14, "rgba(26, 25, 24, 0.10)");
  ring(2.85, 1.24, -0.14, "rgba(184, 74, 50, 0.18)", [3, 7]);
  ring(1.58, 1.38, 0.18, "rgba(26, 25, 24, 0.08)", [1, 5]);
  ring(1.12, 1.12, 0, "rgba(26, 25, 24, 0.12)");

  const halo = ctx.createRadialGradient(0, 0, r * 0.08, 0, 0, r * 1.15);
  halo.addColorStop(0, "rgba(184, 74, 50, 0.14)");
  halo.addColorStop(0.55, "rgba(184, 74, 50, 0.04)");
  halo.addColorStop(1, "rgba(184, 74, 50, 0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.15, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#B84A32";
  ctx.beginPath();
  ctx.arc(0, 0, 5, 0, Math.PI * 2);
  ctx.fill();

  const phase = still ? 0.6 : t * 0.00018;
  const pts = [
    [2.35, 0.92, -0.14, phase, 3.2, "#1A1918"],
    [2.85, 1.24, -0.14, phase * 0.72 + 2.1, 3.8, "#B84A32"],
    [1.58, 1.38, 0.18, -phase * 0.55 + 4.2, 2.6, "#847E75"]
  ];
  for (const [a, b, ang, th, rad, col] of pts) {
    const x0 = Math.cos(th) * a * r, y0 = Math.sin(th) * b * r;
    const x = x0 * Math.cos(ang) - y0 * Math.sin(ang);
    const y = x0 * Math.sin(ang) + y0 * Math.cos(ang);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
  if (!still && !document.hidden) frame = requestAnimationFrame(paint);
}

function resize() {
  const box = sky.getBoundingClientRect();
  w = box.width; h = box.height;
  const d = Math.min(devicePixelRatio, 2);
  sky.width = Math.round(w * d);
  sky.height = Math.round(h * d);
  ctx.setTransform(d, 0, 0, d, 0, 0);
  cancelAnimationFrame(frame);
  paint(performance.now());
}

$(".hero").onpointermove = e => {
  px = e.clientX / w - 0.5;
  py = (e.clientY - sky.getBoundingClientRect().top) / h - 0.5;
};
new ResizeObserver(resize).observe(sky);
motion.addEventListener("change", resize);
document.addEventListener("visibilitychange", resize);
