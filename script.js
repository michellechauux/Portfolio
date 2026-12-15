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
// Stars orbiting the name (top-left).
// Tweak these numbers to change the look.
// ---------------------------------------------------------------
(function () {
  const orbit = document.getElementById("orbit");
  const nameEl = document.querySelector(".name");
  if (!orbit || !nameEl) return;

  const STAR_COUNT = 12;        // how many stars in the ring
  const SECONDS_PER_TURN = 24;  // lower = faster
  const MIN_SCALE = 0.55;       // size of stars on the "far" side of the ring
  const MAX_SCALE = 1.25;       // size of stars on the "near" side of the ring
  const STAR_PATH =
    "M12 1.5l3.1 6.9 7.4.8-5.5 5 1.6 7.4L12 17.8l-6.6 3.8 1.6-7.4-5.5-5 7.4-.8z";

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

  let rx = 140, ry = 38;
  function measure() {
    const r = nameEl.getBoundingClientRect();
    // Keep the ring on screen: never extend past the left edge of the page.
    const room = Math.max(8, r.left - 8);
    rx = r.width / 2 + Math.min(44, room);
    ry = r.height / 2 + 20;
  }
  measure();
  window.addEventListener("resize", measure);

  function draw(t) {
    for (let i = 0; i < STAR_COUNT; i++) {
      const a = (i / STAR_COUNT) * Math.PI * 2 + t;
      const x = Math.cos(a) * rx;
      const y = Math.sin(a) * ry;
      const depth = (Math.sin(a) + 1) / 2;                 // 0 = far, 1 = near
      const scale = MIN_SCALE + (MAX_SCALE - MIN_SCALE) * depth;
      stars[i].style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
      stars[i].style.opacity = (0.3 + 0.7 * depth).toFixed(2);
    }
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let start = null;
  function frame(now) {
    if (start === null) start = now;
    draw(((now - start) / 1000 / SECONDS_PER_TURN) * Math.PI * 2);
    if (!reduceMotion.matches) requestAnimationFrame(frame);
  }

  draw(0);                      // static ring first (also used for reduced motion)
  if (!reduceMotion.matches) requestAnimationFrame(frame);
})();
