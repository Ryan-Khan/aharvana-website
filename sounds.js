/* ============================================================
   AHARVANA — Organic Web Audio UI Soundscape (zero external files)
   Synthesizes subtle, warm wooden clicks, ceramic chimes & airy pops.
   Auto-respects user gesture rules, persists mute state locally.
   ============================================================ */
(() => {
  const STORE_KEY = "aharvana-sound-v1";
  let muted = false;
  try { muted = localStorage.getItem(STORE_KEY) === "off"; } catch {}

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
      if (target.matches("[data-add], [data-vc-add], [data-add-bundle], [data-buy-bundle], #pmAddBtn, #stageAddBtn")) return play("add");
      if (target.matches("[data-bag-inc], #pmPlus")) return play("step");
      if (target.matches("[data-bag-dec], #pmMinus, #clearBagBtn, #resetPassportBtn")) return play("remove");
      if (target.matches("#bagBtn, #bagFab, #mobileBagBtn, #openBagFromMenu, #liveBagOpenBtn, #vanaBtn, #heroAskVana, #searchBtn, #passportBtn, [data-detail], [data-vc-detail], [data-open-product], #stageDetailBtn, #stagePhotoWrap")) return play("open");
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
