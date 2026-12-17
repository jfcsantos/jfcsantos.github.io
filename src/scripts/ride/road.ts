/**
 * The road on the home page: one SVG path laid out from the sections' real positions, and a cyclist who rides it as the
 * page scrolls. The cyclist is the 3D bike from `bike3d.ts`. Until it is ready, and wherever motion is off, a picture of
 * its first frame (`public/models/rider-poster.webp`) stands in at the same place and size, so nothing changes style
 * when it arrives. Only where WebGL fails altogether is the simple 2D cyclist drawn.
 *
 * To redraw the picture after changing `rider.glb`: render `createBike(canvas, url)` at `resize(240, 64)` with a device
 * pixel ratio of 2, `render({ heading: 0, bank: 0, distance: 0, crank: 0, night: 0, speed: 0, time: 0, look: 0 })`,
 * and save the canvas as a 480 × 480 WebP with alpha.
 */
import type { Bike } from './bike3d';

const SVG_NS = 'http://www.w3.org/2000/svg';

/** Screen pixels per unit of the 3D scene: the rider is drawn smaller on a phone. */
const PIXELS_PER_UNIT = { desktop: 64, mobile: 34 };
/** The rider-poster picture covers 240px at the desktop scale. */
const POSTER_UNITS = 240 / PIXELS_PER_UNIT.desktop;

/** Sky colours, each pinned to a point inside a section so night falls on the last two projects and what follows. */
const sky = (nightFrom: number): [colour: string, section: number, within: number][] => [
  ['#bfe8dc', 0, 0],
  ['#f4faf8', 1, 0.34],
  ['#fff4e8', Math.max(1, nightFrom - 2), 0.67],
  ['#ffd9bf', Math.max(1, nightFrom - 1), 0.94],
  // Navy text needs the light sky and white text the dark one, with nothing in between: the sky changes
  // over the foot of the last day project and the head of the first night one, where there is no text.
  ['#f6a48e', nightFrom, 0.8],
  ['#8e4f6e', nightFrom + 1, 0.09],
  ['#45406c', nightFrom + 1, 0.72],
  ['#14344a', nightFrom + 2, 0.85],
  ['#0b2b3a', nightFrom + 3, 1]
];

/** A few stars in the night sky: x and y as fractions of their section, and a radius. */
const STARS = [
  [0.72, 0.18, 3], [0.84, 0.3, 2], [0.78, 0.52, 4], [0.95, 0.44, 2], [0.68, 0.76, 2], [0.88, 0.85, 3], [0.04, 0.4, 2],
  [0.73, 0.1, 2], [0.93, 0.62, 3], [0.69, 0.78, 2], [0.86, 0.94, 2], [0.03, 0.7, 3], [0.43, 0.88, 2], [0.61, 0.95, 3]
];

interface Geometry {
  /** Scroll anchor (page y) to distance along the road, as increasing pairs. */
  pts: [number, number][];
  total: number;
  start: number;
  /** Distance at each stop's milestone, and where the rider starts the bend above each stop. */
  miles: number[];
  entries: number[];
  nightAt: number;
  mobile: boolean;
  scale: number;
  mid: number;
}

