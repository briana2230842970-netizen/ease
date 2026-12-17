"use strict";

const menu = document.querySelector(".menu");
const nav = document.querySelector(".navlinks");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
document.documentElement.classList.add("js");

function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
}

menu.addEventListener("click", () => toggleMenu(menu.getAttribute("aria-expanded") !== "true"));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) toggleMenu(false);
});

const heroImage = document.querySelector(".hero img");
const progress = document.querySelector(".progress");
let framePending = false;
function updateScroll() {
  const available = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = "scaleX(" + (available > 0 ? Math.min(1, scrollY / available) : 0) + ")";
  if (heroImage && !reducedMotion.matches && innerWidth > 640) {
    const travel = Math.max(0, Math.min(1, scrollY / innerHeight));
    heroImage.style.transform = "translateY(" + travel * 30 + "px) scale(" + (1 + travel * .17) + ")";
  } else if (heroImage) {
    heroImage.style.transform = "";
  }
  framePending = false;
}
function requestScrollUpdate() {
  if (!framePending) {
    requestAnimationFrame(updateScroll);
    framePending = true;
  }
}
addEventListener("scroll", requestScrollUpdate, { passive: true });
addEventListener("resize", requestScrollUpdate);
addEventListener("load", requestScrollUpdate);
reducedMotion.addEventListener("change", requestScrollUpdate);

const storyStage = document.querySelector(".story-stage");
if (storyStage && "IntersectionObserver" in window) {
  const storyImage = storyStage.querySelector("img");
  const storyLabel = storyStage.querySelector(".story-pin");
  const observer = new IntersectionObserver((entries) => {
    const entry = entries.find((candidate) => candidate.isIntersecting);
    if (!entry) return;
    const { story, label } = entry.target.dataset;
    storyImage.src = "assets/images/" + story + ".webp";
    storyImage.alt = label;
    storyLabel.textContent = label;
  }, { rootMargin: "-34% 0px -38% 0px" });
  document.querySelectorAll(".story-step").forEach((step) => observer.observe(step));
}

function pressSelected(buttons, selected) {
  buttons.forEach((button) => button.setAttribute("aria-pressed", String(button === selected)));
}

for (const group of document.querySelectorAll("[data-switch]")) {
  const buttons = [...group.querySelectorAll("[data-choice]")];
  const panels = [...group.querySelectorAll("[data-panel]")];
  const ventMap = group.closest(".vent-layout")?.querySelector(".vent-map");
  function select(index) {
    pressSelected(buttons, buttons[index]);
    panels.forEach((panel, position) => { panel.hidden = index !== position; });
    if (ventMap) ventMap.dataset.zone = index;
  }
  buttons.forEach((button, index) => button.addEventListener("click", () => select(index)));
  let startX, startY;
  const panelArea = group.querySelector(".switch-panels");
  panelArea.addEventListener("touchstart", (event) => {
    startX = event.changedTouches[0].clientX;
    startY = event.changedTouches[0].clientY;
  }, { passive: true });
  panelArea.addEventListener("touchend", (event) => {
    const dx = event.changedTouches[0].clientX - startX;
    const dy = event.changedTouches[0].clientY - startY;
    if (Math.abs(dx) < 55 || Math.abs(dy) > Math.abs(dx) / 2) return;
    const current = buttons.findIndex((button) => button.getAttribute("aria-pressed") === "true");
    select(Math.max(0, Math.min(buttons.length - 1, current + (dx < 0 ? 1 : -1))));
  }, { passive: true });
}

const product = document.querySelector("[data-product]");
if (product) {
  const views = [...product.querySelectorAll("[data-view]")];
  const image = product.querySelector(".canvas img");
  const hot = [...product.querySelectorAll(".hot")];
  const parts = [...product.querySelectorAll("[data-title]")];
  const zoom = product.querySelector("[data-zoom]");
  views.forEach((button) => button.addEventListener("click", () => {
    pressSelected(views, button);
    image.src = "assets/images/" + button.dataset.view + ".webp";
    image.alt = "EASE prosthesis, " + button.textContent.toLowerCase() + " view";
    const coordinates = button.dataset.points.match(/\d+/g).map(Number);
    hot.forEach((spot, index) => {
      spot.style.left = coordinates[2 * index] + "%";
      spot.style.top = coordinates[2 * index + 1] + "%";
    });
  }));
  product.querySelectorAll("[data-part]").forEach((button) => button.addEventListener("click", () => {
    const index = Number(button.dataset.part);
    const { title, img, copy } = parts[index].dataset;
    pressSelected(parts, parts[index]);
    pressSelected(hot, hot[index]);
    product.querySelector("[data-part-title]").textContent = title;
    product.querySelector("[data-part-copy]").textContent = copy;
    zoom.dataset.zoom = "assets/images/" + img + ".webp";
    zoom.dataset.alt = title;
  }));
}

