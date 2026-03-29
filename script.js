const palettes = [
  {
    g: "linear-gradient(135deg,#1a1a2e 0%,#16213e 50%,#0f3460 100%)",
    name: "Aurora Depths",
  },
  {
    g: "linear-gradient(135deg,#134e4a 0%,#065f46 50%,#064e3b 100%)",
    name: "Forest Floor",
  },
  {
    g: "linear-gradient(135deg,#7f1d1d 0%,#991b1b 50%,#7f1d1d 100%)",
    name: "Ember Glow",
  },
  {
    g: "linear-gradient(135deg,#1e1b4b 0%,#312e81 50%,#4c1d95 100%)",
    name: "Violet Storm",
  },
  {
    g: "linear-gradient(135deg,#082f49 0%,#0c4a6e 50%,#075985 100%)",
    name: "Ocean Deep",
  },
  {
    g: "linear-gradient(135deg,#422006 0%,#78350f 50%,#92400e 100%)",
    name: "Desert Sand",
  },
  {
    g: "linear-gradient(135deg,#0f172a 0%,#1e293b 50%,#334155 100%)",
    name: "Slate",
  },
  {
    g: "linear-gradient(135deg,#14532d 0%,#15803d 50%,#166534 100%)",
    name: "Emerald",
  },
  {
    g: "linear-gradient(135deg,#3b0764 0%,#581c87 50%,#6b21a8 100%)",
    name: "Amethyst",
  },
  {
    g: "linear-gradient(135deg,#831843 0%,#9d174d 50%,#be185d 100%)",
    name: "Rose Gold",
  },
  {
    g: "linear-gradient(135deg,#1c1917 0%,#292524 50%,#44403c 100%)",
    name: "Carbon",
  },
  {
    g: "linear-gradient(135deg,#052e16 0%,#14532d 50%,#166534 100%)",
    name: "Rainforest",
  },
];

const categories = [
  "nature",
  "architecture",
  "abstract",
  "portrait",
  "street",
  "minimal",
];

const authors = [
  { name: "Lucas Braga", handle: "@lucasbraga", color: "#5865f2", em: "L" },
  { name: "Sofia Park", handle: "@sofiapark", color: "#f43f5e", em: "S" },
  { name: "Miguel Torres", handle: "@miguelphoto", color: "#f97316", em: "M" },
  { name: "Aisha Nkosi", handle: "@aishaframes", color: "#22c55e", em: "A" },
  { name: "Ryo Tanaka", handle: "@ryovisual", color: "#8b5cf6", em: "R" },
];

const tags = [
  ["landscape", "mountains", "nature"],
  ["city", "urban", "modern"],
  ["art", "texture", "design"],
  ["people", "light", "mood"],
  ["street", "documentary"],
  ["clean", "simple", "form"],
];

const descs = [
  "Captured at golden hour, this image explores the interplay between light and shadow.",
  "An architectural study of form and negative space in the urban environment.",
  "Abstract composition exploring color relationships and texture.",
  "Natural light portrait, shot with a 85mm lens at f/1.8.",
  "Documentary-style street photography from the city center.",
  "Minimal composition focusing on simplicity and intentional framing.",
];

const heights = [160, 200, 240, 180, 220, 260, 190, 215, 175, 245, 200, 230];
let allPhotos = [],
  displayedPhotos = [],
  currentFilter = "all",
  loadedCount = 0;

function genPhotos(count, offset = 0) {
  const photos = [];

  for (let i = 0; i < count; i++) {
    const idx = (offset + i) % palettes.length;
    const cat = categories[(offset + i) % categories.length];
    const auth = authors[(offset + i) % authors.length];
    const h = heights[(offset + i) % heights.length];
    photos.push({
      id: offset + i,
      grad: palettes[idx].g,
      name: palettes[idx].name + ` #${offset + i + 1}`,
      cat,
      auth,
      h,
      tags: tags[categories.indexOf(cat)],
      desc: descs[categories.indexOf(cat)],
      likes: Math.floor(Math.random() * 2000) + 50,
      views: Math.floor(Math.random() * 10000) + 200,
      downloads: Math.floor(Math.random() * 500) + 10,
      liked: false,
    });
  }

  return photos;
}

allPhotos = genPhotos(40);
displayedPhotos = [...allPhotos];

