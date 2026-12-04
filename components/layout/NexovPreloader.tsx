'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const CONFIG = {
  playOncePerSession: false,
  maxWaitForPageMs: 8000,
};

const NS = 'http://www.w3.org/2000/svg';
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const CREAM = ['#FBF7DC', '#EDE6BE', '#CBBF93'];
const GOLD = ['#EBCB78', '#CFA24C', '#8E6834'];

interface StrandDef {
  key: string;
  colors: string[];
  from: number[][];
  to: number[][];
}

const STRANDS: StrandDef[] = [
  {
    key: 'tlOuter',
    colors: CREAM,
    from: [[-165, -110], [-92, -38], [-18, 36], [55, 110], [128, 182]],
    to: [[-114, -162], [-142, -75], [-38, 32], [75, 130], [38, 210]],
  },
  {
    key: 'tlInner',
    colors: GOLD,
    from: [[-128, -182], [-55, -110], [18, -36], [92, 38], [165, 110]],
    to: [[-38, -210], [-75, -130], [38, -32], [142, 75], [114, 162]],
  },
  {
    key: 'trInner',
    colors: CREAM,
    from: [[128, -182], [55, -110], [-18, -36], [-92, 38], [-165, 110]],
    to: [[38, -210], [75, -130], [-38, -32], [-142, 75], [-114, 162]],
  },
  {
    key: 'trOuter',
    colors: GOLD,
    from: [[165, -110], [92, -38], [18, 36], [-55, 110], [-128, 182]],
    to: [[114, -162], [142, -75], [38, 32], [-75, 130], [-38, 210]],
  },
];

const PATCHES = [
  { strand: 'tlInner', range: [0.2, 0.45] },
  { strand: 'tlOuter', range: [0.55, 0.8] },
];

