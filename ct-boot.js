/* Crystal Tokyo - avvio (tentativiwot.forumfree.it). Codice di Skylark. Tutti i diritti riservati.
   Si carica per primo dal riquadro "in cima": prepara i dati salvati, il tema e l'ingresso riservato
   (per chi non ha un account: il Palazzo di Cristallo chiuso nel suo guscio, con la crepa di luce). */
(function () {
  /* I dati salvati nel browser prendono il prefisso "ct:", cosi' non si mescolano con quelli
     di altri forum sulle pagine condivise di msg.forumfree.it */
  try {
    var P = /^(wg|al|olf)[-_]/, S = Storage.prototype;
    ['getItem', 'setItem', 'removeItem'].forEach(function (m) {
      var o = S[m];
      S[m] = function (k) {
        var a = [].slice.call(arguments);
        if (typeof k === 'string' && P.test(k)) a[0] = 'ct:' + k;
        return o.apply(this, a);
      };
    });
  } catch (e) {}
  var H = document.documentElement;
  /* segnale per la base di emergenza in "Colori e stili": la grafica completa e' arrivata */
  H.classList.add('olf-skin', 'ct-skin');
  /* tema: Mezzanotte (predefinito, scuro) o Perla (chiaro) */
  try { if (localStorage.getItem('wg-theme') === 'light') H.classList.add('wg-light'); } catch (e) {}
  /* ingresso riservato: chi non ha un account vede solo il Palazzo sigillato */
  var b = document.body;
  if (!b || !/(^|\s)guest(\s|$)/.test(b.className)) return;
  if (/[?&]act=(Login|Reg|Lost_?Pass|Activate|Privacy)/i.test(location.search)) return;
  H.classList.add('al-locked');
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css = document.createElement('style');
  css.textContent =
    '#al-gate{display:none}' +
    'html.al-locked body>*:not(#al-gate){display:none!important}' +
    'html.al-locked body{overflow:hidden!important;padding:0!important;background:#07060b!important}' +
    'html.al-locked body::before,html.al-locked body::after{content:none!important}' +
    'html.al-locked #al-gate{display:block;position:fixed;inset:0;z-index:9;overflow:hidden;background:#07060b;font-family:"Instrument Sans","Segoe UI",Arial,sans-serif;color:#fbf9ff}' +
    /* la citta' di notte */
    '#al-gate .sg-city{position:absolute;inset:-20px;background:url("https://images.unsplash.com/photo-1691334016976-d36da0a28a7b?w=1800&q=60&auto=format&fit=crop") center 60%/cover no-repeat;filter:saturate(.7) blur(2px) brightness(.32) contrast(1.1)}' +
    '#al-gate .sg-city::after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse 40% 55% at 50% 48%,rgba(255,194,223,.18),transparent 70%),radial-gradient(ellipse 120% 90% at 50% 50%,transparent 40%,rgba(0,0,0,.85))}' +
    '#al-gate canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}' +
    /* il guscio: una sfera di cristallo opaco, con la crepa che si allarga */
    '#al-gate .sg-shell{position:absolute;left:50%;top:50%;width:min(520px,88vw);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;overflow:hidden;background:radial-gradient(circle at 34% 28%,rgba(255,255,255,.5),rgba(255,255,255,.06) 32%,rgba(255,255,255,.02) 60%),radial-gradient(circle at 50% 55%,rgba(30,26,44,.92),rgba(12,11,18,.97) 70%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.28),inset 0 0 60px rgba(255,194,223,.18),0 0 0 10px rgba(255,255,255,.03),0 40px 100px rgba(0,0,0,.8),0 0 120px rgba(255,194,223,.2);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}' +
    '#al-gate .sg-shell::before{content:"";position:absolute;inset:-2px;border-radius:50%;background:conic-gradient(from 0deg,#ffc2df,#d4c3ff,#a9d6ff,#b6f3e6,#ffe2bd,#ffc2df);-webkit-mask:radial-gradient(circle,transparent 0 calc(50% - 2px),#000 calc(50% - 1px));mask:radial-gradient(circle,transparent 0 calc(50% - 2px),#000 calc(50% - 1px));opacity:.85;animation:sg-spin 12s linear infinite}' +
    '@keyframes sg-spin{to{transform:rotate(360deg)}}' +
    '#al-gate .sg-crack{position:absolute;inset:0;width:100%;height:100%;z-index:2;fill:none;stroke:#fff;stroke-width:1.4;stroke-linejoin:bevel;filter:drop-shadow(0 0 3px #fff) drop-shadow(0 0 10px #ffc2df) drop-shadow(0 0 22px #a9d6ff);stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 2.4s cubic-bezier(.6,.05,.3,1) .3s;pointer-events:none}' +
    '#al-gate.is-open .sg-crack{stroke-dashoffset:0}' +
    '#al-gate .sg-in{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:13% 12%;text-align:center;opacity:.1;filter:blur(3px);transition:opacity 1.2s .9s,filter 1.2s .9s}' +
    '#al-gate.is-open .sg-in{opacity:1;filter:none}' +
    '#al-gate .sg-k{margin:0 0 14px;padding:7px 13px 6px;border-radius:999px;background:linear-gradient(115deg,#ffc2df,#d4c3ff 30%,#a9d6ff 55%,#b6f3e6 78%,#ffe2bd);font:700 9.5px/1 "Space Mono","Courier New",monospace;letter-spacing:.16em;text-transform:uppercase;color:#1b1020}' +
    '#al-gate h1{margin:0;font:800 clamp(36px,8vw,64px)/.86 Syne,"Arial Black",sans-serif;letter-spacing:-.04em;text-transform:uppercase;background:linear-gradient(180deg,#fff 0,#e4e6f0 38%,#9a9db2 52%,#f6f6fb 68%,#cfd2e0);-webkit-background-clip:text;background-clip:text;color:transparent}' +
    '#al-gate h1 em{display:block;margin-top:2px;font:400 .86em/1 "Instrument Serif",Georgia,serif;font-style:italic;letter-spacing:-.02em;text-transform:none;background:linear-gradient(115deg,#ffc2df,#d4c3ff 30%,#a9d6ff 55%,#b6f3e6 78%,#ffe2bd);-webkit-background-clip:text;background-clip:text;color:transparent}' +
    '#al-gate p.sg-t{margin:18px auto 22px;max-width:330px;font:400 14.5px/1.6 "Instrument Sans","Segoe UI",Arial,sans-serif;color:rgba(251,249,255,.82)}' +
    '#al-gate .sg-act{display:flex;gap:10px;justify-content:center;width:100%}' +
    '#al-gate a.sg-btn{flex:1;max-width:160px;display:inline-block;padding:14px 14px 13px;border-radius:999px;font:400 10.5px/1 "Space Mono","Courier New",monospace;letter-spacing:.14em;text-transform:uppercase;text-decoration:none;box-shadow:inset 0 0 0 1px rgba(255,255,255,.3);color:#fbf9ff;background:rgba(255,255,255,.06);transition:box-shadow .25s}' +
    '#al-gate a.sg-btn.is-main{background:linear-gradient(115deg,#ffc2df,#d4c3ff 30%,#a9d6ff 55%,#b6f3e6 78%,#ffe2bd);box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 10px 26px -10px rgba(242,167,208,.9);color:#1b1020;font-weight:700}' +
    '#al-gate a.sg-btn:hover{box-shadow:inset 0 0 0 1px #fff,0 0 24px rgba(242,167,208,.55)}' +
    '#al-gate small.sg-f{display:block;margin-top:20px;font:400 9px/1.6 "Space Mono","Courier New",monospace;letter-spacing:.14em;text-transform:uppercase;color:rgba(251,249,255,.45)}' +
    '#al-gate .sg-tap{position:absolute;z-index:6;left:50%;bottom:4vh;transform:translateX(-50%);font:400 18px/1 "Instrument Serif",Georgia,serif;font-style:italic;color:rgba(255,213,234,.75);white-space:nowrap;transition:opacity .6s}' +
    '#al-gate.is-open .sg-tap{opacity:0}' +
    '@media (max-width:560px){#al-gate .sg-in{padding:14% 10%}#al-gate .sg-act{flex-direction:column;align-items:center}#al-gate a.sg-btn{width:100%;max-width:220px}#al-gate p.sg-t{font-size:13px;margin:12px auto 16px}#al-gate .sg-tap{white-space:normal;width:90%;text-align:center}}' +
    '@media (prefers-reduced-motion:reduce){#al-gate .sg-in,#al-gate .sg-crack{transition:none}#al-gate .sg-shell::before{animation:none}}';
  document.head.appendChild(css);
  var g = document.createElement('div');
  g.id = 'al-gate';
  g.innerHTML = '<div class="sg-city"></div><canvas></canvas>' +
    '<div class="sg-shell">' +
    '<svg class="sg-crack" viewBox="0 0 100 100" aria-hidden="true"><path pathLength="1" d="M60 0 55 14 62 21 52 36 58 42 48 60 54 66 46 82 51 88 47 100"/></svg>' +
    '<div class="sg-in"><p class="sg-k">Il Palazzo &middot; sigillato</p>' +
    '<h1>Crystal<em>Tokyo</em></h1>' +
    '<p class="sg-t">Un anno fa il Cristallo d&rsquo;Argento si &egrave; incrinato e il Palazzo si &egrave; chiuso nel suo guscio. Sotto la Cupola, intanto, si accendono stelle nuove. Per entrare basta un account ForumFree: accedi, oppure registrati.</p>' +
    '<div class="sg-act"><a class="sg-btn is-main" href="/?act=Login">Accedi</a>' +
    '<a class="sg-btn" href="https://accounts.forumfree.it/?act=Reg&amp;cid=1087233">Registrati</a></div>' +
    '<small class="sg-f">gdr play by forum &middot; anno 3027 &middot; personaggi originali</small></div>' +
    '</div>' +
    '<p class="sg-tap">tocca il cristallo&hellip;</p>';
  b.appendChild(g);
  /* le Schegge che cadono lente */
  var cv = g.querySelector('canvas'), ctx = cv.getContext('2d'), W = 0, Hh = 0, A = [];
  var C = ['255,194,223', '212,195,255', '169,214,255', '182,243,230', '255,255,255'];
  function size() { W = cv.width = innerWidth; Hh = cv.height = innerHeight; }
  size();
  addEventListener('resize', size);
  for (var i = 0; i < 70; i++) A.push({ x: Math.random(), y: Math.random(), v: .0003 + Math.random() * .0008, s: .6 + Math.random() * 1.8, w: Math.random() * 6.28, c: C[i % C.length] });
  function loop() {
    ctx.clearRect(0, 0, W, Hh);
    A.forEach(function (p) {
      p.y += p.v; p.w += .03;
      if (p.y > 1.05) p.y = -.05;
      var a = .2 + .5 * Math.abs(Math.sin(p.w));
      ctx.save();
      ctx.translate(p.x * W, p.y * Hh);
      ctx.rotate(p.w * .2);
      ctx.fillStyle = 'rgba(' + p.c + ',' + a + ')';
      ctx.beginPath();
      ctx.moveTo(0, -p.s * 2); ctx.lineTo(p.s * .7, 0); ctx.lineTo(0, p.s * 2); ctx.lineTo(-p.s * .7, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });
    if (!RM) requestAnimationFrame(loop);
  }
  loop();
  function open() { g.classList.add('is-open'); }
  if (RM) open(); else setTimeout(open, 900);
  g.addEventListener('click', open);
})();
