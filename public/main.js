{
const EMAIL = ''; // the consultancy's contact address; the form opens a ready-written email to it
const $ = id => document.getElementById(id), all = q => [...document.querySelectorAll(q)];
const still = matchMedia('(prefers-reduced-motion:reduce)').matches, EASE = 'cubic-bezier(.05,.7,.1,1)';
all('.svc li').forEach(li => li.insertAdjacentHTML('afterbegin', '<svg class="ico" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>'));

// Words rise out of a blur, on arrival and again on hover (Pimp my deck)
all('[data-words]').forEach(h => { h.innerHTML = h.textContent.split(' ').map(w => `<span class="w">${w}</span>`).join(' '); });
const words = (h, gap) => still || h.querySelectorAll('.w').forEach((w, i) => w.animate(
  [{opacity: 0, filter: 'blur(10px)', transform: 'translateY(16px)'}, {opacity: 1, filter: 'blur(0)', transform: 'none'}],
  {duration: 700, delay: i * gap, easing: EASE, fill: 'backwards'}));
const rise = (e, i) => still || e.animate([{opacity: 0, transform: 'translateY(36px) scale(.97)'}, {opacity: 1, transform: 'none'}],
  {duration: 850, delay: i * 90, easing: EASE, fill: 'backwards'});
// Icons are copied out of their symbols so that their strokes can be drawn
all('.ico use').forEach(u => { const s = document.querySelector(u.getAttribute('href')), v = u.parentNode; v.setAttribute('viewBox', '0 0 24 24'); v.setAttribute('aria-hidden', 'true'); v.innerHTML = s.innerHTML; });
const draw = e => { if (still) return; const v = e.querySelector('.ico'); if (v) [...v.children].forEach((p, i) => {
  p.style.strokeDasharray = '1 1';
  p.animate([{strokeDashoffset: 1}, {strokeDashoffset: 0}], {duration: 700, delay: i * 120, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'backwards'}).onfinish = () => p.style.strokeDasharray = ''; }); };

const steps = all('#steps li'), rail = document.querySelector('.rail');
const fill = n => { rail.style.setProperty('--f', n / (steps.length - 1)); steps.forEach((s, i) => s.classList.toggle('on', i <= n)); };
const FX = {
  draw: (e, on) => on && draw(e),
  step: (e, on) => fill(on ? steps.indexOf(e) : steps.length - 1),
  spot: (e, on, ev) => { e.onpointermove = on && ev.pointerType === 'mouse' ? m => aim(e, m) : null; },
  tilt: (e, on, ev) => { if (!on) { e.style.transform = ''; e.onpointermove = null; } else if (!still && ev.pointerType === 'mouse') e.onpointermove = m => {
    const [x, y] = aim(e, m); e.style.transform = `perspective(1100px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateY(-8px)`; }; },
};
const aim = (e, m) => { const r = e.getBoundingClientRect(), x = (m.clientX - r.left) / r.width, y = (m.clientY - r.top) / r.height;
  e.style.setProperty('--gx', x * 100 + '%'); e.style.setProperty('--gy', y * 100 + '%'); return [x - .5, y - .5]; };
const hot = (e, on, ev) => { if (on === e.classList.contains('hot')) return; e.classList.toggle('hot', on); e.dataset.hover.split(' ').forEach(f => FX[f](e, on, ev)); };
all('[data-hover]').forEach(e => {
  e.addEventListener('pointerenter', v => v.pointerType === 'mouse' && hot(e, true, v));
  e.addEventListener('pointerleave', v => v.pointerType === 'mouse' && hot(e, false, v));
  e.addEventListener('click', v => { if (v.pointerType === 'mouse' || v.target.closest('a')) return; const on = !e.classList.contains('hot'); all('.hot').forEach(o => o !== e && hot(o, false, v)); hot(e, on, v); });
  e.addEventListener('focus', v => hot(e, true, v)); e.addEventListener('blur', v => hot(e, false, v));
});
all('h2[data-words]').forEach(h => { let last = 0; h.addEventListener('pointerenter', () => { const n = performance.now(); if (n - last > 5000) { last = n; words(h, 40); } }); });

// Each block plays once as it comes into view; without this script everything is simply there
const came = new IntersectionObserver(list => list.forEach(x => { if (!x.isIntersecting) return; came.unobserve(x.target); const e = x.target;
  if (e.matches('[data-words]')) words(e, 55);
  else if (e.id === 'steps') { if (!still) { fill(0); steps.forEach((s, i) => setTimeout(() => { if (!document.querySelector('#steps .hot')) { fill(i); draw(s); } }, 350 + i * 450)); } }
  else { [...e.children].forEach((c, i) => { rise(c, i); draw(c); }); } }));
all('[data-words],.three,#steps').forEach(e => came.observe(e));
const cvs = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { cvs.unobserve(x.target); rise(x.target, 0); } }));
all('.cv').forEach(e => cvs.observe(e));

}
