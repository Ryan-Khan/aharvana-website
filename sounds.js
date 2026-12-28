/* ============================================================
   AHARVANA — Organic Web Audio UI Soundscape (zero external files)
   Synthesizes subtle, warm wooden clicks, ceramic chimes & airy pops.
   Auto-respects user gesture rules, persists mute state locally.
   ============================================================ */
(() => {
  const STORE_KEY = "aharvana-sound-v1";
  // Off by default for calm first visit; persisted once user toggles #soundToggle
  let muted = true;
  try { muted = localStorage.getItem(STORE_KEY) !== "on"; } catch {}

  let ctx = null;
  let lastHoverAt = 0;

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try { ctx = new AC(); } catch { return null; }
    }
    if (ctx.state === "suspended") {
      try { ctx.resume(); } catch {}
    }
    return ctx;
  }

  function tone(freq, dur, { type = "sine", vol = 0.06, endFreq = null, delay = 0, attack = 0.004 } = {}) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + dur);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function noisePop(dur = 0.05, cutoff = 1400, vol = 0.025, delay = 0) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const len = Math.max(1, Math.floor(c.sampleRate * dur));
    const buf = c.createBuffer(1, len, c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = c.createBufferSource();
    src.buffer = buf;
    const filter = c.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(cutoff, now);
    filter.Q.setValueAtTime(1.4, now);
    const gain = c.createGain();
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);
    src.start(now);
  }

  const SFX = {
    hover() {
      const t = performance.now();
      if (t - lastHoverAt < 90 || !ctx || ctx.state !== "running") return;
      lastHoverAt = t;
      tone(620, 0.028, { type: "triangle", vol: 0.012, endFreq: 520 });
    },
    click() {
      tone(420, 0.055, { type: "triangle", vol: 0.042, endFreq: 250 });
      noisePop(0.025, 1900, 0.014);
    },
    step() {
      tone(540, 0.045, { type: "sine", vol: 0.036, endFreq: 420 });
    },
    add() {
      tone(523.25, 0.11, { type: "triangle", vol: 0.052, endFreq: 540 });
      tone(783.99, 0.19, { type: "sine", vol: 0.048, delay: 0.065 });
    },
    remove() {
      tone(380, 0.085, { type: "triangle", vol: 0.04, endFreq: 220 });
    },
    open() {
      noisePop(0.065, 1200, 0.022);
      tone(320, 0.11, { type: "sine", vol: 0.03, endFreq: 510 });
    },
    close() {
      tone(430, 0.085, { type: "sine", vol: 0.026, endFreq: 260 });
    },
    lang() {
      tone(493.88, 0.12, { type: "sine", vol: 0.036 });
      tone(659.25, 0.18, { type: "sine", vol: 0.034, delay: 0.07 });
    },
    send() {
      tone(480, 0.075, { type: "triangle", vol: 0.034, endFreq: 690 });
    },
    reply() {
      tone(659.25, 0.12, { type: "sine", vol: 0.026 });
      tone(880, 0.15, { type: "sine", vol: 0.022, delay: 0.06 });
    },
    badge() {
      tone(659.25, 0.14, { type: "triangle", vol: 0.045 });
      tone(783.99, 0.16, { type: "triangle", vol: 0.042, delay: 0.08 });
      tone(1046.5, 0.28, { type: "sine", vol: 0.048, delay: 0.16 });
    },
    /* Subtle organic cooking SFX for #bowl-film & #kitchen-film */
    wheel() {
      tone(118, 0.42, { type: "sine", vol: 0.022, endFreq: 162, attack: 0.06 });
      noisePop(0.32, 420, 0.012, 0.02);
    },
    milkPour() {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;
      const dur = 0.46;
      const len = Math.max(1, Math.floor(c.sampleRate * dur));
      const buf = c.createBuffer(1, len, c.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const env = Math.sin((i / len) * Math.PI);
        d[i] = (Math.random() * 2 - 1) * env * (0.65 + 0.35 * Math.sin(i / 480));
      }
      const src = c.createBufferSource();
      src.buffer = buf;
      const bp = c.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(780, now);
      bp.frequency.exponentialRampToValueAtTime(1480, now + dur);
      bp.Q.setValueAtTime(1.8, now);
      const g = c.createGain();
      g.gain.setValueAtTime(0.032, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      src.connect(bp); bp.connect(g); g.connect(c.destination);
      src.start(now);
      tone(520, 0.07, { type: "sine", vol: 0.018, endFreq: 760, delay: 0.16 });
      tone(640, 0.06, { type: "sine", vol: 0.014, endFreq: 920, delay: 0.28 });
    },
    cerealDrop() {
      for (let i = 0; i < 6; i++) {
        noisePop(0.032, 2100 + i * 260, 0.015, i * 0.055);
        tone(340 + (i % 3) * 95, 0.03, { type: "triangle", vol: 0.012, endFreq: 190, delay: i * 0.055 });
      }
    },
    sizzle() {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;
      const dur = 0.56;
      const len = Math.max(1, Math.floor(c.sampleRate * dur));
      const buf = c.createBuffer(1, len, c.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const env = Math.min(1, i / (c.sampleRate * 0.04)) * Math.pow(1 - i / len, 1.35);
        const crackle = Math.random() > 0.985 ? 1.8 : 0.72;
        d[i] = (Math.random() * 2 - 1) * env * crackle;
      }
      const src = c.createBufferSource();
      src.buffer = buf;
      const hp = c.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.setValueAtTime(3400, now);
      const g = c.createGain();
      g.gain.setValueAtTime(0.028, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      src.connect(hp); hp.connect(g); g.connect(c.destination);
      src.start(now);
      noisePop(0.24, 1800, 0.012, 0.04);
    },
    batterPour() {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;
      const dur = 0.48;
      const len = Math.max(1, Math.floor(c.sampleRate * dur));
      const buf = c.createBuffer(1, len, c.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI);
      }
      const src = c.createBufferSource();
      src.buffer = buf;
      const lp = c.createBiquadFilter();
      lp.type = "bandpass";
      lp.frequency.setValueAtTime(480, now);
      lp.frequency.exponentialRampToValueAtTime(920, now + dur);
      lp.Q.setValueAtTime(1.2, now);
      const g = c.createGain();
      g.gain.setValueAtTime(0.036, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      src.connect(lp); lp.connect(g); g.connect(c.destination);
      src.start(now);
      tone(210, 0.14, { type: "sine", vol: 0.026, endFreq: 145, delay: 0.08 });
      noisePop(0.28, 3600, 0.016, 0.18);
    },
    ladleSwirl() {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;
      const dur = 0.72;
      const len = Math.max(1, Math.floor(c.sampleRate * dur));
      const buf = c.createBuffer(1, len, c.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const u = i / len;
        const pulse = 0.65 + 0.35 * Math.sin(u * Math.PI * 8);
        d[i] = (Math.random() * 2 - 1) * Math.sin(u * Math.PI) * pulse;
      }
      const src = c.createBufferSource();
      src.buffer = buf;
      const bp = c.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(1750, now);
      bp.frequency.linearRampToValueAtTime(2850, now + dur);
      bp.Q.setValueAtTime(1.3, now);
      const g = c.createGain();
      g.gain.setValueAtTime(0.026, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      src.connect(bp); bp.connect(g); g.connect(c.destination);
      src.start(now);
      tone(1180, 0.08, { type: "sine", vol: 0.009, endFreq: 1360, delay: 0.05 });
    },
    gheeSizzle() {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;
      const dur = 0.64;
      const len = Math.max(1, Math.floor(c.sampleRate * dur));
      const buf = c.createBuffer(1, len, c.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const u = i / len;
        const env = Math.min(1, u * 18) * Math.pow(1 - u, 1.1);
        const pop = Math.random() > 0.972 ? 2.1 : 0.68;
        d[i] = (Math.random() * 2 - 1) * env * pop;
      }
      const src = c.createBufferSource();
      src.buffer = buf;
      const hp = c.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.setValueAtTime(4200, now);
      const g = c.createGain();
      g.gain.setValueAtTime(0.036, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      src.connect(hp); hp.connect(g); g.connect(c.destination);
      src.start(now);
      tone(860, 0.05, { type: "sine", vol: 0.015, endFreq: 1120, delay: 0.03 });
      tone(980, 0.05, { type: "sine", vol: 0.012, endFreq: 1260, delay: 0.14 });
    },
    dosaToast() {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;
      const dur = 0.58;
      const len = Math.max(1, Math.floor(c.sampleRate * dur));
      const buf = c.createBuffer(1, len, c.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const u = i / len;
        const crackle = Math.random() > 0.98 ? 1.9 : 0.65;
        d[i] = (Math.random() * 2 - 1) * Math.sin(u * Math.PI) * crackle;
      }
      const src = c.createBufferSource();
      src.buffer = buf;
      const bp = c.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(3200, now);
      bp.frequency.linearRampToValueAtTime(4800, now + dur);
      bp.Q.setValueAtTime(0.85, now);
      const g = c.createGain();
      g.gain.setValueAtTime(0.025, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      src.connect(bp); bp.connect(g); g.connect(c.destination);
      src.start(now);
    },
    fold() {
      noisePop(0.11, 2600, 0.018);
      noisePop(0.08, 3200, 0.014, 0.09);
      tone(290, 0.09, { type: "triangle", vol: 0.016, endFreq: 210, delay: 0.06 });
    },
    lidClink() {
      tone(1420, 0.22, { type: "sine", vol: 0.022, endFreq: 1380 });
      tone(2190, 0.16, { type: "sine", vol: 0.014, delay: 0.01 });
    },
    steamer() {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;
      const dur = 0.58;
      const len = Math.max(1, Math.floor(c.sampleRate * dur));
      const buf = c.createBuffer(1, len, c.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI);
      }
      const src = c.createBufferSource();
      src.buffer = buf;
      const bp = c.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(1950, now);
      bp.frequency.linearRampToValueAtTime(2650, now + dur);
      bp.Q.setValueAtTime(0.9, now);
      const g = c.createGain();
      g.gain.setValueAtTime(0.022, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      src.connect(bp); bp.connect(g); g.connect(c.destination);
      src.start(now);
    },
    leafServe() {
      noisePop(0.14, 1500, 0.016);
      tone(440, 0.18, { type: "triangle", vol: 0.032, delay: 0.05 });
      tone(659.25, 0.26, { type: "sine", vol: 0.03, delay: 0.11 });
    },
    ladduDrop() {
      for (let i = 0; i < 4; i++) {
        tone(220 + i * 38, 0.06, { type: "triangle", vol: 0.018, endFreq: 130, delay: i * 0.06 });
        noisePop(0.04, 1100 + i * 220, 0.014, i * 0.06);
      }
    },
    ladduRoll() {
      tone(190, 0.09, { type: "sine", vol: 0.02, endFreq: 145 });
      tone(215, 0.09, { type: "sine", vol: 0.018, endFreq: 155, delay: 0.12 });
    },
    feast() {
      tone(523.25, 0.36, { type: "sine", vol: 0.032 });
      tone(659.25, 0.4, { type: "sine", vol: 0.028, delay: 0.07 });
      tone(783.99, 0.44, { type: "sine", vol: 0.026, delay: 0.14 });
      tone(1046.5, 0.52, { type: "triangle", vol: 0.024, delay: 0.22 });
    }
  };

  function play(name) {
    if (muted || typeof SFX[name] !== "function") return;
    SFX[name]();
  }

  function updateMuteBtn() {
    const btn = document.getElementById("soundToggle");
    if (!btn) return;
    btn.classList.toggle("is-muted", muted);
    btn.setAttribute("aria-pressed", String(!muted));
    btn.setAttribute("title", muted ? "Unmute subtle sounds" : "Mute subtle sounds");
    btn.setAttribute("aria-label", muted ? "Unmute site sounds" : "Mute site sounds");
  }

  function init() {
    const btn = document.getElementById("soundToggle");
    if (btn) {
      updateMuteBtn();
      btn.addEventListener("click", e => {
        e.stopPropagation();
        muted = !muted;
        try { localStorage.setItem(STORE_KEY, muted ? "off" : "on"); } catch {}
        updateMuteBtn();
        if (!muted) {
          ensureCtx();
          play("badge");
        }
      });
    }

    // Unlock audio context gently on first user pointerdown/keydown
    const unlock = () => {
      ensureCtx();
      document.removeEventListener("pointerdown", unlock, true);
      document.removeEventListener("keydown", unlock, true);
    };
    document.addEventListener("pointerdown", unlock, { capture: true, passive: true });
    document.addEventListener("keydown", unlock, { capture: true, passive: true });

    // Whisper-soft hover tick on interactive controls
    document.addEventListener("pointerenter", e => {
      if (e.target?.closest?.("button, a, .cat-tile, .moment-card, .tn-pin")) {
        play("hover");
      }
    }, { capture: true, passive: true });

    // Smart semantic click sound delegation across the entire site
    document.addEventListener("click", e => {
      const target = e.target?.closest?.("button, a, .tn-pin, input[type='checkbox']");
      if (!target || target.id === "soundToggle") return;

      if (target.id === "langToggle") return play("lang");
      if (target.matches("[data-add], [data-vc-add], [data-add-bundle], [data-buy-bundle], #pmAddBtn, #stageAddBtn, .f-add")) return play("add");
      if (target.matches("[data-bag-inc], #pmPlus")) return play("step");
      if (target.matches("[data-bag-dec], #pmMinus, #clearBagBtn, #resetPassportBtn")) return play("remove");
      if (target.matches("#bagBtn, #bagFab, #mobileBagBtn, #openBagFromMenu, #liveBagOpenBtn, #vanaBtn, #heroAskVana, #searchBtn, #passportBtn, [data-detail], [data-vc-detail], [data-open-product], #stageDetailBtn, #stagePhotoWrap, .f-view")) return play("open");
      if (target.matches("[data-close-modal], .modal-close")) return play("close");
      if (target.matches(".pill-btn, .cat-tile, .stage-thumb, #stagePrev, #stageNext, #arcPrev, #arcNext, .vana-tab, .origin-pills button, .tn-pin, .faq-q, .step-pill, .compass-opt")) return play("step");
      if (target.matches(".vana-chips button, .vana-followups button")) return play("send");
      return play("click");
    }, { capture: true, passive: true });

    // Subtle chime when Vana finishes a reply
    const vanaLog = document.getElementById("vanaLog");
    if (vanaLog) {
      let seenBots = vanaLog.querySelectorAll(".vana-msg.bot:not(.vana-typing)").length;
      new MutationObserver(() => {
        const nowBots = vanaLog.querySelectorAll(".vana-msg.bot:not(.vana-typing)").length;
        if (nowBots > seenBots) {
          seenBots = nowBots;
          play("reply");
        } else if (nowBots < seenBots) {
          seenBots = nowBots;
        }
      }).observe(vanaLog, { childList: true });
    }

    // Soft send pop on Vana form submit
    document.getElementById("vanaForm")?.addEventListener("submit", () => play("send"), { capture: true });
  }

  window.AharvanaSounds = { play, init };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
