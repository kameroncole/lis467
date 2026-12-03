let dragged = null;

document.addEventListener("dragstart", (e) => {
  if (!e.target.matches(".dropzone > li")) return;
  dragged = e.target;
  e.dataTransfer.effectAllowed = "move";
  e.dataTransfer.setData("text/plain", dragged.textContent);
  dragged.classList.add("dragging");
});

document.addEventListener("dragend", () => {
  if (dragged) dragged.classList.remove("dragging");
  dragged = null;
  document.querySelectorAll(".over").forEach((el) => el.classList.remove("over"));
});

document.querySelectorAll(".dropzone").forEach((zone) => {
  zone.addEventListener("dragover", (e) => {
    if (!dragged) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    zone.classList.add("over");
  });

  zone.addEventListener("dragleave", (e) => {
    if (!zone.contains(e.relatedTarget)) zone.classList.remove("over");
  });

  zone.addEventListener("drop", (e) => {
    if (!dragged) return;
    e.preventDefault();
    const before = e.target.closest(".dropzone > li");
    if (before && before !== dragged) {
      zone.insertBefore(dragged, before);
    } else {
      zone.appendChild(dragged);
    }
    zone.classList.remove("over");
  });
});