export function startRide(root: HTMLElement) {
  const q = <T extends Element>(selector: string) => root.querySelector<T>(selector)!;
  const road = q<SVGSVGElement>('[data-ride-road]');
  const band = q<SVGPathElement>('[data-ride-band]');
  const ticks = q<SVGPathElement>('[data-ride-ticks]');
  const line = q<SVGPathElement>('[data-ride-line]');
  const rider = q<SVGSVGElement>('[data-ride-rider]');
  const pennant = q<SVGGElement>('[data-ride-pennant]');
  const legs = q<SVGPathElement>('[data-ride-legs]');
  const calmSwitch = document.querySelector<HTMLButtonElement>('[data-ride-calm]');
  const spokes = [...root.querySelectorAll<SVGGElement>('[data-ride-spokes]')];
  const finish = q<SVGSVGElement>('[data-ride-finish]');
  const canvas = q<HTMLCanvasElement>('[data-ride-bike]');
  const poster = q<HTMLImageElement>('[data-ride-poster]');
  const hero = q<HTMLElement>('[data-ride-hero]');
  const hello = q<HTMLElement>('[data-ride-hello]');
  const stops = [...root.querySelectorAll<HTMLElement>('[data-ride-stop]')];
  const nightFrom = Math.max(1, stops.findIndex((stop) => stop.classList.contains('night')));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  // Calm mode, from the menu: no moving rider and no animations, remembered between visits.
  let calm = false;
  try {
    calm = localStorage.getItem('ride-calm') === '1';
  } catch {
    // Storage blocked: calm mode still works for this visit.
  }
  const still = () => reduced.matches || calm;
  // Start fetching the 3D renderer now: it is a separate chunk, and the wait is mostly network.
  if (!still()) import('./bike3d').catch(() => {});

  // Lengths along the road come from a path that is in the document (Safari measures detached paths as 0) but unpainted.
  const measure = document.createElementNS(SVG_NS, 'path');
  measure.setAttribute('fill', 'none');
  measure.setAttribute('stroke', 'none');
  road.appendChild(measure);

  let geo: Geometry | null = null;
  let cur = 0;
  let face = 1;
  let speed = 0;
  /** Which way along the road the rider is going: 1 down the page, -1 back up when the visitor scrolls back. */
  let dir = 1;
  /** 0 facing down the road, 1 turned round to ride back; eased in between so he turns rather than flips. */
  let back = 0;
  /** Distance ridden either way, for the wheels, which always turn forwards. */
  let odo = 0;
  /** Distance pedalled: the cranks turn only while pedalling, and he coasts while slowing down. */
  let crank = 0;
  let pedal = 1;
  let prevSpeed = 0;
  let last = 0;
  let raf = 0;
  let bike: Bike | null = null;
  let bikeSize = 0;
  let posterSize = 0;
  let posterReady = false;
  /** Set when the 3D rider cannot be drawn, so the simple 2D one is shown instead. */
  let fallback2d = false;

  function layout() {
    const W = root.clientWidth;
    const H = root.offsetHeight;
    const vh = innerHeight;
    const mobile = W < 760;
    // On a phone the road hugs the edge, so the words keep as much of the width as the rider allows.
    const g = mobile ? 36 : Math.round(Math.min(120, Math.max(56, W * 0.083)));
    root.style.setProperty('--g', `${g}px`);
    const R = mobile ? 44 : 120;
    const K = R * 0.5523;
    const L = g;
    const RT = W - g;
    const n = stops.length;
    const ys = [hero, ...stops].map((band) => band.offsetTop + band.offsetHeight);
    const sections = [hero, ...stops, hello];
    // The road stops short of the far side, where the mailbox stands: on the right if the last crossing runs
    // rightwards, on the left if it runs leftwards.
    const endsLeft = (n - 1) % 2 === 0;
    const endShare = mobile ? 0.72 : 0.68;
    const xEnd = Math.round(W * (endsLeft ? 1 - endShare : endShare));

    const lengthOf = (d: string) => {
      measure.setAttribute('d', d);
      return measure.getTotalLength();
    };
    // Switchbacks: across under each band, down the side of the next one, alternating right and left.
    let d = `M -40 ${ys[0]} H ${RT - R}`;
    const turnEnd: number[] = [];
    const turnStart: number[] = [];
    const miles: number[] = [];
    for (let k = 0; k < n; k++) {
      const y = ys[k];
      const y2 = ys[k + 1];
      const right = k % 2 === 0;
      d += right
        ? ` C ${RT - R + K} ${y} ${RT} ${y + R - K} ${RT} ${y + R}`
        : ` C ${L + R - K} ${y} ${L} ${y + R - K} ${L} ${y + R}`;
      turnEnd[k] = lengthOf(d);
      d += ` V ${(y + y2) / 2}`;
      miles[k] = lengthOf(d);
      d += ` V ${y2 - R}`;
      turnStart[k + 1] = lengthOf(d);
      d += right
        ? ` C ${RT} ${y2 - R + K} ${RT - R + K} ${y2} ${RT - R} ${y2}`
        : ` C ${L} ${y2 - R + K} ${L + R - K} ${y2} ${L + R} ${y2}`;
      d += ` H ${k === n - 1 ? xEnd : right ? L + R : RT - R}`;
    }
    const total = lengthOf(d);
    road.setAttribute('width', String(W));
    road.setAttribute('height', String(H));
    road.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const half = mobile ? 11 : 17;
    band.setAttribute('d', d);
    band.setAttribute('stroke-width', String(half * 2));
    line.setAttribute('d', d);

    // Survey ticks every 36px, a longer one every fifth, just outside the band: below the crossings, away from the
    // page's middle on the side roads.
    let tickPath = '';
    for (let s = 18, i = 0; s < total - 4; s += 36, i++) {
      const a = measure.getPointAtLength(s);
      const b = measure.getPointAtLength(s + 1);
      let nx = a.y - b.y;
      let ny = b.x - a.x;
      const vertical = Math.abs(nx) > Math.abs(ny);
      if (vertical ? nx * (a.x - W / 2) < 0 : ny < 0) {
        nx = -nx;
        ny = -ny;
      }
      const length = i % 5 === 0 ? 8 : 4;
      tickPath += `M${(a.x + nx * (half + 2)).toFixed(1)} ${(a.y + ny * (half + 2)).toFixed(1)}l${(nx * length).toFixed(1)} ${(ny * length).toFixed(1)}`;
    }
    ticks.setAttribute('d', tickPath);

    // The road fades from navy to off-white around the last daytime milestone, where the sky turns.
    const switchY = (ys[nightFrom - 1] + ys[nightFrom]) / 2;
    root.querySelectorAll('linearGradient').forEach((gradient) => gradient.setAttribute('y2', String(H)));
    root.querySelectorAll('[data-ride-stop-a]').forEach((stop) => stop.setAttribute('offset', String(Math.max(0, (switchY - 220) / H))));
    root.querySelectorAll('[data-ride-stop-b]').forEach((stop) => stop.setAttribute('offset', String(Math.min(1, (switchY + 220) / H))));

    const at = (i: number, f: number) => (i >= sections.length ? H : sections[i].offsetTop + sections[i].offsetHeight * f);
    root.style.background = `linear-gradient(180deg, ${sky(nightFrom)
      .map(([colour, i, f]) => `${colour} ${((at(i, f) / H) * 100).toFixed(2)}%`)
      .join(', ')})`;

    // The flagpole marks the end of the road and the mailbox stands just past it, mirrored when he rides leftwards.
    finish.style.transform = endsLeft
      ? `translate(${xEnd - 93}px, ${ys[n] - 56}px) scaleX(-1)`
      : `translate(${xEnd - 3}px, ${ys[n] - 56}px)`;

    // Scroll anchor (60% down the viewport) to distance along the road. The side roads follow the anchor; each
    // switchback is ridden while the anchor crosses a band edge, so the rider never jumps across the page.
    const gaps = ys.slice(0, n).map((y, k) => ys[k + 1] - y - 2 * R);
    const E = Math.max(0, Math.min(150, Math.min(...gaps) / 2 - 40));
    const start = L + (mobile ? 70 : 140) + 40;
    const pts: [number, number][] = [
      [vh * 0.6, start],
      [ys[0] + R + E, turnEnd[0]]
    ];
    for (let k = 1; k < n; k++) pts.push([ys[k] - R - E, turnStart[k]], [ys[k] + R + E, turnEnd[k]]);
    pts.push([ys[n] - R - E, turnStart[n]], [H - vh * 0.4, total - 90]);
    for (let i = 1; i < pts.length; i++) if (pts[i][0] <= pts[i - 1][0]) pts[i][0] = pts[i - 1][0] + 1;

    geo = {
      pts,
      total,
      start,
      miles,
      entries: [0, ...turnStart.slice(1, n)],
      nightAt: miles[nightFrom - 1],
      mobile,
      scale: mobile ? 0.55 : 1,
      mid: W / 2
    };
    if (!last) cur = target(geo);
    sizeBike();
    sizePoster();
  }

  function sizePoster() {
    if (!geo) return;
    const size = POSTER_UNITS * (geo.mobile ? PIXELS_PER_UNIT.mobile : PIXELS_PER_UNIT.desktop);
    if (size === posterSize) return;
    posterSize = size;
    poster.style.width = `${size}px`;
    poster.style.height = `${size}px`;
  }

  function setFallback(on: boolean) {
    fallback2d = on;
    root.classList.toggle('is-2d', on);
  }

  function target(g: Geometry) {
    if (still()) return g.start;
    const a = scrollY + innerHeight * 0.6;
    const p = g.pts;
    if (a <= p[0][0]) return p[0][1];
    for (let i = 1; i < p.length; i++) {
      if (a <= p[i][0]) {
        const t = (a - p[i - 1][0]) / (p[i][0] - p[i - 1][0]);
        return p[i - 1][1] + t * (p[i][1] - p[i - 1][1]);
      }
    }
    return p[p.length - 1][1];
  }

  /** The reverse of `target`: the scroll anchor at which the rider reaches `length`. */
  function anchorFor(g: Geometry, length: number) {
    const p = g.pts;
    for (let i = 1; i < p.length; i++) {
      if (length <= p[i][1]) {
        const t = Math.max(0, (length - p[i - 1][1]) / (p[i][1] - p[i - 1][1] || 1));
        return p[i - 1][0] + t * (p[i][0] - p[i - 1][0]);
      }
    }
    return p[p.length - 1][0];
  }

  /**
   * Where the rider is, which way he is moving on the page (`dx`, `dy`: the road's direction, reversed when he rides
   * back), and which way the 2D rider faces: along the straights the way he rides; on the side roads the way he
   * rode into the bend, which is the same rule in either direction.
   */
  function heading(g: Geometry) {
    const p = measure.getPointAtLength(cur);
    const ahead = cur + 2 <= g.total;
    const o = measure.getPointAtLength(ahead ? cur + 2 : cur - 2);
    const dx = (ahead ? o.x - p.x : p.x - o.x) * dir;
    const dy = (ahead ? o.y - p.y : p.y - o.y) * dir;
    const facing = dx < -0.05 ? -1 : dx > 0.05 ? 1 : p.x < g.mid ? -1 : 1;
    return { p, dx, dy, facing };
  }

  /** Two-link leg for the 2D rider: hip to knee to pedal, knee bent forward. */
  function leg(fx: number, fy: number) {
    const hx = 40;
    const hy = 33;
    const a1 = 19;
    const a2 = 20;
    const dist = Math.min(a1 + a2 - 0.1, Math.max(Math.abs(a1 - a2) + 0.1, Math.hypot(fx - hx, fy - hy)));
    const phi = Math.atan2(fy - hy, fx - hx);
    const alpha = Math.acos((a1 * a1 + dist * dist - a2 * a2) / (2 * a1 * dist));
    const kx = hx + a1 * Math.cos(phi - alpha);
    const ky = hy + a1 * Math.sin(phi - alpha);
    return `M${hx} ${hy}L${kx.toFixed(1)} ${ky.toFixed(1)}L${fx.toFixed(1)} ${fy.toFixed(1)}`;
  }

  function draw() {
    if (!geo) return;
    const { p, dx, dy, facing } = heading(geo);
    // Upright, leaning with the road up to 35°: the side roads read as a descent, not a wall.
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    let roll = facing < 0 ? angle - 180 : angle;
    roll = ((roll + 540) % 360) - 180;
    roll = Math.max(-35, Math.min(35, roll));
    if (still()) face = facing;
    const night = Math.min(1, Math.max(0, (cur - geo.nightAt + 300) / 600));
    // He glances at each project as he rides past its checkpoint.
    let look = 0;
    for (const mile of geo.miles) look = Math.max(look, Math.exp(-(((cur - mile) / 150) ** 2)));

    stops.forEach((stop, i) => {
      stop.classList.toggle('is-reached', still() || cur >= geo!.entries[i] - 1);
      stop.classList.toggle('is-passed', !still() && cur >= geo!.miles[i] - 1);
    });
    root.classList.toggle('is-arrived', !still() && cur >= geo.total - 160);

    if (bike) {
      canvas.style.transform = `translate(${p.x - bikeSize / 2}px, ${p.y - bikeSize / 2}px)`;
      // Bank into the bend: how much the road turns over the next 24px he rides, faded out as he slows to a stop.
      const a = measure.getPointAtLength(Math.min(geo.total, Math.max(0, cur + dir * 24)));
      const b = measure.getPointAtLength(Math.min(geo.total, Math.max(0, cur + dir * 26)));
      const moving = Math.atan2(dy, dx);
      let turn = Math.atan2(b.y - a.y, b.x - a.x) - moving;
      turn = Math.atan2(Math.sin(turn), Math.cos(turn));
      const bank = Math.max(-0.4, Math.min(0.4, turn * 1.6)) * Math.min(1, speed / 0.3);
      // Facing: the road's direction, swung round by `back` (through facing the viewer) when he rides back.
      const forward = moving + (dir < 0 ? Math.PI : 0);
      bike.render({ heading: forward + Math.PI * back, bank, distance: odo, crank, night, speed, time: performance.now() / 1000, look });
      return;
    }
    if (!fallback2d) {
      // The picture is the rider heading right on a straight, by day: shown only while he is, and only once decoded.
      const onStart = posterReady && dir > 0 && dx > 0.5 && Math.abs(dy) < 0.5 && cur < geo.entries[1];
      poster.hidden = !onStart;
      if (onStart) poster.style.transform = `translate(${p.x - posterSize / 2}px, ${p.y - posterSize / 2}px)`;
      return;
    }
    poster.hidden = true;
    rider.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${roll}deg) scale(${face * geo.scale}, ${geo.scale}) translate(-50px, -82px)`;
    const wheel = (odo / 18) * (180 / Math.PI);
    spokes.forEach((group) => group.setAttribute('transform', `rotate(${wheel} ${group.dataset.rideSpokes} 62)`));
    // The pennant leans back with speed.
    pennant.setAttribute('transform', `rotate(${-Math.min(28, speed * 45)} 36 37)`);
    const angle2d = crank / 18 / 2.4;
    const fx = 46 + 7.5 * Math.cos(angle2d);
    const fy = 62 + 7.5 * Math.sin(angle2d);
    const gx = 46 - 7.5 * Math.cos(angle2d);
    const gy = 62 - 7.5 * Math.sin(angle2d);
    legs.setAttribute('d', `${leg(fx, fy)} ${leg(gx, gy)} M${gx.toFixed(1)} ${gy.toFixed(1)}L${fx.toFixed(1)} ${fy.toFixed(1)}`);
    rider.classList.toggle('is-night', night >= 0.5);
  }

  function tick(now: number) {
    if (!geo) return;
    const dt = last ? Math.min(64, now - last) : 16.7;
    last = now;
    const goal = target(geo);
    const before = cur;
    // Scrolling back sends him back up the road; a few pixels of jitter don't turn him round.
    // Kept still (calm mode, reduced motion), he is parked at the start facing forwards, whichever way the page scrolled.
    if (still() || goal - cur > 1) dir = 1;
    else if (goal - cur < -1) dir = -1;
    // Ease toward the scroll position, so a fast flick still reads as a ride.
    cur += (goal - cur) * (still() ? 1 : 1 - Math.pow(1 - 0.12, dt / 16.7));
    if (Math.abs(goal - cur) < 0.3) cur = goal;
    const delta = Math.abs(cur - before);
    speed = delta / dt;
    odo += delta;
    // Pedal while speeding up or cruising; coast while slowing down.
    const pedalGoal = speed > 0.03 && speed >= prevSpeed * 0.92 ? 1 : 0;
    pedal += (pedalGoal - pedal) * (1 - Math.pow(1 - 0.15, dt / 16.7));
    crank += delta * pedal;
    prevSpeed = speed;
    // Turn around through edge-on (or, in 3D, a real turn) rather than mirroring in one frame.
    const ease = 1 - Math.pow(1 - 0.1, dt / 16.7);
    const facing = heading(geo).facing;
    face += (facing - face) * ease;
    if (Math.abs(facing - face) < 0.01) face = facing;
    const backGoal = dir < 0 ? 1 : 0;
    back += (backGoal - back) * ease;
    if (Math.abs(backGoal - back) < 0.01) back = backGoal;
    const settled = cur === goal && face === facing && back === backGoal;
    if (settled) speed = 0;
    draw();
    raf = settled ? 0 : requestAnimationFrame(tick);
    if (!raf) last = 0;
  }

  const wake = () => {
    if (!raf) raf = requestAnimationFrame(tick);
  };
  const relayout = () => {
    layout();
    draw();
    wake();
  };

  function sizeBike() {
    if (!bike || !geo) return;
    const size = geo.mobile ? 150 : 240;
    if (size === bikeSize) return;
    bikeSize = size;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    bike.resize(size, geo.mobile ? PIXELS_PER_UNIT.mobile : PIXELS_PER_UNIT.desktop);
  }

  /** Draw the 3D bike over the picture of it, once the page is up, where WebGL works and motion is allowed. */
  async function loadBike() {
    if (still() || bike) return;
    setFallback(false);
    // Without WebGL, the renderer throws and the simple 2D rider is drawn instead.
    try {
      // Dynamic on purpose: Three.js is a separate chunk, fetched only by visitors who will see the 3D bike.
      const { createBike } = await import('./bike3d');
      if (still()) return;
      const created = await createBike(canvas, '/models/rider.glb');
      if (still()) {
        created.dispose();
        return;
      }
      bike = created;
      canvas.hidden = false;
      root.classList.add('has-3d');
      canvas.addEventListener('webglcontextlost', () => dropBike(true), { once: true });
      sizeBike();
      // He is drawn before the picture goes, in the same frame, so there is never a frame with neither or both.
      draw();
      poster.hidden = true;
    } catch {
      dropBike(true);
    }
  }

  /** Stop drawing the 3D bike: `broken` if it failed (the 2D rider takes over), otherwise because motion went off. */
  function dropBike(broken: boolean) {
    bike?.dispose();
    bike = null;
    bikeSize = 0;
    canvas.hidden = true;
    root.classList.remove('has-3d');
    setFallback(broken);
    draw();
  }

  const calmNote = calmSwitch?.querySelector('small');
  const calmText = calmNote?.textContent;
  function applyCalm() {
    root.classList.toggle('is-calm', calm);
    if (!calmSwitch) return;
    // The system setting already keeps the page still; show it as on and locked, and say why.
    calmSwitch.setAttribute('aria-checked', String(still()));
    calmSwitch.disabled = reduced.matches;
    if (calmNote) calmNote.textContent = reduced.matches ? 'On, because your device asks for reduced motion' : calmText!;
  }
  calmSwitch?.addEventListener('click', () => {
    calm = !calm;
    try {
      localStorage.setItem('ride-calm', calm ? '1' : '0');
    } catch {
      // Storage blocked: the choice lasts for this visit.
    }
    applyCalm();
    if (still()) dropBike(false);
    else loadBike();
    relayout();
  });
  applyCalm();

  // Checkpoints ride the bike to their project: scroll so the rider reaches the disc, then focus the heading.
  root.querySelectorAll<HTMLAnchorElement>('[data-ride-checkpoint]').forEach((checkpoint, i) => {
    checkpoint.addEventListener('click', (event) => {
      if (!geo) return;
      event.preventDefault();
      scrollTo({ top: anchorFor(geo, geo.miles[i]) - innerHeight * 0.6, behavior: still() ? 'instant' : 'smooth' });
      history.replaceState(null, '', checkpoint.hash);
      let done = false;
      const focus = () => {
        if (done) return;
        done = true;
        stops[i].querySelector<HTMLElement>('[data-ride-title]')?.focus({ preventScroll: true });
      };
      if (still()) focus();
      else {
        addEventListener('scrollend', focus, { once: true });
        setTimeout(focus, 1400);
      }
    });
  });

  root.classList.add('is-live');
  STARS.forEach(([x, y, r], i) => {
    const star = document.createElement('span');
    star.className = 'star';
    star.setAttribute('aria-hidden', 'true');
    Object.assign(star.style, {
      left: `${x * 100}%`,
      top: `${y * 100}%`,
      width: `${r * 2}px`,
      height: `${r * 2}px`,
      opacity: String(0.4 + (i % 3) * 0.2)
    });
    (i % 2 === 0 ? stops[stops.length - 1] : hello).appendChild(star);
  });

  // Looping scenery (balloon, kite, flame, beam) runs only in sections that are on or near the screen.
  const near = new IntersectionObserver(
    (entries) => entries.forEach((entry) => entry.target.classList.toggle('is-near', entry.isIntersecting)),
    { rootMargin: '300px 0px' }
  );
  [hero, ...stops, hello].forEach((section) => near.observe(section));

  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', relayout);
  reduced.addEventListener('change', () => {
    applyCalm();
    if (still()) dropBike(false);
    else loadBike();
    relayout();
  });
  new ResizeObserver(relayout).observe(root);
  document.fonts.ready.then(relayout);
  relayout();

  // A link to #something is followed before the road is laid out and the font arrives, and both move things: once
  // they have settled, follow it again, unless the visitor has already taken over the scrolling.
  let touched = false;
  for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(type, () => (touched = true), { once: true, passive: true });
  const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise((done) => addEventListener('load', done, { once: true }));
  Promise.all([loaded, document.fonts.ready]).then(() =>
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        if (touched || location.hash.length < 2) return;
        document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: 'instant' });
      })
    )
  );

  // The picture is a small file in the page itself; decoded, it stands in for the rider.
  poster.decode().then(
    () => {
      posterReady = true;
      draw();
    },
    () => {
      setFallback(true);
      draw();
    }
  );

  // Starting the 3D rider waits only for the main thread to be free, not for the whole page.
  // (Safari has no requestIdleCallback.)
  const idle: (callback: () => void) => void =
    'requestIdleCallback' in window ? (callback) => requestIdleCallback(callback, { timeout: 400 }) : (callback) => void setTimeout(callback, 200);
  idle(() => loadBike());
}
