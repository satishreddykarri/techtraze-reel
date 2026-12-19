// beatreel image presenter ("character": "traze"): a painted character made of picture poses instead of drawn shapes.
// Each beat's "pose" picks one of ten gesture pictures (characters/traze/poses); the switch is a short dissolve
// with a small pop. The mouth is a patch laid over the face that moves through five shapes (closed, smile, ee,
// ah, oo) picked from each word's syllables, so he talks in every pose. Breathing and a slow sway run under it.
// Like avatar.js, every change is state on plain objects tweened by the reel timeline plus one redraw in the
// timeline's onUpdate, so any frame renders the same in any order.
(function () {
  const R = window.REEL, A = R.avatar; if (!A || A.look !== 'photo') return;
  const tl = window.__timelines.reel, NS = 'http://www.w3.org/2000/svg';
  const PW = 1024, PH = 1536, SHOW = 1150;                 // picture size; rows shown (down to the waist)
  const POSES = ['rest', 'wave', 'explain', 'point_up', 'point_side', 'thumbs_up', 'shrug', 'think', 'arms_crossed', 'stop'];
  // the engine's pose vocabulary (SKILL.md) mapped onto the ten pictures
  const ALIAS = { talk: 'explain', calm: 'rest', smile: 'rest', rest: 'rest', end: 'rest', neutral: 'explain', clasp: 'rest',
    explain: 'explain', present: 'point_side', both: 'explain', palms: 'explain', hi: 'wave', wave: 'wave',
    point_up: 'point_up', up: 'point_up', one: 'point_up', count: 'point_up', count3: 'point_up', two: 'point_up', three: 'point_up',
    point_side: 'point_side', card: 'point_side', shrug: 'shrug', think: 'think', facepalm: 'think', skeptical: 'think',
    thumbs_up: 'thumbs_up', thumb: 'thumbs_up', yes: 'thumbs_up', ok: 'thumbs_up', excited: 'thumbs_up', laugh: 'thumbs_up',
    wait: 'stop', stop: 'stop', no: 'stop', shocked: 'shrug', gasp: 'shrug', surprised: 'shrug', oops: 'shrug', panic: 'shrug',
    arms_crossed: 'arms_crossed', angry: 'arms_crossed', bored: 'rest', sad: 'rest', cry: 'rest', nervous: 'shrug', stressed: 'shrug', wink: 'thumbs_up' };
  const pick = n => POSES.indexOf(ALIAS[n] || (POSES.includes(n) ? n : 'explain'));
  const MOUTHS = ['closed', 'smile', 'ee', 'ah', 'oo'], MB = [404, 270, 210, 174];   // mouth patch box in picture pixels
  const HANDCUT = { think: 392 };                          // in this pose the fingers sit under the chin: keep them on top

  // ---------- placement: same spot and size as the drawn presenter
  const SC = (A.scale ?? 1) * .75, pres = document.getElementById('pres'), pin = document.getElementById('presin');
  const BW = PW * SC, BH = SHOW * SC, top = A.top != null ? A.top + 900 * (A.scale ?? 1) - BH : 1920 - BH;
  pres.style.cssText = `left:${(A.cx ?? 540) - BW / 2}px;top:${top}px;width:${BW}px;height:${BH}px`;
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', `0 0 ${PW} ${SHOW}`); svg.setAttribute('width', BW); svg.setAttribute('height', BH);
  svg.style.overflow = 'visible'; pin.appendChild(svg);
  const el = (tag, a, p) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); (p || svg).appendChild(e); return e; };
  const base = A.assets || 'traze/';
  const defs = el('defs', {});
  for (const [n, y] of Object.entries(HANDCUT)) el('rect', { x: 0, y: 0, width: PW, height: y }, el('clipPath', { id: 'pcut_' + n }, defs));
  const fig = el('g', {});
  const poseImg = POSES.map(n => el('image', { href: `${base}poses/${n}.webp`, x: 0, y: 0, width: PW, height: PH, opacity: 0, preserveAspectRatio: 'none' }, fig));
  const mouthG = el('g', {}, fig);
  const mouthImg = MOUTHS.map(m => el('image', { href: `${base}mouths/${m}.png`, x: MB[0], y: MB[1], width: MB[2], height: MB[3], opacity: 0 }, mouthG));

  // ---------- state
  const S = { pop: 0, breath: 0, sway: 0, rock: 0 };
  POSES.forEach((_, k) => S['p' + k] = 0); MOUTHS.forEach(m => S['m_' + m] = 0);
  const first = pick((A.poses[0] || {}).pose || 'talk'); S['p' + first] = 1; S.m_smile = 1;
  function redraw() {
    let best = 0, bv = -1;
    POSES.forEach((_, k) => { const v = S['p' + k]; poseImg[k].setAttribute('opacity', v.toFixed(3)); if (v > bv) { bv = v; best = k; } });
    // the mouth patch belongs to whichever pose is mostly showing; hide it in the middle of a dissolve
    const wsum = MOUTHS.reduce((a, m) => a + S['m_' + m], 0) || 1, show = Math.max(0, (bv - .5) * 2);
    MOUTHS.forEach((m, k) => mouthImg[k].setAttribute('opacity', (S['m_' + m] / wsum * show).toFixed(3)));
    const cut = HANDCUT[POSES[best]]; if (cut) mouthG.setAttribute('clip-path', `url(#pcut_${POSES[best]})`); else mouthG.removeAttribute('clip-path');
    const sc = 1 + S.pop, by = 1 + S.breath, rot = S.sway + S.rock;
    fig.setAttribute('transform', `rotate(${rot.toFixed(3)} ${PW / 2} ${SHOW + 300}) translate(${PW / 2} ${SHOW}) scale(${sc} ${(sc * by).toFixed(4)}) translate(${-PW / 2} ${-SHOW})`);
  }

  // ---------- poses per beat: a short dissolve and a small pop; the wave pose rocks a little
  let cur = first;
  A.poses.forEach((b, i) => {
    const k = pick(b.pose); if (!i || k === cur) return;
    const t = Math.max(0, b.t0 - .06);
    tl.to(S, { ['p' + cur]: 0, ['p' + k]: 1, duration: .12, ease: 'none' }, t);
    tl.to(S, { pop: .03, duration: .1, ease: 'power2.out' }, t); tl.to(S, { pop: 0, duration: .45, ease: 'elastic.out(1, .45)' }, t + .1);
    if (POSES[k] === 'wave') for (let j = 0; j < 4; j++) tl.to(S, { rock: j % 2 ? -1.6 : 1.6, duration: .22, ease: 'sine.inOut' }, t + .1 + j * .22);
    if (POSES[k] === 'wave') tl.to(S, { rock: 0, duration: .25 }, t + .1 + 4 * .22);
    cur = k;
  });

  // ---------- lip-sync: one mouth shape per syllable, from its vowel; m/b/p/f/v close the lips first
  const shapeOf = v => v[0] === 'a' ? 'ah' : 'ouw'.includes(v[0]) ? 'oo' : 'ee';
  const vis = []; let prevEnd = -1;
  A.words.forEach(w => {
    const t0 = w.t, t1 = w.t + Math.max(.12, Math.min(w.d, .8)) * .92;
    const lw = (w.w || 'a').toLowerCase().replace(/[^a-z]/g, '') || 'a';
    const groups = [...lw.matchAll(/[aeiouy]+/g)]; if (!groups.length) groups.push({ 0: 'e', index: 0 });
    if (t0 - prevEnd > .12) vis.push([prevEnd + .02, t0 - prevEnd > .35 ? 'smile' : 'closed']);
    const d = (t1 - t0) / groups.length;
    groups.forEach((g, k) => {
      let ts = t0 + k * d; const lead = lw[g.index - 1];
      if (lead && 'mbpfv'.includes(lead)) { vis.push([ts, 'closed']); ts += d * .3; }
      vis.push([ts, shapeOf(g[0])]);
    });
    prevEnd = t1;
  });
  vis.push([prevEnd + .02, 'smile']); vis.sort((a, b) => a[0] - b[0]);
  vis.forEach(([t, m]) => { const to = {}; MOUTHS.forEach(n => to['m_' + n] = n === m ? 1 : 0); tl.to(S, Object.assign({ duration: .06, ease: 'none' }, to), Math.max(0, t)); });

  // ---------- breathing and a slow sway for the whole video
  for (let t = 0; t < R.dur; t += 3.3) { tl.to(S, { breath: .005, duration: 1.65, ease: 'sine.inOut' }, t); tl.to(S, { breath: 0, duration: 1.65, ease: 'sine.inOut' }, t + 1.65); }
  for (let t = 0; t < R.dur; t += 5.2) { tl.to(S, { sway: .5, duration: 2.6, ease: 'sine.inOut' }, t); tl.to(S, { sway: -.5, duration: 2.6, ease: 'sine.inOut' }, t + 2.6); }

  window.__puppet = S; redraw();
  const prev = tl.eventCallback('onUpdate'); tl.eventCallback('onUpdate', function () { if (prev) prev.apply(this, arguments); redraw(); });
})();
