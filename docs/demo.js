const hero = document.querySelector(".hero");
const slider = document.querySelector("#comparison");
const landscape = document.querySelector(".landscape");
const picture = landscape.querySelector("picture");
const gray = picture.cloneNode(true);
gray.className = "monochrome";
picture.after(gray);

const motion = matchMedia("(prefers-reduced-motion: no-preference)");
let sweep;
let lastSpark = 0;

// tiny points of light linger just behind the moving edge.
function sparkle() {
  const now = performance.now();
  if (!motion.matches || now - lastSpark < 35) return;
  lastSpark = now;
  const spark = document.createElement("i");
  spark.className = "spark";
  spark.style.left = slider.value + "%";
  spark.style.top = 58 + Math.random() * 31 + "%";
  landscape.append(spark);
  const animation = spark.animate(
    [
      { opacity: 0, transform: "scale(0)" },
      { opacity: 1, transform: "translateY(-5px)", offset: 0.2 },
      { opacity: 0, transform: "translateY(-35px) scale(0)" },
    ],
    { duration: 650 + Math.random() * 450 },
  );
  animation.onfinish = () => spark.remove();
}

function paint() {
  const split = Math.round(slider.valueAsNumber);
  hero.style.setProperty("--split", slider.value + "%");
  slider.setAttribute(
    "aria-valuetext",
    split + "% color, " + (100 - split) + "% grayscale",
  );
}

function stopSweep() {
  cancelAnimationFrame(sweep);
}

slider.addEventListener("pointerdown", stopSweep);
slider.addEventListener("input", () => {
  stopSweep();
  paint();
  sparkle();
});
motion.addEventListener("change", stopSweep);
paint();

// a second press on either endpoint brings the comparison back.
for (const button of hero.querySelectorAll("[data-split]")) {
  button.addEventListener("click", () => {
    stopSweep();
    const start = slider.valueAsNumber;
    const target = Number(button.dataset.split);
    const end = start === target ? 50 : target;
    const time = performance.now();
    function frame(now) {
      const progress = motion.matches
        ? Math.max(0, Math.min(1, (now - time) / 650))
        : 1;
      const eased = (1 - Math.cos(Math.PI * progress)) / 2;
      slider.valueAsNumber = start + (end - start) * eased;
      paint();
      sparkle();
      if (progress < 1) sweep = requestAnimationFrame(frame);
    }
    frame(time);
  });
}
