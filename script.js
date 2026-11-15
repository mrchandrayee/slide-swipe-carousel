const slides = document.getElementById("slides");
const viewport = document.getElementById("slidesViewport");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dots = [...document.querySelectorAll(".dot")];
const progressBar = document.getElementById("progressBar");

const totalSlides = dots.length;
let currentIndex = 0;
let startX = 0;
let currentX = 0;
let isDragging = false;
let pointerId = null;

function renderCarousel() {
  slides.style.transform = `translateX(-${currentIndex * 100}%)`;
  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentIndex);
    dot.setAttribute("aria-current", index === currentIndex ? "true" : "false");
  });
  progressBar.style.width = `${((currentIndex + 1) / totalSlides) * 100}%`;
}

function goToSlide(index) {
  currentIndex = (index + totalSlides) % totalSlides;
  renderCarousel();
}

function nextSlide() { goToSlide(currentIndex + 1); }
function previousSlide() { goToSlide(currentIndex - 1); }

nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", previousSlide);
dots.forEach(dot => {
  dot.addEventListener("click", () => goToSlide(Number(dot.dataset.index)));
});

// Pointer events support mouse dragging, touch swiping, and pen input.
viewport.addEventListener("pointerdown", event => {
  if (event.pointerType === "mouse" && event.button !== 0) return;
  isDragging = true;
  pointerId = event.pointerId;
  startX = event.clientX;
  currentX = startX;
  viewport.classList.add("dragging");
  viewport.setPointerCapture(pointerId);
});

viewport.addEventListener("pointermove", event => {
  if (!isDragging || event.pointerId !== pointerId) return;
  currentX = event.clientX;
});

function finishDrag(event) {
  if (!isDragging || (event && event.pointerId !== pointerId)) return;
  const distance = currentX - startX;
  const threshold = Math.max(45, viewport.clientWidth * 0.12);
  if (distance < -threshold) nextSlide();
  else if (distance > threshold) previousSlide();
  isDragging = false;
  pointerId = null;
  viewport.classList.remove("dragging");
}

viewport.addEventListener("pointerup", finishDrag);
viewport.addEventListener("pointercancel", finishDrag);
viewport.addEventListener("lostpointercapture", () => {
  isDragging = false;
  pointerId = null;
  viewport.classList.remove("dragging");
});

document.addEventListener("keydown", event => {
  if (event.key === "ArrowRight") nextSlide();
  if (event.key === "ArrowLeft") previousSlide();
});

renderCarousel();
