"use strict";

(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let release = () => {};

  function spherePoint(latitude, longitude, radius = 1) {
    const belt = Math.cos(latitude) * radius;
    return [belt * Math.cos(longitude), Math.sin(latitude) * radius, belt * Math.sin(longitude)];
  }

  const turns = Math.PI * 2;
  const rings = [];
  for (let band = -3; band <= 3; band += 1) {
    rings.push(Array.from({ length: 49 }, (_, index) => spherePoint(band * Math.PI / 10, index * turns / 48)));
  }
  for (let meridian = 0; meridian < 12; meridian += 1) {
    rings.push(Array.from({ length: 25 }, (_, index) => spherePoint(-Math.PI / 2 + index * Math.PI / 24, meridian * turns / 12)));
  }
  const stations = Array.from({ length: 12 }, (_, index) => {
    const latitude = [0.18, 0.45, -0.39, 0.01, 0.61, -0.54][index % 6];
    return spherePoint(latitude, 1.84 - index * turns / 12, 1.02);
  });

  function mount(root) {
    release();
    if (!root) return;
    const canvas = root.querySelector("canvas");
    const context = canvas.getContext("2d");
    if (!context) return;
    const nodes = [...root.querySelectorAll(".orbit-node")];
    const title = root.querySelector(".orbit-title");
    const skill = root.querySelector(".orbit-skill");
    const forward = root.querySelector(".orbit-open");
    const art = document.querySelectorAll(".cards .artbox img");
    const preview = new Image();
    preview.alt = "";
    preview.className = "orbit-preview";
    if (art.length) title.before(preview);
    let active = null;
    let turn = 0;
    let hovered = false;
    let spacing = 44;
    let width = 0;
    let height = 0;
    let angle = 0;
    let tilt = -0.18;
    let pointer = null;
    let frame = 0;
    let last = 0;
    let holdUntil = 0;
    let visible = true;

    function select(node) {
      if (active === node) return;
      active?.removeAttribute("data-selected");
      const image = art[nodes.indexOf(node)];
      if (image) {
        preview.src = image.src;
        if (active && !reducedMotion.matches) {
          preview.animate?.([{ opacity: .35 }, { opacity: 1 }], { duration: 230 });
        }
      }
      active = node;
      active.dataset.selected = "true";
      title.textContent = node.dataset.title;
      skill.textContent = node.dataset.skill;
      forward.href = node.href;
      forward.textContent = `Open case ${node.dataset.case} →`;
    }

    function draw() {
      const radius = Math.min(width * .36, height * .38);
      const centerX = width * 0.5;
      const centerY = height * (width < 405 ? .433 : .49);
      const yawCos = Math.cos(angle);
      const yawSin = Math.sin(angle);
      const pitchCos = Math.cos(tilt);
      const pitchSin = Math.sin(tilt);

      function project([x, y, z]) {
        const turnedX = x * yawCos - z * yawSin;
        const turnedZ = x * yawSin + z * yawCos;
        const turnedY = y * pitchCos - turnedZ * pitchSin;
        const depth = y * pitchSin + turnedZ * pitchCos;
        const scale = 3.95 / (3.95 - depth);
        return { x: centerX + turnedX * radius * scale, y: centerY - turnedY * radius * scale, depth, scale };
      }

      function drawGrid(front) {
        context.beginPath();
        for (const path of rings) {
          let previous = project(path[0]);
          for (let i = 1; i < path.length; i++) {
            const point = project(path[i]);
            if ((point.depth + previous.depth > .5) === front) {
              context.moveTo(previous.x, previous.y);
              context.lineTo(point.x, point.y);
            }
            previous = point;
          }
        }
        context.lineWidth = front ? .85 : .65;
        context.strokeStyle = front ? "#99f2f97a" : "#b699ff40";
        context.stroke();
      }

      context.clearRect(0, 0, width, height);
      const haze = context.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius * 1.55);
      haze.addColorStop(0, "#103557");
      haze.addColorStop(.51, "#17284e");
      haze.addColorStop(.62, "#2c7d97");
      haze.addColorStop(.662, "#a9f6fc");
      haze.addColorStop(.673, "#53dfee77");
      haze.addColorStop(.73, "#48aaf52b");
      haze.addColorStop(1, "#338cf400");
      context.fillStyle = haze;
      context.fillRect(0, 0, width, height);
      drawGrid(false);
      drawGrid(true);
      const shine = context.createLinearGradient(centerX - radius, centerY - radius, centerX + radius, centerY + radius);
      shine.addColorStop(0, "#e4ffffcc");
      shine.addColorStop(.39, "#b2f6ff00");
      shine.addColorStop(.64, "#0b0c3d21");
      shine.addColorStop(1, "#bc67efaa");
      context.fillStyle = shine;
      context.beginPath();
      context.arc(centerX, centerY, radius * 1.03, 0, turns);
      context.fill();

      // The reference rings stay fixed as the map turns inside them.
      context.save();
      context.translate(centerX, centerY);
      context.rotate(-.29);
      for (const scale of [1, 1.08]) {
        const rx = radius * 1.61 * scale;
        const ry = radius * .4 * scale;
        context.beginPath();
        context.ellipse(0, 0, rx, ry, 0, 0, turns);
        context.lineWidth = scale === 1 ? 1.25 : .65;
        context.strokeStyle = scale === 1 ? "#ffcc998a" : "#ceb3fb70";
        context.stroke();
        const a = angle * scale * 2 + scale * 28;
        context.beginPath();
        context.arc(rx * Math.cos(a), ry * Math.sin(a), 2.8, 0, turns);
        context.fillStyle = "#ffdaac";
        context.fill();
      }
      context.restore();

      // Separate projected front and back markers before updating the hit targets.
      const labels = stations.map(project);
      for (let pass = 0; pass < 8; pass++) {
        for (let i = 0; i < labels.length; i++) {
          const a = labels[i];
          for (let j = i + 1; j < labels.length; j++) {
            const b = labels[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const gap = Math.hypot(dx, dy);
            if (gap >= spacing) continue;
            const delta = (spacing - gap) / 2;
            const x = gap ? dx / gap * delta : delta;
            const y = gap ? dy / gap * delta : 0;
            a.x += x;
            a.y += y;
            b.x -= x;
            b.y -= y;
          }
          a.x = Math.min(width - spacing / 2, Math.max(spacing / 2, a.x));
          const bottom = a.x < 130 ? height - 79 : height - spacing / 2;
          a.y = Math.min(bottom, Math.max(spacing / 2, a.y));
        }
      }
      labels.forEach((station, index) => {
        const node = nodes[index];
        const size = Math.max(.9, Math.min(station.scale, 1.06));
        node.style.transform = `translate3d(${station.x}px, ${station.y}px, 0) translate(-50%, -50%) scale(${size})`;
        node.style.zIndex = String(Math.round((station.depth + 1.4) * 100));
        node.style.setProperty("--station-alpha", station.depth < -.06 ? .82 : 1);
      });
    }

    function animate(time) {
      const elapsed = Math.min(time - last, 54);
      if (elapsed >= 27) {
        last = time;
        if (turn) {
          const step = turn * (1 - Math.exp(-elapsed / 105));
          angle += step;
          turn -= step;
          if (Math.abs(turn) < .001) turn = 0;
          draw();
        } else if (!pointer && !hovered && !root.matches(":focus-within") && time > holdUntil) {
          angle += elapsed * .00012;
          draw();
        }
      }
      frame = requestAnimationFrame(animate);
    }

    function syncMotion() {
      window.cancelAnimationFrame(frame);
      if (!document.hidden && !document.documentElement.classList.contains("writing-open") && visible && !reducedMotion.matches) frame = window.requestAnimationFrame(animate);
    }

    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width || !height) return;
      spacing = nodes[0].offsetWidth * 1.1 + 4;
      const density = Math.min(window.devicePixelRatio || 1, 1.6);
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
      context.setTransform(density, 0, 0, density, 0, 0);
      draw();
    }

    for (const node of nodes) {
      node.addEventListener("focus", () => select(node));
      node.addEventListener("pointerleave", () => { hovered = false; });
      node.addEventListener("pointerenter", event => {
        hovered = event.pointerType === "mouse";
        select(node);
        holdUntil = performance.now() + 1800;
      });
    }
    canvas.addEventListener("pointerdown", event => {
      if (!event.isPrimary) return;
      turn = 0;
      pointer = { x: event.clientX, y: event.clientY };
      canvas.setPointerCapture(event.pointerId);
    });
    canvas.addEventListener("pointermove", event => {
      if (!pointer) return;
      angle += (event.clientX - pointer.x) * 0.009;
      tilt = Math.max(-1.1, Math.min(1.1, tilt - (event.clientY - pointer.y) * 0.006));
      pointer = { x: event.clientX, y: event.clientY };
      draw();
    });
    canvas.addEventListener("lostpointercapture", () => {
      pointer = null;
      holdUntil = performance.now() + 1600;
    });
    for (const control of root.querySelectorAll("[data-turn]")) {
      control.addEventListener("click", () => {
        const spin = Number(control.dataset.turn) * .54;
        if (reducedMotion.matches) angle += spin;
        else turn += spin;
        holdUntil = performance.now() + 1800;
        draw();
      });
    }

    const size = new ResizeObserver(resize);
    size.observe(canvas);
    const sight = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncMotion();
    });
    sight.observe(root);
    document.addEventListener("visibilitychange", syncMotion);
    document.addEventListener("atlas-visibility", syncMotion);
    reducedMotion.addEventListener("change", syncMotion);
    release = () => {
      window.cancelAnimationFrame(frame);
      size.disconnect();
      sight.disconnect();
      document.removeEventListener("visibilitychange", syncMotion);
      document.removeEventListener("atlas-visibility", syncMotion);
      reducedMotion.removeEventListener("change", syncMotion);
    };
    select(nodes[0]);
    resize();
    syncMotion();
  }

  window.mountAtlasOrbit = mount;
})();
