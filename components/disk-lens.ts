// Sample the actual button images so labels, colors and transparency travel together.
export function mountDiskLens(rail: HTMLElement) {
  const canvas = document.createElement('canvas');
  canvas.className = 'disk-lens';
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const soft = canvas.cloneNode() as HTMLCanvasElement;
  soft.classList.add('disk-soft');
  const blur = soft.getContext('2d');
  if (!blur) return;
  rail.appendChild(canvas);
  rail.appendChild(soft);
  const positions = new WeakMap<HTMLImageElement, number>();
  let lastTime = 0;
  const desktop = matchMedia('(min-width: 1001px) and (min-height: 640px) and (max-aspect-ratio: 9/4)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0,
    until = 0;
  function paint(now: number) {
    frame = 0;
    if (!desktop.matches) {
      rail.classList.remove('lensed');
      return;
    }
    const imgs = Array.from(
      rail.querySelectorAll<HTMLImageElement>('button img'),
    );
    if (!imgs.every((img) => img.naturalWidth)) {
      rail.classList.remove('lensed');
      return;
    }
    const bounds = canvas.getBoundingClientRect();
    const ratio = Math.min(2, devicePixelRatio);
    const w = Math.round(bounds.width * ratio),
      h = Math.round(bounds.height * ratio);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = soft.width = w;
      canvas.height = soft.height = h;
    }
    ctx!.clearRect(0, 0, w, h);
    const dt = now - lastTime;
    lastTime = now;
    let speed = 0;
    const band = h * 0.19;
    for (const img of imgs) {
      const rect = img.getBoundingClientRect();
      const x = (rect.left - bounds.left) * ratio,
        y = (rect.top - bounds.top) * ratio;
      const width = rect.width * ratio,
        height = rect.height * ratio;
      const center = y + height / 2;
      const previous = positions.get(img);
      positions.set(img, center);
      if (previous !== undefined && dt > 0 && dt < 100 && !reduced.matches) {
        const v = (center - previous) / dt;
        if (Math.abs(v) > Math.abs(speed)) speed = v;
      }
      if (y >= band && y + height <= h - band) {
        ctx!.drawImage(img, x, y, width, height);
        continue;
      }
      // Inverse lens mapping. The slope reaches 1 smoothly at the inner boundary.
      const first = Math.max(0, Math.floor(y - band * 0.3));
      const end = Math.min(h, Math.ceil(y + height + band * 0.3));
      for (let row = first; row < end; row++) {
        const distance = Math.min(row + 0.5, h - row - 0.5);
        const t = Math.max(0, 1 - distance / band);
        const shift = 0.29 * band * t * t * t;
        const source = row + 0.5 + (row < h / 2 ? shift : -shift) - y;
        if (source < 0 || source >= height) continue;
        const span = width * (1 + 1.05 * t * t * (2 - t));
        const scale = img.naturalHeight / height;
        ctx!.drawImage(
          img,
          0,
          (source - 0.5) * scale,
          img.naturalWidth,
          scale,
          x + (width - span) / 2,
          row,
          span,
          1,
        );
      }
    }
    // Integrate a short exposure along the direction of travel, preserving alpha.
    const trail = Math.sign(speed) * Math.min(Math.abs(speed) * 38, 54 * ratio);
    blur!.clearRect(0, 0, w, h);
    blur!.drawImage(canvas, 0, 0);
    if (Math.abs(trail) > ratio) {
      const samples = Math.min(24, Math.ceil(Math.abs(trail) / ratio) + 1);
      ctx!.save();
      ctx!.clearRect(0, 0, w, h);
      ctx!.globalCompositeOperation = 'lighter';
      for (let i = 0; i < samples; i++) {
        const u = i / (samples - 1);
        ctx!.globalAlpha = (1.5 - u) / samples;
        ctx!.drawImage(soft, 0, -trail * u);
      }
      ctx!.restore();
      blur!.clearRect(0, 0, w, h);
      blur!.drawImage(canvas, 0, 0);
    }
    rail.classList.add('lensed');
    if (now < until) frame = requestAnimationFrame(paint);
  }
  function refresh() {
    until = performance.now() + (reduced.matches ? 0 : 420);
    if (!frame) frame = requestAnimationFrame(paint);
  }
  const observer = new MutationObserver(refresh);
  observer.observe(rail, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['aria-pressed', 'src'],
  });
  const events = [
    'load',
    'transitionrun',
    'transitionend',
    'pointerover',
    'pointerout',
  ];
  events.forEach((type) => rail.addEventListener(type, refresh, true));
  window.addEventListener('resize', refresh);
  refresh();
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    window.removeEventListener('resize', refresh);
    events.forEach((type) => rail.removeEventListener(type, refresh, true));
    canvas.remove();
    soft.remove();
    rail.classList.remove('lensed');
  };
}
