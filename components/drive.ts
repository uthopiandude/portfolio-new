import './drive.css';

export function openProject(href: string, origin: HTMLElement, name: string) {
  if (document.querySelector('.boot-stage')) return;
  if (
    matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !HTMLElement.prototype.animate
  ) {
    location.assign(href);
    return;
  }
  const source = origin.getBoundingClientRect();
  const stage = document.createElement('dialog');
  stage.className = 'boot-stage';
  stage.setAttribute('aria-label', 'Loading ' + name);
  const keys = Array.from({ length: 5 }, (_, r) =>
    Array.from({ length: 22 }, (_, i) => {
      if (r === 4 && i > 3 && i < 11) return '';
      return `<rect x="${85 + i * 21 - r * 2}" y="${480 + r * 6}" width="${r === 4 && i === 3 ? 186 : 18}" height="7" rx="1.7" fill="url(#key)" stroke="#675e4b" stroke-width=".65"/>`;
    }).join(''),
  ).join('');
  stage.innerHTML = `<div class="boot-scene"><div class="boot-machine">
 <svg viewBox="0 0 700 540" width="100%" aria-hidden="true">
 <defs>
 <linearGradient id="ivory" x2=".25" y2="1"><stop stop-color="#ede6d4"/><stop offset=".48" stop-color="#d8ceba"/><stop offset="1" stop-color="#bbae95"/></linearGradient>
 <linearGradient id="key" x2="0" y2="1"><stop stop-color="#fff9e6"/><stop offset=".55" stop-color="#d9d2c1"/><stop offset=".6" stop-color="#b5aa94"/><stop offset="1" stop-color="#8d836e"/></linearGradient>
 <linearGradient id="lip" x2="0" y2="1"><stop stop-color="#736951"/><stop offset=".2" stop-color="#a89e87"/><stop offset="1" stop-color="#f5ebd1"/></linearGradient>
 <linearGradient id="foot"><stop stop-color="#524635"/><stop offset=".25" stop-color="#c8b997"/><stop offset=".65" stop-color="#e1d6b9"/><stop offset="1" stop-color="#766348"/></linearGradient>
 <radialGradient id="glass"><stop stop-color="#243020"/><stop offset=".87" stop-color="#121b13"/><stop offset="1" stop-color="#070d08"/></radialGradient>
 <radialGradient id="desk"><stop stop-color="#ccc6b6"/><stop offset=".58" stop-color="#787569"/><stop offset="1" stop-color="#030303"/></radialGradient>
 <filter id="noise"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3" stitchTiles="stitch"/></filter>
 </defs>
 <ellipse cx="350" cy="501" rx="566" ry="45" fill="url(#desk)"/>
 <ellipse cx="343" cy="504" rx="300" ry="19" fill="#000" opacity=".7"/>
 <path d="M222 297H478V333H222Z" fill="url(#foot)"/>
 <path d="M258 322H442L463 359H237Z" fill="url(#foot)"/>
 <rect x="237" y="344" width="226" height="12" rx="5" fill="url(#key)"/>
 <rect x="172" y="21" width="356" height="288" rx="5" fill="url(#ivory)" stroke="#998f77"/>
 <path d="M175 24H525M175 24V305" stroke="#fff9e7" opacity=".7"/>
 <rect x="202" y="50" width="296" height="227" rx="7" fill="url(#lip)"/>
 <rect x="208" y="56" width="284" height="214" rx="9" fill="#070807"/>
 <rect x="211" y="59" width="278" height="208" rx="12" fill="url(#glass)"/>
 <path d="M217 68Q338 54 477 68L220 132Z" fill="#fff" opacity=".026"/>
 <rect x="317" y="284" width="66" height="14" rx="2" fill="url(#key)"/>
 <text x="350" y="294" font-family="monospace" font-size="9" fill="#625d50" text-anchor="middle" letter-spacing="2">RPA</text>
 ${[0, 1, 2, 3, 4].map((i) => `<rect x="${311 + i * 18}" y="317" width="9" height="10" rx="2" fill="url(#key)"/>`).join('')}
 <rect x="139" y="355" width="422" height="121" rx="4" fill="url(#ivory)"/>
 <path d="M141 358H559M142 411H558" stroke="#f6f0dc"/>
 <rect x="150" y="369" width="24" height="16" rx="2" fill="#ebe7db"/>
 ${Array.from({ length: 7 }, (_, i) => `<path d="M183 ${369 + i * 4}H241" stroke="#9f967e"/>`).join('')}
 <rect x="254" y="364" width="150" height="42" rx="2" fill="url(#lip)"/>
 <rect x="256" y="366" width="146" height="38" rx="2" fill="url(#ivory)"/>
 <rect x="264" y="376" width="130" height="9" rx="2" fill="#786e5a"/>
 <rect x="266" y="377" width="126" height="6" fill="#0c0a07"/>
 <rect x="367" y="392" width="22" height="7" fill="url(#key)"/>
 <rect x="413" y="365" width="137" height="43" fill="url(#lip)"/>
 <rect x="416" y="368" width="131" height="36" fill="url(#ivory)"/>
 <rect x="421" y="373" width="121" height="19" rx="2" fill="url(#key)"/>
 <path d="M143 413H557M146 455H553" stroke="#736957"/>
 <rect x="151" y="419" width="21" height="10" rx="2" fill="url(#key)"/>
 <path d="M597 490Q604 448 557 451" fill="none" stroke="#88816e" stroke-width="3"/>
 <path d="M579 501Q586 462 626 483L650 501Q615 515 579 501" fill="url(#ivory)"/>
 <path d="M83 474H544L573 508V520H49V508Z" fill="url(#ivory)"/>
 <path d="M50 508H572V519H50Z" fill="url(#key)"/>${keys}
 <rect width="700" height="540" filter="url(#noise)" opacity=".046" style="mix-blend-mode:overlay"/>
 </svg>
 <div class="boot-screen"><span>RPA OS　 v1.0</span><br>640K MEMORY　 OK<br>DRIVE A:　 READY<br><br><div class="boot-log">A:&gt; READ DISK<br><b></b><br><br>LOADING ARTICLE<br><i></i></div></div>
 <div class="boot-led"></div>
 </div></div><div class="boot-mask"><div class="boot-disk"><img src="/images/portfolio-disk.png" alt=""></div></div>`;
  document.body.appendChild(stage);
  stage.showModal();
  const get = (s: string) => stage.querySelector<HTMLElement>(s)!;
  get('b').textContent = name.toUpperCase();
  const node = get('.boot-machine');
  const machine = {
    width: node.offsetWidth,
    left: node.offsetLeft,
    top: node.offsetTop,
  };
  const scale = machine.width / 700;
  const slotX = machine.left + 329 * scale,
    slotY = machine.top + 380 * scale;
  const disk = get('.boot-disk'),
    mask = get('.boot-mask');
  const width = 117 * scale;
  Object.assign(disk.style, {
    left: slotX - width / 2 + 'px',
    top: slotY + 'px',
    width: width + 'px',
  });
  const startX = source.left + source.width / 2 - slotX,
    startY = source.top + 0.065 * source.height - slotY;
  const motion = disk.animate(
    [
      {
        transform: `translate(${startX}px,${startY}px) scale(${(source.width * 0.85) / width}) rotateX(0deg)`,
      },
      {
        offset: 0.48,
        transform: 'translateY(30%) scale(1.45) rotateX(54deg)',
        easing: 'ease-in-out',
      },
      {
        offset: 0.72,
        transform: 'translateY(0) rotateX(72deg)',
        easing: 'ease-in-out',
      },
      { transform: 'translateY(-31%) rotateX(72deg)' },
    ],
    { duration: 1440, easing: 'cubic-bezier(.3,.06,.3,1)', fill: 'forwards' },
  );
  mask.animate(
    [
      { clipPath: 'inset(0 0 0 0)' },
      { clipPath: 'inset(' + slotY + 'px 0 0 0)' },
    ],
    { delay: 660, duration: 95, fill: 'forwards' },
  );
  const prefetch = document.createElement('link');
  prefetch.rel = 'prefetch';
  prefetch.href = href;
  document.head.appendChild(prefetch);
  const timer = window.setTimeout(() => location.assign(href), 2380);
  function cleanup() {
    window.clearTimeout(timer);
    motion.cancel();
    stage.remove();
    prefetch.remove();
    window.removeEventListener('pagehide', cleanup);
  }
  stage.oncancel = cleanup;
  window.addEventListener('pagehide', cleanup);
}
