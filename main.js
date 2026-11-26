const dialog = document.querySelector("#lightbox");
const dialogImg = dialog.querySelector("img");

document.querySelectorAll("[data-lightbox]").forEach((button) => {
  button.addEventListener("click", () => {
    const img = button.querySelector("img");
    dialogImg.src = img.currentSrc || img.src;
    dialogImg.alt = img.alt || "";
    dialog.showModal();
  });
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const links = [...document.querySelectorAll(".index a")];

function markCurrent() {
  const id = (location.hash || "#swarm").slice(1);
  links.forEach((link) => {
    if (link.getAttribute("href") === "#" + id) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("hashchange", markCurrent);
markCurrent();

document.querySelectorAll('a[href^="http"]').forEach((link) => {
  link.setAttribute("target", "_blank");
  link.setAttribute("rel", "noopener noreferrer");
});
