import { acrylicBadge } from './acrylic';
import { clasp, connector } from './enamel';
import { Group, MathUtils } from 'three';
export function mountCharm(host: HTMLElement) {
  const tags = host.querySelectorAll('a');
  const cameraActive = () => tags[1].hasAttribute('aria-current');
  let photo = cameraActive();
  let swap = 0,
    settle = 0;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;
  // The artwork occupies the middle 500 units. Leave room for the swing.
  canvas.width = canvas.height = 1800;
  host.appendChild(canvas);
  const pendulums = [new Group(), new Group()];
  const velocity = [0, 0],
    target = [0, 0];
  let frame = 0,
    last = 0,
    pointer: number | undefined;
    const shell=new Path2D('M10 0H12V-10Q12 -15 18 -15H39V-19Q39 -24 44 -24H63Q68 -24 68 -19V-15H73L89 -31Q92 -34 98 -34H125Q131 -34 135 -29L153 -10H157V-14Q157 -19 162 -19H199Q204 -19 204 -14V0H206Q216 0 216 10V108Q216 118 206 118H10Q0 118 0 108V10Q0 0 10 0Z');
  // Sample only the layers already drawn. The printed artwork stays in focus.
  const sample = document.createElement('canvas');
  sample.width = sample.height = 360;
  const back = sample.getContext('2d')!;
  const grain = document.createElement('canvas');
  grain.width = grain.height = 128;
  const surface = grain.getContext('2d')!;
  const pixels = surface.createImageData(128,128);
  let seed = 87;
  for (let k=0; k<pixels.data.length; k+=4) {
    seed = Math.imul(seed,1664525) + 1013904223;
    pixels.data.fill(seed < 0 ? 70 : 255,k,k+3);
    pixels.data[k+3] = (seed >>> 26) % 23;
  }
  surface.putImageData(pixels,0,0);
  const texture = ctx.createPattern(grain,'repeat')!;
  texture.setTransform(new DOMMatrix().scale(.8));
  function frost(shape: Path2D) {
    ctx.save();
    // Keep the cast shadow outside the sheet so the transparent center
    // transmits the artwork underneath without a second dark silhouette.
    const outside = new Path2D(shape);
    outside.rect(-320,-320,840,840);
    ctx.save();
    ctx.clip(outside,'evenodd');
    const blue = shape === shell;
    ctx.fillStyle = '#fff';
    ctx.shadowOffsetX = foreground ? 14 : 9;
    ctx.shadowOffsetY = foreground ? 24 : 16;
    ctx.shadowBlur = foreground ? 37 : 27;
    ctx.shadowColor = blue ? '#2055824a' : '#342f3040';
    ctx.fill(shape);
    ctx.shadowOffsetX = 3;
    ctx.shadowOffsetY = 8;
    ctx.shadowBlur = 10;
    ctx.shadowColor = blue ? '#259ae452' : '#56545b35';
    ctx.fill(shape);
    ctx.restore();
    ctx.clip(shape);
    if (foreground) {
      back.fillStyle = '#fcfcfc';
      back.fillRect(0,0,360,360);
      back.drawImage(canvas,0,0,360,360);
      ctx.save();
      ctx.resetTransform();
      ctx.filter = 'blur(5px)';
      ctx.drawImage(sample, -3, 5, 1800, 1800);
      ctx.restore();
    }
    ctx.fillStyle = foreground ? '#ffffff36' : '#ffffff24';
    ctx.fill(shape);
    // Light scatters inward from the cut edges, strongest near the bevel.
    ctx.save();
    ctx.shadowColor = blue ? '#006fbd72' : '#48465146';
    ctx.shadowOffsetX = 6;
    ctx.shadowOffsetY = 10;
    ctx.shadowBlur = 24;
    ctx.fillStyle = '#fff';
    ctx.fill(outside,'evenodd');
    ctx.shadowOffsetX = -6;
    ctx.shadowOffsetY = -7;
    ctx.shadowColor = '#ffffffef';
    ctx.shadowBlur = 15;
    ctx.fill(outside,'evenodd');
    ctx.restore();
    ctx.fillStyle = texture;
    ctx.fill(shape);
    ctx.restore();
  }
  let foreground = false;
  function cameraGlass() {
    const plate=document.createElement('canvas');
    plate.width=650;plate.height=625;
    const g=plate.getContext('2d')!;
    g.setTransform(2.5,0,0,2.5,-500,-475);
    // Local coordinates run parallel to the long edge of the camera.
    g.translate(208,319);
    g.rotate(-.14);
    g.save();
    g.translate(2.2,5);
    g.shadowColor = 'transparent';
    g.shadowBlur = 19;
    g.shadowOffsetY = 10;
    g.fillStyle = '#198ccc28';
    g.fill(shell);
    g.shadowColor = 'transparent';
    g.strokeStyle = '#21659794';
    g.lineWidth = 2;
    g.stroke(shell);
    g.translate(-1,-2);
    g.strokeStyle = '#ffffffaa';
    g.stroke(shell);
    g.restore();
    const tint=g.createLinearGradient(0,-12,179,127);
    tint.addColorStop(0,'rgba(46,195,255,.26)');
    tint.addColorStop(.36,'rgba(0,167,250,.41)');
    tint.addColorStop(.78,'rgba(0,164,252,.32)');
    tint.addColorStop(1,'rgba(0,115,212,.49)');
    g.fillStyle=tint;
    g.fill(shell);
    g.save();g.clip(shell);
    const sheen=g.createLinearGradient(0,0,215,85);
    for(const [at,alpha] of [[0,.28],[.39,.03],[.8,0],[1,.13]]){
      sheen.addColorStop(at,'rgba(255,255,255,'+alpha+')');
    }
    g.fillStyle=sheen;g.fillRect(-1,-36,220,158);
    const edge = g.createLinearGradient(14,-18,156,142);
    edge.addColorStop(0,'#ffffffed');
    edge.addColorStop(.29,'#0c7dbb60');
    edge.addColorStop(.61,'#abf5ff9c');
    edge.addColorStop(1,'#035698ae');
    g.strokeStyle=edge;g.lineWidth=6;g.stroke(shell);
    g.restore();
    g.strokeStyle='#ffffffee';g.lineWidth=1.45;g.stroke(shell);
    g.shadowColor='#03518452';
    g.shadowBlur=5;
    g.shadowOffsetX=3;
    g.shadowOffsetY=5;
    function line(d:string, width=1.4){
      g.lineWidth=width;g.stroke(new Path2D(d));
    }
    line('M3 17H213M3 103H213M11 0H72L72 17M72 0L89 -18H136L153 0V17M153 0H206M39 -15H68M44 -17H63M12 -10H39');
    for(let x=17;x<39;x+=4)line('M'+x+' -9v8',1);
    for(let x=162;x<204;x+=4)line('M'+x+' -15v14',1.15);
    function ring(x:number,y:number,r:number,width:number){
      g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.lineWidth=width;g.stroke();
    }
    g.fillStyle='#ffffff20';
    ring(115,65,54,1.6);g.fill();ring(115,65,50,1.1);
    ring(115,65,38,1.45);ring(115,65,33,1.15);
    line('M90 61Q95 42 114 41',1.6);
    ring(175,31,6.3,1.4);
    g.strokeStyle='#4788a188';ring(98,-26,3.8,1.4);
    return plate;
  }
  const camera = cameraGlass();

  const print = new Image();
  const badge = acrylicBadge(print);
  print.onload = draw;
  print.src = '/images/designer.png';
  function draw() {
    ctx.setTransform(2.5, 0, 0, 2.5, 275, 275);
    ctx.clearRect(-110, -110, 720, 720);
    ctx.save();
    ctx.translate(62.5, 1);
    ctx.scale(0.75, 0.75);
    ctx.shadowColor = '#24293635';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetX = 5;
    ctx.shadowOffsetY = 9;
    clasp(ctx);
    ctx.restore();
    foreground = false;
    for (const i of photo ? [0, 1] : [1, 0]) {
      const swing = pendulums[i].rotation.z;
      tags[i].style.transform = 'rotate(' + swing + 'rad)';
      ctx.save();
      const x = i ? 263 : 234;
      const y = 158.5 + Math.sqrt(42.75 ** 2 - (x - 250) ** 2);
      tags[i].style.transformOrigin = (x / 5) + '% ' + (y / 5) + '%';
      ctx.translate(x, y);
      ctx.rotate(swing);
      ctx.translate(-x, -y);
      if (i) {
        ctx.save();
        ctx.translate(208,319);
        ctx.rotate(-.14);
        frost(shell);
        ctx.save();
        ctx.clip(shell);
        const center = 49 + swing * 240;
        const softbox = ctx.createLinearGradient(center-65,0,center+55,54);
        softbox.addColorStop(0,'#ffffff00');
        softbox.addColorStop(.42,'#ffffff58');
        softbox.addColorStop(.66,'#ffffff24');
        softbox.addColorStop(1,'#ffffff00');
        ctx.fillStyle = softbox;
        ctx.fill(shell);
        ctx.restore();
        ctx.restore();
        ctx.drawImage(camera, 200, 190, 260, 250);
        connector(ctx, x, y, 301.4, 279.6, swing);
      } else if (print.naturalWidth) {
        const pin = badge.render(ctx, swing, velocity[i], frost);
        connector(ctx, x, y, pin.x, pin.y, swing);
      }
      ctx.restore();
      foreground = true;
    }
  }
  function tick(now: number) {
    const dt = Math.min(0.032, (now - last) / 1000);
    last = now;
    let active = false;
    pendulums.forEach((p, i) => {
      const delta = target[i] - p.rotation.z;
      velocity[i] +=
        (delta * (i ? 111 : 155) - velocity[i] * (i ? 8 : 10)) * dt;
      p.rotation.z += velocity[i] * dt;
      if (Math.abs(delta) + Math.abs(velocity[i]) > 0.001) active = true;
    });
    draw();
    frame = active ? requestAnimationFrame(tick) : 0;
  }
  function wake() {
    if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  function move(e: PointerEvent) {
    if (reduced.matches || settle) return;
    if (e.pointerType === 'touch' && pointer === undefined) return;
    const box = host.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    const strength =
      pointer !== undefined ? 1 : MathUtils.smoothstep(y, 0.34, 0.62);
    const push = MathUtils.clamp((x - 0.5) * 2, -1, 1);
    const spread = 1 - Math.abs(push);
    target[0] = strength * (push * 0.14 + spread * 0.16);
    target[1] = strength * (push * 0.17 - spread * 0.17);
    wake();
  }
  function release() {
    if (settle) return;
    target.fill(0);
    wake();
  }
  // Keep the same canvas and pendulum velocities across both views.
  // Change the stacking order when the two tags have swung apart.
  draw();
  host.classList.add('ready');
  const observer = new MutationObserver(() => {
    clearTimeout(swap);
    clearTimeout(settle);
    if (reduced.matches) {
      settle = 0;
      photo = cameraActive();
      draw();
      return;
    }
    target[0] = 0.18;
    target[1] = -0.2;
    wake();
    swap = window.setTimeout(() => {
      photo = cameraActive();
      draw();
    }, 190);
    settle = window.setTimeout(() => {
      settle = 0;
      release();
    }, 250);
  });
  observer.observe(tags[1], {
    attributes: true,
    attributeFilter: ['aria-current'],
  });
  host.onpointerenter = host.onpointermove = move;
  host.onpointerdown = (e) => {
    pointer = e.pointerId;
    (e.target as HTMLElement).setPointerCapture(pointer);
    move(e);
  };
  host.onpointerleave = () => {
    if (pointer === undefined) release();
  };
  host.onlostpointercapture = host.onpointercancel = () => {
    pointer = undefined;
    release();
  };
  return () => {
    observer.disconnect();
    clearTimeout(swap);
    clearTimeout(settle);
    cancelAnimationFrame(frame);
    print.onload = null;
    badge.dispose();
    canvas.remove();
    host.classList.remove('ready');
    host.onpointerenter =
      host.onpointermove =
      host.onpointerdown =
      host.onpointerleave =
      host.onlostpointercapture =
      host.onpointercancel =
        null;
  };
}