const materials = document.querySelector("[data-materials]");
if (materials) {
  const buttons = [...materials.querySelectorAll("[data-material]")];
  const panels = [...materials.querySelectorAll("[data-mat-panel]")];
  const stage = materials.querySelector(".material-stage");
  const original = stage.querySelector("img");
  const notes = ["Metal · joint connector", "Resin · segmented foot core", "Rubber · foot exterior"];
  buttons.forEach((button, index) => button.addEventListener("click", () => {
    pressSelected(buttons, button);
    panels.forEach((panel, position) => { panel.hidden = index !== position; });
    stage.dataset.selected = String(index);
    original.src = "assets/images/" + (index === 1 ? "material-resin" : "material-product") + ".webp";
    original.alt = notes[index];
    stage.querySelector("[data-mat-note]").textContent = notes[index];
  }));
}

const viewer = document.querySelector(".viewer");
const viewerImage = viewer.querySelector("img");
document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-zoom]");
  if (!button) return;
  viewerImage.src = button.dataset.zoom;
  viewerImage.alt = button.dataset.alt;
  viewer.showModal();
});
viewer.addEventListener("click", (event) => {
  if (event.target === viewer) viewer.close();
});

const card = document.querySelector("[data-card]");
if (card) {
  const form = card.querySelector("form");
  const fields = [...form.querySelectorAll("textarea")];
  const values = [...card.querySelectorAll("[data-value]")];
  const labels = [...card.querySelectorAll("dt")].map((label) => label.textContent);
  const preview = card.querySelector(".card-preview");
  const status = card.querySelector("[data-card-status]");
  const update = () => fields.forEach((field, index) => {
    values[index].textContent = field.value.trim() || "—";
  });
  form.addEventListener("submit", (event) => event.preventDefault());
  form.addEventListener("input", () => { update(); status.textContent = ""; });
  form.addEventListener("reset", () => requestAnimationFrame(() => { update(); status.textContent = "Card reset."; }));
  form.querySelector("[data-preview-button]").addEventListener("click", () => {
    preview.focus({ preventScroll: true });
    preview.scrollIntoView({ block: "nearest", behavior: reducedMotion.matches ? "auto" : "smooth" });
  });
  form.querySelector("[data-save]").addEventListener("click", () => {
    const canvas = document.createElement("canvas");
    const pen = canvas.getContext("2d");
    const family = "system-ui, sans-serif";
    const wrap = (text) => text.split("\n").flatMap((paragraph) => {
      const lines = [];
      let line = "";
      for (const char of paragraph) {
        if (line && pen.measureText(line + char).width > 812) {
          const lastSpace = line.lastIndexOf(" ");
          if (lastSpace > line.length / 2) {
            lines.push(line.slice(0, lastSpace));
            line = line.slice(lastSpace + 1);
          } else {
            lines.push(line);
            line = "";
          }
        }
        line += char;
      }
      return [...lines, line];
    });
    pen.font = "30px " + family;
    const wrapped = fields.map((field) => wrap(field.value.trim() || "—"));
    canvas.width = 960;
    canvas.height = 350 + wrapped.reduce((total, lines) => total + 74 + lines.length * 38, 0);
    pen.fillStyle = "#e1eee8";
    pen.fillRect(0, 0, canvas.width, canvas.height);
    pen.fillStyle = "#285947";
    pen.font = "bold 28px " + family;
    pen.fillText("EASE Together", 72, 83);
    pen.fillStyle = "#1d1d1f";
    pen.font = "bold 78px " + family;
    pen.fillText("Walk with me", 72, 177);
    let y = 257;
    labels.forEach((label, index) => {
      pen.font = "bold 26px " + family;
      pen.fillText(label, 72, y);
      y += 43;
      pen.font = "30px " + family;
      wrapped[index].forEach((line) => { pen.fillText(line, 72, y); y += 38; });
      y += 31;
    });
    pen.fillStyle = "#285947";
    pen.font = "26px " + family;
    pen.fillText("I choose what to share.", 72, y);
    pen.fillText("I can change my plans at any time.", 72, y + 38);
    canvas.toBlob((blob) => {
      if (!blob) { status.textContent = "Image export is unavailable in this browser."; return; }
      const download = document.createElement("a");
      const url = URL.createObjectURL(blob);
      download.href = url;
      download.download = "EASE-Walk-with-me.png";
      document.body.append(download);
      download.click();
      download.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
      status.textContent = "PNG saved.";
    }, "image/png");
  });
  update();
}
