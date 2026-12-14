"use strict";

(() => {
  const canvas = document.getElementById("ambient-field");
  const paint = canvas.getContext("2d");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const main = document.querySelector("#main");

  // A case rerenders after each response. Animate only actual changes of scene.
  let previousRoute = null;
  new MutationObserver(() => {
    if (previousRoute === location.hash || !main.querySelector(".hero")) return;
    previousRoute = location.hash;
    if (motion.matches || !Element.prototype.animate) return;
    const reveal = (element, offset, delay) => element?.animate(
      [{ opacity: 0.1, transform: `translateY(${offset}px)` }, { opacity: 1, transform: "none" }],
      { duration: 460, delay, easing: "cubic-bezier(.15,.75,.22,1)", fill: "backwards" }
    );
    reveal(main.querySelector(".page"), 14, 25);
    for (const [i, child] of [...main.querySelectorAll(".hero:not(.casehead) .hero-content > *")].entries()) {
      reveal(child, 18, i * 58);
    }
  }).observe(main, { childList: true });

  if (!paint) return;
  const points = Array.from({ length: 140 }, (_, i) => ({
    x: (Math.sin((i + 1) * 47) * 3517 % 1 + 1) % 1,
    y: (Math.cos((i + 1) * 64) * 4159 % 1 + 1) % 1,
    phase: i * 1.77,
    scale: .45 + (i % 6) * .16,
  }));
  let width, height, count, frame, lastFrame = 0;

  function draw(time) {
    paint.clearRect(0, 0, width, height);
    const drift = time * .00016;
    paint.lineWidth = .7;
    // A tilted set of celestial paths with individual travelling lights.
    paint.save();
    paint.translate(width * .32, height * .64);
    paint.rotate(-.43);
    for (let ring = 0; ring < 3; ring++) {
      const rx = width * (.72 + ring * .047);
      const ry = height * (.26 + ring * .055);
      paint.strokeStyle = ring === 1 ? "#8de9ff24" : "#b8abff1c";
      paint.beginPath();
      paint.ellipse(0, 0, rx, ry, 0, 0, 2 * Math.PI);
      paint.stroke();
      paint.fillStyle = ring === 1 ? "#8bf5f3" : "#f7c799";
      for (let i = 0; i < 4; i++) {
        const a = i * Math.PI / 2 + ring + drift * (.22 + ring * .05);
        paint.beginPath();
        paint.arc(rx * Math.cos(a), ry * Math.sin(a), i === 1 ? 2 : 1.3, 0, 2 * Math.PI);
        paint.fill();
      }
    }
    paint.restore();

    for (let i = 0; i < count; i++) {
      const p = points[i];
      const x = p.x * width + Math.sin(drift + p.phase) * 12;
      const y = p.y * height + Math.cos(drift * .8 + p.phase) * 10;
      paint.globalAlpha = .32 + Math.cos(drift * 4 + p.phase) * .21;
      paint.fillStyle = i % 4 === 0 ? "#ffd1aa" : "#b5f6ff";
      paint.beginPath();
      paint.arc(x, y, p.scale, 0, 2 * Math.PI);
      paint.fill();
      if (i % 11 === 0) {
        paint.fillRect(x - 3.5, y - .4, 7, .8);
        paint.fillRect(x - .4, y - 3.5, .8, 7);
      }
    }
    paint.globalAlpha = 1;
  }

  function animate(time) {
    if (time - lastFrame >= 60) {
      draw(time);
      lastFrame = time;
    }
    frame = requestAnimationFrame(animate);
  }

  function syncMotion() {
    cancelAnimationFrame(frame);
    if (!document.hidden && !document.documentElement.classList.contains("writing-open") && !motion.matches) frame = requestAnimationFrame(animate);
    else if (motion.matches) draw(0);
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    count = Math.min(points.length, Math.ceil(width * height / 8200));
    const density = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(1700000 / Math.max(1, width * height)));
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    paint.setTransform(density, 0, 0, density, 0, 0);
    draw(0);
  }

  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", syncMotion);
  document.addEventListener("atlas-visibility", syncMotion);
  motion.addEventListener("change", syncMotion);
  resize();
  syncMotion();
})();
