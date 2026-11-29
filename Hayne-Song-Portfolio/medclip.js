const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const sectionObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("arrived");
      sectionObserver.unobserve(entry.target);
    }
  }, { threshold: 0.1 });

  document.querySelectorAll("[data-reveal]").forEach((section) => sectionObserver.observe(section));
}

let progressFrame;

function updateProgress() {
  progressFrame = undefined;
  const page = document.documentElement;
  const scrollRange = page.scrollHeight - window.innerHeight;
  const progress = scrollRange > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollRange)) : 0;
  page.style.setProperty("--page-progress", progress);
}

window.addEventListener("scroll", () => {
  if (progressFrame === undefined) progressFrame = requestAnimationFrame(updateProgress);
}, { passive: true });
window.addEventListener("resize", updateProgress);
window.addEventListener("load", updateProgress);
updateProgress();

const model = document.querySelector(".model-toggle");
const modelDetails = document.querySelector("#carrier-details");
let modelPinned = false;

function showModelDetails(isOpen) {
  model.setAttribute("aria-expanded", String(isOpen));
  modelDetails.hidden = !isOpen;
}

model?.addEventListener("pointerenter", (event) => {
  if (event.pointerType === "mouse") showModelDetails(true);
});
model?.addEventListener("pointerleave", (event) => {
  if (event.pointerType === "mouse") showModelDetails(modelPinned);
});
model?.addEventListener("click", () => {
  modelPinned = !modelPinned;
  showModelDetails(modelPinned);
});
