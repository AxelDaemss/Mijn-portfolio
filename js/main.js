// Zonder JavaScript staat alles op de pagina. Met JavaScript komt het spel erbij
document.documentElement.classList.remove('geen-js');

// Laadt een beeld niet, dan staat er wat erop te zien was, in plaats van een leeg vak
(() => {
  function fout(img){
    if (img.closest('[aria-hidden="true"]')){ img.hidden = true; return; }
    let melding = img.nextElementSibling;
    if (!melding || !melding.classList.contains('beeld-fout')){
      melding = document.createElement('p');
      melding.className = 'beeld-fout';
      img.after(melding);
    }
    melding.textContent = 'Deze afbeelding kon niet worden geladen. Beschrijving: ' + img.alt;
    melding.hidden = false;
    img.hidden = true;
  }
  function gelukt(img){
    img.hidden = false;
    const melding = img.nextElementSibling;
    if (melding && melding.classList.contains('beeld-fout')) melding.hidden = true;
  }
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', () => fout(img));
    img.addEventListener('load', () => gelukt(img));
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) fout(img);
  });
})();

(() => {
  // Het spel staat alleen op de startpagina
  const canvas = document.getElementById('spel');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const overlay = document.getElementById('overlay');
  const ovTitel = document.getElementById('ov-titel');
  const ovTekst = document.getElementById('ov-tekst');
  const ovKnoppen = document.getElementById('ov-knoppen');
  const status = document.getElementById('spel-status');
  const stil = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Kan de browser het canvas niet tekenen, dan verwijst het blok naar het echte spel
  if (!ctx){
    ovTekst.textContent = 'Je browser kan dit spel niet weergeven. Het volledige spel staat online.';
    ovKnoppen.innerHTML = '<a class="knop zon" href="https://mind-rush.vercel.app" target="_blank" rel="noopener">Speel het echte spel</a>';
    return;
  }

  const VRAGEN = [
    {q:'Waar studeer ik?', a:['Thomas More Geel','KU Leuven','Howest'], c:0},
    {q:'Waarmee tekende ik MindRush?', a:['Excel','Canvas API','Paint'], c:1},
    {q:'Met hoeveel mensen bouwden we MindRush?', a:['Alleen','Met twee','Met vier'], c:2},
    {q:'Welke stack gebruikt MPI?', a:['TALL','MERN','LAMP'], c:0},
    {q:'Wat opent mijn slimme deur?', a:['Een sleutel','Je stem','Een app'], c:1},
  ];
  // Kleuren en lettertype komen uit css/tokens.css
  const tokens = getComputedStyle(document.documentElement);
  const token = naam => tokens.getPropertyValue(naam).trim();
  const KLEUR = {
    ink: token('--color-text'), violet: token('--color-accent'), diep: token('--color-game-bg'),
    zon: token('--color-highlight'), mint: token('--color-correct'), roze: token('--color-wrong'),
    wit: token('--color-bg'), stippen: token('--color-game-dots'), balk: token('--color-game-track')
  };
  const FONT = token('--font-heading');
  const W = 800, H = 640, TIJD = 12;
  let staat = 'intro', vraag = 0, levens = 5, juist = 0, tijd = TIJD, onkwetsbaar = 0, feedback = null;
  const speler = {x:W/2, y:H/2, r:18, tx:W/2, ty:H/2};
  const toetsen = {};
  let obstakels = [];

  function maakObstakels(){
    const kleuren = [KLEUR.zon, KLEUR.mint, KLEUR.roze, KLEUR.zon];
    obstakels = kleuren.map((k,i) => ({
      x: 120 + i*180, y: 210 + (i%2)*120, r: 22 + (i%2)*6,
      vx: (i%2 ? -1 : 1) * (110 + i*25), vy: (i%3 ? 1 : -1) * 70,
      vorm: i%2 ? 'blok' : 'bol', kleur:k, hoek:0
    }));
  }
  const vakken = () => [0,1,2].map(i => ({x: 24 + i*256, y: H-128, w: 240, h: 104}));

  function zeg(t){ status.textContent = t; }

  function start(){
    vraag = 0; levens = 5; juist = 0; tijd = TIJD; onkwetsbaar = 0; feedback = null;
    speler.x = speler.tx = W/2; speler.y = speler.ty = H/2 - 20;
    maakObstakels(); staat = 'spel'; overlay.hidden = true; canvas.focus();
    zeg('Vraag 1: ' + VRAGEN[0].q + ' Antwoorden: 1 ' + VRAGEN[0].a[0] + ', 2 ' + VRAGEN[0].a[1] + ', 3 ' + VRAGEN[0].a[2]);
    laatst = performance.now(); requestAnimationFrame(lus);
  }

  function antwoord(i){
    if (staat !== 'spel') return;
    const v = VRAGEN[vraag], ok = i === v.c;
    if (ok){ levens = Math.min(levens + 1, 9); juist++; } else levens--;
    feedback = {i, ok, t:1.1};
    staat = 'feedback';
    zeg(ok ? 'Juist! Je krijgt er een leven bij.' : 'Fout. Het juiste antwoord was ' + v.a[v.c] + '.');
  }

  function volgende(){
    vraag++;
    if (levens <= 0 || vraag >= VRAGEN.length) return einde();
    tijd = TIJD; feedback = null; staat = 'spel';
    speler.x = speler.tx = W/2; speler.y = speler.ty = H/2 - 20;
    const v = VRAGEN[vraag];
    zeg('Vraag ' + (vraag+1) + ': ' + v.q + ' Antwoorden: 1 ' + v.a[0] + ', 2 ' + v.a[1] + ', 3 ' + v.a[2]);
  }

  function einde(){
    staat = 'einde';
    const gewonnen = levens > 0;
    ovTitel.textContent = gewonnen ? `${juist} van de ${VRAGEN.length} juist` : 'Geen levens meer';
    ovTekst.textContent = gewonnen ? `Je eindigt met ${levens} levens. Het echte MindRush heeft een beheermodule voor leerkrachten en vragen uit Firebase.` : 'De blokjes waren sneller. Probeer opnieuw of speel het volledige spel.';
    ovKnoppen.innerHTML = '<button class="knop zon" type="button" id="opnieuw">Speel opnieuw</button><a class="knop licht" href="https://mind-rush.vercel.app" target="_blank" rel="noopener">Speel het echte spel</a>';
    document.getElementById('opnieuw').addEventListener('click', start);
    overlay.hidden = false; zeg(ovTitel.textContent + '. ' + ovTekst.textContent);
    teken();
  }

  let laatst = 0;
  function lus(nu){
    if (staat === 'einde' || staat === 'intro') return;
    const dt = Math.min((nu - laatst)/1000, .05); laatst = nu;
    if (!document.hidden) { stap(dt); teken(); }
    requestAnimationFrame(lus);
  }

  function stap(dt){
    if (staat === 'feedback'){ feedback.t -= dt; if (feedback.t <= 0) volgende(); return; }
    tijd -= dt;
    if (tijd <= 0){ levens--; feedback = {i:-1, ok:false, t:1.1}; staat = 'feedback'; zeg('De tijd is om. Dat kost een leven.'); return; }
    const snel = 420;
    if (toetsen.ArrowLeft) speler.tx -= snel*dt; if (toetsen.ArrowRight) speler.tx += snel*dt;
    if (toetsen.ArrowUp) speler.ty -= snel*dt; if (toetsen.ArrowDown) speler.ty += snel*dt;
    speler.tx = Math.max(speler.r, Math.min(W - speler.r, speler.tx));
    speler.ty = Math.max(110, Math.min(H - speler.r, speler.ty));
    speler.x += (speler.tx - speler.x) * Math.min(1, dt*12);
    speler.y += (speler.ty - speler.y) * Math.min(1, dt*12);
    onkwetsbaar = Math.max(0, onkwetsbaar - dt);
    const tempo = stil ? .35 : 1;
    for (const o of obstakels){
      o.x += o.vx*dt*tempo; o.y += o.vy*dt*tempo; o.hoek += dt*2*tempo;
      if (o.x < o.r || o.x > W - o.r) o.vx *= -1;
      if (o.y < 120 + o.r || o.y > H - 150 - o.r) o.vy *= -1;
      if (!onkwetsbaar && Math.hypot(o.x - speler.x, o.y - speler.y) < o.r + speler.r - 4){
        levens--; onkwetsbaar = 1.4; zeg('Botsing! Dat kost een leven.');
        if (levens <= 0) return einde();
      }
    }
    vakken().forEach((v,i) => { if (speler.y > v.y + 10 && speler.x > v.x && speler.x < v.x + v.w) antwoord(i); });
  }

  function rond(x,y,w,h,r){ ctx.beginPath(); ctx.roundRect(x,y,w,h,r); }
  function hart(x,y,s,k){
    ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.beginPath();
    ctx.moveTo(10,17); ctx.bezierCurveTo(10,17,1,11.5,1,6); ctx.arc(5.5,6,4.5,Math.PI,0); ctx.arc(14.5,6,4.5,Math.PI,0); ctx.bezierCurveTo(19,11.5,10,17,10,17);
    ctx.fillStyle = k; ctx.fill(); ctx.lineWidth = 1.6; ctx.strokeStyle = KLEUR.ink; ctx.stroke(); ctx.restore();
  }
  function tekstPas(t, x, y, maxW, grootte){
    let g = grootte; ctx.font = `700 ${g}px ${FONT}`;
    while (ctx.measureText(t).width > maxW && g > 16){ g -= 1; ctx.font = `700 ${g}px ${FONT}`; }
    ctx.fillText(t, x, y);
  }

  function teken(){
    ctx.clearRect(0,0,W,H);
    ctx.fillStyle = KLEUR.diep; ctx.fillRect(0,0,W,H);
    ctx.fillStyle = KLEUR.stippen;
    for (let x = 20; x < W; x += 40) for (let y = 20; y < H; y += 40){ ctx.beginPath(); ctx.arc(x,y,2,0,7); ctx.fill(); }
    const v = VRAGEN[Math.min(vraag, VRAGEN.length-1)];
    // vraagbalk
    rond(24,24,W-48,64,18); ctx.fillStyle = KLEUR.wit; ctx.fill();
    ctx.fillStyle = KLEUR.violet; ctx.font = `800 18px ${FONT}`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    ctx.fillText(`${Math.min(vraag+1, VRAGEN.length)}/${VRAGEN.length}`, 44, 56);
    ctx.fillStyle = KLEUR.ink; tekstPas(v.q, 96, 57, W - 360, 26);
    for (let i = 0; i < Math.min(levens, 9); i++) hart(W - 52 - i*28, 46, 1.25, KLEUR.roze);
    // tijd
    rond(24,98,W-48,10,5); ctx.fillStyle = KLEUR.balk; ctx.fill();
    rond(24,98,(W-48)*Math.max(0,tijd/TIJD),10,5); ctx.fillStyle = tijd < 4 ? KLEUR.roze : KLEUR.zon; ctx.fill();
    // vakken
    vakken().forEach((b,i) => {
      let vul = KLEUR.wit, rand = KLEUR.ink;
      if (feedback && feedback.i === i) vul = feedback.ok ? KLEUR.mint : KLEUR.roze;
      if (feedback && !feedback.ok && i === v.c) rand = KLEUR.mint;
      rond(b.x,b.y,b.w,b.h,20); ctx.fillStyle = vul; ctx.fill(); ctx.lineWidth = feedback && !feedback.ok && i === v.c ? 6 : 3; ctx.strokeStyle = rand; ctx.stroke();
      ctx.beginPath(); ctx.arc(b.x + 34, b.y + b.h/2, 18, 0, 7); ctx.fillStyle = KLEUR.violet; ctx.fill();
      ctx.fillStyle = KLEUR.wit; ctx.font = `800 18px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText(String(i+1), b.x + 34, b.y + b.h/2 + 1);
      ctx.fillStyle = KLEUR.ink; ctx.textAlign = 'left'; tekstPas(v.a[i], b.x + 64, b.y + b.h/2 + 1, b.w - 80, 22);
    });
    // obstakels
    for (const o of obstakels){
      ctx.save(); ctx.translate(o.x,o.y); ctx.rotate(o.hoek); ctx.fillStyle = o.kleur; ctx.strokeStyle = KLEUR.ink; ctx.lineWidth = 3;
      if (o.vorm === 'blok'){ rond(-o.r,-o.r,o.r*2,o.r*2,8); } else { ctx.beginPath(); ctx.arc(0,0,o.r,0,7); }
      ctx.fill(); ctx.stroke(); ctx.restore();
    }
    // speler
    if (!(onkwetsbaar && Math.floor(onkwetsbaar*10) % 2)){
      ctx.beginPath(); ctx.arc(speler.x, speler.y, speler.r, 0, 7); ctx.fillStyle = KLEUR.wit; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = KLEUR.ink; ctx.stroke();
      ctx.beginPath(); ctx.arc(speler.x, speler.y, 6, 0, 7); ctx.fillStyle = KLEUR.violet; ctx.fill();
    }
    if (staat === 'feedback'){
      ctx.fillStyle = KLEUR.wit; ctx.font = `900 44px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(feedback.ok ? 'Juist! +1' : (feedback.i < 0 ? 'Tijd om! -1' : 'Fout! -1'), W/2, H/2 - 20);
    }
  }

  function zetDoel(e){
    const r = canvas.getBoundingClientRect();
    speler.tx = (e.clientX - r.left) / r.width * W;
    speler.ty = (e.clientY - r.top) / r.height * H;
  }
  canvas.addEventListener('pointermove', zetDoel);
  canvas.addEventListener('pointerdown', zetDoel);
  canvas.tabIndex = 0;
  canvas.addEventListener('keydown', e => {
    if (e.key.startsWith('Arrow')){ toetsen[e.key] = true; e.preventDefault(); }
    if (['1','2','3'].includes(e.key)) antwoord(+e.key - 1);
  });
  canvas.addEventListener('keyup', e => { toetsen[e.key] = false; });
  document.getElementById('start').addEventListener('click', start);

  maakObstakels();
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(teken);
})();

