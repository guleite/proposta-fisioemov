/* FisioeMov · proposta "O corpo em movimento" */
(() => {
  const WA_NUMBER = '556198782133';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const isMobile = () => window.matchMedia('(max-width:768px)').matches;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const UNS = (id, w = 900) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

  /* ---------------- NAV ---------------- */
  const nav = $('#nav');
  const burger = $('.nav__burger');
  const menu = $('#mobileMenu');
  let lastY = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    nav.classList.toggle('is-hidden', y > lastY && y > 300 && !menu.classList.contains('is-open'));
    lastY = y;
  }, { passive: true });
  const toggleMenu = (open) => {
    menu.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open);
    menu.setAttribute('aria-hidden', !open);
  };
  burger.addEventListener('click', () => toggleMenu(!menu.classList.contains('is-open')));
  $$('a, button', menu).forEach(a => a.addEventListener('click', () => toggleMenu(false)));

  /* ---------------- HERO ROTATOR ---------------- */
  const words = $$('.rotator em');
  let wi = 0;
  setInterval(() => {
    const cur = words[wi];
    cur.classList.remove('is-on'); cur.classList.add('is-out');
    setTimeout(() => cur.classList.remove('is-out'), 800);
    wi = (wi + 1) % words.length;
    words[wi].classList.add('is-on');
  }, 2600);

  /* ---------------- HERO TRAIL + INTRO ---------------- */
  const trail = $('#heroTrail');
  if (trail) {
    const len = trail.getTotalLength();
    trail.style.strokeDasharray = len;
    trail.style.strokeDashoffset = len;
    trail.getBoundingClientRect();
    trail.style.transition = 'stroke-dashoffset 3s cubic-bezier(.22,1,.36,1) .4s';
    requestAnimationFrame(() => { trail.style.strokeDashoffset = 0; });
  }
  if (window.gsap && !reduce) {
    gsap.from('.hero__title .line > span', { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: .1, delay: .1 });
    gsap.from('.hero__lead, .hero__actions, .hero .eyebrow', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, delay: .5 });
    gsap.from('.orb', { scale: .6, opacity: 0, duration: 1.4, ease: 'expo.out', stagger: .12, delay: .3 });
    gsap.from('.hero__badge', { scale: 0, rotate: -90, duration: 1.2, ease: 'back.out(1.6)', delay: .9 });
  }

  /* ---------------- COUNTERS ---------------- */
  const countIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, to = +el.dataset.count, plus = el.hasAttribute('data-plus');
      const t0 = performance.now();
      const tick = (t) => {
        const p = clamp((t - t0) / 1600, 0, 1);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + (plus && p === 1 ? '+' : '');
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      countIO.unobserve(el);
    });
  }, { threshold: .6 });
  $$('[data-count]').forEach(el => countIO.observe(el));

  /* ---------------- REVEAL ---------------- */
  const revIO = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); revIO.unobserve(e.target); } });
  }, { threshold: .15, rootMargin: '0px 0px -40px 0px' });
  $$('[data-reveal]').forEach(el => revIO.observe(el));

  /* ---------------- BODY MAP ---------------- */
  const ZONES = {
    cabeca: { tag: 'Cabeça e equilíbrio', label: 'Cabeça / tontura', title: 'Fisioterapia Vestibular', img: '1757066033634-bbbf874ce525', alt: 'Fisioterapeuta avaliando a região cervical de uma paciente',
      text: 'Tontura, vertigem e desequilíbrio têm tratamento. Exercícios específicos reeducam o sistema vestibular para você voltar a andar com segurança.',
      list: ['Vertigem e labirintite', 'Desequilíbrio e quedas', 'Enjoo ao movimento'], glow: [120, 58, 44] },
    mandibula: { tag: 'Mandíbula', label: 'Mandíbula (DTM)', title: 'Fisioterapia em DTM', img: '1652555857144-778d8ff93836', alt: 'Fisioterapeuta tratando a articulação da mandíbula',
      text: 'Dor ao mastigar, estalos, travamento ou bruxismo. Terapia manual e exercícios devolvem conforto à articulação temporomandibular.',
      list: ['Dor e estalos na mandíbula', 'Bruxismo e tensão', 'Dor de cabeça associada'], glow: [138, 80, 30] },
    ombro: { tag: 'Ombros e pescoço', label: 'Ombros / pescoço', title: 'Fisioterapia Ortopédica', img: '1645005512968-0c1fe99f0093', alt: 'Fisioterapeuta mobilizando o ombro de um paciente',
      text: 'Tendinites, bursites, torcicolo e dores de quem passa o dia no computador. Avaliação precisa, terapia manual e fortalecimento.',
      list: ['Tendinite e bursite', 'Cervicalgia e torcicolo', 'Pós-operatório de ombro'], glow: [72, 140, 40] },
    torax: { tag: 'Respiração e coração', label: 'Respiração / coração', title: 'Respiratória e Cardiovascular', img: '1763198302249-db661c45bf7d', alt: 'Imagem de raio-x do tórax',
      text: 'Reabilitação para quem precisa respirar melhor e recuperar o fôlego com segurança, com monitoramento em cada etapa.',
      list: ['Reabilitação pulmonar', 'Pós-infarto e pós-cirúrgico cardíaco', 'Condicionamento com segurança'], glow: [140, 165, 44] },
    coluna: { tag: 'Coluna e postura', label: 'Coluna / postura', title: 'RPG e Pilates', img: '1701826510629-051bb954fb8f', alt: 'Mulher alongando o pescoço e as costas',
      text: 'Lombalgia, hérnia de disco, escoliose e má postura. A Reeducação Postural Global e o Pilates trabalham o corpo como um todo.',
      list: ['Dor lombar e hérnia', 'Escoliose e desvios', 'Postura no trabalho'], glow: [120, 205, 50] },
    pelve: { tag: 'Pelve', label: 'Pelve', title: 'Fisioterapia Pélvica', img: '1594730036615-a0f77497536f', alt: 'Mulher segurando um tapete de exercícios',
      text: 'Incontinência, preparo para o parto, pós-parto e disfunções pélvicas, com privacidade e acolhimento em cada sessão.',
      list: ['Incontinência urinária', 'Gestação e pós-parto', 'Dor pélvica'], glow: [120, 265, 36] },
    maos: { tag: 'Mãos e coordenação', label: 'Mãos / coordenação', title: 'Neurológica e Terapia Ocupacional', img: '1651786039465-d0580bb22ab7', alt: 'Terapeuta trabalhando a mobilidade da mão de um paciente',
      text: 'Depois de um AVC, em doenças neurológicas ou lesões de mão: recuperamos movimento, força e as atividades do dia a dia.',
      list: ['Pós-AVC', 'Parkinson e doenças neurológicas', 'Função da mão'], glow: [54, 310, 34] },
    joelho: { tag: 'Joelhos e pernas', label: 'Joelhos / pernas', title: 'Ortopédica e Esportiva', img: '1649751361457-01d3a696c7e6', alt: 'Fisioterapeuta avaliando o joelho de um paciente',
      text: 'Entorses, lesões de ligamento, condromalácia e pós-cirúrgico. Um plano para voltar a correr, subir escadas e jogar bola.',
      list: ['Lesão de LCA e menisco', 'Entorse de tornozelo', 'Pós-cirúrgico'], glow: [96, 395, 42] },
    corpo: { tag: 'Corpo todo', label: 'Corpo todo', title: 'Acupuntura e dor crônica', img: '1598555763574-dca77e10427e', alt: 'Sessão de acupuntura',
      text: 'Para dores difusas, fibromialgia, estresse e ansiedade, a acupuntura complementa a fisioterapia e ajuda o corpo a se regular.',
      list: ['Fibromialgia e dor crônica', 'Estresse e insônia', 'Complemento ao tratamento'], glow: [120, 260, 150] },
  };
  const zoneCard = $('#zoneCard');
  const glow = $('#figGlow');
  const setZone = (key) => {
    const z = ZONES[key]; if (!z) return;
    $$('.spot, .zone-chips button').forEach(b => b.classList.toggle('is-active', b.dataset.zone === key));
    glow.setAttribute('cx', z.glow[0]); glow.setAttribute('cy', z.glow[1]); glow.setAttribute('r', z.glow[2]);
    zoneCard.classList.add('is-swapping');
    const img = new Image(); img.src = UNS(z.img);
    const apply = () => {
      $('#zoneImg').src = img.src; $('#zoneImg').alt = z.alt;
      $('#zoneTag').textContent = z.tag; $('#zoneTitle').textContent = z.title; $('#zoneText').textContent = z.text;
      $('#zoneList').innerHTML = z.list.map(i => `<li>${i}</li>`).join('');
      $('#zoneCta').dataset.zoneCta = key;
      zoneCard.classList.remove('is-swapping');
    };
    setTimeout(() => (img.complete ? apply() : (img.onload = img.onerror = apply)), 300);
  };
  $$('.spot, .zone-chips button').forEach(b => b.addEventListener('click', () => setZone(b.dataset.zone)));
  // preload zone images
  window.addEventListener('load', () => Object.values(ZONES).forEach(z => { const i = new Image(); i.src = UNS(z.img); }));

  /* ---------------- WAVE: DOR → MOVIMENTO ---------------- */
  const wave = $('.wave'), waveLine = $('#waveLine'), waveDot = $('#waveDot');
  const N = 140, W = 1200, MID = 120;
  const seed = Array.from({ length: N + 1 }, (_, i) => Math.sin(i * 12.9898) * 43758.5453 % 1);
  const lerpColor = (a, b, t) => {
    const pa = a.match(/\w\w/g).map(h => parseInt(h, 16)), pb = b.match(/\w\w/g).map(h => parseInt(h, 16));
    return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, '0')).join('');
  };
  const drawWave = (p) => {
    const pts = [];
    for (let i = 0; i <= N; i++) {
      const x = (i / N) * W;
      const spike = (i % 7 === 3 ? 1 : 0) * (seed[i] > 0 ? 1 : -1) * 70;
      const jag = (i % 2 ? 1 : -1) * (30 + Math.abs(seed[i]) * 40) + spike;
      const smooth = Math.sin((i / N) * Math.PI * 3) * 46;
      const e = p * p * (3 - 2 * p);
      pts.push([x, MID + jag * (1 - e) + smooth * e]);
    }
    waveLine.setAttribute('d', 'M' + pts.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' L'));
    waveLine.style.stroke = lerpColor('C2305A', '8FBC4B', clamp(p * 1.2, 0, 1));
    const di = Math.round(p * N);
    waveDot.setAttribute('cx', pts[di][0]); waveDot.setAttribute('cy', pts[di][1]);
    const step = Math.min(3, Math.floor(p * 4.2));
    $$('.wave__steps li').forEach((li, i) => li.classList.toggle('is-on', i <= step));
  };
  const onWave = () => {
    const r = wave.getBoundingClientRect(), vh = window.innerHeight;
    const p = isMobile()
      ? clamp((vh * .75 - r.top) / (r.height * .8), 0, 1)
      : clamp(-r.top / (r.height - vh), 0, 1);
    drawWave(p);
  };
  window.addEventListener('scroll', onWave, { passive: true });
  window.addEventListener('resize', onWave);
  onWave();

  /* ---------------- JOURNEY (horizontal) ---------------- */
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(min-width: 769px)', () => {
      const track = $('#journeyTrack');
      const dist = () => track.scrollWidth - (window.innerWidth - track.getBoundingClientRect().left) + 40;
      const tween = gsap.to(track, {
        x: () => -Math.max(0, dist()), ease: 'none',
        scrollTrigger: {
          trigger: '.journey', pin: '.journey__pin', start: 'top top', end: () => '+=' + Math.max(600, dist()),
          scrub: 1, invalidateOnRefresh: true,
          onUpdate: self => { $('#journeyBar').style.width = (self.progress * 100) + '%'; }
        }
      });
      gsap.utils.toArray('.stage').forEach((s, i) => gsap.from(s, { y: i % 2 ? 60 : -30, opacity: .3, scrollTrigger: { trigger: s, containerAnimation: tween, start: 'left 95%', end: 'left 55%', scrub: true } }));
      return () => gsap.set(track, { clearProps: 'all' });
    });
    if (!reduce) {
      gsap.to('.final__bg img', { yPercent: -14, ease: 'none', scrollTrigger: { trigger: '.final', start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.from('.manifesto__img', { scale: .7, rotate: -8, scrollTrigger: { trigger: '.manifesto', start: 'top 85%', end: 'top 20%', scrub: true } });
      gsap.from('.kcard', { y: 80, opacity: 0, rotate: (i) => (i % 2 ? 4 : -4), stagger: .08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.kids__deck', start: 'top 80%' } });
    }
  }

  /* ---------------- KIDS TILT ---------------- */
  if (!isMobile()) $$('.kcard').forEach(c => {
    c.addEventListener('mousemove', e => {
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-6px)`;
    });
    c.addEventListener('mouseleave', () => { c.style.transform = ''; });
  });

  /* ---------------- UNITS ---------------- */
  const setUnit = (i) => {
    $$('.unit').forEach(u => u.classList.toggle('is-active', u.dataset.unit == i));
    $$('.pin').forEach(p => p.classList.toggle('is-active', p.dataset.unit == i));
  };
  $$('.unit__head').forEach(h => h.addEventListener('click', () => setUnit(h.parentElement.dataset.unit)));
  $$('.pin').forEach(p => p.addEventListener('click', () => setUnit(p.dataset.unit)));
  setUnit(0);

  /* ---------------- MANIFESTO WORDS ---------------- */
  const man = $('#manifesto');
  const accent = ['acolhimento,', 'respeito', 'profissionalismo.', 'humanista', 'excelência,', 'ama.'];
  man.innerHTML = man.textContent.trim().split(/\s+/).map(w => `<span class="w${accent.includes(w) ? ' w--accent' : ''}">${w}</span>`).join(' ');
  const mWords = $$('.w', man);
  const onMan = () => {
    const r = man.getBoundingClientRect(), vh = window.innerHeight;
    const p = clamp((vh * .85 - r.top) / (r.height + vh * .35), 0, 1);
    const lit = Math.round(p * mWords.length);
    mWords.forEach((w, i) => w.classList.toggle('is-lit', i < lit));
  };
  window.addEventListener('scroll', onMan, { passive: true });
  onMan();

  /* =========================================================
     FORMULÁRIO QUALIFICADOR
     ========================================================= */
  const modal = $('#modal'), stage = $('#qStage'), form = $('#quizForm');
  const btnNext = $('#qNext'), btnBack = $('#qBack'), done = $('#qDone');
  const qpFill = $('#qpFill'), ticket = $('.ticket');
  const qpLen = qpFill.getTotalLength();
  qpFill.style.strokeDasharray = qpLen;

  const UNITS = [
    { id: 'Asa Norte (SRTVN)', sub: 'Fisioterapia e especialidades', kids: false },
    { id: 'Kids Asa Norte', sub: 'Ed. Jaime Leal · STN', kids: true },
    { id: 'Kids Asa Sul', sub: 'Centro Clínico Advance · SGAS 915', kids: true },
    { id: 'Kids Taguatinga', sub: 'Ed. Led Office · QS 1', kids: true },
    { id: 'Kids Águas Claras', sub: 'Ed. Corporate · Rua 12 Norte', kids: true },
  ];
  const WHO = {
    mim: { t: 'Para mim', s: 'Dor, lesão, postura ou prevenção', icon: '<circle cx="12" cy="6" r="3"/><path d="M12 9v7M7 12l5-2 5 2M9 22l3-6 3 6"/>' },
    filho: { t: 'Meu filho(a)', s: 'Desenvolvimento, fala, comportamento', icon: '<circle cx="12" cy="7" r="4"/><path d="M10 7h.01M14 7h.01M10.5 9a2 2 0 0 0 3 0M7 22v-4a5 5 0 0 1 10 0v4"/>' },
    idoso: { t: 'Um familiar idoso', s: 'Equilíbrio, força e autonomia', icon: '<circle cx="11" cy="5" r="2.5"/><path d="M11 8v6l-3 8M11 14l3 8M8 11l3-2 3 3M18 11v11"/>' },
    gestante: { t: 'Gestação ou pós-parto', s: 'Pélvica, drenagem e bem-estar', icon: '<circle cx="11" cy="5" r="2.5"/><path d="M11 8c-2 2-2 6 0 8M11 8c4 1 6 5 3 8h-3M10 16l-1 6M13 16l1 6"/>' },
  };
  const KID_FOCUS = ['Fala e linguagem', 'Comportamento / TEA', 'Desenvolvimento motor', 'Seletividade alimentar', 'Questões sensoriais', 'Socialização', 'Aprendizagem', 'Ainda não sei'];
  const PLANS = ['Amil', 'Bradesco Saúde', 'Caixa', 'NotreDame', 'SulAmérica', 'Outro'];
  const QSPOTS = [['cabeca', 50, 11], ['mandibula', 58, 15.5], ['ombro', 29, 26], ['torax', 59, 31], ['coluna', 50, 41], ['pelve', 50, 51], ['maos', 22, 60], ['joelho', 40, 75]];
  const FIG_SVG = $('.figure__svg .figure__body').outerHTML;

  let S, step;
  const fresh = () => ({ quem: '', foco: [], dor: 3, tempo: '', idade: '', diag: '', unidade: '', tipo: 'Convênio', plano: '', periodo: [], nome: '', crianca: '', fone: '' });
  const STEPS = ['quem', 'foco', 'detalhe', 'unidade', 'atendimento', 'contato'];
  const isKid = () => S.quem === 'filho';
  const painWord = (v) => ['Sem dor', 'Leve', 'Leve', 'Incomoda', 'Incomoda', 'Moderada', 'Moderada', 'Forte', 'Forte', 'Muito forte', 'Insuportável'][v];

  const chipRow = (name, opts, sel, multi) => `<div class="chips" data-name="${name}" data-multi="${multi ? 1 : 0}">${opts.map(o => `<button type="button" class="chip${(multi ? sel.includes(o) : sel === o) ? ' is-picked' : ''}" data-v="${o}">${o}</button>`).join('')}</div>`;

  const VIEWS = {
    quem: () => `
      <p class="q__kicker">Passo 1 · Quem vamos cuidar</p>
      <h3 id="qTitle">Para quem é o <em>cuidado?</em></h3>
      <p class="q__sub">Cada resposta preenche sua ficha. No final, ela vai pronta para o nosso WhatsApp.</p>
      <div class="tiles">${Object.entries(WHO).map(([k, w]) => `
        <button type="button" class="tile${S.quem === k ? ' is-picked' : ''}" data-who="${k}">
          <svg viewBox="0 0 24 24">${w.icon}</svg><span><strong>${w.t}</strong><br><small>${w.s}</small></span>
        </button>`).join('')}</div>`,
    foco: () => isKid() ? `
      <p class="q__kicker">Passo 2 · O que chamou atenção</p>
      <h3 id="qTitle">O que tem <em>chamado sua atenção?</em></h3>
      <p class="q__sub">Pode marcar mais de uma opção.</p>
      ${chipRow('foco', KID_FOCUS, S.foco, true)}` : `
      <p class="q__kicker">Passo 2 · Mapa da dor</p>
      <h3 id="qTitle">Onde você <em>sente?</em></h3>
      <p class="q__sub">Toque no corpo ou nas opções. Pode marcar mais de uma.</p>
      <div class="qbody">
        <div class="qbody__fig"><svg viewBox="0 0 240 520" aria-hidden="true">${FIG_SVG}</svg>
          ${QSPOTS.map(([k, x, y]) => `<button type="button" class="qspot${S.foco.includes(ZONES[k].label) ? ' is-picked' : ''}" style="--x:${x}%;--y:${y}%" data-z="${ZONES[k].label}" aria-label="${ZONES[k].label}"></button>`).join('')}
        </div>
        ${chipRow('foco', [...Object.values(ZONES).map(z => z.label), 'Sem dor: quero prevenir'], S.foco, true)}
      </div>`,
    detalhe: () => isKid() ? `
      <p class="q__kicker">Passo 3 · Sobre a criança</p>
      <h3 id="qTitle">Conta um pouco <em>mais.</em></h3>
      <label class="q__label">Idade</label>
      ${chipRow('idade', ['0 a 2 anos', '3 a 5 anos', '6 a 10 anos', '11 anos ou mais'], S.idade)}
      <label class="q__label">Já existe diagnóstico?</label>
      ${chipRow('diag', ['Sim, com laudo', 'Em investigação', 'Ainda não'], S.diag)}` : `
      <p class="q__kicker">Passo 3 · Intensidade</p>
      <h3 id="qTitle">Quanto isso <em>incomoda</em> hoje?</h3>
      <div class="pain">
        <svg class="pain__face" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46"/><circle class="eye" cx="35" cy="40" r="5"/><circle class="eye" cx="65" cy="40" r="5"/><path id="mouth" d="M30 66 Q50 80 70 66"/></svg>
        <div><div class="pain__val"><span id="painVal">${S.dor}</span><small> /10</small></div><div class="pain__word" id="painWord">${painWord(S.dor)}</div></div>
      </div>
      <input class="range" type="range" min="0" max="10" step="1" value="${S.dor}" id="painRange" aria-label="Intensidade da dor de 0 a 10">
      <div class="range__ends"><span>sem dor</span><span>insuportável</span></div>
      <label class="q__label" style="margin-top:26px">Há quanto tempo?</label>
      ${chipRow('tempo', ['Começou agora', 'Algumas semanas', 'Alguns meses', 'Mais de 1 ano'], S.tempo)}`,
    unidade: () => {
      const list = isKid() ? [...UNITS.filter(u => u.kids), UNITS[0]] : UNITS;
      return `
      <p class="q__kicker">Passo 4 · Unidade</p>
      <h3 id="qTitle">Qual unidade fica <em>melhor</em> para você?</h3>
      <p class="q__sub">${isKid() ? 'As unidades Kids são dedicadas ao desenvolvimento infantil.' : 'A unidade Asa Norte (SRTVN) concentra a fisioterapia e as especialidades para adultos.'}</p>
      <div class="qunits">${list.map(u => `<button type="button" class="qunit${S.unidade === u.id ? ' is-picked' : ''}" data-u="${u.id}"><i></i><span><strong>${u.id}</strong><small>${u.sub}</small></span></button>`).join('')}
        <button type="button" class="qunit qunit--any${S.unidade === 'A mais próxima de mim' ? ' is-picked' : ''}" data-u="A mais próxima de mim"><i></i><span><strong>Tanto faz, a mais próxima</strong></span></button>
      </div>`;
    },
    atendimento: () => `
      <p class="q__kicker">Passo 5 · Atendimento</p>
      <h3 id="qTitle">Como prefere <em>ser atendido?</em></h3>
      <div class="toggle" id="tipoToggle"><span class="toggle__pill"></span><button type="button" data-t="Convênio" class="${S.tipo === 'Convênio' ? 'is-on' : ''}">Convênio</button><button type="button" data-t="Particular" class="${S.tipo === 'Particular' ? 'is-on' : ''}">Particular</button></div>
      <div id="planoWrap" ${S.tipo === 'Particular' ? 'hidden' : ''}><label class="q__label">Qual plano?</label>${chipRow('plano', PLANS, S.plano)}</div>
      <label class="q__label" style="margin-top:26px">Melhor período</label>
      ${chipRow('periodo', ['Manhã', 'Tarde', 'Noite', 'Sábado'], S.periodo, true)}`,
    contato: () => `
      <p class="q__kicker">Passo 6 · Último passo</p>
      <h3 id="qTitle">Para quem a gente <em>responde?</em></h3>
      <p class="q__sub">Seus dados são usados só para este atendimento.</p>
      <div class="field"><input id="fNome" type="text" placeholder=" " autocomplete="name" value="${S.nome}"><label for="fNome">Seu nome</label></div>
      ${isKid() ? `<div class="field"><input id="fCrianca" type="text" placeholder=" " value="${S.crianca}"><label for="fCrianca">Nome da criança (opcional)</label></div>` : ''}
      <div class="field"><input id="fFone" type="tel" inputmode="numeric" placeholder=" " autocomplete="tel" value="${S.fone}"><label for="fFone">WhatsApp com DDD</label></div>
      <p class="q__legal">Ao enviar, você concorda em ser contatado pela FisioeMov pelo WhatsApp.</p>`,
  };

  // cada validador devolve '' quando está tudo certo, ou a mensagem de erro
  const VALID = {
    quem: () => S.quem ? '' : 'Escolha uma opção para continuar.',
    foco: () => S.foco.length ? '' : 'Marque pelo menos uma opção.',
    detalhe: () => isKid() ? (S.idade && S.diag ? '' : 'Escolha a idade e se há diagnóstico.') : (S.tempo ? '' : 'Conta pra gente há quanto tempo.'),
    unidade: () => S.unidade ? '' : 'Escolha uma unidade.',
    atendimento: () => (S.tipo === 'Convênio' && !S.plano) ? 'Escolha o seu plano.' : (S.periodo.length ? '' : 'Escolha pelo menos um período.'),
    contato: () => {
      S.nome = $('#fNome').value.trim(); S.fone = $('#fFone').value.trim(); S.crianca = $('#fCrianca') ? $('#fCrianca').value.trim() : '';
      $('#fNome').parentElement.classList.toggle('is-bad', S.nome.length < 2);
      const d = S.fone.replace(/\D/g, '');
      $('#fFone').parentElement.classList.toggle('is-bad', d.length < 10 || d.length > 11);
      if (S.nome.length < 2) return 'Digite seu nome.';
      if (d.length < 10 || d.length > 11) return 'Digite um WhatsApp válido com DDD.';
      return '';
    },
  };

  const fill = (k, v) => {
    const dd = $(`[data-k="${k}"] dd`, ticket);
    const txt = v || '—';
    if (dd.textContent !== txt) { dd.textContent = txt; dd.classList.toggle('is-filled', !!v); }
  };
  const updateTicket = () => {
    fill('quem', S.quem ? WHO[S.quem].t : '');
    fill('foco', S.foco.join(', '));
    fill('detalhe', isKid() ? [S.idade, S.diag].filter(Boolean).join(' · ') : (S.tempo ? `Dor ${S.dor}/10 · ${S.tempo}` : ''));
    fill('unidade', S.unidade);
    fill('atendimento', S.tipo === 'Particular' ? 'Particular' : (S.plano ? `Convênio · ${S.plano}` : ''));
    fill('periodo', S.periodo.join(', '));
  };

  const render = (dir = 1) => {
    const key = STEPS[step];
    stage.innerHTML = `<div class="q">${VIEWS[key]()}<p class="q__error" id="qErr"></p></div>`;
    if (dir < 0) $('.q', stage).style.animationName = 'qin';
    $('#qCount').textContent = `${step + 1} / ${STEPS.length}`;
    qpFill.style.strokeDashoffset = qpLen * (1 - (step + 1) / STEPS.length);
    btnBack.style.visibility = step === 0 ? 'hidden' : 'visible';
    btnNext.textContent = step === STEPS.length - 1 ? 'Enviar para o WhatsApp' : 'Continuar';
    bindStep(key);
    updateTicket();
    $('.quiz').scrollTop = 0;
  };

  const bindStep = (key) => {
    $$('.tile', stage).forEach(t => t.addEventListener('click', () => {
      if (S.quem !== t.dataset.who) { S.foco = []; S.unidade = S.unidade && (t.dataset.who === 'filho') === isKid() ? S.unidade : ''; }
      S.quem = t.dataset.who;
      $$('.tile', stage).forEach(x => x.classList.toggle('is-picked', x === t));
      updateTicket();
      setTimeout(next, 380);
    }));
    $$('.chips', stage).forEach(row => {
      const name = row.dataset.name, multi = row.dataset.multi === '1';
      $$('.chip', row).forEach(c => c.addEventListener('click', () => {
        const v = c.dataset.v;
        if (multi) {
          const arr = S[name];
          if (v === 'Sem dor: quero prevenir' || v === 'Ainda não sei') S[name] = arr.includes(v) ? [] : [v];
          else { const i = arr.indexOf(v); i > -1 ? arr.splice(i, 1) : arr.push(v); S[name] = arr.filter(x => x !== 'Sem dor: quero prevenir' && x !== 'Ainda não sei'); }
          $$('.chip', row).forEach(x => x.classList.toggle('is-picked', S[name].includes(x.dataset.v)));
          $$('.qspot', stage).forEach(x => x.classList.toggle('is-picked', S.foco.includes(x.dataset.z)));
        } else {
          S[name] = v;
          $$('.chip', row).forEach(x => x.classList.toggle('is-picked', x === c));
        }
        $('#qErr').textContent = '';
        updateTicket();
      }));
    });
    $$('.qspot', stage).forEach(sp => sp.addEventListener('click', () => {
      const chip = $$('.chip', stage).find(c => c.dataset.v === sp.dataset.z);
      chip && chip.click();
    }));
    const range = $('#painRange');
    if (range) {
      const upd = () => {
        const v = +range.value; S.dor = v;
        $('#painVal').textContent = v; $('#painWord').textContent = painWord(v);
        const col = v <= 5 ? lerpColor('8FBC4B', 'F2B544', v / 5) : lerpColor('F2B544', 'C2305A', (v - 5) / 5);
        $('.pain__face').style.setProperty('--pc', col);
        $('#painWord').style.color = v > 6 ? '#94203F' : '#557F2C';
        const c = 80 - v * 2.6; // curve of the mouth
        $('#mouth').setAttribute('d', `M30 ${66 + v * .6} Q50 ${c} 70 ${66 + v * .6}`);
        updateTicket();
      };
      range.addEventListener('input', upd); upd();
    }
    $$('.qunit', stage).forEach(u => u.addEventListener('click', () => {
      S.unidade = u.dataset.u;
      $$('.qunit', stage).forEach(x => x.classList.toggle('is-picked', x === u));
      updateTicket();
    }));
    const tog = $('#tipoToggle');
    if (tog) {
      const pill = $('.toggle__pill', tog);
      const place = () => { const on = $('.is-on', tog); pill.style.width = on.offsetWidth + 'px'; pill.style.transform = `translateX(${on.offsetLeft - 6}px)`; };
      $$('button', tog).forEach(b => b.addEventListener('click', () => {
        S.tipo = b.dataset.t; if (S.tipo === 'Particular') S.plano = '';
        $$('button', tog).forEach(x => x.classList.toggle('is-on', x === b));
        $('#planoWrap').hidden = S.tipo === 'Particular';
        $$('#planoWrap .chip').forEach(x => x.classList.remove('is-picked'));
        place(); updateTicket();
      }));
      requestAnimationFrame(place);
    }
    const fone = $('#fFone');
    if (fone) {
      fone.addEventListener('input', () => {
        let d = fone.value.replace(/\D/g, '').slice(0, 11);
        fone.value = d.length > 6 ? `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}` : d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : d;
      });
      setTimeout(() => $('#fNome').focus({ preventScroll: true }), 400);
    }
  };

  const go = (to) => {
    const dir = to > step ? 1 : -1;
    const q = $('.q', stage);
    if (q) q.classList.add('is-leaving');
    setTimeout(() => { step = to; render(dir); }, 260);
  };
  const next = () => {
    const err = VALID[STEPS[step]]();
    if (err) { $('#qErr').textContent = err; $('.q', stage).animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }], { duration: 300 }); return; }
    if (step < STEPS.length - 1) go(step + 1); else finish();
  };

  const buildMsg = () => {
    const L = ['Olá, FisioeMov! Vim pelo site e gostaria de agendar uma avaliação.', ''];
    L.push(`*Nome:* ${S.nome}`, `*WhatsApp:* ${S.fone}`);
    L.push(`*Para:* ${WHO[S.quem].t}${S.crianca ? ` (${S.crianca})` : ''}`);
    L.push(`*${isKid() ? 'Pontos de atenção' : 'Região / foco'}:* ${S.foco.join(', ')}`);
    if (isKid()) L.push(`*Idade:* ${S.idade}`, `*Diagnóstico:* ${S.diag}`);
    else L.push(`*Intensidade:* ${S.dor}/10 (${painWord(S.dor)})`, `*Há quanto tempo:* ${S.tempo}`);
    L.push(`*Unidade:* ${S.unidade}`, `*Atendimento:* ${S.tipo === 'Particular' ? 'Particular' : 'Convênio ' + S.plano}`, `*Período:* ${S.periodo.join(', ')}`);
    return L.join('\n');
  };
  const finish = () => {
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(buildMsg())}`;
    $('#doneWhats').href = url;
    $('#doneName').textContent = S.nome.split(' ')[0];
    window.open(url, '_blank', 'noopener');
    form.hidden = true; $('.quiz__progress').hidden = true;
    done.hidden = false;
    // re-trigger check animation
    const chk = $('.done__check', done); chk.replaceWith(chk.cloneNode(true));
    ticket.classList.add('is-signed');
  };

  const reset = (preset = {}) => {
    S = fresh(); step = 0;
    if (preset.who) S.quem = preset.who;
    if (preset.unit) S.unidade = preset.unit;
    if (preset.zone && ZONES[preset.zone]) { S.quem = 'mim'; S.foco = [ZONES[preset.zone].label]; }
    $$('dd', ticket).forEach(d => { d.textContent = '—'; d.classList.remove('is-filled'); });
    ticket.classList.remove('is-signed');
    form.hidden = false; $('.quiz__progress').hidden = false; done.hidden = true;
    render();
  };

  let lastFocus;
  const openModal = (preset) => {
    lastFocus = document.activeElement;
    reset(preset);
    modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    setTimeout(() => $('.modal__close').focus({ preventScroll: true }), 50);
  };
  const closeModal = () => {
    modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
  };

  document.addEventListener('click', (e) => {
    const b = e.target.closest('.js-open-form');
    if (!b) return;
    e.preventDefault();
    openModal({ who: b.dataset.presetWho, unit: b.dataset.presetUnit, zone: b.dataset.zoneCta });
  });
  $$('[data-close]', modal).forEach(b => b.addEventListener('click', closeModal));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal(); });
  form.addEventListener('submit', e => { e.preventDefault(); next(); });
  btnBack.addEventListener('click', () => step > 0 && go(step - 1));
  $('#doneRedo').addEventListener('click', () => reset());
})();
