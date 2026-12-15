(() => {
  // ====== CONFIG: modifica questi valori ======
  const CONFIG = {
    count: 150,          // numero di fiocchi
    minSize: 1,          // raggio minimo (px)
    maxSize: 4,          // raggio massimo (px)
    minSpeed: 30,        // velocità minima (px al secondo)
    maxSpeed: 120,       // velocità massima (px al secondo)
    maxAngle: 5,         // gradi massimi di inclinazione rispetto alla verticale (+/-)
    color: "255,255,255",// colore RGB
    minOpacity: 0.4,
    maxOpacity: 0.9,
    blur: 0,             // sfocatura bordo fiocco (0 = nitido)
    zIndex: 2,
    clickThrough: true,  // true = non blocca i click sul sito
    sizeAffectsSpeed: false // true = i fiocchi grandi cadono più veloci
  };
  // ============================================

  const canvas = document.createElement("canvas");
  Object.assign(canvas.style, {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    zIndex: CONFIG.zIndex,
    pointerEvents: CONFIG.clickThrough ? "none" : "auto"
  });
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  let w, h;
  const resize = () => {
    const dpr = window.devicePixelRatio || 1;
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  window.addEventListener("resize", resize);
  resize();

  const rand = (a, b) => a + Math.random() * (b - a);

  const makeFlake = (anywhere) => {
    const size = rand(CONFIG.minSize, CONFIG.maxSize);
    let speed = rand(CONFIG.minSpeed, CONFIG.maxSpeed);
    if (CONFIG.sizeAffectsSpeed) {
      const t = (size - CONFIG.minSize) / ((CONFIG.maxSize - CONFIG.minSize) || 1);
      speed = CONFIG.minSpeed + t * (CONFIG.maxSpeed - CONFIG.minSpeed);
    }
    const angle = (rand(-CONFIG.maxAngle, CONFIG.maxAngle) * Math.PI) / 180;
    return {
      x: rand(-50, w + 50),
      y: anywhere ? rand(0, h) : -size * 2,
      size,
      vx: Math.sin(angle) * speed,
      vy: Math.cos(angle) * speed,
      opacity: rand(CONFIG.minOpacity, CONFIG.maxOpacity)
    };
  };

  const flakes = Array.from({ length: CONFIG.count }, () => makeFlake(true));

  let last = performance.now();
  const tick = (now) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    ctx.clearRect(0, 0, w, h);

    if (CONFIG.blur) {
      ctx.shadowBlur = CONFIG.blur;
      ctx.shadowColor = `rgb(${CONFIG.color})`;
    }

    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.x += f.vx * dt;
      f.y += f.vy * dt;

      if (f.y > h + f.size || f.x < -60 || f.x > w + 60) {
        flakes[i] = makeFlake(false);
        continue;
      }

      ctx.beginPath();
      ctx.fillStyle = `rgba(${CONFIG.color},${f.opacity})`;
      ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();