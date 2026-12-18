/* Pre-comp practice: reward animations. All art is drawn in code as small pixel sprites.
   To swap in your own art, replace the rows in SPR (one character per pixel, colors in PAL). */
window.FX = (function () {
  "use strict";
  var PAL = { k:"#1b1f2a", s:"#f2c9a0", r:"#d63a2f", w:"#ffffff", h:"#8f1d17", g:"#f2b632", a:"#2f55d4", m:"#aab4c3", d:"#4a5568",
    y:"#ffd23f", v:"#1c2f6b", c:"#6fe3ff", o:"#ff8a3d", b:"#7a4a2a", p:"#ff9db0", G:"#9aa3b2", l:"#ffe66b", e:"#c3cee2" };
  var SPR = {
    ninja:   ["..kkkkkk..",".kkkkkkkk.",".rrrrrrrrr",".kswkkwsk.",".kkkkkkkk.","..kkkkkk..",".kkkkkkkk.","kkkkrrkkkk","k.kkkkkk.k","..kkkkkk..","..kk..kk..",".kkk..kkk."],
    samurai: ["...g..g...","..gghhgg..",".hhhhhhhh.",".hskssksh.","..ssssss..",".aaaggaaa.","aaaaaaaaaa","a.aaggaa.a","..aaaaaa..","..aa..aa..","..kk..kk..",".kkk..kkk."],
    robot:   ["....rr....","....mm....",".mmmmmmmm.",".myymmyym.",".mmmmmmmm.",".mddddddm.","..mmmmmm..","mmmddddmmm","m.mmmmmm.m","m.mmmmmm.m","..mm..mm..",".ddd..ddd."],
    astro:   ["..eeeeee..",".eeeeeeee.",".evvvvvve.",".evcvvvve.",".eeeeeeee.","..eeeeee..",".eeeooeee.","eeeeeeeeee","e.eeeeee.e","..eeeeee..","..ee..ee..",".ddd..ddd."],
    pilot:   ["..bbbbbb..",".bbbbbbbb.",".bggbbggb.",".bskssksb.","..ssssss..","..yyyyyy..",".bbbbbbbb.","bbbbbbbbbb","b.bbbbbb.b","..bbbbbb..","..kk..kk..",".kkk..kkk."],
    dummy:   ["..yyyyyy..",".yyyyyyyy.",".ykkyykky.",".yyyyyyyy.",".yykkkkyy.","..yyyyyy..",".yyykkyyy.","yyyykkyyyy","y.yyyyyy.y","..yyyyyy..","..yy..yy..",".kkk..kkk."],
    ufo:     ["....cccc....","...cccccc...",".GGGGGGGGGG.","GlGGlGGlGGlG",".GGGGGGGGGG.","...GGGGGG..."],
    mole:    ["..yyyy..",".bbbbbb.","bbbbbbbb","bkbbbbkb","bbbppbbb","bbwwwwbb","bbbbbbbb","bb.bb.bb"],
    jet:     [".....m..........",".....mm.........","r...mmmmmmmcc...","rmmmmmmmmmmmmmm.","r...mmmmmmm.....",".....mm.........",".....m.........."]
  };
  var CAST = ["ninja", "samurai", "robot", "astro", "pilot"];
  var RAINBOW = ["#e8443a", "#f59b23", "#f7d038", "#49b85c", "#3a7be0", "#8a4fd6"];
  var NAMES = ["Kestrel","Comet","Night Heron","Sparrowhawk","Meteor","Osprey","Vega","Peregrine","Nova","Albatross","Pulsar","Harrier","Orion","Swift","Quasar","Condor","Lyra","Tern","Zephyr"];
  var cv = null, ctx = null, actors = [], last = 0, enabled = true;

  function reduced(){ try{ return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; }catch(e){ return false; } }
  function ensure(){
    if(cv) return !!ctx;
    cv = document.createElement("canvas");
    cv.style.cssText = "position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:50";
    cv.setAttribute("aria-hidden", "true"); cv.className = "noprint";
    document.body.appendChild(cv);
    try{ ctx = cv.getContext("2d"); }catch(e){ ctx = null; }
    return !!ctx;
  }
  function add(a){
    if(!enabled || reduced() || !ensure()) return null;
    if(!actors.length){ cv.width = window.innerWidth; cv.height = window.innerHeight; last = performance.now(); requestAnimationFrame(loop); }
    a.t = -(a.delay || 0); actors.push(a); return a;
  }
  function loop(now){
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    ctx.clearRect(0, 0, cv.width, cv.height); ctx.imageSmoothingEnabled = false;
    actors = actors.filter(function(a){ a.t += dt; if(a.t < 0) return true; ctx.globalAlpha = 1; return a.step(a.t, dt) !== false; });
    ctx.globalAlpha = 1;
    if(actors.length) requestAnimationFrame(loop);
  }
  function sprite(c, rows, x, y, s, flip, solid){
    for(var r = 0; r < rows.length; r++){ var row = rows[r], n = row.length;
      for(var i = 0; i < n; i++){ var ch = row.charAt(flip ? n - 1 - i : i); if(ch === ".") continue;
        c.fillStyle = solid || PAL[ch] || "#000"; c.fillRect(Math.round(x + i * s), Math.round(y + r * s), Math.ceil(s), Math.ceil(s)); } }
  }
  function ease(t){ t = Math.max(0, Math.min(1, t)); return 1 - (1 - t) * (1 - t); }
  function W(){ return cv.width; } function H(){ return cv.height; }
  function S(n){ return window.innerWidth >= 900 ? Math.round(n * 1.5) : n; }
  function floorY(h){ var nav = document.getElementById("nav"), top = nav ? nav.getBoundingClientRect().top : 0; return H() - (top > H() / 2 ? H() - top + 14 : 18) - h; }

  /* a character rises from the bottom edge, does a jig, and drops away */
  function popIn(name, left, hold){
    var s = S(5), rows = SPR[name], h = rows.length * s, w = rows[0].length * s, a = { name:name, alpha:1, dy:0, w:w };
    a.step = function(t){
      a.x = left ? 18 : W() - w - 18; a.rest = floorY(h);
      var y, flip = false, end = 0.25 + (hold || 0.9);
      if(t < 0.25) y = H() - (H() - a.rest) * ease(t / 0.25);
      else if(t < end){ var j = t - 0.25; y = a.rest - Math.abs(Math.sin(j * 14)) * 12; flip = Math.floor(j / 0.15) % 2 === 1; }
      else if(t < end + 0.3) y = a.rest + (H() - a.rest) * ((t - end) / 0.3);
      else return false;
      ctx.globalAlpha = a.alpha; sprite(ctx, rows, a.x, y + a.dy, s, flip); a.y = y;
    };
    return add(a);
  }
  /* crash-test dummy wobbles with stars circling: the mild reaction to a miss */
  function bonk(){
    var s = S(4), rows = SPR.dummy, h = rows.length * s, w = rows[0].length * s;
    add({ step:function(t){
      if(t > 1) return false;
      var x = W() - w - 20, rest = floorY(h), y = t < 0.15 ? H() - (H() - rest) * ease(t / 0.15) : t > 0.85 ? rest + (H() - rest) * ((t - 0.85) / 0.15) : rest;
      ctx.save(); ctx.translate(x + w / 2, y + h); ctx.rotate(Math.sin(t * 16) * 0.16 * (1 - t)); sprite(ctx, rows, -w / 2, -h, s); ctx.restore();
      for(var i = 0; i < 3; i++){ var ang = t * 9 + i * 2.1; ctx.fillStyle = PAL.y; ctx.fillRect(Math.round(x + w / 2 + Math.cos(ang) * 22) - 2, Math.round(y - 8 + Math.sin(ang) * 6) - 2, 5, 5); }
    }});
  }
  function star(){
    add({ step:function(t){
      if(t > 0.9) return false;
      var p = t / 0.8, x0 = W() * 0.08, y0 = H() * 0.10, x1 = W() * 0.92, y1 = H() * 0.30;
      for(var i = 0; i < 14; i++){ var q = p - i * 0.025; if(q < 0 || q > 1) continue;
        ctx.globalAlpha = (1 - i / 14) * (t > 0.8 ? (0.9 - t) * 10 : 1); ctx.fillStyle = i ? PAL.y : "#fff"; var z = i ? 5 : 8;
        ctx.fillRect(Math.round(x0 + (x1 - x0) * q), Math.round(y0 + (y1 - y0) * q), z, z); }
    }});
  }
  function burst(delay, x, y){
    var parts = [], col = RAINBOW[Math.floor(Math.random() * 6)], col2 = RAINBOW[Math.floor(Math.random() * 6)];
    for(var i = 0; i < 30; i++){ var an = Math.random() * 6.283, sp = 70 + Math.random() * 150; parts.push({ vx:Math.cos(an) * sp, vy:Math.sin(an) * sp, c:i % 3 ? col : col2 }); }
    add({ delay:delay, step:function(t){
      if(t > 1.1) return false;
      var cx = x * W(), cy = y * H(); ctx.globalAlpha = Math.max(0, 1 - t / 1.1);
      parts.forEach(function(p){ ctx.fillStyle = p.c; ctx.fillRect(Math.round(cx + p.vx * t), Math.round(cy + p.vy * t + 120 * t * t), 5, 5); });
    }});
  }
  function fireworks(n){ for(var i = 0; i < n; i++) burst(i * 0.22, 0.15 + Math.random() * 0.7, 0.14 + Math.random() * 0.34); }
  /* jet crosses the screen pulling a rainbow */
  function flyby(){
    var s = S(4), rows = SPR.jet, w = rows[0].length * s;
    add({ step:function(t){
      if(t > 1.9) return false;
      var x = -w + (W() + w + 320) * (t / 1.7), y = H() * 0.2;
      for(var seg = 0; seg < 16; seg++){ var sx = x - 6 - seg * 20; if(sx < -20 || sx > W()) continue; ctx.globalAlpha = 1 - seg / 16;
        for(var b = 0; b < 6; b++){ ctx.fillStyle = RAINBOW[b]; ctx.fillRect(Math.round(sx - 20), Math.round(y + 4 + b * 4), 20, 4); } }
      ctx.globalAlpha = 1; sprite(ctx, rows, x, y, s);
    }});
  }
  /* the dummy's big stunt: riding a rocket trail across the screen */
  function stunt(){
    var s = S(5), rows = SPR.dummy, w = rows[0].length * s, h = rows.length * s, sparks = [];
    add({ step:function(t, dt){
      if(t > 1.7) return false;
      var p = t / 1.5, x = -w + (W() + 2 * w) * p, y = H() * 0.62 - H() * 0.42 * p - Math.sin(p * 3.14) * 40;
      sparks.push({ x:x, y:y + h * 0.8, a:1 }); sparks.push({ x:x - 6, y:y + h * 0.6 + Math.random() * 14, a:1 });
      sparks.forEach(function(k){ k.a -= dt * 2.2; if(k.a > 0){ ctx.globalAlpha = k.a; ctx.fillStyle = k.a > 0.6 ? PAL.y : PAL.o; ctx.fillRect(Math.round(k.x), Math.round(k.y), 7, 7); } });
      ctx.globalAlpha = 1; ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(-0.5 + Math.sin(t * 20) * 0.08); sprite(ctx, rows, -w / 2, -h / 2, s); ctx.restore();
    }});
    fireworks(3);
  }
  /* rare: a saucer beams the dancer up */
  function abduct(){
    var who = CAST[Math.floor(Math.random() * CAST.length)], guy = popIn(who, Math.random() < 0.5, 1.9); if(!guy) return;
    var s = S(5), rows = SPR.ufo, w = rows[0].length * s, h = rows.length * s;
    add({ step:function(t){
      if(t > 2.6 || guy.x === undefined) return t <= 2.6;
      var gx = guy.x + guy.w / 2, hover = guy.rest - 150, ux = gx - w / 2, uy;
      if(t < 0.7) uy = -h + (hover + h) * ease(t / 0.7);
      else if(t < 1.9){ uy = hover + Math.sin(t * 8) * 3; var k = (t - 0.9) / 0.9;
        ctx.globalAlpha = 0.35; ctx.fillStyle = PAL.c; ctx.beginPath(); ctx.moveTo(gx - 12, uy + h); ctx.lineTo(gx + 12, uy + h); ctx.lineTo(gx + 44, guy.rest + 62); ctx.lineTo(gx - 44, guy.rest + 62); ctx.fill(); ctx.globalAlpha = 1;
        if(k > 0){ guy.dy = -Math.min(1, k) * 120; guy.alpha = Math.max(0, 1 - k); } }
      else { var z = (t - 1.9) / 0.7; ux += z * z * W(); uy = hover - z * z * 300; guy.alpha = 0; }
      sprite(ctx, rows, ux, uy, s);
    }});
  }
  /* rare: a blocky mole tunnels across the bottom */
  function mole(){
    var s = S(5), rows = SPR.mole, w = rows[0].length * s, h = rows.length * s, dirt = [];
    add({ step:function(t, dt){
      if(t > 2.6) return false;
      var x = -w + (W() + w) * (t / 2.3), y = floorY(h) + 18 - Math.abs(Math.sin(t * 12)) * 6;
      if(Math.random() < 0.5) dirt.push({ x:x - 4, y:y + h - 6 - Math.random() * 10, a:1 });
      dirt.forEach(function(k){ k.a -= dt * 1.3; if(k.a > 0){ ctx.globalAlpha = k.a; ctx.fillStyle = PAL.b; ctx.fillRect(Math.round(k.x), Math.round(k.y), 6, 6); } });
      ctx.globalAlpha = 1; sprite(ctx, rows, x, y, s);
    }});
  }
  function rainbow(){
    add({ step:function(t){
      if(t > 2) return false;
      var R = Math.min(W(), H()) * 0.42, cx = W() / 2, cy = H() * 0.52, sweep = Math.min(1, t / 0.8);
      ctx.globalAlpha = t > 1.5 ? (2 - t) * 2 : 1; ctx.lineWidth = 9;
      for(var b = 0; b < 6; b++){ ctx.strokeStyle = RAINBOW[b]; ctx.beginPath(); ctx.arc(cx, cy, R - b * 9, Math.PI, Math.PI + Math.PI * sweep); ctx.stroke(); }
    }});
  }
  function party(){
    CAST.forEach(function(name, i){
      var s = S(5), rows = SPR[name], h = rows.length * s, w = rows[0].length * s;
      add({ delay:i * 0.1, step:function(t){
        if(t > 2.6) return false;
        var gap = Math.min(S(70), (W() - 40) / 5), x = W() / 2 - gap * 2.5 + i * gap + (gap - w) / 2, rest = floorY(h);
        var y = t < 0.25 ? H() - (H() - rest) * ease(t / 0.25) : t > 2.3 ? rest + (H() - rest) * ((t - 2.3) / 0.3) : rest - Math.abs(Math.sin((t + i * 0.2) * 12)) * 14;
        sprite(ctx, rows, x, y, s, Math.floor((t + i * 0.07) / 0.15) % 2 === 1);
      }});
    });
    fireworks(6);
  }
  function banner(text){
    var el = document.createElement("div"); el.className = "toast noprint"; el.setAttribute("role", "status"); el.textContent = text;
    document.body.appendChild(el); setTimeout(function(){ if(el.parentNode) el.parentNode.removeChild(el); }, 3200);
  }

  /* hangar: every skill has its own procedurally drawn craft */
  function hash(str){ var h = 2166136261; for(var i = 0; i < str.length; i++){ h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function ship(canvas, id, locked, lockColor){
    var c; try{ c = canvas.getContext("2d"); }catch(e){ c = null; } if(!c) return;
    var seed = hash(id), rnd = function(){ seed = (seed + 0x6D2B79F5) | 0; var t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    var hulls = ["#3a7be0", "#d6453a", "#49b85c", "#8a4fd6", "#f59b23", "#2aa7a0", "#c2478f"], hull = hulls[Math.floor(rnd() * hulls.length)], trim = hulls[Math.floor(rnd() * hulls.length)];
    var half = [1, 1, 2, 2, 3, 4, 4 + (rnd() < 0.5 ? 1 : 0), 3, 2], s = Math.floor(canvas.width / 11), off = Math.floor((canvas.width - 9 * s) / 2);
    c.clearRect(0, 0, canvas.width, canvas.height);
    for(var r = 0; r < 9; r++) for(var k = 0; k < 5; k++){
      var col = 4 - k; if(k >= half[r]) continue; if(k && rnd() > 0.8) continue;
      var color = locked ? lockColor : (r === 8 ? PAL.o : (k === 0 && (r === 2 || r === 3)) ? PAL.c : rnd() < 0.22 ? trim : rnd() < 0.15 ? "#e8edf5" : hull);
      c.fillStyle = color; c.fillRect(off + col * s, off + r * s, s, s); c.fillRect(off + (8 - col) * s, off + r * s, s, s);
    }
  }

  return {
    correct: function(streak){
      if(streak === 3) star(); else if(streak === 5) stunt(); else if(streak > 0 && streak % 10 === 0) flyby();
      var roll = Math.random();
      if(roll < 0.02) abduct(); else if(roll < 0.04){ mole(); } else popIn(CAST[Math.floor(Math.random() * CAST.length)], Math.random() < 0.5);
    },
    miss: bonk,
    finish: function(pct){ if(pct === 100) party(); else if(pct >= 80) fireworks(3); },
    unlock: function(text){ fireworks(4); banner(text); },
    milestone: function(text){ rainbow(); banner(text); },
    party: party, banner: banner, ship: ship,
    shipName: function(i){ return NAMES[i % NAMES.length]; },
    setEnabled: function(b){ enabled = !!b; },
    demo: { popIn:popIn, bonk:bonk, star:star, fireworks:fireworks, flyby:flyby, stunt:stunt, abduct:abduct, mole:mole, rainbow:rainbow, party:party }
  };
})();
