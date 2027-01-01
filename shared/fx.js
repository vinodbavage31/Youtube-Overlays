const pick = a => a[Math.random() * a.length | 0];
const hex = n => Array.from({length: n}, () => (Math.random() * 16 | 0).toString(16)).join('');
const mmss = s => [s / 60, s % 60].map(v => String(v | 0).padStart(2, '0')).join(':');
let start = Date.now();
const line = kind => kind === 'hex' ? `0x${hex(4)}  ${hex(4)} ${hex(4)} ${hex(4)} ${hex(4)}`
  : kind === 'end' ? `$ ${pick(C.endLogs)} ... done`
  : pick([`[ ok ] ${pick(C.logs)}`, `$ ${pick(C.logs)}`, `  ${pick(C.logs)} ${'#'.repeat(3 + Math.random() * 9 | 0)} ${Math.random() * 100 | 0}%`]);
// scrolling logs: <pre class="log" data-log="rows" data-speed="ms" data-kind="hex|end">
document.querySelectorAll('[data-log]').forEach(el => {
  const rows = Array.from({length: +el.dataset.log}, () => line(el.dataset.kind));
  setInterval(() => { rows.shift(); rows.push(line(el.dataset.kind)); el.textContent = rows.join('\n'); }, +el.dataset.speed);
});
// type a title, hold, backspace it, type the next
function retype(el, words) {
  let w = 0, n = 0, d = 1;
  (function step() {
    n += d; el.textContent = words[w].slice(0, n);
    let wait = d > 0 ? 110 : 55;
    if (n >= words[w].length) { d = -1; wait = w ? 2500 : 6000; }
    else if (n <= 0) { d = 1; w = (w + 1) % words.length; }
    setTimeout(step, wait);
  })();
}
document.querySelectorAll('[data-c]').forEach(e => e.textContent = C[e.dataset.c]);
setInterval(() => document.querySelectorAll('[data-up]').forEach(e => e.textContent = mmss((Date.now() - start) / 1000)), 500);
