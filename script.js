const slider = document.querySelector(".cards");

let speed = 0;

slider.addEventListener("mousemove", (e) => {
  const rect = slider.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const middle = rect.width / 2;

  // rychlost podle vzdálenosti od středu
  speed = (x - middle) / 40;
});

slider.addEventListener("mouseleave", () => {
  speed = 0;
});

function autoScroll() {
  slider.scrollLeft += speed;
  requestAnimationFrame(autoScroll);
}

autoScroll();