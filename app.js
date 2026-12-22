/* =========================================================
   MOSCO TORREFAÇÃO · animações e interações
   ---------------------------------------------------------
   Para editar os cafés, mude só a lista BLENDS abaixo.
   Para editar o WhatsApp, mude WHATSAPP.
   ========================================================= */
(() => {
  'use strict';

  const WHATSAPP = '5527992249680';
  // Vai no fim de toda mensagem: quem recebe sabe de qual site veio, e quem envia sabe com quem está falando.
  const WHATSAPP_ORIGIN = '\n\n(Enviado pelo site da Mosco, criado pela ClickFocus)';
  const AUTOPLAY_SECONDS = 7;

  const BLENDS = [
    { name: 'Trufado', title: 'Trufado', word: 'TRUFADO', bagLines: ['Trufado'],
      origin: 'Cerrado Mineiro', notes: 'Chocolate amargo, cacau e um final aveludado de trufa.', short: 'CHOCOLATE · CACAU · TRUFA',
      roast: 'Média-escura', intensity: 5, price: 'R$ 52,90',
      bg: '#2A1810', ink: '#F4ECDF', inkSoft: 'rgba(244,236,223,.62)', accent: '#D9A36A',
      bag: '#3B2218', label: '#E8DAC3', labelInk: '#2A1810',
      fx: ['cocoa', 'truffle', 'bean', 'cocoa', 'bean', 'truffle', 'bean', 'cocoa', 'bean'] },
    { name: 'Caramelo & Baunilha', title: 'Caramelo <em>&amp; Baunilha</em>', word: 'CARAMELO', bagLines: ['Caramelo', '& Baunilha'],
      origin: 'Sul de Minas', notes: 'Caramelo, baunilha e doce de leite, com corpo cremoso.', short: 'CARAMELO · BAUNILHA',
      roast: 'Média', intensity: 3, price: 'R$ 49,90',
      bg: '#8A5A36', ink: '#FBF4E8', inkSoft: 'rgba(251,244,232,.72)', accent: '#F6D49C',
      bag: '#CC9D6B', label: '#3B2116', labelInk: '#F4ECDF',
      fx: ['caramel', 'vanilla', 'bean', 'pod', 'caramel', 'bean', 'vanilla', 'bean', 'caramel'] },
    { name: 'Menta & Cacau', title: 'Menta <em>&amp; Cacau</em>', word: 'MENTA', bagLines: ['Menta', '& Cacau'],
      origin: 'Matas de Minas', notes: 'Cacau com um frescor herbal de hortelã no final da xícara.', short: 'CACAU · HORTELÃ',
      roast: 'Média', intensity: 4, price: 'R$ 52,90',
      bg: '#3B3226', ink: '#EFE7D6', inkSoft: 'rgba(239,231,214,.64)', accent: '#B8C9A4',
      bag: '#2B251C', label: '#D9D0B8', labelInk: '#2B251C',
      fx: ['leaf', 'cocoa', 'bean', 'leaf', 'bean', 'cocoa', 'leaf', 'bean', 'leaf'] },
    { name: 'Frutas Cítricas', title: 'Frutas <em>Cítricas</em>', word: 'CÍTRICO', bagLines: ['Frutas', 'Cítricas'],
      origin: 'Chapada Diamantina', notes: 'Laranja, tangerina e mel. Acidez viva e brilhante.', short: 'LARANJA · TANGERINA · MEL',
      roast: 'Clara', intensity: 2, price: 'R$ 56,90',
      bg: '#DCC5A2', ink: '#2A1810', inkSoft: 'rgba(42,24,16,.66)', accent: '#B5602A',
      bag: '#F3E8D6', label: '#C4702E', labelInk: '#FFF6E8',
      fx: ['orange', 'honey', 'bean', 'orange', 'bean', 'honey', 'orange', 'bean', 'bean'] },
    { name: 'Clássico', title: 'Clássico', word: 'CLÁSSICO', bagLines: ['Clássico'],
      origin: 'Alta Mogiana', notes: 'Nozes, rapadura e chocolate ao leite. O café de todo dia, bem feito.', short: 'NOZES · RAPADURA',
      roast: 'Média', intensity: 4, price: 'R$ 46,90',
      bg: '#5A3822', ink: '#F4ECDF', inkSoft: 'rgba(244,236,223,.66)', accent: '#E8B87E',
      bag: '#8E5F3C', label: '#F4ECDF', labelInk: '#3A2117',
      fx: ['nut', 'sugar', 'bean', 'nut', 'bean', 'sugar', 'bean', 'nut', 'bean'] }
  ];

  const METHODS = [
    { grind: 'Fina', ratio: '1 : 2', temp: '93 °C', time: '28 s', r: 2.4, n: 1 },
    { grind: 'Média-fina', ratio: '1 : 7', temp: '90 °C', time: '4 min', r: 3.6, n: .85 },
    { grind: 'Média', ratio: '1 : 15', temp: '92 °C', time: '3 min', r: 5.2, n: .6 },
    { grind: 'Grossa', ratio: '1 : 12', temp: '94 °C', time: '4 min', r: 8, n: .38 }
  ];

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const isMobile = () => window.innerWidth <= 820;

  gsap.registerPlugin(ScrollTrigger, SplitText);
  gsap.config({ nullTargetWarn: false });
  if (reduce) gsap.globalTimeline.timeScale(4);

  /* ---------- Links de WhatsApp ---------- */
  const wa = text => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text + WHATSAPP_ORIGIN)}`;

  /* =========================================================
     DESENHOS (embalagem, ingredientes, montes de café)
     ========================================================= */
  let uidN = 0;
  function bagSVG(b, fmt, idx) {
    const u = 'bg' + (uidN++);
    const body = 'M44 64 L256 64 C262 160 268 300 272 420 Q273 444 250 446 L50 446 Q27 444 28 420 C32 300 38 160 44 64 Z';
    let teeth = 'M40 66 L40 22 ';
    for (let x = 40; x < 260; x += 10) teeth += `L${x + 5} 16 L${x + 10} 22 `;
    teeth += 'L260 66 Z';
    let crimp = '';
    for (let x = 48; x <= 252; x += 6) crimp += `M${x} 28 V58 `;
    const lines = b.bagLines;
    const nameY = lines.length > 1 ? [250, 280] : [266];
    const fs = lines.some(l => l.length > 9) ? 25 : 30;
    const fmtTxt = fmt === 'moido' ? 'MOÍDO' : 'EM GRÃOS';
    return `
