// ---------------------------------------------------------------
// Edit this list to add your real projects.
// Each project becomes a row of panels in the overlay.
// For images: put files in an /images folder and list them in "images".
// Panels with no image show the green placeholder color.
// ---------------------------------------------------------------
const projects = [
  { title: "Project 1", images: [] },
  { title: "Project 2", images: [] },
  { title: "Project 3", images: [] },
  { title: "Project 4", images: [] },
  { title: "Project 5", images: [] },
  { title: "Project 6", images: [] },
  { title: "Project 7", images: [] },
];

const PLACEHOLDER_PANELS = 4; // matches the 4 columns in your Figma overlay

const overlay = document.getElementById("overlay");
const gallery = document.getElementById("gallery");
const closeBtn = document.getElementById("overlay-close");
let lastTile = null;

function openProject(index, tile) {
  const project = projects[index];
  if (!project) return;

  lastTile = tile;
  gallery.innerHTML = "";

  const count = project.images.length || PLACEHOLDER_PANELS;
  for (let i = 0; i < count; i++) {
    const panel = document.createElement("div");
    panel.className = "panel";
    if (project.images[i]) {
      const img = document.createElement("img");
      img.src = project.images[i];
      img.alt = `${project.title}, image ${i + 1}`;
      panel.appendChild(img);
    }
    gallery.appendChild(panel);
  }

  overlay.hidden = false;
  document.body.style.overflow = "hidden";
  gallery.scrollLeft = 0;
  closeBtn.focus();
}

function closeProject() {
  overlay.hidden = true;
  document.body.style.overflow = "";
  if (lastTile) lastTile.focus();
}

document.querySelectorAll(".tile").forEach((tile) => {
  tile.addEventListener("click", () => openProject(Number(tile.dataset.project), tile));
});

closeBtn.addEventListener("click", closeProject);

// Click the dim background (outside the card) to close
overlay.addEventListener("click", (e) => {
  if (e.target === overlay) closeProject();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !overlay.hidden) closeProject();
});

// ---------------------------------------------------------------
// Stars orbiting the name (top-left): small stars evenly spaced on an
// oval that rotate around it at a steady speed.
// Tweak these numbers to change the look.
// ---------------------------------------------------------------
(function () {
  const orbit = document.getElementById("orbit");
  const nameEl = document.querySelector(".name");
  if (!orbit || !nameEl) return;

  const STAR_COUNT = 22;        // how many stars on the oval
  const SECONDS_PER_TURN = 30;  // lower = faster
  const STAR_PATH =
    "M12 1.5l3.1 6.9 7.4.8-5.5 5 1.6 7.4L12 17.8l-6.6 3.8 1.6-7.4-5.5-5 7.4-.8z";
  // Star size is set in style.css (.star width / height).

  const NS = "http://www.w3.org/2000/svg";
  const stars = [];
  for (let i = 0; i < STAR_COUNT; i++) {
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("class", "star");
    const path = document.createElementNS(NS, "path");
    path.setAttribute("d", STAR_PATH);
    svg.appendChild(path);
    orbit.appendChild(svg);
    stars.push(svg);
  }

  // Oval size + a lookup table of its length, so stars stay evenly spaced
  // and move at a constant speed all the way around.
  const STEPS = 720;
  let rx = 140, ry = 34, table = [], total = 0;

  function buildTable() {
    table = [0];
    let px = rx, py = 0, sum = 0;
    for (let i = 1; i <= STEPS; i++) {
      const a = (i / STEPS) * Math.PI * 2;
      const x = Math.cos(a) * rx, y = Math.sin(a) * ry;
      sum += Math.hypot(x - px, y - py);
      table.push(sum);
      px = x; py = y;
    }
    total = sum;
  }

  function angleAt(frac) {          // frac 0..1 around the oval -> angle
    const target = frac * total;
    let lo = 0, hi = STEPS;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (table[mid] < target) lo = mid; else hi = mid;
    }
    const span = table[hi] - table[lo] || 1;
    return ((lo + (target - table[lo]) / span) / STEPS) * Math.PI * 2;
  }

  function measure() {
    const r = nameEl.getBoundingClientRect();
    const room = Math.max(8, r.left - 8);   // keep the oval on screen
    rx = r.width / 2 + Math.min(40, room);
    ry = r.height / 2 + 16;
    buildTable();
  }
  measure();
  window.addEventListener("resize", measure);

  function draw(turn) {             // turn = fraction of a full rotation
    for (let i = 0; i < STAR_COUNT; i++) {
      const a = angleAt(((i / STAR_COUNT) + turn) % 1);
      stars[i].style.transform =
        `translate(${Math.cos(a) * rx}px, ${Math.sin(a) * ry}px)`;
    }
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let start = null;
  function frame(now) {
    if (start === null) start = now;
    draw(((now - start) / 1000) / SECONDS_PER_TURN);
    if (!reduceMotion.matches) requestAnimationFrame(frame);
  }

  draw(0);                          // static oval first (also for reduced motion)
  if (!reduceMotion.matches) requestAnimationFrame(frame);
})();
