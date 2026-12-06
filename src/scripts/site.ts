/**
 * Site-wide behaviour: scroll reveals, count-ups, and the quieter easter eggs.
 * Content never depends on this file; it only adds motion and play.
 */
import { toast } from './toast';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Reveal on scroll */
const reveal = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    e.target.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp);
    reveal.unobserve(e.target);
  }),
  { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
);
document.querySelectorAll('.rv').forEach((el) => reveal.observe(el));

function countUp(el: HTMLElement) {
  if (reduce || el.dataset.counted) return;
  el.dataset.counted = '1';
  const n = Number(el.dataset.count), suf = el.dataset.suffix ?? '', pre = el.dataset.prefix ?? '';
  const t0 = performance.now();
  const f = (t: number) => {
    const p = Math.min(1, (t - t0) / 1300);
    el.textContent = pre + Math.round(n * (1 - Math.pow(1 - p, 3))).toLocaleString('en-GB') + suf;
    if (p < 1) requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
}

/* Easter egg 1: a note for people who open the console */
console.log(
  '%c▰ mohangowdat.com%c\n\nYou opened the console. You are exactly who I write for.\n\n' +
    '• Press ⌘K (or /) for the command menu. Some commands are not listed.\n' +
    '• ↑ ↑ ↓ ↓ ← → ← → B A shows you the drawing.\n' +
    '• /llms.txt is the version of this site written for machines.\n\n' +
    'Hiring, or need the layer under your AI fixed? hello@mohangowdat.com',
  'font: 700 15px system-ui; color: #2f5bff',
  'font: 13px/1.6 system-ui; color: inherit',
);

/* Easter egg 2: Konami code toggles blueprint mode */
const setBlueprint = (on: boolean) => {
  document.documentElement.classList.toggle('blueprint', on);
  try { sessionStorage.setItem('blueprint', on ? '1' : ''); } catch {}
};
try { if (sessionStorage.getItem('blueprint')) setBlueprint(true); } catch {}
document.addEventListener('blueprint:toggle', () => {
  const on = !document.documentElement.classList.contains('blueprint');
  setBlueprint(on);
  toast(on ? 'Blueprint mode. This is the drawing the site was built from.' : 'Back to paper.');
});
const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let k = 0;
addEventListener('keydown', (e) => {
  k = e.key.toLowerCase() === KONAMI[k].toLowerCase() ? k + 1 : e.key === KONAMI[0] ? 1 : 0;
  if (k === KONAMI.length) { k = 0; document.dispatchEvent(new CustomEvent('blueprint:toggle')); }
});

/* Easter egg 3: click the mark five times */
const brand = document.getElementById('brand');
let clicks = 0, clickTimer: number | undefined;
brand?.addEventListener('click', (e) => {
  clicks++;
  clearTimeout(clickTimer);
  clickTimer = window.setTimeout(() => (clicks = 0), 1400);
  if (clicks >= 3 && location.pathname === '/') e.preventDefault();
  if (clicks === 5) {
    clicks = 0;
    toast('Layer 7 of 6: you. Every stack needs someone who reads the whole drawing. Thanks for reading.', 5200);
    document.documentElement.animate?.([{ filter: 'hue-rotate(0deg)' }, { filter: 'hue-rotate(40deg)' }, { filter: 'hue-rotate(0deg)' }], { duration: 900 });
  }
});

/* Easter egg 4: copying a lot of text gets a polite citation reminder */
document.addEventListener('copy', () => {
  const s = String(getSelection() ?? '');
  if (s.length > 280) toast('Quoting? Please cite: Mohan Gowda T, mohangowdat.com. Every figure here has its own source.');
});

/* Elements that copy text on click, e.g. "Cite this" */
document.querySelectorAll<HTMLElement>('[data-copy]').forEach((el) =>
  el.addEventListener('click', () => {
    navigator.clipboard?.writeText(el.dataset.copy!);
    toast(el.dataset.copyMsg ?? 'Copied.');
  }),
);
document.querySelectorAll<HTMLElement>('[data-print]').forEach((el) => el.addEventListener('click', () => print()));
