'use strict';

// Anchor navigation and consultation
const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
function toggleNav(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? '收起导航' : '展开导航');
}
menu.addEventListener('click', () => toggleNav(!nav.classList.contains('open')));
document.addEventListener('click', (event) => {
  if (!menu.contains(event.target)) toggleNav(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleNav(false);
    menu.focus();
  }
});
document.addEventListener('focusin', (event) => {
  if (!event.target.closest('header')) toggleNav(false);
});
const header = document.querySelector('header');
const anchors = [...nav.querySelectorAll('a')];
const sections = anchors.map((link) => document.querySelector(link.hash));
let active = 0;
function updateNavigation() {
  const headerHeight = header.offsetHeight;
  const threshold = Math.max(headerHeight + 1, Math.min(180, window.innerHeight * 0.25));
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
  const index = sections.findIndex((section) => {
    const { top, bottom } = section.getBoundingClientRect();
    // At the footer, keep only an explicit target that couldn't scroll up to the header.
    if (atEnd) return top >= headerHeight - 1 && section.matches(':target');
    return top <= threshold && bottom > threshold;
  });
  if (index === active) return;
  anchors[active]?.removeAttribute('aria-current');
  anchors[index]?.setAttribute('aria-current', 'location');
  active = index;
}
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
window.addEventListener('hashchange', updateNavigation);
updateNavigation();

const contact = document.querySelector('#contact');
document.querySelectorAll('[data-contact]').forEach((btn) => {
  btn.addEventListener('click', () => contact.showModal());
});
contact.addEventListener('click', (event) => {
  if (event.target !== contact) return;
  const box = contact.getBoundingClientRect();
  if (
    event.clientX < box.left ||
    event.clientX > box.right ||
    event.clientY < box.top ||
    event.clientY > box.bottom
  )
    contact.close();
});

document.querySelectorAll('.switch').forEach((group) => {
  group.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    for (const child of group.children) child.setAttribute('aria-pressed', String(child === button));
    if (button.dataset.view) {
      document.querySelector('.products').dataset.view = button.dataset.view;
    } else {
      group.parentElement.querySelectorAll('figure').forEach((frame) => {
        frame.hidden = !frame.classList.contains(button.dataset.panel);
      });
    }
  });
});

// The manual carousel also supports swiping on touch devices.
const stage = document.querySelector('.stage');
const machines = stage.querySelector('.machines');
const names = ['NVIDIA DGX Spark', '双机互联 · 2 × GB10', '四机集群 · 4 × GB10'];
const dots = document.querySelectorAll('.dots i');
for (let i = 1; i < 4; i++) machines.append(machines.firstElementChild.cloneNode(true));
let slide = 0;
function changeScene(step) {
  slide = (slide + step + names.length) % names.length;
  stage.dataset.size = String(2 ** slide);
  document.querySelector('#scene-name').textContent = names[slide];
  dots.forEach((dot, index) => dot.classList.toggle('lit', index === slide));
}
document.querySelector('.prev').addEventListener('click', () => changeScene(-1));
document.querySelector('.next').addEventListener('click', () => changeScene(1));
document.querySelector('.showcase').addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') changeScene(-1);
  if (event.key === 'ArrowRight') changeScene(1);
});
let startX = null;
stage.addEventListener('pointerdown', (event) => {
  startX = event.clientX;
  stage.setPointerCapture(event.pointerId);
});
stage.addEventListener('pointercancel', () => {
  startX = null;
});
stage.addEventListener('pointerup', (event) => {
  if (startX !== null && Math.abs(event.clientX - startX) > 40) changeScene(event.clientX < startX ? 1 : -1);
  startX = null;
});