<svg viewBox="0 0 300 460" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="${u}s" x1="0" x2="1">
      <stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset=".1" stop-color="#000" stop-opacity=".12"/>
      <stop offset=".34" stop-color="#fff" stop-opacity=".16"/><stop offset=".52" stop-color="#fff" stop-opacity="0"/>
      <stop offset=".86" stop-color="#000" stop-opacity=".14"/><stop offset="1" stop-color="#000" stop-opacity=".55"/>
    </linearGradient>
    <linearGradient id="${u}v" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".14" stop-color="#000" stop-opacity="0"/>
      <stop offset=".86" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/>
    </linearGradient>
    <clipPath id="${u}c"><path d="${body}"/></clipPath>
  </defs>
  <path d="${body}" fill="${b.bag}"/>
  <path d="${teeth}" fill="${b.bag}"/>
  <path d="${teeth}" fill="#000" opacity=".16"/>
  <path d="${crimp}" stroke="#000" stroke-opacity=".2" stroke-width="1.4"/>
  <path d="M40 66 H260" stroke="#000" stroke-opacity=".3" stroke-width="2"/>
  <g clip-path="url(#${u}c)">
    <rect x="70" y="146" width="160" height="236" rx="6" fill="${b.label}"/>
    <g fill="${b.labelInk}" font-family="Fraunces, Georgia, serif" text-anchor="middle">
      <text x="150" y="186" font-size="25" letter-spacing="7" font-weight="600">MOSCO</text>
      <text x="150" y="202" font-size="7" letter-spacing="3.4" font-family="Manrope, sans-serif" font-weight="700" opacity=".75">TORREFAÇÃO</text>
      <path d="M118 216 H182" stroke="${b.labelInk}" stroke-opacity=".4"/>
      ${lines.map((l, i) => `<text x="150" y="${nameY[i]}" font-size="${fs}" font-style="italic" font-weight="400">${l.replace('&', '&amp;')}</text>`).join('')}
      <text x="150" y="${lines.length > 1 ? 304 : 296}" font-size="7.4" letter-spacing="1.6" font-family="Manrope, sans-serif" font-weight="700" opacity=".7">${b.short}</text>
      <rect x="104" y="318" width="92" height="22" rx="11" fill="none" stroke="${b.labelInk}" stroke-opacity=".55"/>
      <text class="bag-fmt" x="150" y="333" font-size="8.6" letter-spacing="2" font-family="Manrope, sans-serif" font-weight="800">${fmtTxt}</text>
      <text x="150" y="364" font-size="10" font-family="Manrope, sans-serif" font-weight="600" opacity=".8">250 g · Nº ${String(idx + 1).padStart(2, '0')}</text>
    </g>
    <circle cx="150" cy="104" r="10" fill="#000" opacity=".22"/><circle cx="150" cy="104" r="4.5" fill="#000" opacity=".3"/>
    <path d="M70 70 C68 200 66 320 62 446 M232 70 C234 200 236 320 240 446" stroke="#fff" stroke-opacity=".07" stroke-width="3"/>
    <path d="M30 424 Q150 440 270 424" stroke="#000" stroke-opacity=".22" stroke-width="2" fill="none"/>
    <rect x="0" y="0" width="300" height="460" fill="url(#${u}s)"/>
    <rect x="0" y="0" width="300" height="460" fill="url(#${u}v)"/>
  </g>
