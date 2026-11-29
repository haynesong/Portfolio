const gallery = document.querySelector('#project-gallery');
const controls = document.querySelector('.work-arrows');
const [previous, next] = controls.querySelectorAll('button');
const cards = [...gallery.children];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const workLayout = gallery.closest('.work-layout');
const canHover = matchMedia('(hover: hover) and (pointer: fine)');
let hoveredArt;

function updateBloom() {
  const art = hoveredArt ?? gallery.querySelector('.project-link:focus-visible .project-art');
  const bounds = art?.getBoundingClientRect();
  const viewport = gallery.getBoundingClientRect();
  const visible = bounds && bounds.right > viewport.left && bounds.left < viewport.right;
  workLayout.classList.toggle('has-project-bloom', Boolean(visible));
  if (!visible) return;

  const layout = workLayout.getBoundingClientRect();
  workLayout.style.setProperty('--bloom-x', `${bounds.left + bounds.width / 2 - layout.left}px`);
  workLayout.style.setProperty('--bloom-y', `${bounds.top + bounds.height / 2 - layout.top}px`);
}

gallery.addEventListener('pointerover', (event) => {
  if (!canHover.matches || event.pointerType === 'touch') return;
  hoveredArt = event.target.closest('.project-art');
  updateBloom();
});
gallery.addEventListener('pointerleave', () => {
  hoveredArt = undefined;
  updateBloom();
});
gallery.addEventListener('focusin', updateBloom);
gallery.addEventListener('focusout', () => requestAnimationFrame(updateBloom));

function updateArrows() {
  previous.disabled = gallery.scrollLeft <= 2;
  next.disabled = gallery.scrollLeft >= gallery.scrollWidth - gallery.clientWidth - 2;
}

controls.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button || button.disabled) return;
  const direction = Number(button.dataset.direction);
  const start = cards[0].getBoundingClientRect().left;
  const positions = cards.map((card) => card.getBoundingClientRect().left - start);
  const left = gallery.scrollLeft;
  const destination = direction > 0
    ? positions.find((position) => position > left + 2)
    : positions.findLast((position) => position < left - 2);
  gallery.scrollTo({ left: destination ?? 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
});

function updateGallery() {
  updateArrows();
  updateBloom();
}

gallery.addEventListener('scroll', updateGallery, { passive: true });
new ResizeObserver(updateGallery).observe(gallery);
updateArrows();
controls.hidden = false;
