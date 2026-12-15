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
