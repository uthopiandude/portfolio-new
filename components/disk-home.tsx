// The offline React build embeds these images directly and has no Next image server.
/* oxlint-disable next/no-img-element */
'use client';
import { useEffect, useRef, useState } from 'react';
import { Globe, Mail } from 'lucide-react';
import type { Project } from '../lib/project-content';
import './disk-home.css';
import { mountDiskLens } from './disk-lens';

import { openProject } from './drive';
function FloppyModel({ href, name }: { href?: string; name: string }) {
  const start = useRef([0, 0]),
    moved = useRef(false);
  const pending = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(pending.current), [href]);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = ref.current!;
    let disposed = false,
      cleanup = () => {};
    void import('./floppy-model').then(({ mountDisk }) => {
      if (!disposed) cleanup = mountDisk(host, host.querySelector('img')!);
    });
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);
  return (
    <div
      ref={ref}
      className="floppy-model"
      role={href ? 'link' : 'group'}
      onPointerDownCapture={(e) => {
        window.clearTimeout(pending.current);
        start.current = [e.clientX, e.clientY];
        moved.current = false;
      }}
      onPointerMoveCapture={(e) => {
        if (
          e.buttons &&
          Math.hypot(
            e.clientX - start.current[0],
            e.clientY - start.current[1],
          ) > 5
        )
          moved.current = true;
      }}
      onClick={(e) => {
        if (href && !moved.current && e.detail < 2)
          pending.current = window.setTimeout(
            () => openProject(href, ref.current!, name),
            260,
          );
      }}
      onKeyDown={(e) => {
        if (href && e.key === 'Enter') openProject(href, e.currentTarget, name);
      }}
      tabIndex={0}
      aria-label="Click to open project. Rotate floppy disk by dragging or using arrow keys. Double-click or press Home to reset."
    >
      <img src="/images/portfolio-disk.png" alt="" draggable={false} />
    </div>
  );
}

function Charm({ photo, slug }: { photo: boolean; slug: string }) {
  const start = useRef([0, 0]);
  const dragged = useRef(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = ref.current!;

    let disposed = false,
      cleanup = () => {};
    void import('./charm-three').then(({ mountCharm }) => {
      if (!disposed) cleanup = mountCharm(host);
    });
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);
  return (
    <div
      ref={ref}
      className="charm"
      onPointerDownCapture={(e) => {
        start.current = [e.clientX, e.clientY];
        dragged.current = false;
      }}
      onPointerMoveCapture={(e) => {
        if (
          e.buttons &&
          Math.hypot(
            e.clientX - start.current[0],
            e.clientY - start.current[1],
          ) > 6
        )
          dragged.current = true;
      }}
      onClickCapture={(e) => {
        if (e.detail && dragged.current) e.preventDefault();
      }}
    >
      <a
        className="design-tag"
        draggable={false}
        aria-label="Product design"
        aria-current={!photo ? 'page' : undefined}
        href={photo ? '/#' + slug : '#' + slug}
      />
      <a
        className="camera-tag"
        draggable={false}
        aria-label="Photography"
        aria-current={photo ? 'page' : undefined}
        href={'/photography#' + slug}
      />
    </div>
  );
}