// Perspective circuit board. Draw once per size, with fixed geometry across reloads.
const canvas = document.querySelector('#circuit');
const ctx = canvas.getContext('2d');
function drawBoard() {
  const pixelRatio = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(canvas.offsetWidth * pixelRatio);
  canvas.height = Math.round(canvas.offsetHeight * pixelRatio);
  const w = canvas.width / 1.96;
  const h = canvas.height / 1.62;
  ctx.setTransform(w / 800, 0, 0, h / 552, w * 0.45, h * 0.27);
  let state = 7829;
  const rand = () => (state = (state * 16807) % 2147483647) / 2147483647;
  // Local axes follow the front and side edges of the enclosure.
  function project(u, v) {
    const k = 1 + 0.06 * u - 0.088 * v;
    return [400 + (341 * u + 235 * v) / k, 339 + (-149 * u + 193 * v) / k];
  }
  function line(points, color, weight) {
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.lineWidth = weight;
    ctx.strokeStyle = color;
    ctx.stroke();
  }
  function glow(x, y, rx, ry, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(rx, ry);
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, 'rgba(122,205,41,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
  }
  glow(420, 315, 540, 240, '#8ed93220');
  glow(450, 380, 365, 145, '#acff4430');
  for (let i = -28; i <= 28; i++) {
    const n = i / 12;
    const stroke = i % 4 ? '#a0b89423' : '#a0b89438';
    line([project(n, -3), project(n, 3)], stroke, 0.72);
    line([project(-3, n), project(3, n)], stroke, 0.72);
  }
  for (let i = 0; i < 1450; i++) {
    const [x, y] = project((rand() - 0.5) * 3.6, (rand() - 0.5) * 4);
    const r = rand() ** 3 * 1.45 + 0.35;
    ctx.fillStyle = 'rgba(181,235,122,' + (0.08 + rand() * 0.51) + ')';
    ctx.fillRect(x, y, r, r);
  }
  // Four banks of traces with diagonal bends, plated vias and specular streaks.
  for (let bank = 0; bank < 4; bank++) {
    const pos = (t, n) => {
      const direction = bank < 2 ? t : -t;
      return bank % 2 ? project(n, direction) : project(direction, n);
    };
    for (let i = -15; i <= 15; i++) {
      const n = i * 0.032,
        bend = 0.54 + Math.abs(i) * 0.013;
      const offset = (i > 0 ? 1 : -1) * (0.09 + 0.017 * Math.abs(i));
      const end = 0.88 + rand() * 1.5;
      const points = [
        pos(0.2, n),
        pos(bend, n),
        pos(bend + Math.abs(offset), n + offset),
        pos(end, n + offset),
      ];
      const strength = rand();
      const alpha = 0.12 + 0.65 * strength ** 3;
      line(points, 'rgba(159,229,75,' + alpha + ')', 0.55 + rand() * 0.72);
      if (i % 4 === 0) {
        const [x, y] = points[3];
        glow(x, y, 10, 7, '#c0ff5788');
        ctx.beginPath();
        ctx.ellipse(x, y, 2.7, 1.9, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#bbff62';
        ctx.fill();
      }
      if (i % 5 === 0 || strength > 0.94) {
        const a = pos(0.38, n),
          b = pos(1.15 + rand() * 0.73, n + offset);
        const light = ctx.createLinearGradient(...a, ...b);
        light.addColorStop(0, '#acff4100');
        light.addColorStop(0.27, '#baff3e');
        light.addColorStop(0.5, '#94f025aa');
        light.addColorStop(1, '#79c12700');
        line(points, light, 1.6);
        ctx.globalAlpha = 0.13;
        line(points, light, 6);
        ctx.globalAlpha = 1;
      }
    }
  }
  ctx.globalCompositeOperation = 'destination-in';
  ctx.translate(460, 315);
  ctx.scale(775, 355);
  const mask = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  mask.addColorStop(0, '#000');
  mask.addColorStop(0.42, '#000');
  mask.addColorStop(0.78, '#0005');
  mask.addColorStop(1, '#0000');
  ctx.fillStyle = mask;
  ctx.fillRect(-2, -2, 4, 4);
}
if (ctx) new ResizeObserver(drawBoard).observe(stage);