</svg>`;
  }

  const FX = {
    bean: () => `<svg viewBox="0 0 60 80"><use href="#i-bean"/></svg>`,
    cocoa: () => `<svg viewBox="0 0 76 70"><path d="M8 22 L40 6 L72 18 L66 56 L30 66 L4 50Z" fill="#3A1F14"/><path d="M8 22 L40 6 L72 18 L38 32Z" fill="#6A3E28"/><path d="M38 32 L72 18 L66 56 L30 66Z" fill="#2A150D"/><path d="M14 26 L38 32" stroke="#8A5638" stroke-width="1.5" opacity=".6"/></svg>`,
    truffle: () => { const id = 'tr' + (uidN++); return `<svg viewBox="0 0 70 70"><defs><radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#7A4A30"/><stop offset=".6" stop-color="#3A1F14"/><stop offset="1" stop-color="#1E0F09"/></radialGradient></defs><circle cx="35" cy="35" r="30" fill="url(#${id})"/><g fill="#8A5A3C" opacity=".7"><circle cx="24" cy="22" r="1.6"/><circle cx="40" cy="18" r="1.2"/><circle cx="48" cy="30" r="1.5"/><circle cx="30" cy="34" r="1.1"/><circle cx="20" cy="42" r="1.3"/><circle cx="44" cy="46" r="1.2"/><circle cx="34" cy="52" r="1.4"/></g></svg>`; },
    caramel: () => { const id = 'cr' + (uidN++); return `<svg viewBox="0 0 60 80"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F2B866"/><stop offset="1" stop-color="#9A5418"/></linearGradient></defs><path d="M30 4 C44 28 54 42 54 56 A24 24 0 0 1 6 56 C6 42 16 28 30 4Z" fill="url(#${id})"/><ellipse cx="21" cy="52" rx="5" ry="10" fill="#fff" opacity=".35"/></svg>`; },
    honey: () => { const id = 'hn' + (uidN++); return `<svg viewBox="0 0 60 80"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6CF6E"/><stop offset="1" stop-color="#C47A1C"/></linearGradient></defs><path d="M30 4 C44 28 54 42 54 56 A24 24 0 0 1 6 56 C6 42 16 28 30 4Z" fill="url(#${id})" opacity=".95"/><ellipse cx="21" cy="52" rx="5" ry="10" fill="#fff" opacity=".4"/></svg>`; },
    vanilla: () => `<svg viewBox="0 0 80 80"><g transform="translate(40 40)">${[0, 72, 144, 216, 288].map(a => `<ellipse rx="11" ry="24" cy="-18" fill="#F4E8CC" stroke="#D9C49A" stroke-width="1" transform="rotate(${a})"/>`).join('')}<circle r="8" fill="#E2B85A"/><circle r="3.5" fill="#B9862F"/></g></svg>`,
    pod: () => `<svg viewBox="0 0 120 40"><path d="M6 30 C40 8 80 4 114 10" stroke="#2A1A10" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M14 26 C44 10 80 8 108 12" stroke="#5A3A24" stroke-width="2" fill="none" opacity=".7"/></svg>`,
    leaf: () => `<svg viewBox="0 0 80 80"><path d="M8 72 C8 30 38 6 74 6 C74 44 48 72 8 72Z" fill="#7F9A6A"/><path d="M8 72 C30 50 50 30 74 6" stroke="#566F45" stroke-width="2.4" fill="none"/><path d="M30 50 L26 34 M44 36 L42 22 M38 44 L54 44 M52 30 L64 30" stroke="#566F45" stroke-width="1.6" opacity=".8"/></svg>`,
    orange: () => `<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="36" fill="#E39A35"/><circle cx="40" cy="40" r="31" fill="#FBE2B0"/><circle cx="40" cy="40" r="28" fill="#F2B451"/>${[0, 45, 90, 135].map(a => `<path d="M40 12 V68" stroke="#FBE2B0" stroke-width="2.4" transform="rotate(${a} 40 40)"/>`).join('')}<circle cx="40" cy="40" r="4" fill="#FBE2B0"/></svg>`,
    nut: () => `<svg viewBox="0 0 70 80"><path d="M35 20 C58 20 64 44 58 60 C52 76 18 76 12 60 C6 44 12 20 35 20Z" fill="#A86C3C"/><path d="M14 30 C14 12 56 12 56 30 C46 26 24 26 14 30Z" fill="#6B3F22"/><path d="M35 8 V18" stroke="#6B3F22" stroke-width="4" stroke-linecap="round"/><path d="M22 46 C24 60 30 66 36 68" stroke="#fff" stroke-opacity=".22" stroke-width="3" fill="none"/></svg>`,
    sugar: () => `<svg viewBox="0 0 70 70"><path d="M8 22 L36 8 L64 22 L36 36Z" fill="#D9A065"/><path d="M8 22 L36 36 L36 66 L8 52Z" fill="#B87A3E"/><path d="M36 36 L64 22 L64 52 L36 66Z" fill="#9A6230"/></svg>`
  };

  /* Posições dos ingredientes ao redor do pacote (x e y vão de 0 a 1) */
  const SLOTS = [
    { x: .14, y: .2, s: 64, r: -20, d: 1.4 },
    { x: .84, y: .16, s: 56, r: 30, d: 1.1 },
    { x: .08, y: .62, s: 72, r: 15, d: 1.8 },
    { x: .9, y: .6, s: 66, r: -35, d: 1.6 },
    { x: .26, y: .9, s: 46, r: 60, d: .8, back: true },
    { x: .76, y: .88, s: 50, r: -10, d: .9 },
    { x: .32, y: .06, s: 36, r: 10, d: .6, back: true },
    { x: .7, y: .38, s: 40, r: 80, d: .7, back: true },
    { x: .22, y: .42, s: 38, r: -60, d: .5, back: true }
  ];

  function pileSVG(fmt, scale = 1) {
    if (fmt === 'moido') {
      const id = 'gr' + (uidN++);
      let dots = '';
      for (let i = 0; i < 46; i++) {
        const x = 40 + Math.random() * 320;
        const y = 132 + Math.random() * 20;
        dots += `<circle class="pd" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1 + Math.random() * 1.8).toFixed(1)}" fill="${['#2A150D', '#4A2A1A', '#3A1F14'][i % 3]}"/>`;
      }
      return `<svg viewBox="0 0 400 160"><defs>
        <pattern id="${id}p" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#3A1F14"/><circle cx="2" cy="2" r="1.2" fill="#5A3422"/><circle cx="5.5" cy="5" r="1" fill="#24120A"/><circle cx="5" cy="1.5" r=".7" fill="#6E4430"/></pattern>
        <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs>
        <g class="mound"><path d="M30 150 C90 140 130 46 200 44 C270 46 310 140 370 150 Z" fill="url(#${id}p)"/>
        <path d="M30 150 C90 140 130 46 200 44 C270 46 310 140 370 150 Z" fill="url(#${id}g)"/></g>${dots}</svg>`;
    }
    const beans = [];
    const rows = [[7, 140], [6, 116], [5, 92], [3, 70]];
    rows.forEach(([n, y], ri) => {
      for (let i = 0; i < n; i++) {
        const x = 200 + (i - (n - 1) / 2) * 44 + (Math.random() * 10 - 5);
        beans.push({ x, y: y - Math.random() * 6, r: Math.random() * 160 - 80, ri });
      }
    });
    return `<svg viewBox="0 0 400 160">${beans.map(b => `<g class="pb"><use href="#i-bean" x="${(b.x - 17).toFixed(1)}" y="${(b.y - 22).toFixed(1)}" width="34" height="45" transform="rotate(${b.r.toFixed(0)} ${b.x.toFixed(1)} ${b.y.toFixed(1)})"/></g>`).join('')}</svg>`;
  }

  /* =========================================================
     HERO · troca de blend
     ========================================================= */
  const hero = $('#blends');
  const bagHolder = $('#bag');
  const bagTilt = $('#bagTilt');
  const wipe = $('#heroWipe');
  const wipeDot = document.createElement('i');
  wipe.appendChild(wipeDot);
  const wordEl = $('#heroWord');
  const partsEl = $('#particles');
  const pileEl = $('#pile');
  const navEl = $('#heroNav');
  const titleEl = $('#heroTitle');
  const fmtWrap = $('.fmt');
  const themeMeta = $('meta[name="theme-color"]');

  let cur = 0;
  let fmt = 'graos';
  let busy = false;
  let parts = [];
  let titleSplit = null;
  let progressTween = null;
  let heroVisible = true;
  let picked = false;  // o visitante já escolheu: a troca automática não mexe mais no pedido
  let pending = null;  // escolha feita durante uma transição, aplicada assim que ela termina

  // Navegação
  navEl.innerHTML = BLENDS.map((b, i) => `
    <button type="button" data-i="${i}" aria-label="${b.name}" data-cursor="hover" style="--sw:${b.bag}">
      <span class="sw"></span><span class="nm"><small>${String(i + 1).padStart(2, '0')}</small>${b.name}</span>
      <span class="bar"><i></i></span>
    </button>`).join('');
  const navBtns = $$('button', navEl);

  function setVars(b) {
    root.style.setProperty('--hero-bg', b.bg);
    root.style.setProperty('--ink', b.ink);
    root.style.setProperty('--ink-soft', b.inkSoft);
    root.style.setProperty('--accent', b.accent);
    themeMeta.setAttribute('content', b.bg);
  }

  function setWord(b) {
    wordEl.innerHTML = `<span class="w">${[...b.word].map(c => `<span class="c">${c}</span>`).join('')}</span>`;
    return $$('.c', wordEl);
  }

  function setInfo(b, i) {
    $('#heroIdx').textContent = String(i + 1).padStart(2, '0');
    $('#heroTotal').textContent = String(BLENDS.length).padStart(2, '0');
    $('#heroOrigin').textContent = b.origin;
    if (titleSplit) titleSplit.revert();
    titleEl.innerHTML = b.title;
    titleSplit = new SplitText(titleEl, { type: 'lines,words', mask: 'lines', linesClass: 'line' });
    $('#heroNotes').textContent = b.notes;
    $('#heroRoast').textContent = b.roast;
    $('#heroInt').innerHTML = Array.from({ length: 5 }, (_, k) => `<i class="${k < b.intensity ? 'on' : ''}"></i>`).join('');
    $('#heroInt').setAttribute('aria-label', `${b.intensity} de 5`);
    $('#heroPrice').textContent = b.price;
    updateBuy();
    navBtns.forEach((btn, k) => btn.setAttribute('aria-current', k === i ? 'true' : 'false'));
  }

  function updateBuy() {
    const b = BLENDS[cur];
    $('#heroBuy').href = wa(`Olá! Vi o site da Mosco e quero o blend ${b.name}, ${fmt === 'moido' ? 'moído' : 'em grãos'} (250 g).`);
  }

  function makeBag(b, i) {
    const el = document.createElement('div');
    el.className = 'bag-float';
    el.innerHTML = bagSVG(b, fmt, i);
    bagHolder.appendChild(el);
    return el;
  }

  function makeParticles(b) {
    const k = isMobile() ? .72 : 1;
    return SLOTS.map((s, j) => {
      const p = document.createElement('div');
      p.className = 'p' + (s.back ? ' is-back' : '');
      p.style.left = (s.x * 100) + '%';
      p.style.top = (s.y * 100) + '%';
      p.style.width = (s.s * k) + 'px';
      p.style.marginLeft = (-s.s * k / 2) + 'px';
      p.style.marginTop = (-s.s * k / 2) + 'px';
      p.innerHTML = `<div class="pp"><div class="pe"><div class="pf">${FX[b.fx[j]]()}</div></div></div>`;
      partsEl.appendChild(p);
      const item = { el: p, pp: $('.pp', p), pe: $('.pe', p), pf: $('.pf', p), s };
      item.qx = gsap.quickTo(item.pp, 'x', { duration: .9, ease: 'power3' });
      item.qy = gsap.quickTo(item.pp, 'y', { duration: .9, ease: 'power3' });
      return item;
    });
  }

  function enterParticles(list, at = 0, tl = gsap) {
    const W = partsEl.offsetWidth, H = partsEl.offsetHeight;
    list.forEach((it, j) => {
      const dx = (.5 - it.s.x) * W, dy = (.5 - it.s.y) * H;
      const fn = tl === gsap ? gsap.fromTo.bind(gsap) : tl.fromTo.bind(tl);
      const args = [it.pe, { x: dx, y: dy, scale: 0, rotation: it.s.r - 140, opacity: 0 },
        { x: 0, y: 0, scale: 1, rotation: it.s.r, opacity: 1, duration: 1.3, ease: 'expo.out', delay: tl === gsap ? at + j * .04 : 0 }];
      if (tl === gsap) fn(...args); else fn(...args, at + j * .04);
      gsap.to(it.pf, { y: gsap.utils.random(-16, 16), rotation: gsap.utils.random(-14, 14), duration: gsap.utils.random(2.4, 4), yoyo: true, repeat: -1, ease: 'sine.inOut', delay: gsap.utils.random(0, 1) });
    });
  }

  function renderPile(animate) {
    const old = pileEl.firstElementChild;
    const wrap = document.createElement('div');
    wrap.innerHTML = pileSVG(fmt);
    const svg = wrap.firstElementChild;
    if (old && animate) {
      gsap.to(old, { opacity: 0, y: 30, duration: .35, ease: 'power2.in', onComplete: () => old.remove() });
    } else if (old) old.remove();
    svg.style.position = 'absolute'; svg.style.left = 0; svg.style.bottom = 0;
    pileEl.style.height = (pileEl.offsetWidth * .4) + 'px';
    pileEl.appendChild(svg);
    if (!animate) return;
    if (fmt === 'graos') {
      gsap.from($$('.pb', svg), { y: -260, opacity: 0, rotation: () => gsap.utils.random(-180, 180), transformOrigin: '50% 50%', duration: 1, ease: 'bounce.out', stagger: { each: .025, from: 'random' }, delay: .2 });
    } else {
      gsap.from($('.mound', svg), { scaleY: 0, scaleX: .6, transformOrigin: '50% 100%', duration: 1, ease: 'elastic.out(1, .6)', delay: .25 });
      gsap.from($$('.pd', svg), { y: -140, opacity: 0, duration: .9, ease: 'power2.in', stagger: { each: .012, from: 'random' }, delay: .1 });
    }
  }

  function startProgress() {
    if (progressTween) progressTween.kill();
    $$('.bar i', navEl).forEach(i => gsap.set(i, { scaleX: 0 }));
    if (reduce) return;
    const bar = $('.bar i', navBtns[cur]);
    if (picked) { gsap.set(bar, { scaleX: 1 }); return; }
    progressTween = gsap.fromTo(bar, { scaleX: 0 }, {
      scaleX: 1, duration: AUTOPLAY_SECONDS, ease: 'none',
      onComplete: () => { if (heroVisible && !document.hidden) go((cur + 1) % BLENDS.length, 1); else startProgress(); }
    });
    if (!heroVisible) progressTween.pause();
  }

  function go(next, dir, origin) {
    if (busy || next === cur) return;
    busy = true;
    if (progressTween) progressTween.kill();
    const b = BLENDS[next];
    const oldBag = bagHolder.lastElementChild;
    const oldParts = parts;
    const oldChars = $$('.c', wordEl);
    const infoBits = [$('#heroOrigin'), $('#heroNotes'), $('.hero__meta'), $('.hero__count')];

    // Origem do círculo de cor
    const hr = hero.getBoundingClientRect();
    let ox = 50, oy = 52;
    if (origin) { ox = (origin.x - hr.left) / hr.width * 100; oy = (origin.y - hr.top) / hr.height * 100; }
    else { const br = bagTilt.getBoundingClientRect(); ox = (br.left + br.width / 2 - hr.left) / hr.width * 100; oy = (br.top + br.height / 2 - hr.top) / hr.height * 100; }

    const tl = gsap.timeline({ onComplete: () => {
      busy = false;
      startProgress();
      if (pending) { const [i, d] = pending; pending = null; go(i, d); }
    } });

    // Saída
    oldParts.forEach(it => {
      gsap.killTweensOf(it.pf);
      tl.to(it.pe, { x: `+=${(it.s.x - .5) * 500}`, y: `+=${(it.s.y - .5) * 400}`, rotation: `+=${dir * 160}`, scale: .2, opacity: 0, duration: .7, ease: 'power3.in' }, 0);
    });
    if (oldBag) tl.to(oldBag, { rotationY: -dir * 85, xPercent: -dir * 70, scale: .82, opacity: 0, duration: .75, ease: 'power3.in' }, 0);
    tl.to(oldChars, { yPercent: -105, duration: .5, stagger: .025, ease: 'power3.in' }, 0);
    if (titleSplit) tl.to(titleSplit.words, { yPercent: -110, duration: .45, stagger: .04, ease: 'power3.in' }, 0);
    tl.to(infoBits, { y: -18, opacity: 0, duration: .4, stagger: .04, ease: 'power2.in' }, .05);
    tl.to($('.hero__ring'), { rotation: `+=${dir * 90}`, scale: .9, duration: .8, ease: 'power3.in' }, 0);

    // Troca de cor em círculo (só transform: roda na GPU, sem repintar a tela)
    const px = ox / 100 * hr.width, py = oy / 100 * hr.height;
    const R = Math.hypot(Math.max(px, hr.width - px), Math.max(py, hr.height - py)) + 2;
    wipeDot.style.background = b.bg;
    gsap.set(wipeDot, { width: R * 2, height: R * 2, left: px - R, top: py - R, scale: 0, force3D: true });
    tl.to(wipeDot, { scale: 1, duration: 1.1, ease: 'power3.inOut', force3D: true }, .2);
    // Todas as cores trocam de uma vez (um único recálculo de estilo); o fundo antigo fica preso no hero até o círculo cobrir
    const oldBg = BLENDS[cur].bg;
    tl.add(() => { hero.style.backgroundColor = oldBg; setVars(b); }, .7);

    // Entrada
    // Monta o pacote e as partículas novas antes (invisíveis) para não pesar no meio da animação
    let nb, newParts;
    tl.add(() => {
      nb = makeBag(b, next);
      gsap.set(nb, { opacity: 0 });
      newParts = makeParticles(b);
      newParts.forEach(it => gsap.set(it.pe, { opacity: 0, scale: 0 }));
    }, .38);
    tl.add(() => {
      oldBag && oldBag.remove();
      oldParts.forEach(it => it.el.remove());
      cur = next;
      setInfo(b, next);
      const chars = setWord(b);
      parts = newParts;
      gsap.fromTo(nb, { rotationY: dir * 85, xPercent: dir * 70, scale: .82, opacity: 0 }, { rotationY: 0, xPercent: 0, scale: 1, opacity: 1, duration: 1.3, ease: 'expo.out' });
      gsap.fromTo(nb, { y: 0 }, { y: -12, duration: 2.6, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1.3 });
      gsap.fromTo(chars, { yPercent: 105 }, { yPercent: 0, duration: 1, stagger: .035, ease: 'expo.out' });
      gsap.from(titleSplit.words, { yPercent: 110, duration: 1, stagger: .06, ease: 'expo.out' });
      gsap.fromTo(infoBits, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: .9, stagger: .06, ease: 'expo.out', delay: .1 });
      gsap.from($$('#heroInt i'), { scale: 0, duration: .5, stagger: .05, ease: 'back.out(3)', delay: .3 });
      gsap.to($('.hero__ring'), { scale: 1, duration: 1.2, ease: 'expo.out' });
      enterParticles(parts, .05);
    }, .72);
    tl.add(() => { hero.style.backgroundColor = ''; gsap.set(wipeDot, { scale: 0 }); }, 1.32);
  }

  // Escolha feita pelo visitante: para a troca automática e nunca se perde no meio de uma transição
  function pick(next, dir, origin) {
    picked = true;
    if (busy) { pending = [next, dir]; return; }
    if (next === cur) startProgress(); else go(next, dir, origin);
  }
  const step = dir => pick((cur + dir + BLENDS.length) % BLENDS.length, dir);

  // Formato: grãos ou moído
  $$('button', fmtWrap).forEach(btn => btn.addEventListener('click', () => {
    const f = btn.dataset.fmt;
    if (f === fmt) return;
    fmt = f;
    fmtWrap.classList.toggle('is-moido', f === 'moido');
    $$('button', fmtWrap).forEach(x => x.setAttribute('aria-checked', String(x === btn)));
    const tag = $('.bag-fmt', bagHolder.lastElementChild);
    gsap.timeline()
      .to(bagHolder, { scaleY: .93, scaleX: 1.05, duration: .16, ease: 'power2.in', transformOrigin: '50% 100%' })
      .add(() => { if (tag) tag.textContent = f === 'moido' ? 'MOÍDO' : 'EM GRÃOS'; })
      .to(bagHolder, { scaleY: 1, scaleX: 1, duration: .9, ease: 'elastic.out(1.1, .35)' });
    renderPile(true);
    updateBuy();
    picked = true;
    startProgress();
  }));

  navBtns.forEach((btn, i) => btn.addEventListener('click', e => {
    pick(i, i > cur ? 1 : -1, e.clientX ? { x: e.clientX, y: e.clientY } : null);
  }));
  $('#nextBtn').addEventListener('click', () => step(1));
  $('#prevBtn').addEventListener('click', () => step(-1));
  document.addEventListener('keydown', e => {
    if (!heroVisible || /input|textarea/i.test(e.target.tagName)) return;
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });

  // Arrastar / deslizar
  const stage = $('#heroStage');
  let downX = null;
  stage.addEventListener('pointerdown', e => { downX = e.clientX; });
  window.addEventListener('pointerup', e => {
    if (downX === null) return;
    const dx = e.clientX - downX; downX = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  });

  // Paralaxe com o mouse
  if (finePointer && !reduce) {
    const tiltY = gsap.quickTo(bagTilt, 'rotationY', { duration: 1, ease: 'power3' });
    const tiltX = gsap.quickTo(bagTilt, 'rotationX', { duration: 1, ease: 'power3' });
    const wordX = gsap.quickTo(wordEl, 'x', { duration: 1.4, ease: 'power3' });
    const ringX = gsap.quickTo('.hero__ring', 'x', { duration: 1.6, ease: 'power3' });
    hero.addEventListener('mousemove', e => {
      const nx = e.clientX / window.innerWidth - .5;
      const ny = e.clientY / window.innerHeight - .5;
      tiltY(nx * 18); tiltX(-ny * 10); wordX(-nx * 60); ringX(nx * 24);
      parts.forEach(it => { it.qx(nx * 60 * it.s.d); it.qy(ny * 44 * it.s.d); });
    });
    hero.addEventListener('mouseleave', () => { tiltY(0); tiltX(0); wordX(0); ringX(0); parts.forEach(it => { it.qx(0); it.qy(0); }); });
  }

  // Primeira montagem
  function buildFirst() {
    const b = BLENDS[0];
    setVars(b);
    setInfo(b, 0);
    setWord(b);
    makeBag(b, 0);
    parts = makeParticles(b);
    renderPile(false);
  }
  buildFirst();

  function heroIntro() {
    const b0 = bagHolder.lastElementChild;
    const tl = gsap.timeline({ onComplete: startProgress });
    tl.from(b0, { y: 140, rotationY: -40, scale: .8, opacity: 0, duration: 1.6, ease: 'expo.out' }, 0)
      // Fora da linha do tempo: um laço infinito dentro dela impediria o fim e a troca automática nunca começaria
      .add(() => gsap.to(b0, { y: -12, duration: 2.6, yoyo: true, repeat: -1, ease: 'sine.inOut' }), 1.6)
      .from($$('.c', wordEl), { yPercent: 105, duration: 1.2, stagger: .05, ease: 'expo.out' }, .1)
      .from(titleSplit.words, { yPercent: 110, duration: 1.1, stagger: .08, ease: 'expo.out' }, .3)
      .from(['.hero__count', '#heroOrigin', '#heroNotes', '.hero__meta', '.fmt', '.hero__cta'], { y: 26, opacity: 0, duration: 1, stagger: .07, ease: 'expo.out' }, .35)
      .from($$('.sw, .nm', navEl), { x: 30, opacity: 0, duration: .9, stagger: .04, ease: 'expo.out' }, .5)
      .from('.hero__ring', { scale: .6, opacity: 0, duration: 1.8, ease: 'expo.out' }, 0)
      .from('.hdr > *', { y: -30, opacity: 0, duration: 1, stagger: .05, ease: 'expo.out' }, .4)
      .from(['.hero__arrows', '.hero__scroll'], { opacity: 0, y: 20, duration: .8, ease: 'expo.out' }, .9)
      .add(() => renderPileIntro(), .5);
    enterParticles(parts, .3);
  }
  function renderPileIntro() {
    const svg = pileEl.firstElementChild;
    gsap.from($$('.pb', svg), { y: -300, opacity: 0, rotation: () => gsap.utils.random(-180, 180), transformOrigin: '50% 50%', duration: 1.1, ease: 'bounce.out', stagger: { each: .03, from: 'random' } });
  }

  // Pausa quando o topo sai da tela
  ScrollTrigger.create({
    trigger: hero, start: 'top top', end: 'bottom top',
    onToggle: self => { heroVisible = self.isActive; if (progressTween) heroVisible ? progressTween.resume() : progressTween.pause(); }
  });

  // Paralaxe na rolagem
  if (!reduce) {
    gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } })
      .to(bagTilt, { y: 160, scale: .9, ease: 'none' }, 0)
      .to(wordEl, { yPercent: -40, ease: 'none' }, 0)
      .to(partsEl, { y: -120, ease: 'none' }, 0)
      .to(pileEl, { y: 60, ease: 'none' }, 0)
      .to('#heroInfo', { y: () => isMobile() ? 0 : 80, opacity: () => isMobile() ? 1 : .2, ease: 'none' }, 0);
  }

  /* =========================================================
     ROLAGEM SUAVE, TOPO E CURSOR
     ========================================================= */
  let lenis = null;
  if (!reduce && typeof Lenis !== 'undefined') {
    lenis = new Lenis({ lerp: .1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const t = $(id);
    if (!t) return;
    e.preventDefault();
    setMenu(false);
    lenis ? lenis.scrollTo(t, { duration: 1.6 }) : t.scrollIntoView({ behavior: 'smooth' });
  }));

  const hdr = $('#hdr');
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    hdr.classList.toggle('is-scrolled', y > 40);
    hdr.classList.toggle('is-hidden', y > 700 && y > lastY);
    lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  const burger = $('#burger'), menu = $('#menu');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menu.hidden = !open;
    if (open) gsap.from($$('a', menu), { yPercent: 60, opacity: 0, duration: .7, stagger: .06, ease: 'expo.out' });
    lenis && (open ? lenis.stop() : lenis.start());
  }
  burger.addEventListener('click', () => setMenu(menu.hidden));

  if (finePointer) {
    const cur$ = $('#cursor'), dot = $('#cursorDot'), lbl = $('#cursorLabel');
    const cx = gsap.quickTo(cur$, 'x', { duration: .5, ease: 'power3' });
    const cy = gsap.quickTo(cur$, 'y', { duration: .5, ease: 'power3' });
    const dx = gsap.quickTo(dot, 'x', { duration: .1 });
    const dy = gsap.quickTo(dot, 'y', { duration: .1 });
    window.addEventListener('mousemove', e => { cx(e.clientX); cy(e.clientY); dx(e.clientX); dy(e.clientY); });
    document.addEventListener('mouseover', e => {
      const t = e.target;
      const hov = t.closest('a, button, [data-cursor="hover"]');
      const drag = t.closest('#heroStage');
      cur$.classList.toggle('is-hover', !!hov && !drag);
      cur$.classList.toggle('is-drag', !!drag);
      lbl.textContent = drag ? 'Arraste' : '';
    });
  }

  // Botões magnéticos
  if (finePointer && !reduce) {
    $$('.magnetic').forEach(el => {
      const mx = gsap.quickTo(el, 'x', { duration: .6, ease: 'elastic.out(1, .4)' });
      const my = gsap.quickTo(el, 'y', { duration: .6, ease: 'elastic.out(1, .4)' });
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        mx((e.clientX - r.left - r.width / 2) * .3);
        my((e.clientY - r.top - r.height / 2) * .35);
      });
      el.addEventListener('mouseleave', () => { mx(0); my(0); });
    });
  }

  /* =========================================================
     SEÇÕES
     ========================================================= */
  // Títulos que sobem linha a linha
  $$('.split-lines').forEach(el => {
    const s = new SplitText(el, { type: 'lines', mask: 'lines' });
    gsap.from(s.lines, { yPercent: 110, duration: 1.2, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
  });
  $$('.reveal-up').forEach(el => {
    gsap.from(el, { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
  });

  // Faixa infinita que acelera com a rolagem
  const marqueeTweens = $$('.marquee__row').map(row => {
    const track = $('.marquee__track', row);
    row.appendChild(track.cloneNode(true));
    const tracks = $$('.marquee__track', row);
    const dir = Number(row.dataset.dir);
    return dir < 0
      ? gsap.to(tracks, { xPercent: -100, duration: 30, ease: 'none', repeat: -1 })
      : gsap.fromTo(tracks, { xPercent: -100 }, { xPercent: 0, duration: 30, ease: 'none', repeat: -1 });
  });
  const skewers = $$('.marquee__row').map(r => gsap.quickTo(r, 'skewX', { duration: .5, ease: 'power3' }));
  ScrollTrigger.create({
    trigger: '.marquee', start: 'top bottom', end: 'bottom top',
    onUpdate: self => {
      const v = self.getVelocity();
      const boost = 1 + Math.min(Math.abs(v) / 300, 6);
      marqueeTweens.forEach(t => gsap.to(t, { timeScale: boost, duration: .2, overwrite: true, onComplete: () => gsap.to(t, { timeScale: 1, duration: 1 }) }));
      skewers.forEach(s => s(gsap.utils.clamp(-8, 8, v / -200)));
    },
    onLeave: () => skewers.forEach(s => s(0)), onLeaveBack: () => skewers.forEach(s => s(0))
  });

  // Manifesto: palavras acendem com a rolagem
  const mSplit = new SplitText('#manifestoText', { type: 'words', wordsClass: 'word' });
  gsap.to(mSplit.words, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: '#manifestoText', start: 'top 80%', end: 'bottom 45%', scrub: true } });
  gsap.from('.manifesto__art', { y: 80, rotation: -8, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.manifesto', start: 'top 85%', end: 'center center', scrub: true } });

  // Desenho dos traços
  function prepDraw(svg) {
    return $$('.draw', svg).filter(p => !p.classList.contains('curve--fast')).map(p => {
      const len = p.getTotalLength ? p.getTotalLength() : 400;
      p.style.strokeDasharray = len; p.style.strokeDashoffset = len;
      return p;
    });
  }

  // Processo: rolagem horizontal
  const mm = gsap.matchMedia();
  mm.add('(min-width: 821px)', () => {
    const track = $('#processTrack');
    const dist = () => track.scrollWidth - window.innerWidth;
    const horiz = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: '#processPin', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true,
        onUpdate: s => gsap.set('#processBar', { scaleX: s.progress }) }
    });
    $$('.step', track).forEach(step => {
      const paths = prepDraw(step);
      const inView = step.offsetLeft < window.innerWidth * .8;
      const tl = gsap.timeline({ scrollTrigger: inView
        ? { trigger: '#processPin', start: 'top 55%', toggleActions: 'play none none reverse' }
        : { trigger: step, containerAnimation: horiz, start: 'left 85%', toggleActions: 'play none none reverse' } });
      tl.to(paths, { strokeDashoffset: 0, duration: 1.4, stagger: .08, ease: 'power2.inOut' })
        .from($$('.fill-pop, .dots-dry circle', step), { scale: 0, transformOrigin: '50% 50%', duration: .6, stagger: .04, ease: 'back.out(3)' }, .5)
        .from($$('.curve--fast, text', step), { opacity: 0, duration: .6 }, .6)
        .from($$('h3, p, .step__n', step), { y: 30, opacity: 0, duration: .8, stagger: .08, ease: 'expo.out' }, .2);
      gsap.fromTo($('.step__art', step), { y: 30 }, { y: -30, ease: 'none', scrollTrigger: { trigger: step, containerAnimation: horiz, start: 'left right', end: 'right left', scrub: true } });
    });
    return () => $$('.draw').forEach(p => { p.style.strokeDasharray = ''; p.style.strokeDashoffset = ''; });
  });
  mm.add('(max-width: 820px)', () => {
    $$('.step').forEach(step => {
      const paths = prepDraw(step);
      gsap.timeline({ scrollTrigger: { trigger: step, start: 'top 80%' } })
        .to(paths, { strokeDashoffset: 0, duration: 1.4, stagger: .08, ease: 'power2.inOut' })
        .from($$('.fill-pop, .dots-dry circle', step), { scale: 0, transformOrigin: '50% 50%', duration: .6, stagger: .04, ease: 'back.out(3)' }, .5)
        .from($$('h3, p, .step__n', step), { y: 30, opacity: 0, duration: .8, stagger: .08, ease: 'expo.out' }, .2);
    });
  });
  gsap.to('.rays', { rotation: 360, svgOrigin: '120 78', duration: 30, ease: 'none', repeat: -1 });
  gsap.to('.hand-m', { rotation: 360, svgOrigin: '120 120', duration: 6, ease: 'none', repeat: -1 });
  gsap.to('.hand-h', { rotation: 360, svgOrigin: '120 120', duration: 72, ease: 'none', repeat: -1 });

  // Grão ou moído: ilustrações
  $('#artGraos').innerHTML = pileSVG('graos');
  $('#artMoido').innerHTML = pileSVG('moido');
  gsap.from($$('#artGraos .pb'), { y: -300, opacity: 0, rotation: () => gsap.utils.random(-180, 180), transformOrigin: '50% 50%', duration: 1.2, ease: 'bounce.out', stagger: { each: .03, from: 'random' }, scrollTrigger: { trigger: '.split', start: 'top 75%' } });
  gsap.from('#artMoido .mound', { scaleY: 0, transformOrigin: '50% 100%', duration: 1.4, ease: 'elastic.out(1, .5)', scrollTrigger: { trigger: '.split', start: 'top 75%' }, delay: .3 });
  gsap.from('#artMoido .pd', { y: -160, opacity: 0, duration: 1, ease: 'power2.in', stagger: { each: .012, from: 'random' }, scrollTrigger: { trigger: '.split', start: 'top 75%' } });
  gsap.from('.split__half', { y: 80, opacity: 0, duration: 1.2, stagger: .12, ease: 'expo.out', scrollTrigger: { trigger: '.split', start: 'top 85%' } });

  // Guia de moagem
  const viz = $('#grindViz');
  const COLS = 26, ROWS = 16;
  let gdots = '';
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const x = 14 + c * (372 / (COLS - 1)) + (Math.random() * 6 - 3);
    const y = 14 + r * (232 / (ROWS - 1)) + (Math.random() * 6 - 3);
    gdots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="0" data-k="${Math.random().toFixed(3)}" fill-opacity="${(.55 + Math.random() * .45).toFixed(2)}"/>`;
  }
  viz.innerHTML = gdots;
  const gCircles = $$('circle', viz);
  function setMethod(i, first) {
    const m = METHODS[i];
    gCircles.forEach(c => {
      const k = Number(c.dataset.k);
      const visible = k < m.n;
      gsap.to(c, { attr: { r: visible ? m.r * (.65 + k * .7) : 0 }, duration: first ? 1.2 : .8, ease: 'elastic.out(1, .55)', delay: first ? Math.random() * .6 : Math.random() * .25 });
    });
    [['#gGrind', m.grind], ['#gRatio', m.ratio], ['#gTemp', m.temp], ['#gTime', m.time]].forEach(([sel, val], j) => {
      const el = $(sel);
      if (first) { el.textContent = val; return; }
      gsap.timeline({ delay: j * .05 })
        .to(el, { yPercent: -60, opacity: 0, duration: .2, ease: 'power2.in' })
        .add(() => { el.textContent = val; })
        .fromTo(el, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .5, ease: 'expo.out' });
    });
  }
  ScrollTrigger.create({ trigger: '.grind', start: 'top 75%', once: true, onEnter: () => setMethod(0, true) });
  $$('.tabs button').forEach(btn => btn.addEventListener('click', () => {
    $$('.tabs button').forEach(b => b.setAttribute('aria-selected', String(b === btn)));
    setMethod(Number(btn.dataset.m));
  }));

  // Números
  $$('[data-count]').forEach(el => {
    const end = Number(el.dataset.count);
    const o = { v: 0 };
    gsap.to(o, { v: end, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' }, onUpdate: () => { el.textContent = Math.round(o.v); } });
  });
  gsap.from('.stat', { y: 50, opacity: 0, duration: 1, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: '.stats', start: 'top 85%' } });

  // Planos: inclinação 3D e brilho
  $$('.plan').forEach(card => {
    const a = $('a', card);
    a.href = wa(`Olá! Vi o site da Mosco e quero o plano ${a.dataset.plan}.`);
    if (!finePointer || reduce) return;
    const rx = gsap.quickTo(card, 'rotationX', { duration: .8, ease: 'power3' });
    const ry = gsap.quickTo(card, 'rotationY', { duration: .8, ease: 'power3' });
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      ry((px - .5) * 10); rx(-(py - .5) * 10);
      card.style.setProperty('--mx', px * 100 + '%'); card.style.setProperty('--my', py * 100 + '%');
    });
    card.addEventListener('mouseleave', () => { rx(0); ry(0); });
  });
  gsap.from('.plan', { y: 100, opacity: 0, rotationX: -12, duration: 1.3, stagger: .12, ease: 'expo.out', scrollTrigger: { trigger: '.plans', start: 'top 85%' } });

  // CTA final
  $$('.final__bag').forEach(el => { const i = Number(el.dataset.blend); el.innerHTML = bagSVG(BLENDS[i], 'graos', i); });
  $('#finalBuy').href = wa('Olá! Vi o site da Mosco e quero ajuda para escolher meu café.');
  gsap.timeline({ scrollTrigger: { trigger: '.final', start: 'top 85%', end: 'center center', scrub: 1 } })
    .from('.final__bag:nth-child(2)', { y: 200, ease: 'none' }, 0)
    .from('.final__bag:nth-child(1)', { y: 260, rotate: 10, xPercent: 40, ease: 'none' }, 0)
    .from('.final__bag:nth-child(3)', { y: 260, rotate: -10, xPercent: -40, ease: 'none' }, 0);
  gsap.from('.final__title .line > span', { yPercent: 110, duration: 1.2, stagger: .12, ease: 'expo.out', scrollTrigger: { trigger: '.final__title', start: 'top 85%' } });

  // Rodapé
  gsap.from('.ftr__word span', { yPercent: 100, ease: 'none', stagger: .08, scrollTrigger: { trigger: '.ftr__word', start: 'top bottom', end: 'bottom bottom', scrub: 1 } });

  /* =========================================================
     ABERTURA
     ========================================================= */
  function finishLoad() {
    document.body.classList.remove('is-loading');
    ScrollTrigger.refresh();
  }
  const loader = $('#loader');
  if (reduce) {
    loader.remove(); finishLoad(); startProgress();
  } else {
    const n = { v: 0 };
    const ltl = gsap.timeline();
    ltl.to('.loader__word span', { y: 0, duration: 1, stagger: .06, ease: 'expo.out' }, 0)
      .to(n, { v: 100, duration: 1.4, ease: 'power2.inOut', onUpdate: () => { $('#loaderNum').textContent = Math.round(n.v); } }, 0)
      .to('.loader__word span', { yPercent: -110, duration: .6, stagger: .04, ease: 'power3.in' }, 1.5)
      .to('.loader__in > :not(.loader__word)', { opacity: 0, duration: .3 }, 1.5)
      .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut' }, 1.85)
      .add(() => { finishLoad(); heroIntro(); }, 2.15)
      .add(() => loader.remove());
  }

  const setBar = () => root.style.setProperty('--bar', (($('.demo-bar') || {}).offsetHeight || 0) + 'px');
  setBar();
  window.addEventListener('resize', setBar);
  window.addEventListener('resize', () => { pileEl.style.height = (pileEl.offsetWidth * .4) + 'px'; });
})();
