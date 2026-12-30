/* =========================================================
   MOSCO TORREFAÇÃO · interações
   ---------------------------------------------------------
   Para editar os cafés, mude só a lista BLENDS abaixo.
   Para editar as moagens, mude METHODS. Para os planos, PLANS.
   Para editar o WhatsApp, mude WHATSAPP.

   Um único pedido liga as quatro partes da página:
   café (vitrine), formato e método (vitrine e guia),
   plano (clube) e o resumo do fechamento.
   ========================================================= */
(() => {
  'use strict';

  const WHATSAPP = '5527992249680';
  // Vai no fim de toda mensagem: quem recebe sabe de qual site veio, e quem envia sabe com quem está falando.
  const WHATSAPP_ORIGIN = '\n\n(Enviado pelo site da Mosco, criado pela ClickFocus)';

  const BLENDS = [
    { name: 'Trufado', title: 'Trufado', photo: 'trufado',
      origin: 'Cerrado Mineiro', notes: 'Chocolate amargo, cacau e um final aveludado de trufa.',
      roast: 'Média-escura', intensity: 5, price: 'R$ 52,90',
      base: '#140806', ink: '#fdf1dd', glow: '#f1ba82', patch: '#ead6c3', patchInk: '#311911', tarja: '67.8%' },
    { name: 'Caramelo & Baunilha', title: 'Caramelo <em>&amp; Baunilha</em>', photo: 'caramelo',
      origin: 'Sul de Minas', notes: 'Caramelo, baunilha e doce de leite, com corpo cremoso.',
      roast: 'Média', intensity: 3, price: 'R$ 49,90',
      base: '#391a08', ink: '#fdf1dd', glow: '#ffce91', patch: '#431b0c', patchInk: '#ffebc4', tarja: '67.8%' },
    { name: 'Menta & Cacau', title: 'Menta <em>&amp; Cacau</em>', photo: 'menta',
      origin: 'Matas de Minas', notes: 'Cacau com um frescor herbal de hortelã no final da xícara.',
      roast: 'Média', intensity: 4, price: 'R$ 52,90',
      base: '#0b1910', ink: '#fdf1dd', glow: '#c6df9b', patch: '#e5e8c2', patchInk: '#162a10', tarja: '67.8%' },
    { name: 'Frutas Cítricas', title: 'Frutas <em>Cítricas</em>', photo: 'citricas',
      origin: 'Chapada Diamantina', notes: 'Laranja, tangerina e mel. Acidez viva e brilhante.',
      roast: 'Clara', intensity: 2, price: 'R$ 56,90',
      base: '#ffe6c6', ink: '#301608', glow: '#94410c', patch: '#c34a07', patchInk: '#ffefd3', tarja: '68.4%' },
    { name: 'Clássico', title: 'Clássico', photo: 'classico',
      origin: 'Alta Mogiana', notes: 'Nozes, rapadura e chocolate ao leite. O café de todo dia, bem feito.',
      roast: 'Média', intensity: 4, price: 'R$ 46,90',
      base: '#2a1208', ink: '#fdf1dd', glow: '#f1be83', patch: '#eddbc6', patchInk: '#371409', tarja: '67.8%' }
  ];

  // Índice 1 a 4 no guia (o 0 é "Em grãos").
  const METHODS = [
    { name: 'Espresso', prep: 'espresso', grind: 'fina', title: 'Moagem fina',
      tip: 'Para espresso, o pó fino oferece resistência à passagem da água sob pressão.', ratio: '1 : 2', temp: '93 °C', time: '28 s' },
    { name: 'Moka', prep: 'moka', grind: 'média-fina', title: 'Moagem média-fina',
      tip: 'Na cafeteira italiana, distribua o café no filtro sem apertar o pó.', ratio: '1 : 7', temp: '90 °C', time: '4 min' },
    { name: 'Coado', prep: 'coado', grind: 'média', title: 'Moagem média',
      tip: 'Para o café coado, umedeça o pó primeiro. Depois, despeje a água em círculos.', ratio: '1 : 15', temp: '92 °C', time: '3 min' },
    { name: 'Prensa francesa', prep: 'prensa francesa', grind: 'grossa', title: 'Moagem grossa',
      tip: 'Na prensa francesa, deixe o café em infusão e abaixe o êmbolo devagar.', ratio: '1 : 12', temp: '94 °C', time: '4 min' }
  ];
  const DEFAULT_METHOD = 3; // Coado: sugestão inicial ao escolher "Moído"

  // Avulso cobra o preço do café escolhido. Os planos mensais têm valor próprio e frete grátis.
  const PLANS = [
    { name: 'Avulso', packs: 1, words: 'um', price: null, post: 'Frete fixo', cta: 'Pedir pelo WhatsApp',
      perks: ['Um pacote de 250 g à sua escolha', 'Em grãos ou moído'], note: 'Compra única, sem assinatura.' },
    { name: 'Rotina', packs: 2, words: 'dois', price: 'R$ 89,90', post: 'Frete grátis', cta: 'Assinar o Rotina',
      perks: ['Troque o blend a cada envio', 'Moagem sob medida'], note: 'Troque ou pause pelo WhatsApp.',
      inside: 'Caramelo & Baunilha e Trufado' },
    { name: 'Barista em casa', packs: 4, words: 'quatro', price: 'R$ 169,90', post: 'Frete grátis', cta: 'Assinar o Barista em casa',
      perks: ['Lote especial do mês', 'Guia de preparo impresso'], note: 'Troque ou pause pelo WhatsApp.',
      inside: 'Caramelo & Baunilha, Trufado, Menta & Cacau e Frutas Cítricas, com guia de preparo' }
  ];

  const PROCESS = [
    ['Colheita', 'Colheita seletiva', 'Nossos parceiros colhem à mão só os frutos maduros. Os verdes ficam no pé até chegar a vez deles.', 'Mão entre os ramos do cafeeiro na colheita dos frutos maduros.', 'colheita'],
    ['Secagem', 'Secagem ao sol', 'No terreiro suspenso, os frutos secam por até 20 dias. Nesse tempo, são revirados à mão para secar por igual.', 'Produtor espalhando o café no terreiro suspenso entre as montanhas.', 'secagem'],
    ['Torra', 'Torra lenta', 'Cada lote passa 18 minutos no torrador. Ao longo da torra, retiramos amostras para conferir a cor dos grãos.', 'Uma amostra de grãos na sonda de aço diante do torrador.', 'torra'],
    ['Descanso', '72 horas de descanso', 'Depois da torra, os grãos descansam por três dias para liberar parte do gás antes de irem para a embalagem.', 'Grãos torrados em repouso com uma colher de madeira.', 'descanso']
  ];

  /* ---------- Utilidades ---------- */
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const lowMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => lowMotion.matches;
  const ease = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
  const pad = n => String(n).padStart(2, '0');
  const wa = text => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text + WHATSAPP_ORIGIN)}`;
  const decode = img => (img.decode ? img.decode() : Promise.resolve()).catch(() => {});
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* modo privado */ } }
  };

  /* =========================================================
     PEDIDO: uma única fonte para vitrine, guia, clube e fechamento
     ========================================================= */
  const saved = Number(store.get('mosco.metodo'));
  const hasSaved = Number.isInteger(saved) && saved >= 1 && saved <= METHODS.length;
  const state = {
    coffee: 0,           // índice em BLENDS
    method: 0,           // 0 = em grãos; 1 a 4 = METHODS[method - 1]
    lastMethod: hasSaved ? saved : DEFAULT_METHOD,
    plan: 0              // última intenção explícita: 0 avulso, 1 Rotina, 2 Barista em casa
  };
  const product = () => BLENDS[state.coffee];
  const method = () => (state.method ? METHODS[state.method - 1] : null);
  const priceOf = i => (i ? PLANS[i].price : product().price);

  // "em grãos" ou ", moído para coado, com moagem média"
  const formatPhrase = () => {
    const m = method();
    return m ? `, moído para ${m.prep}, com moagem ${m.grind}` : ' em grãos';
  };
  const formatShort = () => {
    const m = method();
    return m ? `Moído para ${m.name.toLowerCase()} (${m.grind})` : 'Em grãos';
  };

  function message(i) {
    const b = product();
    if (!i) return `Olá, Mosco! Quero um pacote de 250 g de ${b.name}${formatPhrase()}, por ${priceOf(0)}. Qual é o valor do frete?`;
    const p = PLANS[i];
    return `Olá, Mosco! Tenho interesse no plano ${p.name}, com ${p.words} pacotes por mês por ${p.price}. Prefiro o ${b.name}${formatPhrase()}. Quais cafés estão disponíveis para o próximo envio?`;
  }
  function summary(i) {
    if (!i) return `Avulso · ${product().name} · 250 g · ${formatShort()} · ${priceOf(0)}`;
    const p = PLANS[i];
    return `${p.name} · ${p.packs} pacotes · ${p.price}/mês · Preferência: ${product().name}, ${formatShort().toLowerCase()}`;
  }

  // Avisos para quem acompanha o pedido (cada parte registra a sua atualização)
  const listeners = [];
  const onChange = fn => listeners.push(fn);
  const changed = () => listeners.forEach(fn => fn());

  /* ---------- Conferência antes de abrir o WhatsApp ---------- */
  const dlg = $('#review');
  let opener = null;
  function order(i) {
    state.plan = i;
    changed();
    const text = message(i);
    $('#reviewTitle').textContent = i ? `Plano ${PLANS[i].name}` : 'Pedido avulso';
    $('#reviewMsg').textContent = text;
    $('#reviewGo').href = wa(text);
    opener = document.activeElement;
    if (dlg.showModal) { dlg.showModal(); $('#reviewGo').focus(); }
    else window.open(wa(text), '_blank', 'noopener');
  }
  // O fechamento retoma a última intenção explícita (ou o avulso inicial)
  $('#finish').addEventListener('click', () => order(state.plan));
  $('#reviewBack').addEventListener('click', () => dlg.close());
  $('#reviewGo').addEventListener('click', () => setTimeout(() => dlg.close(), 0));
  dlg.addEventListener('close', () => { if (opener && opener.focus) opener.focus(); });
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

  /* =========================================================
     DICAS AUTOMÁTICAS (uma por seção, uma por vez)
     ========================================================= */
  let hintBusy = null;
  const waiting = new Set();
  function makeHint({ section, figure, controls, ready = () => true, draw, images = [], cue }) {
    let spent = false, armed = false, playing = false, timer = 0, raf = 0, obs = null;
    let figOk = false, ctlOk = false;
    const ok = () => !spent && !document.hidden && figOk && ctlOk && ready() && !reduced();
    function end() {
      if (spent) return;
      spent = true;
      clearTimeout(timer); cancelAnimationFrame(raf);
      if (playing) draw(0);
      playing = false;
      if (hintBusy === api) { hintBusy = null; waiting.forEach(h => h.check()); }
      waiting.delete(api);
      obs && obs.disconnect();
      cue && cue.classList.remove('is-cue');
      ['pointerdown', 'click', 'focusin', 'keydown'].forEach(ev => section.removeEventListener(ev, end, true));
    }
    function play() {
      if (!ok()) return;
      if (hintBusy && hintBusy !== api) { waiting.add(api); return; }
      hintBusy = api; waiting.delete(api); playing = true;
      const t0 = performance.now();
      const tick = now => {
        const ms = now - t0;
        if (!ok() || ms >= 1400) { end(); return; }
        // 600 ms avançando, 200 ms parado, 600 ms recuando
        draw(ms < 600 ? ease(ms / 600) : ms < 800 ? 1 : 1 - ease((ms - 800) / 600));
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }
    function check() {
      if (spent) return;
      if (!ok()) {
        if (playing) { end(); return; } // começou e saiu: encerra
        clearTimeout(timer); timer = 0; armed = false;   // saiu antes da espera: rearma na volta
        return;
      }
      if (armed || playing) return;
      armed = true;
      timer = setTimeout(() => { timer = 0; armed = false; play(); }, 500);
    }
    const api = { check, end };
    // Qualquer toque, clique, foco ou tecla descarta a dica sem consumir o comando
    ['pointerdown', 'click', 'focusin', 'keydown'].forEach(ev => section.addEventListener(ev, end, true));
    window.addEventListener('pagehide', end);
    document.addEventListener('visibilitychange', check);
    if (reduced() || !('IntersectionObserver' in window)) {
      // Movimento reduzido: só uma pista estática no controle
      if (cue && reduced()) cue.classList.add('is-cue');
      return api;
    }
    lowMotion.addEventListener && lowMotion.addEventListener('change', end);
    Promise.all([document.fonts ? document.fonts.ready : null, ...images.map(decode)]).then(() => {
      if (spent || images.some(im => !im.naturalWidth)) { end(); return; }
      obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.target === figure) figOk = e.intersectionRatio >= .65;
          else ctlOk = e.intersectionRatio >= .8;
        });
        check();
      }, { threshold: [0, .5, .65, .8, 1] });
      obs.observe(figure); obs.observe(controls);
    }, end);
    return api;
  }

  /* =========================================================
     VITRINE · coleção dos cinco cafés
     ========================================================= */
  const hero = $('#blends');
  const scene = $('#heroScene');
  const modes = $$('.mode button', hero);
  const select = $('#selectMethod');
  const themeMeta = $('meta[name="theme-color"]');
  const heroSrc = {}; // URL que o navegador escolheu para cada foto (a caixa reaproveita)
  let shown = -1, chooseToken = 0;

  const frameHTML = b =>
    `<img draggable="false" alt="" width="1672" height="941" decoding="async" src="img/${b.photo}-1672.webp" srcset="img/${b.photo}-960.webp 960w, img/${b.photo}-1672.webp 1672w" sizes="(max-width: 900px) 180vw, 116vw"><b>MOÍDO</b>`;

  function makeFrame(i) {
    const b = BLENDS[i];
    const f = document.createElement('div');
    f.className = 'frame' + (state.method ? ' ground' : '');
    f.innerHTML = frameHTML(b);
    f.style.setProperty('--patch', b.patch);
    f.style.setProperty('--label', b.patchInk);
    $('b', f).style.top = b.tarja;
    return f;
  }
  const preloaded = new Set();
  function preload(i) {
    i = (i + BLENDS.length) % BLENDS.length;
    if (preloaded.has(i)) return;
    preloaded.add(i);
    const b = BLENDS[i], im = new Image();
    im.sizes = innerWidth <= 900 ? '180vw' : '116vw';
    im.srcset = `img/${b.photo}-960.webp 960w, img/${b.photo}-1672.webp 1672w`;
    im.src = `img/${b.photo}-1672.webp`;
  }

  METHODS.forEach((m, j) => select.add(new Option(`${m.name} · ${m.grind}`, j + 1)));
  const selectors = BLENDS.map((b, i) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.innerHTML = `<span>${pad(i + 1)}</span>${b.name}`;
    el.addEventListener('click', () => choose(i));
    $('.range', hero).append(el);
    return el;
  });

  function paintTone(i) {
    const b = BLENDS[i];
    hero.style.setProperty('--base', b.base);
    hero.style.setProperty('--ink', b.ink);
    hero.style.setProperty('--glow', b.glow);
  }

  function paintInfo(i) {
    const b = BLENDS[i];
    themeMeta && themeMeta.setAttribute('content', b.base);
    $('#origin').textContent = b.origin;
    const h1 = $('#heroTitle');
    h1.innerHTML = b.title;
    h1.classList.toggle('long', i > 0 && i < 4);
    $('#notes').textContent = b.notes;
    $('#roast').textContent = b.roast;
    $('#heroPrice').textContent = b.price;
    $('#intensity').innerHTML = Array.from({ length: 5 }, (_, j) => `<i class="${j < b.intensity ? 'on' : ''}"></i>`).join('');
    $('#intensity').setAttribute('aria-label', `Intensidade ${b.intensity} de 5`);
    $('#number').textContent = pad(i + 1);
    $('.counter b', hero).style.width = (i + 1) * 20 + '%';
  }

  function choose(i) {
    const prior = shown;
    const dir = i >= shown ? 1 : -1;
    i = (i + BLENDS.length) % BLENDS.length;
    if (shown === i && $('.frame', scene)) return;
    window.MoscoTorra?.stop();
    const first = shown < 0;
    state.coffee = i;
    shown = i;
    selectors.forEach((el, j) => el.setAttribute('aria-current', String(i === j)));
    changed();
    // As fotos vizinhas esperam a página terminar de carregar
    const near = () => { preload(state.coffee + 1); preload(state.coffee - 1); };
    document.readyState === 'complete' ? near() : window.addEventListener('load', near, { once: true });
    // Compra e ficha mudam na mesma ação, mesmo se a foto demorar.
    paintInfo(i);
    if (first || reduced() || !window.MoscoTorra) paintTone(i);
    if (!first) hero.classList.add('chosen');
    const token = ++chooseToken;
    const f = (first && $('.frame', scene)) || makeFrame(i);
    const img = $('img', f);
    f.dataset.blend = String(i);
    const olds = $$('.frame', scene).filter(el => el !== f);
    const clearOld = () => olds.forEach(el => el.remove());
    delete scene.dataset.status;
    if (!first) {
      f.style.visibility = 'hidden';
      scene.append(f);
    }
    // A foto anterior só sai quando a próxima está pronta. Assim uma
    // decodificação lenta não interrompe a cena com um quadro vazio.
    const timer = setTimeout(() => {
      if (token !== chooseToken) return;
      scene.dataset.status = 'Carregando foto…';
    }, 420);
    function display() {
      if (token !== chooseToken) { f.remove(); return; }
      clearTimeout(timer);
      delete scene.dataset.status;
      heroSrc[BLENDS[i].photo] = img.currentSrc || img.src;
      club.paintBags();
      f.style.visibility = '';
      if (first || reduced() || !window.MoscoTorra || document.hidden) { paintTone(i); clearOld(); return; }
      const from = olds.filter(el => el.isConnected && el.style.visibility !== "hidden").pop();
      window.MoscoTorra.play({from, to:f, index:i, prior:Number(from?.dataset.blend ?? prior), dir, hero, blends:BLENDS, clear:clearOld});
    }
    function loadPhoto(retry) {
      const loaded = () => {
        if (token !== chooseToken) { f.remove(); return; }
        if (img.naturalWidth) { decode(img).then(display); return; }
        if (retry) {
          const size = (img.currentSrc || img.src).endsWith('-960.webp') ? 1672 : 960;
          img.removeAttribute('srcset');
          img.src = `img/${BLENDS[i].photo}-${size}.webp`;
          loadPhoto(false);
          return;
        }
        clearTimeout(timer);
        clearOld();
        f.remove();
        paintTone(i);
        scene.dataset.status = 'Foto indisponível';
      };
      if (img.complete) loaded();
      else {
        const done = () => {
          img.removeEventListener('load', done);
          img.removeEventListener('error', done);
          loaded();
        };
        img.addEventListener('load', done);
        img.addEventListener('error', done);
      }
    }
    loadPhoto(true);
  }

  modes.forEach((el, i) => el.addEventListener('click', () => applyMethod(i ? (state.method || state.lastMethod) : 0)));
  select.addEventListener('change', () => applyMethod(Number(select.value)));
  $('#buy').addEventListener('click', () => order(0));
  $$('.paging button', hero).forEach((el, i) => el.addEventListener('click', () => choose(state.coffee + (i ? 1 : -1))));

  // Setas: só no componente com foco (lista, setas ou formato)
  hero.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (menuOpen()) { setMenu(false); $('#menu').focus(); } return; }
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const t = e.target;
    if (modes.includes(t)) { e.preventDefault(); const m = modes[Number(!state.method)]; m.focus(); m.click(); return; }
    if (!selectors.includes(t) && !t.closest('.paging')) return;
    e.preventDefault();
    choose(state.coffee + (e.key === 'ArrowLeft' ? -1 : 1));
    if (selectors.includes(t)) selectors[state.coffee].focus();
  });

  // Gesto horizontal na foto (rolagem vertical e zoom continuam livres)
  let down = null;
  scene.addEventListener('pointerdown', e => { if (e.isPrimary) down = [e.clientX, e.clientY]; });
  scene.addEventListener('pointercancel', () => { down = null; });
  scene.addEventListener('pointerup', e => {
    if (!down) return;
    const dx = e.clientX - down[0], dy = e.clientY - down[1];
    down = null;
    if (Math.abs(dx) > Math.max(36, 1.35 * Math.abs(dy))) choose(state.coffee - Math.sign(dx));
  });
  if ('ResizeObserver' in window) new ResizeObserver(() => hero.style.setProperty('--arrow', (scene.offsetHeight * .54 - 22) + 'px')).observe(scene);

  // Menu do celular
  const links = $('#links'), menuBtn = $('#menu');
  const menuOpen = () => links.classList.contains('active');
  function setMenu(open) {
    links.classList.toggle('active', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menuBtn.textContent = open ? '×' : '☰';
  }
  menuBtn.addEventListener('click', () => setMenu(!menuOpen()));
  document.addEventListener('click', e => { if (menuOpen() && !e.target.closest('#menu, #links')) setMenu(false); });

  onChange(() => {
    modes.forEach((el, i) => el.setAttribute('aria-pressed', String(i === Number(!!state.method))));
    $('#methodLabel').hidden = !state.method;
    if (state.method) select.value = String(state.method);
    $$('.frame', scene).forEach(f => f.classList.toggle('ground', !!state.method));
    $('#recap').textContent = summary(state.plan);
  });

  /* =========================================================
     DO PÉ À XÍCARA · quatro etapas
     ========================================================= */
  const proc = (() => {
    const sec = $('#processo');
    const slides = $$('.scene', sec);
    const story = $('.story', sec), bar = $('.bar i', sec), num = $('.numbers b', sec);
    let active = 0, shownStep = -1, anim = 0, token = 0;
    const thumbs = PROCESS.map(([label, , , desc, photo], i) => {
      slides[i].alt = desc;
      const b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = `<span><img alt="" width="240" height="300" loading="lazy" src="img/${photo}-240.webp"></span>${label}`;
      b.addEventListener('click', () => go(i));
      $('.thumbs', sec).append(b);
      return b;
    });
    function write(i) {
      if (shownStep === i) return;
      shownStep = i;
      num.textContent = pad(i + 1);
      $('h3', story).textContent = PROCESS[i][1];
      $('p', story).textContent = PROCESS[i][2];
    }
    function still(i) {
      slides.forEach((im, k) => { im.style.cssText = k === i ? 'display:block' : 'display:none'; im.setAttribute('aria-hidden', String(k !== i)); });
      thumbs.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
      story.style.cssText = '';
      bar.style.width = (i + 1) * 25 + '%';
      write(i);
    }
    function reveal(a, b, d, t) {
      slides[a].style.transform = `translateX(${-5 * t * d}%)`;
      slides[b].style.cssText = `display:block;z-index:1;transform:translateX(${100 * (1 - t) * d}%)`;
    }
    function frame(a, b, d, u) {
      if (u >= 1) { still(b); return; }
      reveal(a, b, d, ease(u));
      story.style.opacity = u < .36 ? 1 - ease(u / .36) : ease((u - .36) / .56);
      story.style.transform = `translateY(${u < .36 ? -6 * ease(u / .36) : 8 * (1 - ease((u - .36) / .56))}px)`;
      bar.style.width = ((a + 1 + (b - a) * ease(u)) * 25) + '%';
      if (u >= .36) write(b);
      thumbs.forEach((btn, k) => btn.setAttribute('aria-pressed', String(k === (u < .36 ? a : b))));
    }
    function go(to, dir) {
      cancelAnimationFrame(anim);
      const old = active, mine = ++token;
      still(old);
      active = (to + 4) % 4;
      if (old === active) return;
      if (reduced()) { still(active); return; }
      const d = dir || Math.sign(active - old);
      const target = slides[active];
      target.loading = 'eager';
      Promise.race([decode(target), new Promise(r => setTimeout(r, 500))]).then(() => {
        if (mine !== token) return;
        const begin = performance.now();
        const step = now => { const t = Math.max(0, (now - begin) / 690); frame(old, active, d, t); if (t < 1) anim = requestAnimationFrame(step); };
        anim = requestAnimationFrame(step);
      });
    }
    $('.p-prev', sec).addEventListener('click', () => go(active - 1, -1));
    $('.p-next', sec).addEventListener('click', () => go(active + 1, 1));
    sec.addEventListener('keydown', e => {
      if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
      if (!thumbs.includes(e.target) && !e.target.closest('.controls')) return;
      e.preventDefault();
      const d = e.key === 'ArrowRight' ? 1 : -1;
      go(active + d, d);
      if (thumbs.includes(e.target)) thumbs[active].focus();
    });
    const fig = $('figure', sec);
    let pd = null;
    fig.addEventListener('pointerdown', e => { if (e.isPrimary) pd = [e.clientX, e.clientY]; });
    fig.addEventListener('pointercancel', () => { pd = null; });
    fig.addEventListener('pointerup', e => {
      if (!pd || !e.isPrimary) return;
      const x = e.clientX - pd[0], y = e.clientY - pd[1];
      pd = null;
      if (Math.abs(x) > 36 && Math.abs(x) > Math.abs(y) * 1.35) { const d = Math.sign(-x); go(active + d, d); }
    });
    still(0);

    const next = $('.p-next', sec);
    const hint = () => makeHint({
      section: sec, figure: fig, controls: $('.controls', sec), cue: next,
      ready: () => active === 0, images: [slides[0], slides[1]],
      draw: k => {
        if (!k) { slides[0].style.transform = ''; slides[1].style.cssText = 'display:none'; next.style.cssText = ''; return; }
        reveal(0, 1, 1, k * .126);
        next.style.transform = `translateX(${k * 3}px)`;
        next.style.background = `rgba(236,177,119,${k * .21})`;
      }
    });
    return {
      near() { slides.slice(0, 2).forEach(s => { s.loading = 'eager'; }); hint(); },
      reset() { token++; cancelAnimationFrame(anim); still(active); }
    };
  })();

  /* =========================================================
     GUIA DE MOAGEM · colher com a textura de cada método
     ========================================================= */
  const guide = (() => {
    const sec = $('#formatos');
    const tabs = $$('.pick', sec), layer = $$('.coffee:not(.hintlayer)', sec);
    const shot = $('.shot', sec), zoomBtn = $('.zoom', sec), fig = $('figure', sec), data = $('.data', sec), track = $('.track', sec);
    const INFO = [['Grãos inteiros', 'Tem moedor em casa? Moa só o que vai usar e ajuste a textura a cada preparo.', 'Formato', 'Em grãos', 'Moagem', 'Em casa', 'Quando', 'Na hora']]
      .concat(METHODS.map(m => [m.title, m.tip, 'Proporção', m.ratio, 'Água', m.temp, 'Tempo', m.time]));
    let id = 0, anchor = -1, raf = 0, zraf = 0, mag = 0, scale = 0;
    function write(i) {
      const d = INFO[i];
      $('.title', sec).textContent = d[0];
      $('.count b', sec).textContent = pad(i + 1);
      $('p', data).textContent = d[1];
      $$('dt, dd', data).forEach((e, j) => { e.textContent = d[j + 2]; });
      fig.setAttribute('aria-label', 'Amostra de café · ' + d[0]);
    }
    function motion(from, to, t) {
      if (t === 0) { layer[0].dataset.id = from; layer[1].dataset.id = to; tabs.forEach((b, j) => b.setAttribute('aria-pressed', String(j === to))); }
      const f = ease((t - .04) / .9), a = 122 * f - 11, dir = to > from ? 135 : 315;
      if (to === 0) {
        layer[1].style.display = 'none';
        layer[0].style.webkitMaskImage = layer[0].style.maskImage = `linear-gradient(${dir}deg,transparent ${a - 8}%,black ${a + 8}%)`;
      } else {
        layer[0].style.webkitMaskImage = layer[0].style.maskImage = 'none';
        layer[1].style.display = 'block';
        layer[1].style.webkitMaskImage = layer[1].style.maskImage = `linear-gradient(${dir}deg,black ${a - 8}%,transparent ${a + 8}%)`;
      }
      track.style.transform = `translateX(${(from + (to - from) * ease(t * 1.5)) * 100}%)`;
      const op = t < .3 ? 1 - ease(t / .3) : ease((t - .3) / .55);
      data.style.opacity = op;
      data.style.transform = `translateY(${(t < .3 ? -1 : 1) * (1 - op) * 6}px)`;
      const val = t < .3 ? from : to;
      if (anchor !== val) { write(val); anchor = val; }
    }
    function show(k) {
      if (id === k) return;
      cancelAnimationFrame(raf);
      const old = id; id = k;
      const start = performance.now();
      motion(old, k, 0);
      const step = now => { const t = reduced() ? 1 : Math.min(1, Math.max(0, (now - start) / 730)); motion(old, k, t); if (t < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    }
    function zoom(v) {
      scale = v;
      shot.style.transform = `scale(${1 + v * 1.18})`;
      $('span', zoomBtn).textContent = v > .5 ? 'Ver a colher' : 'Ver de perto';
      zoomBtn.setAttribute('aria-pressed', String(v > .5));
    }
    function toggleZoom() {
      cancelAnimationFrame(zraf);
      mag = 1 - mag;
      const start = performance.now(), a = scale;
      const step = now => { const t = reduced() ? 1 : Math.min(1, (now - start) / 590); zoom(a + (mag - a) * ease(t)); if (t < 1) zraf = requestAnimationFrame(step); };
      zraf = requestAnimationFrame(step);
    }
    tabs.forEach((b, i) => {
      b.addEventListener('click', () => applyMethod(i));
      b.addEventListener('keydown', e => {
        if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
        e.preventDefault();
        const k = (i + (e.key === 'ArrowRight' ? 1 : 4)) % 5;
        tabs[k].focus(); applyMethod(k);
      });
    });
    zoomBtn.addEventListener('click', toggleZoom);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && mag && !dlg.open) toggleZoom(); });
    write(0); anchor = 0; motion(0, 0, 0); motion(0, 0, 1);

    // Dica: mostra o Coado até metade da colher sem trocar o método
    const hintLayer = $('.hintlayer', sec), hintIcon = $('.icon', tabs[3]);
    let hintApi = null;
    const hint = () => {
      // Quem já escolheu uma moagem antes não precisa da dica
      if (hasSaved || state.method) return;
      const pre = new Image();
      pre.src = innerWidth <= 900 ? 'img/texturas-720.webp' : 'img/texturas-1254.webp';
      const pre2 = new Image();
      pre2.src = innerWidth <= 900 ? 'img/colher-720.webp' : 'img/colher-1254.webp';
      hintApi = makeHint({
        section: sec, figure: fig, controls: $('.buttons', sec), cue: tabs[3],
        ready: () => id === 0 && !state.method && !mag, images: [pre, pre2],
        draw: k => {
          if (k <= 0) { hintLayer.style.display = 'none'; hintIcon.style.removeProperty('box-shadow'); return; }
          const edge = -9 + k * 62;
          hintLayer.style.webkitMaskImage = hintLayer.style.maskImage = `linear-gradient(135deg,#000 ${edge - 6}%,transparent ${edge + 6}%)`;
          hintLayer.style.display = 'block';
          hintIcon.style.boxShadow = `inset 0 0 0 1.35px rgba(146,83,39,${.73 * k}),inset 0 0 0 100px rgba(181,114,58,${.105 * k})`;
        }
      });
    };
    return {
      near: hint,
      sync() { if (hintApi && state.method) hintApi.end(); show(state.method); },
      reset() { cancelAnimationFrame(raf); cancelAnimationFrame(zraf); zoom(mag); motion(id, id, 0); motion(id, id, 1); }
    };
  })();

  /* =========================================================
     CLUBE MOSCO · caixa com tampa e bandeja
     ========================================================= */
  const club = (() => {
    const sec = $('#assinatura');
    const plans = $$('.plan', sec), boxes = $$('.load', sec), fig = $('figure', sec);
    const lid = $('.lid', sec), dim = $('.dim', sec), inside = $('#clubInside');
    const CLS = ['tru', 'car', 'men', 'fru', 'cla'];
    let index = 1, content = 1, angle = 0, open = false, anim = 0, inView = false, onScreen = false, ready = false, wait = 0;
    $$('.bag>div', sec).forEach(el => { el.innerHTML = '<span class="stamp">MOÍDO</span>'; });

    function update(n) {
      index = n;
      const p = PLANS[n], price = priceOf(n);
      $('#preference').textContent = (n ? 'Preferência · ' : '') + product().name + ' · ' + formatShort();
      $('.solo .bag', sec).className = 'bag ' + CLS[state.coffee];
      $('.table', sec).classList.toggle('ground', !!state.method);
      $('h2 em', sec).textContent = n ? 'todo mês.' : 'sem assinatura.';
      plans.forEach((b, i) => b.setAttribute('aria-pressed', String(i === n)));
      $('.ink', sec).style.left = (n * 100 / 3.45) + '%';
      $('.ink', sec).style.width = ((n === 2 ? 1.45 : 1) * 100 / 3.45) + '%';
      $('#clubPrice').textContent = price.replace('R$ ', '');
      $('.per', sec).textContent = n ? '/ mês' : '';
      $('.post', sec).textContent = p.post;
      $$('.benefits li', sec).forEach((li, i) => { li.textContent = p.perks[i]; });
      $('#clubOrder span').textContent = p.cta;
      $('.note', sec).textContent = p.note;
    }
    function fill(n) {
      content = n;
      boxes.forEach((el, k) => { el.hidden = k !== n; });
      inside.textContent = (n ? 'Sugestão de cafés. ' + PLANS[n].inside : 'Café escolhido. ' + product().name) + '.';
    }
    function rotate(v) {
      angle = v;
      lid.style.transform = `rotateX(${v * 108.8}deg)`;
      lid.style.setProperty('--gloss', Math.sin(Math.PI * v));
      dim.style.opacity = 1 - ease((v - .06) / .87);
      dim.style.transform = `translateY(-${ease(v) * 62}%)`;
      lid.style.boxShadow = `0 ${(1 - v) * .7}cqw ${(1 - v) * 1.1}cqw #2108006b`;
    }
    // Troca de plano: fecha a tampa (até 510 ms), troca o conteúdo e abre de novo (880 ms)
    function change(n) {
      const show = onScreen; // fora da tela, a caixa espera fechada
      clearTimeout(wait);
      cancelAnimationFrame(anim);
      const before = angle, swap = n !== content && before > 0;
      update(n);
      if (!swap) fill(n);
      open = show;
      const first = swap ? Math.round(510 * before) : 0;
      const second = show ? Math.round(880 * (swap ? 1 : 1 - before)) : Math.round(650 * before);
      if (reduced() || (!first && !second)) { fill(n); rotate(show ? 1 : 0); return; }
      const start = performance.now();
      const draw = now => {
        const ms = Math.max(0, now - start);
        if (ms < first) rotate(before * (1 - ease(ms / first)));
        else {
          if (content !== n) fill(n);
          const a = swap ? 0 : before;
          rotate(a + ((show ? 1 : 0) - a) * ease((ms - first) / Math.max(second, 1)));
        }
        if (ms < first + second) anim = requestAnimationFrame(draw); else rotate(show ? 1 : 0);
      };
      anim = requestAnimationFrame(draw);
    }
    function choosePlan(n) {
      const same = n === index;
      state.plan = n; changed();
      if (!same || !open) change(n);
    }
    plans.forEach((b, k) => {
      b.addEventListener('click', () => choosePlan(k));
      b.addEventListener('keydown', e => {
        if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
        e.preventDefault();
        const nx = (k + (e.key === 'ArrowRight' ? 1 : 2)) % 3;
        plans[nx].focus(); choosePlan(nx);
      });
    });
    $('#clubOrder').addEventListener('click', () => order(index));

    // Abre sozinha quando metade da caixa aparece. Ao sair da tela, volta a ficar fechada.
    function arrive() {
      clearTimeout(wait);
      if (ready && inView && !open) wait = setTimeout(() => change(index), 200);
    }
    function close() {
      clearTimeout(wait); cancelAnimationFrame(anim);
      open = false; fill(index); rotate(0);
    }
    function watch() {
      if (!('IntersectionObserver' in window)) { onScreen = true; change(index); return; }
      const size = innerWidth <= 900 ? 720 : 1254;
      const photos = ['tampa', 'bandeja'].map(name => { const im = new Image(); im.src = `img/${name}-${size}.webp`; return decode(im); });
      Promise.race([Promise.all(photos), new Promise(r => setTimeout(r, 2500))]).then(() => { ready = true; arrive(); });
      new IntersectionObserver(entries => {
        const e = entries[entries.length - 1];
        onScreen = e.isIntersecting;
        inView = e.intersectionRatio >= .5;
        if (!onScreen) close(); else arrive();
      }, { threshold: [0, .5] }).observe(fig);
    }

    update(1); fill(1); rotate(0);

    return {
      near: watch,
      sync() { update(index); fill(content); },
      reset() { cancelAnimationFrame(anim); fill(index); rotate(open ? 1 : 0); },
      // A caixa usa a mesma foto que a vitrine já baixou
      paintBags() {
        BLENDS.forEach(b => {
          const url = heroSrc[b.photo] || `img/${b.photo}-960.webp`;
          sec.style.setProperty('--i-' + b.photo, `url("${url}")`);
        });
      }
    };
  })();

  /* ---------- Formato e método: um só lugar para mudar ---------- */
  function applyMethod(k) {
    k = Math.max(0, Math.min(METHODS.length, Number(k) || 0));
    state.method = k;
    if (k) { state.lastMethod = k; store.set('mosco.metodo', String(k)); }
    guide.sync();
    changed();
  }

  onChange(() => club.sync());

  /* ---------- Carregar seções perto da tela ---------- */
  const nearly = [[$('#processo'), proc], [$('#formatos'), guide], [$('#assinatura'), club]];
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      e.target.classList.add('is-near');
      const item = nearly.find(([el]) => el === e.target);
      item && item[1].near();
    }), { rootMargin: '900px 0px' });
    nearly.forEach(([el]) => io.observe(el));
  } else nearly.forEach(([el, part]) => { el.classList.add('is-near'); part.near(); });

  lowMotion.addEventListener && lowMotion.addEventListener('change', () => { proc.reset(); guide.reset(); club.reset(); });

  /* ---------- Rolagem suave (desligada com movimento reduzido) ---------- */
  let lenis = null, lenisFrame = 0;
  function configureScroll() {
    cancelAnimationFrame(lenisFrame);
    if (lenis) { lenis.destroy(); lenis = null; }
    if (reduced() || typeof Lenis === 'undefined') return;
    lenis = new Lenis({ lerp: .12, smoothWheel: true });
    const raf = t => { lenis.raf(t); lenisFrame = requestAnimationFrame(raf); };
    lenisFrame = requestAnimationFrame(raf);
  }
  configureScroll();
  lowMotion.addEventListener && lowMotion.addEventListener('change', configureScroll);
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    const t = id.length > 1 && $(id);
    if (!t) return;
    e.preventDefault();
    setMenu(false);
    if (dlg.open) dlg.close();
    // A próxima tecla Tab continua na seção de destino.
    if (!t.hasAttribute('tabindex')) t.tabIndex = -1;
    t.focus({ preventScroll: true });
    lenis ? lenis.scrollTo(t, { duration: 1.2 }) : t.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' });
  }));

  choose(0);
  window.MoscoTorra?.prepare();
  club.paintBags();
  changed();
})();