export default function DiskHome({
  projects,
  standalone = false,
  photo: initialPhoto = false,
}: {
  projects: Project[];
  standalone?: boolean;
  photo?: boolean;
}) {
  const [photo, setPhoto] = useState(initialPhoto);
  useEffect(() => {
    if (!standalone) return;
    function restore() {
      setPhoto(location.pathname.replace(/\/$/, '') === '/photography');
    }
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, [standalone]);
  useEffect(() => {
    if (standalone)
      document.title =
        'Riki Pangestu Aji — ' + (photo ? 'Photography' : 'Product Designer');
  }, [photo, standalone]);
  const items = [
    {
      name: 'Caffeine Tracker App',
      scope: '0 → 1, UX Research, Product Design, Development',
      slug:
        projects.find((p) => p.name === 'Caffeine Tracker App')?.slug ??
        (standalone ? 'caffeine-tracker' : ''),
    },
    ...projects.filter((p) => p.name !== 'Caffeine Tracker App'),
  ];
  const [index, setIndex] = useState(() => {
    if (!standalone) return 0;
    return Math.max(
      0,
      items.findIndex((p) => p.slug === location.hash.slice(1)),
    );
  });
  const count = items.length;
  const current = items[((index % count) + count) % count];
  const href =
    current.slug &&
    (typeof window === 'undefined' || location.protocol !== 'file:')
      ? '/projects/' + current.slug
      : undefined;
  const rail = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (rail.current) return mountDiskLens(rail.current);
  }, []);
  const touch = useRef<number | null>(null);
  const swiped = useRef(false);
  useEffect(() => {
    if (photo) return;
    const el = rail.current!;
    const surface = el.closest('main')!;
    let distance = 0,
      last = 0,
      locked = false,
      lastStep = -Infinity;
    function wheel(e: WheelEvent) {
      if (e.ctrlKey || count < 2 || !matchMedia('(min-width: 1001px) and (min-height: 640px) and (max-aspect-ratio: 9/4)').matches) return;
      e.preventDefault();
      if (e.timeStamp - last > 160) {
        distance = 0;
        locked = false;
      }
      last = e.timeStamp;
      if (locked && (Math.abs(e.deltaY) < 40 || e.timeStamp - lastStep < 215))
        return;
      distance += e.deltaY * (e.deltaMode === 1 ? 16 : 1);
      if (Math.abs(distance) >= 32) {
        const step = Math.sign(distance);
        setIndex((i) => i + step);
        distance = 0;
        lastStep = e.timeStamp;
        locked = true;
      }
    }
    surface.addEventListener('wheel', wheel, { passive: false });
    return () => surface.removeEventListener('wheel', wheel);
  }, [count, photo]);
  const disk = <img src="/images/portfolio-disk.png" alt="" />;
  const caption = (
    <>
      <h2>{current.name}</h2>
      <p>{current.scope}</p>
    </>
  );
  return (
    <main
      onClick={(e) => {
        if (
          !standalone ||
          e.defaultPrevented ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey
        )
          return;
        const link = (e.target as Element).closest<HTMLAnchorElement>(
          '.charm a',
        );
        if (!link) return;
        e.preventDefault();
        const next = link.classList.contains('camera-tag');
        if (next === photo) return;
        history.replaceState(
          history.state,
          '',
          location.pathname + '#' + current.slug,
        );
        history.pushState(null, '', link.href);
        setPhoto(next);
      }}
      className={photo ? 'folio photography' : 'folio'}
    >
      <section className="bio">
        <h1>
          <span>
            <img src="/images/riki.jpg" alt="" />
          </span>
          Riki Pangestu Aji
        </h1>
        <p>
          I’m a Product Designer, Framer Developer, and founder who helps SaaS,
          fintech, and technology teams turn complex ideas into clear digital
          experiences. Building my own products taught me to look beyond visual
          polish and focus on real user needs, business goals, and what it takes
          to ship.
        </p>
        <nav aria-label="Contact">
          <a
            aria-label="Share on X"
            href="https://twitter.com/intent/tweet?text=Riki%20Pangestu%20Aji%20%E2%80%94%20Product%20Designer"
            target="_blank"
            rel="noreferrer"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M1 1h6.6l5.7 7.6L20 1h3l-8.3 9.5L24 23h-6.6l-6.2-8.3L4 23H1l8.8-10.2zm4 2 13.5 18H20L6.5 3z" />
            </svg>
          </a>
          <a
            aria-label="Find Riki Pangestu Aji on LinkedIn"
            href="https://www.linkedin.com/search/results/people/?keywords=Riki%20Pangestu%20Aji"
            target="_blank"
            rel="noreferrer"
          >
            <svg viewBox="0 0 20 20">
              <rect width="20" height="20" rx="2" fill="currentColor" />
              <text
                x="2"
                y="17"
                fontFamily="Arial"
                fontSize="18"
                fontWeight="bold"
                fill="white"
              >
                in
              </text>
            </svg>
          </a>
          {photo ? (
            <a aria-label="Email Riki" href="mailto:rikipangestua@gmail.com">
              <Mail size={22} />
            </a>
          ) : (
            <a aria-label="GitHub" href="https://github.com/uthopiandude">
              <Globe size={20} />
            </a>
          )}
        </nav>
      </section>
      <Charm photo={photo} slug={current.slug} />
      <div className="portfolio-views">
        <div className="photos-view" inert={!photo}>
          <Gallery />
        </div>
        <div className="projects-view" inert={photo}>
          <div
            className="rail"
            ref={rail}
            onPointerDown={(e) => {
              swiped.current = false;
              touch.current = e.pointerType === 'touch' ? e.clientX : null;
            }}
            onPointerCancel={() => {
              touch.current = null;
            }}
            onPointerUp={(e) => {
              if (touch.current === null) return;
              const dx = touch.current - e.clientX;
              touch.current = null;
              if (Math.abs(dx) > 32) {
                swiped.current = true;
                setIndex((i) => i + Math.sign(dx));
              }
            }}
            role="toolbar"
            tabIndex={-1}
            aria-label="Choose a project"
            onKeyDown={(e) => {
              const dir = ['ArrowRight', 'ArrowDown'].includes(e.key)
                ? 1
                : ['ArrowLeft', 'ArrowUp'].includes(e.key)
                  ? -1
                  : 0;
              if (dir) {
                e.preventDefault();
                setIndex((i) => i + dir);
                requestAnimationFrame(() =>
                  rail.current
                    ?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')
                    ?.focus({ preventScroll: true }),
                );
              }
            }}
          >
            {[-3, -2, -1, 0, 1, 2, 3].map((offset) => {
              const n = (((index + offset) % count) + count) % count;
              return (
                <button
                  key={index + offset}
                  data-slot={offset}
                  aria-hidden={Math.abs(offset) === 3 || undefined}
                  aria-label={
                    offset
                      ? items[n].name
                      : items[n].name + ', selected. Open project'
                  }
                  aria-pressed={!offset}
                  tabIndex={offset ? -1 : 0}
                  onClick={(e) => {
                    if (swiped.current && e.detail) return;
                    if (!offset && href)
                      openProject(href, e.currentTarget, current.name);
                    else setIndex((i) => i + (offset || 1));
                  }}
                >
                  {disk}
                </button>
              );
            })}
          </div>
          <section className="feature" aria-live="polite">
            <FloppyModel href={href} name={current.name} />
            {href ? (
              <a
                href={href}
                onClick={(e) => {
                  if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  openProject(
                    href,
                    e.currentTarget.parentElement!.querySelector(
                      '.floppy-model',
                    )!,
                    current.name,
                  );
                }}
              >
                {caption}
              </a>
            ) : (
              caption
            )}
          </section>
        </div>
      </div>
    </main>
  );
}