function catmullRom(pts: number[][], u: number): [number, number] {
  const n = pts.length;
  const s = Math.max(0, Math.min(1, u)) * (n - 1);
  const i = Math.min(n - 2, Math.floor(s));
  const t = s - i;
  const t2 = t * t;
  const t3 = t2 * t;
  const p1 = pts[i];
  const p2 = pts[i + 1];
  const p0 = i > 0 ? pts[i - 1] : [2 * p1[0] - p2[0], 2 * p1[1] - p2[1]];
  const p3 = i + 2 < n ? pts[i + 2] : [2 * p2[0] - p1[0], 2 * p2[1] - p1[1]];
  const f = (k: number) =>
    0.5 *
    (2 * p1[k] +
      (-p0[k] + p2[k]) * t +
      (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 +
      (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3);
  return [f(0), f(1)];
}

function stripePaths(pts: number[][], u0: number, u1: number, steps: number, maxHW: number) {
  const C: [number, number][] = [];
  const U: number[] = [];
  for (let i = 0; i <= steps; i++) {
    const u = lerp(u0, u1, i / steps);
    U.push(u);
    C.push(catmullRom(pts, u));
  }
  const edges: [number, number][][] = [-1, -1 / 3, 1 / 3, 1].map(() => []);
  for (let i = 0; i <= steps; i++) {
    const a = C[Math.max(0, i - 1)];
    const b = C[Math.min(steps, i + 1)];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const hw = maxHW * Math.pow(Math.max(0, Math.sin(Math.PI * U[i])), 0.62);
    [-1, -1 / 3, 1 / 3, 1].forEach((f, k) =>
      edges[k].push([C[i][0] + nx * hw * f, C[i][1] + ny * hw * f])
    );
  }
  const fmt = (p: [number, number]) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`;
  const d: string[] = [];
  for (let k = 0; k < 3; k++) {
    d.push(
      `M${edges[k].map(fmt).join('L')}L${edges[k + 1].slice().reverse().map(fmt).join('L')}Z`
    );
  }
  return d;
}

export default function NexovPreloader() {
  const preRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pre = preRef.current;
    if (!pre) return;

    const html = document.documentElement;
    const stage = pre.querySelector<SVGSVGElement>('#stage');
    const knotGeom = pre.querySelector<SVGGElement>('#knot-geometry');
    const slashG = pre.querySelector<SVGGElement>('#slash');
    const wmLeft = pre.querySelector<SVGGElement>('#wm-left');
    const wmRight = pre.querySelector<SVGGElement>('#wm-right');
    const knotRig = pre.querySelector<SVGGElement>('#knot-rig');
    const glint = pre.querySelector<SVGGElement>('#glint');
    const ringEl = pre.querySelector<SVGCircleElement>('#glint-ring');
    const bloomEl = pre.querySelector<SVGCircleElement>('#bloom-c');
    const portalEl = pre.querySelector<SVGPathElement>('#portal');
    const shineEl = pre.querySelector<SVGRectElement>('#shine');
    const countEl = pre.querySelector<HTMLElement>('.pl-count');
    const barEl = pre.querySelector<HTMLElement>('.pl-bar i');

    const announce = () => {
      window.__nexovLoaded = true;
      window.dispatchEvent(new CustomEvent('nexov:loaded'));
    };

    const finishInstantly = () => {
      pre.style.display = 'none';
      html.classList.remove('is-loading');
      announce();
    };

    if (
      !stage ||
      !knotGeom ||
      !slashG ||
      !wmLeft ||
      !wmRight ||
      !knotRig ||
      !glint ||
      !ringEl ||
      !bloomEl ||
      !portalEl ||
      !shineEl ||
      !countEl ||
      !barEl
    ) {
      finishInstantly();
      return;
    }

    let cancelled = false;
    let master: gsap.core.Timeline | null = null;
    let idle: gsap.core.Timeline | null = null;
    let exitTl: gsap.core.Timeline | null = null;
    let tickerFn: (() => void) | null = null;
    let resizeHandler: (() => void) | null = null;
    let pointerHandler: ((e: PointerEvent) => void) | null = null;

    let seen = false;
    try {
      seen = CONFIG.playOncePerSession && sessionStorage.getItem('nexov-intro') === '1';
    } catch {}

    if (seen) {
      finishInstantly();
      return;
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    knotGeom.innerHTML = '';
    slashG.innerHTML = '';
    wmLeft.innerHTML = '';
    wmRight.innerHTML = '';

    const buildKnotDOM = (container: SVGGElement) => {
      const parts: Record<string, SVGPathElement[]> = {};
      const make = (id: string, colors: string[]) => {
        const g = document.createElementNS(NS, 'g');
        g.dataset.part = id;
        const paths = colors.map((c) => {
          const p = document.createElementNS(NS, 'path');
          p.setAttribute('fill', c);
          g.appendChild(p);
          return p;
        });
        container.appendChild(g);
        parts[id] = paths;
      };
      STRANDS.forEach((s) => make(s.key, s.colors));
      PATCHES.forEach((p) => {
        const found = STRANDS.find((s) => s.key === p.strand);
        if (found) make(`patch-${p.strand}`, found.colors);
      });
      return parts;
    };

    const renderKnot = (parts: Record<string, SVGPathElement[]>, t: number) => {
      const hw = lerp(13, 18.5, t);
      const live: Record<string, number[][]> = {};
      STRANDS.forEach((s) => {
        const pts = s.from.map((p, i) => [lerp(p[0], s.to[i][0], t), lerp(p[1], s.to[i][1], t)]);
        live[s.key] = pts;
        stripePaths(pts, 0, 1, 48, hw).forEach((d, i) => parts[s.key][i].setAttribute('d', d));
      });
      PATCHES.forEach((p) => {
        stripePaths(live[p.strand], p.range[0], p.range[1], 20, hw).forEach((d, i) =>
          parts[`patch-${p.strand}`][i].setAttribute('d', d)
        );
      });
    };

    const knotParts = buildKnotDOM(knotGeom);
    renderKnot(knotParts, 0);

    const fitStage = () => {
      const ar = window.innerWidth / window.innerHeight;
      stage.setAttribute('viewBox', ar < 1.1 ? '200 200 1520 680' : '0 0 1920 1080');
    };
    fitStage();
    resizeHandler = fitStage;
    window.addEventListener('resize', resizeHandler);

    const BAND_OFFSET = 38.5;
    const SLASHES: {
      a0: number;
      a1: number;
      bands: { off: number; colors: string[] }[];
      lines: { el: SVGLineElement; off: number; k: number }[];
    }[] = [
      {
        a0: Math.atan2(574, 1020),
        a1: Math.PI / 4,
        bands: [
          { off: BAND_OFFSET, colors: CREAM },
          { off: -BAND_OFFSET, colors: GOLD },
        ],
        lines: [],
      },
      {
        a0: Math.atan2(574, -1020),
        a1: (3 * Math.PI) / 4,
        bands: [
          { off: BAND_OFFSET, colors: CREAM },
          { off: -BAND_OFFSET, colors: GOLD },
        ],
        lines: [],
      },
    ];

    SLASHES.forEach((s) => {
      s.bands.forEach((b) =>
        b.colors.forEach((c, k) => {
          const l = document.createElementNS(NS, 'line');
          l.setAttribute('stroke', c);
          l.setAttribute('stroke-linecap', 'round');
          slashG.appendChild(l);
          s.lines.push({ el: l, off: b.off, k: k - 1 });
        })
      );
    });

    const S = {
      draw1: 0,
      draw2: 0,
      pull: 0,
      slashOpacity: 1,
      twist: 0,
      knotScale: 1,
      knotRot: 0,
      knotOpacity: 0,
      glint: 0,
      ring: 0,
      bloom: 0,
      portal: 0,
      shineX: -900,
      progress: 0,
    };
    const FULL_HALF = 1240;
    const LOGO_HALF = 207;

    const paintSlash = () => {
      SLASHES.forEach((s, i) => {
        const draw = i === 0 ? S.draw1 : S.draw2;
        const ang = lerp(s.a0, s.a1, S.pull);
        const dx = Math.cos(ang);
        const dy = Math.sin(ang);
        const nx = -dy;
        const ny = dx;
        const half = lerp(FULL_HALF, LOGO_HALF, S.pull);
        const w = lerp(3.2, 8.4, S.pull);
        const gap = lerp(4.6, 8.6, S.pull);
        s.lines.forEach((L) => {
          const o = L.off * lerp(0.55, 1, S.pull) + L.k * gap;
          const sx = -dx * half + nx * o;
          const sy = -dy * half + ny * o;
          const ex = sx + dx * 2 * half * draw;
          const ey = sy + dy * 2 * half * draw;
          L.el.setAttribute('x1', sx.toFixed(1));
          L.el.setAttribute('y1', sy.toFixed(1));
          L.el.setAttribute('x2', ex.toFixed(1));
          L.el.setAttribute('y2', ey.toFixed(1));
          L.el.setAttribute('stroke-width', w.toFixed(2));
        });
      });
      slashG.setAttribute('opacity', S.slashOpacity.toFixed(3));
    };

    let lastTwist = -1;
    const P = { x: 0, y: 0, tx: 0, ty: 0, on: false };
    pointerHandler = (e: PointerEvent) => {
      P.tx = e.clientX / window.innerWidth - 0.5;
      P.ty = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener('pointermove', pointerHandler, { passive: true });

    const paint = () => {
      paintSlash();
      if (S.twist !== lastTwist) {
        renderKnot(knotParts, S.twist);
        lastTwist = S.twist;
      }
      P.x += ((P.on ? P.tx : 0) - P.x) * 0.06;
      P.y += ((P.on ? P.ty : 0) - P.y) * 0.06;
      const px = P.x * 18;
      const py = P.y * 12;
      knotRig.setAttribute(
        'transform',
        `translate(${960 + px} ${540 + py}) rotate(${(S.knotRot + P.x * 4).toFixed(3)}) scale(${S.knotScale.toFixed(4)})`
      );
      knotRig.setAttribute('opacity', S.knotOpacity.toFixed(3));
      glint.setAttribute('opacity', S.glint.toFixed(3));
      glint.setAttribute(
        'transform',
        `translate(960 540) rotate(${(S.glint * 45).toFixed(1)}) scale(${(0.4 + S.glint * 0.9).toFixed(3)})`
      );
      ringEl.setAttribute('r', (12 + S.ring * 300).toFixed(1));
      ringEl.setAttribute('opacity', (S.ring > 0 && S.ring < 1 ? (1 - S.ring) * 0.7 : 0).toFixed(3));
      bloomEl.setAttribute('opacity', S.bloom.toFixed(3));
      portalEl.setAttribute('transform', `translate(960 540) scale(${S.portal.toFixed(3)})`);
      shineEl.setAttribute('transform', `translate(${S.shineX.toFixed(1)} 540) rotate(29.36)`);
      const pct = Math.round(S.progress);
      countEl.textContent = String(pct).padStart(3, '0');
      barEl.style.transform = `scaleX(${(S.progress / 100).toFixed(4)})`;
    };

    tickerFn = paint;
    gsap.ticker.add(tickerFn);

    const LEFT_EDGE = 812;
    const RIGHT_EDGE = 1108;
    const TRACK = 18;
    const BASE = 626;

    const buildWordmark = () => {
      const make = (parent: SVGGElement, ch: string) => {
        const t = document.createElementNS(NS, 'text');
        t.setAttribute('class', 'wm-letter');
        t.setAttribute('y', String(BASE));
        t.textContent = ch;
        parent.appendChild(t);
        return t;
      };
      wmLeft.innerHTML = '';
      wmRight.innerHTML = '';
      const N = make(wmLeft, 'N');
      const E = make(wmLeft, 'E');
      const O = make(wmRight, 'O');
      const V = make(wmRight, 'V');
      const w = (el: SVGTextElement) => el.getComputedTextLength();
      E.setAttribute('x', String(LEFT_EDGE - w(E)));
      N.setAttribute('x', String(LEFT_EDGE - w(E) - TRACK - w(N)));
      O.setAttribute('x', String(RIGHT_EDGE));
      V.setAttribute('x', String(RIGHT_EDGE + w(O) + TRACK));
      [N, E, O, V].forEach((el) => {
        const L = Math.ceil(el.getBBox().width * 4 + 600);
        el.style.strokeDasharray = String(L);
        el.style.strokeDashoffset = String(L);
        el.dataset.len = String(L);
      });
      return { left: [N, E], right: [O, V], all: [N, E, O, V] };
    };

    const pageReady = new Promise<void>((res) => {
      if (document.readyState === 'complete') res();
      else window.addEventListener('load', () => res(), { once: true });
    });

    const fontsReady = Promise.race([
      document.fonts
        ? document.fonts.load('600 248px Cinzel').then(() => document.fonts.ready)
        : Promise.resolve(),
      new Promise<void>((r) => setTimeout(r, 1800)),
    ]);

    let exiting = false;

    const cleanup = () => {
      if (tickerFn) {
        gsap.ticker.remove(tickerFn);
        tickerFn = null;
      }
      pre.style.display = 'none';
      html.classList.remove('is-loading');
    };

    const prepSite = () => {
      const site = document.querySelector('#site');
      if (site) {
        gsap.set(site, { scale: 1.18, filter: 'blur(6px)', transformOrigin: '50% 40vh' });
      }
    };

    const revealSite = () => {
      html.classList.remove('is-loading');
      const site = document.querySelector('#site');
      if (site) {
        gsap.to(site, {
          scale: 1,
          filter: 'blur(0px)',
          duration: 1.8,
          ease: 'power3.out',
          clearProps: 'transform,filter',
        });
      }
      announce();
    };

    const openPortal = () => {
      if (exiting || cancelled) return;
      exiting = true;
      if (idle) idle.kill();
      if (master) master.progress(1);
      gsap.killTweensOf(S, 'progress');
      P.on = false;
      try {
        sessionStorage.setItem('nexov-intro', '1');
      } catch {}

      const tl = gsap.timeline({ onComplete: cleanup });
      exitTl = tl;

      tl.to(S, { progress: 100, duration: 0.5, ease: 'sine.out' }, 0)
        .to(pre.querySelector('.pl-ui'), { opacity: 0, duration: 0.5, ease: 'sine.inOut' }, 0.35)
        .to(shineEl, { opacity: 0, duration: 0.3 }, 0)
        .to(
          Array.from(wmLeft.querySelectorAll('.wm-letter')),
          {
            x: 150,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.inOut',
            stagger: { each: 0.06, from: 'end' },
          },
          0.2
        )
        .to(
          Array.from(wmRight.querySelectorAll('.wm-letter')),
          {
            x: -150,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.inOut',
            stagger: 0.06,
          },
          0.2
        )
        .to(S, { knotScale: 0.92, knotRot: 0, duration: 0.7, ease: 'sine.inOut' }, 0.5)
        .to(S, { bloom: 0, duration: 0.7, ease: 'sine.inOut' }, 0.5)
        .add(() => {
          pre.classList.add('is-opening');
          prepSite();
        }, 1.05)
        .to(S, { knotScale: 26, knotRot: 14, duration: 1.7, ease: 'power3.in' }, 1.1)
        .to(S, { portal: 180, duration: 1.7, ease: 'power3.in' }, 1.1)
        .to(S, { knotOpacity: 0, duration: 0.45, ease: 'sine.inOut' }, 2.4)
        .add(revealSite, 2.05);
    };

    const holdUntilReady = () => {
      if (cancelled) return;
      const timeout = new Promise<void>((r) => setTimeout(r, CONFIG.maxWaitForPageMs));
      Promise.race([pageReady, timeout]).then(() => openPortal());
      idle = gsap
        .timeline({ repeat: -1, delay: 0.3 })
        .to(S, { knotScale: 1.025, duration: 1.2, ease: 'sine.inOut' })
        .to(S, { knotScale: 1, duration: 1.2, ease: 'sine.inOut' })
        .set(shineEl, { opacity: 1 }, 0.4)
        .fromTo(S, { shineX: -900 }, { shineX: 2820, duration: 1.4, ease: 'power2.inOut' }, 0.4);
      gsap.to(S, { progress: 94, duration: 6, ease: 'power1.out' });
    };

    const buildReveal = (L: { left: SVGTextElement[]; right: SVGTextElement[]; all: SVGTextElement[] }) => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });

      tl.to(pre.querySelector('.pl-ui'), { opacity: 1, duration: 0.8, ease: 'power1.out' }, 0.2).to(
        S,
        { progress: 86, duration: 4.4, ease: 'power1.inOut' },
        0
      );

      // I  THE SLASH
      tl.to(S, { draw1: 1, duration: 0.5, ease: 'expo.out' }, 0.05)
        .to(S, { draw2: 1, duration: 0.5, ease: 'expo.out' }, 0.22)
        .to(S, { glint: 1, duration: 0.16, ease: 'power3.out' }, 0.36)
        .to(S, { glint: 0, duration: 0.45, ease: 'power2.in' }, 0.52)
        .fromTo(S, { ring: 0 }, { ring: 1, duration: 0.9, ease: 'power2.out' }, 0.38)
        .to(S, { bloom: 0.9, duration: 0.3, ease: 'power2.out' }, 0.38)
        .to(S, { bloom: 0.45, duration: 1.4 }, 0.7);

      // II  THE PULL
      tl.to(S, { pull: 1, duration: 1.0, ease: 'power3.inOut' }, 0.8)
        .to(S, { knotOpacity: 1, duration: 0.2, ease: 'sine.inOut' }, 1.68)
        .to(S, { slashOpacity: 0, duration: 0.35, ease: 'sine.inOut' }, 1.82);

      // III  THE TWIST
      tl.to(S, { twist: 1, duration: 1.3, ease: 'sine.inOut' }, 1.75)
        .to(S, { knotRot: -4, duration: 0.65, ease: 'sine.inOut' }, 1.75)
        .to(S, { knotRot: 0, duration: 0.65, ease: 'sine.inOut' }, 2.4);

      // IV  THE LOCK + PUSH
      tl.to(S, { knotScale: 1.05, duration: 0.3, ease: 'sine.out' }, 2.85)
        .to(S, { knotScale: 1, duration: 0.9, ease: 'sine.inOut' }, 3.15)
        .fromTo(
          S,
          { ring: 0 },
          { ring: 0.55, duration: 0.9, ease: 'sine.out', immediateRender: false },
          2.87
        )
        .to(S, { bloom: 0.7, duration: 0.4, ease: 'sine.out' }, 2.87)
        .to(S, { bloom: 0.38, duration: 1.3, ease: 'sine.inOut' }, 3.27);

      const fromSide = (els: SVGTextElement[], dir: number, startAt: number) => {
        els.forEach((el, i) => {
          const order = dir < 0 ? els.length - 1 - i : i;
          const at = startAt + order * 0.09;
          tl.fromTo(
            el,
            { x: -dir * 230, opacity: 0 },
            { x: 0, opacity: 1, duration: 1.1, ease: 'power3.out' },
            at
          ).to(el, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.out' }, at + 0.05);
        });
      };
      gsap.set(L.all, { fillOpacity: 0 });
      fromSide(L.left, -1, 2.92);
      fromSide(L.right, 1, 2.92);
      tl.to(L.all, { fillOpacity: 1, duration: 0.6, ease: 'power1.out', stagger: 0.05 }, 3.3);

      // V  THE SHINE
      tl.set(shineEl, { opacity: 1 }, 3.9)
        .fromTo(S, { shineX: -900 }, { shineX: 2820, duration: 0.95, ease: 'power2.inOut' }, 3.9)
        .set(shineEl, { opacity: 0 }, 4.85);

      tl.add(() => {
        P.on = true;
      }, 3.6);
      return tl;
    };

    const reducedIntro = (L: { all: SVGTextElement[] }) => {
      renderKnot(knotParts, 1);
      S.twist = 1;
      lastTwist = 1;
      S.slashOpacity = 0;
      S.knotOpacity = 1;
      gsap.set(L.all, { strokeDashoffset: 0 });
      gsap.set(pre.querySelector('.pl-ui'), { opacity: 1 });
      gsap.from([knotRig, pre.querySelector('#wordmark')], { opacity: 0, duration: 0.6 });
      gsap.to(S, { progress: 100, duration: 1.2 });
      Promise.all([pageReady, new Promise<void>((r) => setTimeout(r, 1300))]).then(() => {
        if (cancelled) return;
        gsap.to(pre, {
          opacity: 0,
          duration: 0.5,
          onComplete: () => {
            cleanup();
            announce();
          },
        });
      });
    };

    fontsReady.then(() => {
      if (cancelled) return;
      const L = buildWordmark();
      if (reduceMotion) {
        reducedIntro(L);
        return;
      }
      master = buildReveal(L);
      master.eventCallback('onComplete', holdUntilReady);
    });

    return () => {
      cancelled = true;
      if (master) master.kill();
      if (idle) idle.kill();
      if (exitTl) exitTl.kill();
      if (tickerFn) gsap.ticker.remove(tickerFn);
      if (resizeHandler) window.removeEventListener('resize', resizeHandler);
      if (pointerHandler) window.removeEventListener('pointermove', pointerHandler);
    };
  }, []);

  return (
    <div id="nexov-preloader" ref={preRef} role="status" aria-live="polite" aria-label="Loading Nexov">
      <svg
        id="stage"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid meet"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="vignette" gradientUnits="userSpaceOnUse" cx="960" cy="540" r="1250">
            <stop offset="0.45" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity="0.32" />
          </radialGradient>
          <radialGradient id="bloom" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="560">
            <stop offset="0" stopColor="#F3EFC8" stopOpacity="0.26" />
            <stop offset="0.4" stopColor="#D4AF5A" stopOpacity="0.08" />
            <stop offset="1" stopColor="#D4AF5A" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="shine-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FFFDF0" stopOpacity="0" />
            <stop offset="0.5" stopColor="#FFFDF0" stopOpacity="0.75" />
            <stop offset="1" stopColor="#FFFDF0" stopOpacity="0" />
          </linearGradient>

          <clipPath id="clip-left">
            <rect x="-4000" y="-2000" width="4830" height="5000" />
          </clipPath>
          <clipPath id="clip-right">
            <rect x="1090" y="-2000" width="4830" height="5000" />
          </clipPath>

          <filter id="to-white" x="-10%" y="-10%" width="120%" height="120%">
            <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0" />
          </filter>
          <mask id="logo-mask" maskUnits="userSpaceOnUse" x="-4000" y="-4000" width="12000" height="12000">
            <use href="#wordmark" filter="url(#to-white)" />
            <use href="#knot-rig" filter="url(#to-white)" />
          </mask>

          <mask id="portal-mask" maskUnits="userSpaceOnUse" x="-8000" y="-8000" width="18000" height="18000">
            <rect x="-8000" y="-8000" width="18000" height="18000" fill="#fff" />
            <path id="portal" d="M0,-24 L24,0 L0,24 L-24,0 Z" fill="#000" transform="translate(960 540) scale(0)" />
          </mask>
        </defs>

        <g mask="url(#portal-mask)">
          <rect x="-8000" y="-8000" width="18000" height="18000" fill="#134F42" />
          <rect x="-8000" y="-8000" width="18000" height="18000" fill="url(#vignette)" />
        </g>

        <circle id="bloom-c" cx="0" cy="0" r="560" fill="url(#bloom)" transform="translate(960 540)" opacity="0" />

        <g id="wordmark">
          <g id="wm-left" clipPath="url(#clip-left)"></g>
          <g id="wm-right" clipPath="url(#clip-right)"></g>
        </g>

        <g id="slash" transform="translate(960 540)"></g>

        <g id="glint" transform="translate(960 540)" opacity="0">
          <circle id="glint-ring" r="12" fill="none" stroke="#E9CF86" strokeWidth="2" />
          <path id="glint-star" d="M0,-58 L8,-8 L58,0 L8,8 L0,58 L-8,8 L-58,0 L-8,-8 Z" fill="#FBF3CF" />
        </g>

        <g id="knot-rig" transform="translate(960 540)" opacity="0">
          <g id="knot-geometry"></g>
        </g>

        <g mask="url(#logo-mask)" style={{ mixBlendMode: 'screen' }}>
          <rect
            id="shine"
            x="-180"
            y="-1400"
            width="360"
            height="2800"
            fill="url(#shine-grad)"
            transform="translate(-900 540) rotate(29.36)"
            opacity="0"
          />
        </g>
      </svg>

      <div className="pl-ui" aria-hidden="true">
        <span className="pl-bar">
          <i></i>
        </span>
        <span className="pl-count">000</span>
      </div>
    </div>
  );
}
