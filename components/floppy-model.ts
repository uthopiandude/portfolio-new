import { Group, PerspectiveCamera, Scene, MathUtils } from 'three';
import {
  CSS3DObject,
  CSS3DRenderer,
} from 'three/examples/jsm/renderers/CSS3DRenderer.js';

export function mountDisk(host: HTMLDivElement, image: HTMLImageElement) {
  const renderer = new CSS3DRenderer(),
    scene = new Scene(),
    camera = new PerspectiveCamera(21, 1, 1, 5000);
  const disk = new Group();
  scene.add(disk);
  const view = renderer.domElement;
  view.className = 'disk-view';
  host.appendChild(view);
  const shape =
    'polygon(0 1%,1% 0,94% 0,100% 7%,100% 99%,99% 100%,1% 100%,0 99%)';
  function panel(
    width: number,
    height: number,
    x: number,
    y: number,
    z: number,
    background: string,
  ) {
    const el = document.createElement('div');
    el.style.cssText =
      'width:' +
      width +
      'px;height:' +
      height +
      'px;background:' +
      background +
      ';pointer-events:none';
    const mesh = new CSS3DObject(el);
    mesh.position.set(x, y, z);
    disk.add(mesh);
    return mesh;
  }
  // Dimensions follow the 489 x 476 source artwork, in local disk coordinates.
  const inner = panel(
    356,
    356,
    0,
    -7,
    0,
    'radial-gradient(circle,#757575 13%,#aaa 14%,#bbb 18%,#c8c8c8 60%,#ccc 66%,#bcbcbc 70%)',
  );
  inner.element.style.borderRadius = '50%';
  // Scale the front SVG's 4.3-unit diffusion to the 415-unit model.
  inner.element.style.filter = 'blur(6.4px)';
  inner.element.style.background =
    'radial-gradient(circle,#737373 18%,#d0d0d0 24%,#d0d0d0 100%)';
  function frost(surface: HTMLElement, width: number, height: number) {
    // One stationary monochrome texture, attached to the shell rather than the viewport.
    const grain = document.createElement('canvas');
    grain.width = width * 2;
    grain.height = height * 2;
    grain.style.cssText =
      'position:absolute;inset:0;width:100%;height:100%;opacity:.065;pointer-events:none';
    const grainCtx = grain.getContext('2d');
    if (grainCtx) {
      const pixels = grainCtx.createImageData(grain.width, grain.height);
      let seed = 7421;
      for (let i = 0; i < pixels.data.length; i += 4) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        const value = seed >>> 24;
        pixels.data.set([value, value, value, 255], i);
      }
      grainCtx.putImageData(pixels, 0, 0);
      surface.insertBefore(grain, surface.firstChild);
    }
  }
  const rim =
    'linear-gradient(90deg,rgba(210,210,210,.26),rgba(168,168,168,.28))';
  function finishEdge(mesh: CSS3DObject, height: number) {
    const surface = mesh.element;
    surface.style.backfaceVisibility = 'hidden';
    surface.style.backdropFilter = 'blur(6.4px)';
    frost(surface, 17, height);
  }
  for (const sign of [-1, 1]) {
    const side = panel(
      17,
      sign === 1 ? 371 : 398,
      sign * 207.5,
      sign === 1 ? -13.5 : 0,
      0,
      rim,
    );
    finishEdge(side, sign === 1 ? 371 : 398);
    side.rotation.y = (sign * Math.PI) / 2;
    const edge = panel(
      17,
      sign === 1 ? 391 : 415,
      sign === 1 ? -12 : 0,
      sign * 199,
      0,
      rim,
    );
    finishEdge(edge, sign === 1 ? 391 : 415);
    edge.rotation.order = 'ZXY';
    edge.rotation.z = Math.PI / 2;
    edge.rotation.y = (sign * Math.PI) / 2;
    const wrap = panel(
      18,
      218,
      2,
      sign * 199.4,
      0,
      sign === 1 ? 'linear-gradient(90deg,#eee,#ddd)' : '#fafafa',
    );
    wrap.rotation.order = 'ZXY';
    wrap.rotation.z = Math.PI / 2;
    wrap.rotation.y = (sign * Math.PI) / 2;
  }
  const bevel = panel(17, 37, 195.5, 185.5, 0, rim);
  finishEdge(bevel, 37);
  bevel.rotation.order = 'ZXY';
  bevel.rotation.z = Math.atan2(24, 27);
  bevel.rotation.y = Math.PI / 2;
  const back = panel(415, 398, 0, 0, -8, 'rgba(189,189,189,.21)');
  back.rotation.y = Math.PI;
  back.element.style.clipPath =
    'polygon(6% 0,99% 0,100% 1%,100% 99%,99% 100%,1% 100%,0 99%,0 7%)';
  back.element.style.boxShadow = 'inset 0 0 5px #8885';
  back.element.innerHTML = `<svg width="415" height="398" viewBox="0 0 415 398" fill="none">
  <g stroke="#bdbdbd" opacity=".23"><circle cx="207" cy="206" r="61"/><path d="M45 0V398M370 0V398M0 318H45M370 318H415"/>
  <rect x="49" y="5" width="319" height="144" rx="9"/>
  </g><g fill="#fff" stroke="#ddd"><rect x="13" y="352" width="22" height="20" rx="2"/><rect x="380" y="352" width="22" height="20" rx="2"/><rect x="64" y="328" width="287" height="70" rx="3"/></g>
  <g fill="#ffffff33" stroke="#ffffff77">${[
    [23, 71],
    [392, 71],
    [23, 331],
    [392, 331],
    [63, 301],
    [352, 301],
  ]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8"/>`)
    .join('')}</g></svg>`;
  frost(back.element, 415, 398);
  {
    const details = back.element.querySelector('svg')!;
    details.style.cssText = 'position:relative;filter:blur(.7px)';
  }
  const hub = panel(
    99,
    99,
    0,
    -7,
    -10,
    'conic-gradient(#ccc,#fff,#bbb,#eee,#aaa,#eee,#ccc)',
  );
  hub.rotation.y = Math.PI;
  hub.element.style.cssText +=
    ';border-radius:50%;box-shadow:0 0 0 3px #aaa,0 0 7px 6px #aaa9,inset 0 0 3px #777';
  hub.element.innerHTML =
    '<svg width="99" height="99" fill="#777"><rect x="40" y="40" width="19" height="19" rx="2"/><rect x="64" y="62" width="14" height="22" rx="3" transform="rotate(44 71 73)"/></svg>';
  const shutter = panel(
    218,
    147,
    2,
    126,
    -9,
    'linear-gradient(115deg,#ddd,#fff 54%,#eee)',
  );
  shutter.rotation.y = Math.PI;
  shutter.element.style.cssText +=
    ';border-radius:0 0 8px 8px;box-shadow:0 2px 3px #0002';
  shutter.element.innerHTML =
    '<div style="margin:20px 31px;width:55px;height:117px;border-radius:5px;background:linear-gradient(20deg,#ccc,#aaa,#ddd);box-shadow:inset 0 1px 4px #999"></div>';
  const front = panel(415, 398, 0, 0, 8, 'transparent');
  front.element.style.clipPath = shape;
  front.element.style.backfaceVisibility = 'hidden';
  back.element.style.backfaceVisibility = 'hidden';
  const face = image.cloneNode() as HTMLImageElement;
  face.style.cssText =
    'width:489px;height:476px;position:absolute;left:-41px;top:-31px;opacity:.89';
  front.element.appendChild(face);
  const highlight = document.createElement('div');
  highlight.style.cssText =
    'position:absolute;inset:0;box-shadow:inset 0 0 3px #bbb';
  front.element.appendChild(highlight);
  for (const [x, y, w, h] of [
    [-1.5, -87, 318, 224],
    [2.5, 125, 218, 147],
  ]) {
    const plate = panel(w, h, x, y, 9, 'transparent');
    plate.element.style.cssText +=
      ';overflow:hidden;border-radius:6px;backface-visibility:hidden';
    const detail = image.cloneNode() as HTMLImageElement;
    detail.style.cssText =
      'width:489px;height:476px;position:absolute;left:' +
      (w / 2 - x - 248.5) +
      'px;top:' +
      (h / 2 + y - 230) +
      'px';
    plate.element.appendChild(detail);
  }
  let yaw = 0,
    pitch = 0,
    frame = 0,
    last = 0,
    id: number | undefined,
    px = 0,
    py = 0;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function render() {
    const t = Math.sin(disk.rotation.y);
    // Suppress the inner sheet as it collapses into a hairline through the rim.
    const facing = Math.abs(
      Math.cos(disk.rotation.y) * Math.cos(disk.rotation.x),
    );
    inner.element.style.opacity = String(
      MathUtils.smoothstep(facing, 0.07, 0.26),
    );
    highlight.style.background =
      'linear-gradient(115deg,transparent ' +
      (25 + t * 55) +
      '%,#ffffff55 ' +
      (50 + t * 55) +
      '%,transparent ' +
      (70 + t * 55) +
      '%)';
    renderer.render(scene, camera);
  }
  const resize = new ResizeObserver(() => {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.position.z = 238 / Math.tan((Math.PI * 21) / 360);
    camera.updateProjectionMatrix();
    disk.scale.setScalar(0.99);
    render();
  });
  resize.observe(host);
  function tick(now: number) {
    const k = reduced.matches
      ? 1
      : 1 - Math.exp(-Math.min(64, now - last) / (id === undefined ? 80 : 32));
    last = now;
    disk.rotation.y += (yaw - disk.rotation.y) * k;
    disk.rotation.x += (pitch - disk.rotation.x) * k;
    render();
    frame =
      Math.abs(yaw - disk.rotation.y) + Math.abs(pitch - disk.rotation.x) >
      0.0001
        ? requestAnimationFrame(tick)
        : 0;
  }
  function wake() {
    if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  function reset() {
    yaw = Math.round(yaw / (2 * Math.PI)) * 2 * Math.PI;
    pitch = 0;
    wake();
  }
  host.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    host.setPointerCapture(e.pointerId);
    id = e.pointerId;
    px = e.clientX;
    py = e.clientY;
  };
  host.onpointermove = (e) => {
    if (id !== e.pointerId) return;
    yaw += ((e.clientX - px) * Math.PI * 1.75) / host.clientWidth;
    pitch = MathUtils.clamp(
      pitch + ((e.clientY - py) * Math.PI) / host.clientHeight,
      -1.5,
      1.5,
    );
    px = e.clientX;
    py = e.clientY;
    wake();
  };
  host.onlostpointercapture = () => {
    id = undefined;
  };
  host.ondblclick = reset;
  host.onkeydown = (e) => {
    if (['Enter', 'Home', ' '].includes(e.key)) {
      e.preventDefault();
      reset();
      return;
    }
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key))
      return;
    e.preventDefault();
    yaw += e.key === 'ArrowLeft' ? -0.35 : e.key === 'ArrowRight' ? 0.35 : 0;
    pitch = MathUtils.clamp(
      pitch + (e.key === 'ArrowUp' ? -0.25 : e.key === 'ArrowDown' ? 0.25 : 0),
      -1.5,
      1.5,
    );
    wake();
  };
  host.classList.add('interactive');
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    view.remove();
    host.classList.remove('interactive');
    host.onpointerdown =
      host.onpointermove =
      host.onlostpointercapture =
      host.ondblclick =
      host.onkeydown =
        null;
  };
}
