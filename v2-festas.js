// Tema PROVISÓRIO de fim de ano do V2 (Natal + Feliz 2027). Só visual: não lê nem altera dado nenhum.
// Desliga sozinho a partir de 07/01/2027. Para tirar antes: apagar a linha <script src="v2-festas.js"> do v2.html.
(function () {
  try {
    if (new Date() >= new Date(2027, 0, 7)) return;
    var topo = document.querySelector('header.brand'), dentro = document.querySelector('.brand-in');
    if (!topo || !dentro) return;
    var calmo = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

    var css = document.createElement('style');
    css.textContent =
      '.stbar{background:#0d3b26!important}' +
      'header.brand{background:linear-gradient(100deg,#6d0f1a 0%,#9c1826 45%,#0f5132 100%)!important;position:relative}' +
      'header.brand .menubar{background:#0b4128!important}' +
      'header.brand .brand-in{position:relative;overflow:hidden}' +
      '.fx-msg{display:flex;align-items:center;gap:10px;margin:0 auto;padding:6px 18px;border:1px solid rgba(255,215,106,.75);border-radius:999px;background:rgba(0,0,0,.24);color:#ffe08a;font:800 1rem "Plus Jakarta Sans",Arial,sans-serif;white-space:nowrap;cursor:pointer;position:relative;z-index:2}' +
      '.fx-msg:hover{background:rgba(0,0,0,.4)}.fx-msg:focus-visible{outline:3px solid #ffe08a;outline-offset:2px}' +
      '.fx-neve{position:absolute;top:-16px;color:#fff;opacity:.6;pointer-events:none;z-index:1;animation:fxCai linear infinite}' +
      '@keyframes fxCai{to{transform:translate(18px,170px) rotate(200deg)}}' +
      '.fx-luzes{height:26px;position:relative;overflow:hidden;background:#fff;pointer-events:none}' +
      '.fx-luzes svg{position:absolute;left:0;top:0}' +
      '.fx-luzes .b{animation:fxPisca 1.8s ease-in-out infinite}' +
      '@keyframes fxPisca{50%{opacity:.35}}' +
      '#fxFogos{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999}' +
      '#fxTexto{position:fixed;left:0;right:0;top:34%;text-align:center;pointer-events:none;z-index:10000;color:#fff;font:800 clamp(2rem,6vw,4.4rem) "Plus Jakarta Sans",Arial,sans-serif;text-shadow:0 2px 0 #9c1826,0 4px 26px rgba(0,0,0,.65);transition:opacity .8s;opacity:0}' +
      '#fxTexto small{display:block;font-size:.34em;font-weight:700;margin-top:6px;color:#ffe08a}' +
      '@media (max-width:900px){.fx-msg{font-size:.8rem;padding:5px 11px}.fx-msg .fx-n{display:none}}' +
      '@media (max-width:600px){.fx-msg{margin:0 0 0 auto;white-space:normal}}' +
      '@media (prefers-reduced-motion:reduce){.fx-neve{display:none}.fx-luzes .b{animation:none}}' +
      '@media print{.fx-msg,.fx-neve,.fx-luzes,#fxFogos,#fxTexto{display:none!important}}';
    document.head.appendChild(css);

    // mensagem no topo (clicar solta os fogos de novo)
    var msg = document.createElement('button');
    msg.type = 'button'; msg.className = 'fx-msg'; msg.title = 'Soltar os fogos';
    msg.innerHTML = '<span aria-hidden="true">🎄</span><span><span class="fx-n">Feliz Natal e </span>Feliz 2027!</span><span aria-hidden="true">🎆</span>';
    var titulo = dentro.querySelector('.ab-title');
    if (titulo && titulo.parentNode === dentro) titulo.insertAdjacentElement('afterend', msg); else dentro.appendChild(msg);
    msg.addEventListener('click', function () { fogos(5000); });

    // neve, só dentro do topo
    if (!calmo) for (var i = 0; i < 16; i++) {
      var n = document.createElement('span'); n.className = 'fx-neve'; n.textContent = '❄'; n.setAttribute('aria-hidden', 'true');
      n.style.left = (18 + i * 5.1) + '%'; n.style.fontSize = (8 + (i * 7) % 9) + 'px';
      n.style.animationDuration = (6 + (i * 5) % 6) + 's'; n.style.animationDelay = -((i * 3.7) % 11) + 's';
      dentro.appendChild(n);
    }

    // pisca-pisca embaixo do menu
    var luz = document.createElement('div'); luz.className = 'fx-luzes'; luz.setAttribute('aria-hidden', 'true');
    var cores = ['#d02a2a', '#ffc20e', '#16884a', '#1f6fd0'], s = '', L = 3840, v = 48;
    for (var x = 0, k = 0; x < L; x += v, k++) {
      s += '<path d="M' + x + ' 2 Q' + (x + v / 2) + ' 16 ' + (x + v) + ' 2" fill="none" stroke="#0b4128" stroke-width="1.6"/>' +
        '<g class="b" style="animation-delay:' + (-(k % 4) * .45) + 's"><rect x="' + (x + v / 2 - 2.5) + '" y="8" width="5" height="4" fill="#0b4128"/>' +
        '<ellipse cx="' + (x + v / 2) + '" cy="17" rx="4.6" ry="6.4" fill="' + cores[k % 4] + '"/></g>';
    }
    luz.innerHTML = '<svg width="' + L + '" height="26">' + s + '</svg>';
    topo.insertAdjacentElement('afterend', luz);

    // fogos: canvas por cima, sem bloquear clique, some sozinho
    var rodando = false;
    function fogos(ms) {
      if (rodando || calmo) return; rodando = true;
      var c = document.createElement('canvas'); c.id = 'fxFogos';
      var t = document.createElement('div'); t.id = 'fxTexto'; t.innerHTML = 'Feliz 2027!<small>Secretaria Técnica · Alpitel Energy</small>';
      document.body.appendChild(c); document.body.appendChild(t);
      var W = c.width = innerWidth, H = c.height = innerHeight, g = c.getContext('2d'), P = [], ini = performance.now(), prox = 0, ant = ini;
      var tons = ['#ffc20e', '#ff5a5a', '#35c46f', '#4aa3ff', '#ff8ad8', '#ff9f1c'];
      requestAnimationFrame(function () { t.style.opacity = 1; });
      function quadro(agora) {
        var d = agora - ini, f = Math.min(3, (agora - ant) / 16.7); ant = agora;
        g.clearRect(0, 0, W, H);
        if (d < ms) { g.fillStyle = 'rgba(0,20,45,' + (.5 * Math.min(1, d / 500, (ms - d) / 900 + .05)) + ')'; g.fillRect(0, 0, W, H); }
        if (d < ms - 900 && agora > prox) {
          prox = agora + 330;
          var cx = W * (.1 + .8 * Math.random()), cy = H * (.1 + .5 * Math.random()), cor = tons[Math.random() * tons.length | 0];
          for (var i = 0; i < 64; i++) { var a = i / 64 * 6.283, r = 2 + Math.random() * 4.6; P.push({ x: cx, y: cy, vx: Math.cos(a) * r, vy: Math.sin(a) * r, v: 1, c: i % 5 ? cor : '#fff' }); }
        }
        P = P.filter(function (p) { return p.v > 0; });
        P.forEach(function (p) { p.x += p.vx * f; p.y += p.vy * f; p.vy += .055 * f; p.vx *= .985; p.v -= .014 * f; g.globalAlpha = Math.max(0, p.v); g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, 2.6, 0, 6.283); g.fill(); });
        g.globalAlpha = 1;
        if (d > ms - 900) t.style.opacity = 0;
        if (d < ms || P.length) requestAnimationFrame(quadro); else { c.remove(); t.remove(); rodando = false; }
      }
      requestAnimationFrame(quadro);
    }
    // sozinho: uma vez por dia em cada computador, para não atrapalhar o serviço
    var hoje = new Date().toDateString(), viu = '';
    try { viu = localStorage.getItem('fxFogos') || ''; localStorage.setItem('fxFogos', hoje); } catch (e) {}
    if (viu !== hoje) setTimeout(function () { fogos(5000); }, 700);
  } catch (e) { /* enfeite nunca pode derrubar o V2 */ }
})();