const photos = [
  [1720, 'Sunlit tree roots and a bamboo fence'],
  [1721, 'Coffee and a slice of cake in afternoon light'],
  [1722, 'Hiker in a blue jacket in a mountain meadow'],
  [1725, 'A lit refrigerator in a dim shop'],
  [1726, 'A leaning pine against the open sky'],
  [1727, 'Branches over a forest stream'],
  [1729, 'Hikers taking a break under the trees'],
  [1730, 'Motorbikes outside a neighborhood market'],
  [1731, 'Two people walking along railway tracks'],
] as const;
function Gallery() {
  const viewer = useRef<HTMLDialogElement>(null);
  const swipe = useRef<[number, number] | null>(null);
  const [active, setActive] = useState(0);
  function step(n: number) {
    setActive((i) => (i + n + photos.length) % photos.length);
  }
  return (
    <section aria-label="Photography" className="gallery">
      {photos.map(([id, alt], i) => (
        <button
          key={id}
          onClick={() => {
            setActive(i);
            viewer.current?.showModal();
          }}
        >
          <img src={'/photos/' + id + '.png'} alt={alt} />
        </button>
      ))}
      <dialog
        ref={viewer}
        onTouchStart={(e) => {
          const t = e.touches[0];
          swipe.current = e.touches.length === 1 ? [t.clientX, t.clientY] : null;
        }}
        onTouchEnd={(e) => {
          const origin = swipe.current;
          swipe.current = null;
          if (!origin || e.touches.length) return;
          const t = e.changedTouches[0];
          const dx = origin[0] - t.clientX;
          if (Math.abs(dx) > Math.max(40, Math.abs(origin[1] - t.clientY)))
            step(Math.sign(dx));
        }}
        aria-label="Photograph"
        onClick={(e) => {
          if (e.target === viewer.current) viewer.current.close();
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') step(-1);
          if (e.key === 'ArrowRight') step(1);
        }}
      >
        <button
          className="dismiss"
          aria-label="Close photograph"
          onClick={() => viewer.current?.close()}
        >
          ×
        </button>
        <button aria-label="Previous photograph" onClick={() => step(-1)}>
          ←
        </button>
        <img
          src={'/photos/' + photos[active][0] + '.png'}
          alt={photos[active][1]}
        />
        <button aria-label="Next photograph" onClick={() => step(1)}>
          →
        </button>
      </dialog>
    </section>
  );
}
