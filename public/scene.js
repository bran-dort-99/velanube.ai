// Opening scene, built the HyperFrames way: one paused GSAP timeline, every frame a function of its time.
// Beats: 0-4 s automation, 4-8 s AI, 8-12 s cloud.
{
const U = 28, OX = 340, OY = 206, NS = 'http://www.w3.org/2000/svg';
const P = (x, y, z = 0) => [OX + (x - y) * .866 * U, OY + (x + y) * .5 * U - z * U];
const pts = a => a.map(p => P(...p).map(n => n.toFixed(1)).join()).join(' ');
const poly = (a, f, x = '') => `<polygon points="${pts(a)}" fill="${f}" ${x}/>`;
const faces = (x, y, z, w, d, h) => [[[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]],
  [[x, y + d, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x, y + d, z]], [[x + w, y, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x + w, y, z]]];
const box = (x, y, z, w, d, h, c) => faces(x, y, z, w, d, h).map((f, i) => poly(f, c[i])).join('');
const line = (a, b, c, w, x = '') => { const [p, q] = [P(...a), P(...b)]; return `<path d="M${p}L${q}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${x}/>`; };
const g = (id, s) => `<g id="${id}">${s}</g>`;
const flat = (x, y, w, d, c) => poly([[x, y], [x + w, y], [x + w, y + d], [x, y + d]], c);

const doc = (i, y, c) => g('doc' + i, box(.8, y, .02, 2, 1.5, .16, ['#fff', '#cfdcf2', '#b4c7e8']) + line([1.1, y + .35, .18], [1.8, y + .35, .18], c, 5) + line([1.1, y + .75, .18], [2.5, y + .75, .18], '#a9bbda', 3) + line([1.1, y + 1.1, .18], [2.2, y + 1.1, .18], '#a9bbda', 3));
const rack = (i, x, h) => g('rack' + i, box(x, 1.1, 0, 1.25, 1.7, h, ['#5cc4ff', '#1b7df2', '#0a4fc4']) + [...Array(Math.floor(h / .7))].map((_, k) => { const z = .45 + k * .7; return line([x + .2, 2.8, z], [x + .75, 2.8, z], '#083a96', 5) + `<circle class="led" cx="${P(x + 1.03, 2.8, z)[0]}" cy="${P(x + 1.03, 2.8, z)[1]}" r="3.2" fill="${k % 2 ? '#ffc83d' : '#7dffd4'}"/>`; }).join(''));
const pins = [0, 1, 2, 3].map(k => { const v = 5 + k * .67; return line([v, 7.4, .3], [v, 7.85, .02], '#ffc83d', 5) + line([7.4, v, .3], [7.85, v, .02], '#ffc83d', 5); }).join('');
const c = P(6, 6, 1.1), S = 'M0-34C3-9 9-3 44 0 9 3 3 9 0 34-3 9-9 3-44 0-9-3-3-9 0-34Z';
const cl = P(6, 2, 0)[0], cubes = (n, id, c) => [...Array(n)].map((_, i) => g(id + i, box(-.22, -.22, 0, .44, .44, .44, c))).join('');
const shop = box(9.2, 4.9, 0, 1.9, 2.2, 1.7, ['#fff', '#fff', '#d5e2f7']) + poly([[9.45, 7.1, 1], [10.1, 7.1, 1], [10.1, 7.1, 0], [9.45, 7.1, 0]], '#ff4f8b') + poly([[10.3, 7.1, 1], [10.95, 7.1, 1], [10.95, 7.1, .45], [10.3, 7.1, .45]], '#8fd9ff', 'id="win"')
  + poly([[11.1, 5.2, 1], [11.1, 6.8, 1], [11.1, 6.8, .4], [11.1, 5.2, .4]], '#8fd9ff') + box(9, 4.7, 1.7, 2.3, 2.7, .28, ['#ff7ba9', '#ff4f8b', '#d92c69'])
  + [0, 1, 2, 3].map(k => poly([[9 + k * .575, 7.4, 1.7], [9.29 + k * .575, 7.4, 1.7], [9.29 + k * .575, 7.4, 1.35], [9 + k * .575, 7.4, 1.35]], '#fff')).join('');

document.getElementById('art').innerHTML = `<defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#bfe6ff"/></linearGradient></defs>`
  + `<ellipse cx="340" cy="428" rx="312" ry="150" fill="#00205a" opacity=".28"/>`
  + box(0, 0, -1.25, 12, 12, .5, ['#1b7df2', '#083a96', '#062d78']) + box(0, 0, -.55, 12, 12, .55, ['#eaf5ff', '#a9cdf5', '#7fb0ea'])
  + flat(.4, 3.6, 2.8, 5.2, '#ffd9c7') + flat(3.9, .6, 5, 2.6, '#c5e4ff') + flat(4.1, 4.1, 3.8, 3.8, '#dccdff') + flat(8.8, 4.4, 2.8, 3.3, '#ffd3e2') + flat(3.9, 9, 4.6, 2.2, '#fff0c4')
  + line([3.3, 6], [4.6, 6], '#cf4310', 4, 'stroke-dasharray="2 9"') + line([6, 4.6], [6, 2.9], '#0a5ce6', 4, 'stroke-dasharray="2 9"') + line([7.4, 6], [9.1, 6], '#d92c69', 4, 'stroke-dasharray="2 9"') + line([6, 7.4], [6, 9], '#7a35e8', 4, 'stroke-dasharray="2 9"')
  + rack(0, 4.2, 2.2) + rack(1, 5.75, 3.2) + rack(2, 7.3, 1.6)
  + `<path id="up" d="M${cl - 34} 186V132M${cl} 186V132M${cl + 34} 186V132" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-dasharray="7 11"/>`
  + `<g id="cloud"><path d="M${cl - 78} 124a32 32 0 0 1 2-64 54 54 0 0 1 100-16 44 44 0 0 1 62 40 21 21 0 0 1-8 40z" fill="url(#cg)"/></g>`
  + doc(0, 3.9, '#ff4f8b') + doc(1, 5.5, '#cf4310') + doc(2, 7.1, '#0a5ce6')
  + cubes(3, 'toRack', ['#7fe5ff', '#1fd0ff', '#0aa3d6'])
  + flat(4.7, 4.7, 3.1, 3.1, '#b69cf5') + g('chip', pins + box(4.6, 4.6, .2, 2.8, 2.8, .9, ['#9a63ff', '#6a28d9', '#4d17ab']) + poly([[4.95, 4.95, 1.1], [7.05, 4.95, 1.1], [7.05, 7.05, 1.1], [4.95, 7.05, 1.1]], '#5a1fc4') + `<g transform="translate(${c})"><g id="star"><path d="${S}" fill="#ffc83d" transform="scale(1 .66)"/></g></g>`)
  + cubes(3, 'toShop', ['#ffe08a', '#ffc83d', '#e09f00']) + shop
  + g('bars', '');

// Bars are redrawn from their height, so any height is a valid frame
const TOP = [1, 1.6, 2.1, 3], COL = [['#7fe5ff', '#1fd0ff', '#0aa3d6'], ['#6fa8ff', '#0a5ce6', '#0845b0'], ['#ff9a70', '#f2622e', '#cf4310'], ['#ff8db5', '#ff4f8b', '#d92c69']];
const bars = document.getElementById('bars'), H = TOP.map(h => ({h}));
const paint = () => { bars.innerHTML = H.map((b, i) => box(4.2 + i * 1.05, 9.6, 0, .75, 1, b.h, COL[i])).join(''); };
paint();

const stage = document.getElementById('stage'), tabs = [...document.querySelectorAll('#beats button')], pause = document.getElementById('pause');
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const at = (x, y, z = 0) => { const [a, b] = P(x, y, z), [o, q] = P(0, 0); return {x: a - o, y: b - q}; };
const hide = id => [0, 1, 2].forEach(i => document.getElementById(id + i).style.opacity = 0);
hide('toRack'); hide('toShop');

if (!still && window.gsap) {
  const tl = gsap.timeline({paused: true, onUpdate: () => tabs.forEach((b, i) => { b.firstChild.style.transform = `scaleX(${Math.min(1, Math.max(0, tl.time() / 4 - i))})`; }), onComplete: () => tl.play(0)});
  (window.__timelines = window.__timelines || {}).platform = tl;
  const pop = (id, a, b) => tl.fromTo(id, {autoAlpha: 0, scale: .6, y: 18}, {autoAlpha: 1, scale: 1, y: 0, duration: .55, ease: 'back.out(1.6)'}, a).to(id, {autoAlpha: 0, scale: .92, duration: .25, ease: 'power3.in'}, b);
  const send = (id, from, to, t, gap) => [0, 1, 2].forEach(i => { const s = t + i * gap;
    tl.fromTo('#' + id + i, {...at(...from), opacity: 0}, {opacity: 1, duration: .12, ease: 'none', immediateRender: false}, s)
      .to('#' + id + i, {...at(...to), duration: .75, ease: 'power2.inOut'}, s).to('#' + id + i, {opacity: 0, duration: .1}, s + .7); });
  gsap.set('.pop', {autoAlpha: 0});
  // Automation: papers land, then ride into the chip
  [0, 1, 2].forEach(i => { const d = '#doc' + i, row = [1.35, -.25, -1.85][i], a = at(0, row), b = at(3.4, row);
    tl.fromTo(d, {x: 0, y: -150, opacity: 0}, {y: 0, opacity: 1, duration: .75, ease: 'expo.out', immediateRender: false}, .05 + i * .22)
      .to(d, {...a, duration: .4, ease: 'power2.inOut'}, 1.35 + i * .7).to(d, {...b, duration: .5, ease: 'power3.in'}, 1.75 + i * .7).to(d, {opacity: 0, duration: .12}, 2.12 + i * .7)
      .set(d, {x: 0, y: 0}, 7.9).to(d, {opacity: 1, duration: .5}, 8 + i * .1); });
  pop('#p0', 2.5, 4.1);
  // AI: the chip lifts, its star turns, results go to the shop
  tl.to('#chip', {y: -26, duration: .7, ease: 'back.out(1.7)'}, 4).to('#star', {rotation: 180, scale: 1.18, transformOrigin: '50% 50%', duration: 1.5, ease: 'power2.inOut'}, 4.2)
    .to('#star', {scale: 1, duration: .5, ease: 'power2.out'}, 5.9).to('#chip', {y: 0, duration: .45, ease: 'power3.in'}, 7.2);
  send('toShop', [7.6, 6], [9.3, 6], 5, .5);
  tl.to('#win', {attr: {fill: '#ffc83d'}, duration: .3}, 6.2).to('#win', {attr: {fill: '#8fd9ff'}, duration: .5}, 11.4);
  pop('#p1', 5.7, 8);
  // Cloud: data goes to the servers, up to the cloud, and the chart grows
  send('toRack', [6, 4.4], [6, 3], 8, .35);
  [0, 1, 2].forEach(i => tl.to('#rack' + i, {y: -12, duration: .28, ease: 'power3.out'}, 8.6 + i * .16).to('#rack' + i, {y: 0, duration: .5, ease: 'bounce.out'}, 8.88 + i * .16));
  tl.fromTo('.led', {opacity: 1}, {opacity: .15, duration: .12, stagger: .05, repeat: 3, yoyo: true, immediateRender: false}, 8.7)
    .fromTo('#up', {strokeDashoffset: 0}, {strokeDashoffset: -90, duration: 3, ease: 'none', immediateRender: false}, 8.9)
    .to('#cloud', {y: -9, duration: .45, ease: 'power3.out'}, 9.3).to('#cloud', {y: 0, duration: .8, ease: 'power2.inOut'}, 9.8);
  H.forEach((b, i) => tl.to(b, {h: .25, duration: .35, ease: 'power2.inOut', onUpdate: paint}, 8.3).to(b, {h: TOP[i], duration: .9, ease: 'back.out(1.5)', onUpdate: paint}, 9.2 + i * .16));
  pop('#p2', 9.9, 11.7);
  tl.to({}, {duration: .05}, 11.95);

  let held = false, away = false;
  const run = () => held || away ? tl.pause() : tl.play();
  const hold = h => { held = h; stage.classList.toggle('still', h); pause.setAttribute('aria-label', h ? 'Play animation' : 'Pause animation'); run(); };
  pause.onclick = () => hold(!held);
  // Pointing at a beat replays it, like the live scenes in Pimp my deck
  tabs.forEach((b, i) => { const go = () => { tl.time(i * 4); hold(false); };
    b.onclick = go; b.onpointerenter = e => { if (e.pointerType === 'mouse' && Math.floor(tl.time() / 4) !== i) go(); }; });
  new IntersectionObserver(l => { away = !l[0].isIntersecting; run(); }).observe(stage);
}
}
