/* Retro Dial Interactive — nostalgia sounds (original WebAudio synth, no recordings,
   no themes/jingles). Default OFF; visitor opts in via header toggle (localStorage
   rdi_sound). AudioContext is created/resumed only inside a user gesture.
   prefers-reduced-motion silences UI sounds. Booth exhibits (explicit play clicks)
   play regardless of the UI toggle. */
(function () {
  "use strict";
  var KEY = "rdi_sound";
  var ctx = null, master = null, active = [];
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function pref() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function enabled() { return pref() === "on"; }
  function ensure() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = 0.16; /* gentle ~-16dB */
      master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
    return true;
  }
  function stopActive() {
    active.forEach(function (n) { try { n.stop(); } catch (e) {} try { n.disconnect(); } catch (e) {} });
    active = [];
  }
  function track(n) { active.push(n); return n; }
  function tone(freq, t, dur, type, vol, slideTo) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || "sine"; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol || 0.5, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05); track(o);
  }
  function noise(t, dur, vol, filterType, freq, q) {
    var len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    var buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    var src = ctx.createBufferSource(); src.buffer = buf;
    var f = ctx.createBiquadFilter(); f.type = filterType || "bandpass";
    f.frequency.value = freq || 1200; f.Q.value = q || 0.8;
    var g = ctx.createGain();
    g.gain.setValueAtTime(vol || 0.4, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(f); f.connect(g); g.connect(master); src.start(t); track(src);
  }
  function clicks(t, n, gap, vol, freq) {
    for (var i = 0; i < n; i++) noise(t + i * gap, 0.03, vol || 0.5, "bandpass", freq || 2400, 2);
  }
  function bell(t, base, vol) {
    [1, 2.76, 5.4].forEach(function (m, i) { tone(base * m, t, 0.7 - i * 0.18, "sine", (vol || 0.4) / (i + 1)); });
  }
  function thock(t, freq, vol) { tone(freq || 140, t, 0.12, "sine", vol || 0.7, 60); noise(t, 0.05, 0.3, "lowpass", 700); }

  var S = {
    /* ---- decade tabs ---- */
    "decade-1950s": function (t) { /* rotary dial return + bell ting */
      clicks(t, 7, 0.055, 0.35, 3000); clicks(t + 0.45, 9, 0.1, 0.55, 1800); bell(t + 1.38, 1560, 0.18);
    },
    "decade-1960s": function (t) { /* channel knob clunk + static settle */
      thock(t, 110, 0.8); noise(t + 0.05, 0.4, 0.35, "highpass", 2500); noise(t + 0.3, 0.25, 0.12, "bandpass", 900);
    },
    "decade-1970s": function (t) { /* arcade coin ka-ching (Larry's pick) */
      tone(988, t, 0.09, "square", 0.32); tone(1319, t + 0.09, 0.38, "square", 0.32);
      noise(t, 0.04, 0.25, "highpass", 4000);
    },
    "decade-1980s": function (t) { /* cassette play clunk + hiss */
      thock(t, 90, 0.8); clicks(t + 0.08, 2, 0.07, 0.4, 1500); noise(t + 0.15, 0.55, 0.1, "highpass", 5000);
    },
    "decade-1990s": function (t) { /* short dial-up handshake */
      [[941, 1336], [852, 1209], [770, 1336]].forEach(function (p, i) {
        tone(p[0], t + i * 0.13, 0.1, "sine", 0.3); tone(p[1], t + i * 0.13, 0.1, "sine", 0.3);
      });
      tone(2100, t + 0.45, 0.35, "sine", 0.28);
      tone(1200, t + 0.85, 0.5, "sawtooth", 0.1, 2400); tone(2400, t + 1.0, 0.4, "sawtooth", 0.08, 900);
      noise(t + 0.85, 0.75, 0.22, "bandpass", 1800, 0.5);
    },
    /* ---- actions ---- */
    correct: function (t) { tone(659, t, 0.16, "triangle", 0.5); tone(880, t + 0.13, 0.3, "triangle", 0.5); },
    wrong: function (t) { tone(220, t, 0.35, "sine", 0.4, 165); },
    wordfound: function (t) { noise(t, 0.12, 0.18, "bandpass", 3500, 1); bell(t + 0.08, 2093, 0.22); },
    snap: function (t) { noise(t, 0.04, 0.45, "bandpass", 900, 3); thock(t, 300, 0.25); },
    letter: function (t) { clicks(t, 1, 0, 0.22, 2000); },
    win: function (t) { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, t + i * 0.12, 0.35, "triangle", 0.45); }); },
    badge: function (t) {
      tone(988, t, 0.09, "square", 0.3); tone(1568, t + 0.09, 0.45, "square", 0.3);
      bell(t + 0.2, 2637, 0.15);
    },
    setcomplete: function (t) {
      [523, 659, 784, 1047, 1319].forEach(function (f, i) { tone(f, t + i * 0.13, 0.4, "triangle", 0.45); });
      bell(t + 0.7, 2093, 0.3);
    },
    tvon: function (t) { thock(t, 80, 0.7); noise(t + 0.06, 0.45, 0.3, "highpass", 3000); tone(440, t + 0.35, 0.2, "sine", 0.12); },
    tvoff: function (t) { tone(1200, t, 0.35, "sine", 0.25, 60); noise(t, 0.15, 0.15, "highpass", 3000); },
    jukebox: function (t) { thock(t, 100, 0.7); clicks(t + 0.1, 3, 0.08, 0.35, 1200); noise(t + 0.35, 0.4, 0.07, "highpass", 6000); },
    mailbox: function (t) { bell(t, 1760, 0.3); clicks(t + 0.05, 1, 0, 0.3, 1000); },
    /* ---- Sound Booth synth exhibits (original performances) ---- */
    "ex-rotary-full": function (t) {
      [3, 5, 5, 2, 8].forEach(function (digit, k) {
        var start = t + k * 1.15;
        clicks(start, 6, 0.045, 0.3, 3000);
        clicks(start + 0.35, digit + 2, 0.1, 0.55, 1800);
      });
      bell(t + 5.9, 1560, 0.2);
    },
    "ex-party-ring": function (t) {
      [0, 1.4].forEach(function (off) {
        for (var i = 0; i < 22; i++) bell(t + off + i * 0.045, i % 2 ? 1250 : 1050, 0.16);
      });
    },
    "ex-jukebox-mech": function (t) {
      thock(t, 90, 0.7); clicks(t + 0.2, 8, 0.09, 0.3, 1100);
      noise(t + 1.0, 0.8, 0.08, "highpass", 6000); tone(330, t + 1.2, 0.6, "triangle", 0.15);
    },
    "ex-drivein": function (t) {
      noise(t, 1.6, 0.16, "bandpass", 700, 0.6); tone(440, t + 0.2, 0.5, "sine", 0.1);
      clicks(t + 0.8, 3, 0.2, 0.2, 2500);
    },
    "ex-testtone": function (t) { tone(1000, t, 1.2, "sine", 0.22); },
    "ex-typewriter": function (t) {
      for (var i = 0; i < 14; i++) clicks(t + i * 0.16 + (i % 3) * 0.03, 1, 0, 0.5, 1600);
      bell(t + 2.4, 2093, 0.35); noise(t + 2.6, 0.35, 0.3, "bandpass", 1000, 1);
    },
    "ex-channel13": function (t) {
      for (var i = 0; i < 13; i++) { thock(t + i * 0.32, 110, 0.6); noise(t + i * 0.32 + 0.05, 0.2, 0.28, "highpass", 2800); }
    },
    "ex-transistor": function (t) {
      noise(t, 2.2, 0.2, "bandpass", 1200, 2);
      tone(600, t + 0.4, 1.4, "sawtooth", 0.05, 1400); tone(880, t + 1.6, 0.5, "triangle", 0.18);
    },
    "ex-projector": function (t) {
      [0, 0.9, 1.8].forEach(function (off) { thock(t + off, 160, 0.6); clicks(t + off + 0.08, 2, 0.06, 0.35, 2000); });
      noise(t, 2.6, 0.05, "lowpass", 500);
    },
    "ex-viewmaster": function (t) { [0, 0.55, 1.1].forEach(function (off) { clicks(t + off, 2, 0.07, 0.55, 1300); }); },
    "ex-payphone": function (t) {
      bell(t, 2400, 0.3); bell(t + 0.18, 1900, 0.25); thock(t + 0.45, 120, 0.6);
      tone(350, t + 0.7, 0.8, "sine", 0.2); tone(440, t + 0.7, 0.8, "sine", 0.2);
    },
    "ex-pinball": function (t) {
      [0, 0.35, 0.6, 1.0].forEach(function (off, i) { bell(t + off, 1400 + i * 300, 0.3); thock(t + off, 200, 0.4); });
      clicks(t + 1.4, 6, 0.06, 0.35, 2200);
    },
    "ex-pong": function (t) {
      [0, 0.5, 0.9, 1.15, 1.35].forEach(function (off, i) { tone(i % 2 ? 980 : 740, t + off, 0.09, "square", 0.28); });
    },
    "ex-cb": function (t) {
      noise(t, 0.35, 0.35, "bandpass", 1600, 1); tone(1000, t + 0.4, 0.12, "sine", 0.25);
      noise(t + 0.6, 0.8, 0.14, "bandpass", 900, 1); tone(1000, t + 1.5, 0.12, "sine", 0.25);
    },
    "ex-eight-track": function (t) {
      noise(t, 0.5, 0.12, "highpass", 5000); thock(t + 0.55, 90, 0.85);
      clicks(t + 0.7, 2, 0.08, 0.4, 900); noise(t + 0.9, 0.6, 0.1, "highpass", 5000);
    },
    "ex-polaroid": function (t) {
      thock(t, 140, 0.6); noise(t + 0.15, 1.1, 0.3, "bandpass", 600, 1); clicks(t + 1.3, 1, 0, 0.4, 1800);
    },
    "ex-cassette-rewind": function (t) {
      thock(t, 90, 0.7); tone(400, t + 0.15, 1.6, "sawtooth", 0.06, 1600);
      noise(t + 0.15, 1.6, 0.14, "bandpass", 2500, 1); thock(t + 1.85, 90, 0.8);
    },
    "ex-vhs-tracking": function (t) {
      noise(t, 1.8, 0.3, "bandpass", 1000, 0.7); tone(120, t, 1.8, "sawtooth", 0.05);
      noise(t + 1.9, 0.3, 0.08, "highpass", 5000);
    },
    "ex-boombox": function (t) {
      [0, 0.3, 0.6].forEach(function (off) { thock(t + off, 100, 0.75); });
      noise(t + 0.75, 0.7, 0.12, "highpass", 5000); tone(196, t + 0.8, 0.5, "triangle", 0.25);
    },
    "ex-arcade-attract": function (t) {
      S["decade-1970s"](t);
      [659, 784, 988, 784].forEach(function (f, i) { tone(f, t + 0.55 + i * 0.16, 0.14, "square", 0.2); });
    },
    "ex-answering": function (t) {
      thock(t, 120, 0.5); tone(1400, t + 0.3, 0.7, "sine", 0.3); clicks(t + 1.1, 1, 0, 0.3, 1500);
    },
    "ex-floppy": function (t) {
      [0, 0.4, 0.65, 1.1].forEach(function (off) { thock(t + off, 180, 0.55); noise(t + off, 0.25, 0.18, "bandpass", 800, 2); });
    },
    "ex-cdtray": function (t) {
      noise(t, 0.7, 0.2, "bandpass", 500, 1); clicks(t + 0.75, 1, 0, 0.45, 1700);
      tone(880, t + 1.0, 0.12, "sine", 0.2); tone(880, t + 1.25, 0.12, "sine", 0.2);
    },
    "ex-pager": function (t) {
      [0, 0.22, 0.44, 0.9, 1.12].forEach(function (off) { tone(2093, t + off, 0.14, "square", 0.22); });
    },
    "ex-dotmatrix": function (t) {
      for (var r = 0; r < 3; r++) {
        noise(t + r * 0.85, 0.6, 0.32, "bandpass", 2800, 0.8);
        tone(1800, t + r * 0.85, 0.6, "sawtooth", 0.04, 2200);
      }
    },
    "ex-mail-chime": function (t) { /* original two notes, NOT any service's voice/chime */
      tone(784, t, 0.3, "triangle", 0.45); tone(1047, t + 0.22, 0.55, "triangle", 0.45);
    }
  };

  function play(name, opts) {
    opts = opts || {};
    if (!S[name]) return false;
    if (!opts.exhibit) {
      if (!enabled() || reduced || document.hidden) return false;
    }
    if (!ensure()) return false;
    stopActive(); /* no stacking */
    S[name](ctx.currentTime + 0.02);
    return true;
  }

  /* ---- header toggle (default OFF with prompt) ---- */
  function buildToggle() {
    var host = document.querySelector(".nav-actions") || document.querySelector(".channel-inner");
    if (!host || document.getElementById("rdiSoundToggle")) return;
    var btn = document.createElement("button");
    btn.id = "rdiSoundToggle"; btn.type = "button";
    btn.style.cssText = "background:#1a1924;color:var(--text-light,#f5f0e6);border:2px solid #4d5363;" +
      "border-radius:999px;padding:.4rem .9rem;cursor:pointer;font:inherit;font-size:.85rem;white-space:nowrap";
    function render() {
      var on = enabled();
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.textContent = on ? "🔊 Sound: On" : "🔇 Sound: Off — tap for the retro effect";
      btn.title = on ? "Turn site sounds off" : "Turn on retro site sounds (rotary dial, arcade coin, dial-up…)";
    }
    btn.addEventListener("click", function () {
      var turningOn = !enabled();
      try { localStorage.setItem(KEY, turningOn ? "on" : "off"); } catch (e) {}
      render();
      if (turningOn) { ensure(); play("badge"); }
      else stopActive();
    });
    host.insertBefore(btn, host.firstChild);
    render();
  }

  /* ---- wiring (delegation; runs after app.js target handlers) ---- */
  function wire() {
    document.addEventListener("click", function (e) {
      var era = e.target.closest("[data-era],[data-rail-era]");
      if (era) {
        var d = era.dataset.era || era.dataset.railEra;
        if (S["decade-" + d]) play("decade-" + d);
        return;
      }
      var knob = e.target.closest(".cb-knob[data-target],.sb-knob[data-target]");
      if (knob) { play("decade-" + knob.dataset.target.replace("shelf-", "")); return; }
      if (e.target.closest(".cb-facade")) { play("tvon"); return; }
      var quiz = e.target.closest(".quiz-opt");
      if (quiz) { play(quiz.classList.contains("correct") ? "correct" : "wrong"); return; }
      if (e.target.closest(".puzzle-tile")) { play("snap"); return; }
      if (e.target.closest("#claimScrambleBadgeBtn")) { play("badge"); return; }
    });
    document.addEventListener("input", function (e) {
      if (e.target.closest && e.target.closest(".cw-board")) play("letter");
    });
    /* word-found + badge modal + scramble solved via mutation observation */
    var lastFound = 0, badgeOpen = false, solved = false;
    new MutationObserver(function () {
      var fc = document.getElementById("wfFoundCount");
      var n = fc ? parseInt(fc.textContent, 10) || 0 : 0;
      if (n > lastFound) play("wordfound");
      lastFound = n;
      var bm = document.getElementById("badgeModal");
      var open = !!(bm && !bm.classList.contains("hidden"));
      if (open && !badgeOpen) play("badge");
      badgeOpen = open;
      var stage = document.getElementById("scrambleStage");
      var isSolved = !!(stage && stage.classList.contains("solved"));
      if (isSolved && !solved) play("win");
      solved = isSolved;
    }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["class"] });
  }

  window.RDISound = { play: play, enabled: enabled, stop: stopActive };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { buildToggle(); wire(); });
  } else { buildToggle(); wire(); }
})();