function renderPhoto(p, delay = 0) {
  const el = document.createElement("div");
  el.className = "photo-card";
  el.style.animationDelay = delay + "ms";
  el.dataset.id = p.id;
  el.dataset.cat = p.cat;
  el.innerHTML = `
    <div class="photo-bg" style="background:${p.grad};height:${p.h}px"></div>
    <div class="photo-overlay"></div>
    <div class="photo-actions">
      <button class="act-btn${p.liked ? " liked" : ""}" onclick="event.stopPropagation();toggleLike(this,${p.id})" title="Like">&#9829;</button>
      <button class="act-btn" onclick="event.stopPropagation()" title="Save">+</button>
    </div>
    <div class="photo-badge">${p.cat}</div>
    <div class="photo-meta">
      <div class="photo-title">${p.name}</div>
      <div class="photo-author">
        <div class="author-av" style="background:${p.auth.color}">${p.auth.em}</div>
        ${p.auth.name}
      </div>
    </div>`;

  el.addEventListener("click", () => openLightbox(p));
  return el;
}

function renderGrid(photos, reset = false) {
  const masonry = document.getElementById("masonry");
  
  if (reset) {
    masonry.innerHTML = "";
    loadedCount = 0;
  }

  const batch = photos.slice(loadedCount, loadedCount + 12);
  batch.forEach((p, i) => masonry.appendChild(renderPhoto(p, i * 40)));
  loadedCount += batch.length;

  document.getElementById("loadMore").style.display =
    loadedCount >= photos.length ? "none" : "block";
}

function filterCat(el, cat) {
  currentFilter = cat;
  document
    .querySelectorAll(".filter-chip")
    .forEach((c) => c.classList.remove("active"));

  el.classList.add("active");
  displayedPhotos =
    cat === "all" ? allPhotos : allPhotos.filter((p) => p.cat === cat);

  renderGrid(displayedPhotos, true);
}

function filterSearch(q) {
  displayedPhotos = q
    ? allPhotos.filter(
        (p) =>
          p.name.toLowerCase().includes(q.toLowerCase()) ||
          p.cat.toLowerCase().includes(q.toLowerCase()),
      )
    : allPhotos;

  renderGrid(displayedPhotos, true);
}

function setLayout(el, cols) {
  document
    .querySelectorAll(".layout-btn")
    .forEach((b) => b.classList.remove("active"));

  el.classList.add("active");
  document.getElementById("masonry").className = `masonry cols-${cols}`;
}

function toggleLike(btn, id) {
  const p = allPhotos.find((x) => x.id === id);
  if (p) {
    p.liked = !p.liked;
    p.likes += p.liked ? 1 : -1;
    btn.classList.toggle("liked", p.liked);
  }
}

function openLightbox(p) {
  document.getElementById("lbImage").style.background = p.grad;
  document.getElementById("lbImage").style.backgroundSize = "cover";
  document.getElementById("lbInfo").innerHTML = `
    <div class="lb-title">${p.name}</div>
    <div class="lb-author-row">
        <div class="lb-av" style="background:${p.auth.color}">${p.auth.em}</div>
        <div>
            <div class="lb-author-name">${p.auth.name}</div>
            <div class="lb-author-handle">${p.auth.handle}</div>
        </div>
    </div>
    <div class="lb-desc">${p.desc}</div>
    <div class="lb-tags">${p.tags.map((t) => `<div class="lb-tag">${t}</div>`).join("")}</div>
    <div class="lb-stats">
      <div class="lb-stat">
        <div class="lb-stat-val">${p.likes.toLocaleString()}</div>
        <div class="lb-stat-label">Likes</div>
      </div>
      <div class="lb-stat">
        <div class="lb-stat-val">${p.views.toLocaleString()}</div>
        <div class="lb-stat-label">Views</div>
      </div>
      <div class="lb-stat">
        <div class="lb-stat-val">${p.downloads}</div>
        <div class="lb-stat-label">Downloads</div>
      </div>
    </div>
    <div class="lb-actions">
      <button class="lb-btn lb-btn-primary">Download</button>
      <button class="lb-btn lb-btn-secondary">Share</button>
    </div>`;
  document.getElementById("lightbox").classList.add("open");
}

function closeLb(e) {
  if (e.target === document.getElementById("lightbox"))
    document.getElementById("lightbox").classList.remove("open");
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape")
    document.getElementById("lightbox").classList.remove("open");
});

const observer = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting && loadedCount < displayedPhotos.length) {
      setTimeout(() => renderGrid(displayedPhotos), 600);
    }
  },
  { threshold: 0.5 },
);

observer.observe(document.getElementById("loadMore"));

renderGrid(displayedPhotos, true);

setTimeout(() => {
  allPhotos = [...allPhotos, ...genPhotos(40, 40)];
  displayedPhotos = allPhotos;
}, 3000);
