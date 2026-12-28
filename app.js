/* ============================================================
   Sound It Out! Phonics Lab — app logic
   ============================================================ */
(function () {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------------- storage ---------------- */
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v === null ? fallback : v; } catch (e) { return fallback; }
    },
    set(key, value) { try { localStorage.setItem(key, String(value)); } catch (e) {} }
  };
  const loadSet = (key) => { try { return new Set(JSON.parse(store.get(key, "[]"))); } catch (e) { return new Set(); } };
  const saveSet = (key, set) => store.set(key, JSON.stringify(Array.from(set)));

  const mastered = loadSet("sil_mastered");
  let totalStars = parseInt(store.get("sil_stars", "0"), 10);
  if (!Number.isFinite(totalStars) || totalStars < 0) totalStars = 0;

  /* ---------------- speech ---------------- */
  const synth = window.speechSynthesis || null;
  const HINTS = Object.assign({}, SOUND_HINT, { x: "kss" });
  let voice = null;
  let speechBroken = !synth;
  let speechSeq = 0;

  function pickVoice() {
    if (!synth) return;
    let voices = [];
    try { voices = synth.getVoices() || []; } catch (e) { voices = []; }
    if (!voices.length) return;
    const en = voices.filter((v) => /^en([-_]|$)/i.test(v.lang || ""));
    const prefs = [/Samantha/i, /Google US English/i, /Microsoft Aria/i, /Microsoft Jenny/i, /Microsoft Zira/i, /Karen/i, /Moira/i, /Tessa/i, /Google UK English Female/i];
    let chosen = null;
    for (const p of prefs) { chosen = en.find((v) => p.test(v.name || "")); if (chosen) break; }
    if (!chosen) chosen = en.find((v) => v.default) || en[0] || null;
    voice = chosen;
  }
  if (synth) {
    pickVoice();
    try { synth.addEventListener("voiceschanged", pickVoice); } catch (e) { synth.onvoiceschanged = pickVoice; }
    setTimeout(pickVoice, 350);
    setTimeout(pickVoice, 1200);
  } else {
    const note = $("#speechNote");
    if (note) note.hidden = false;
  }

  function speak(text, opts) {
    opts = opts || {};
    return new Promise((resolve) => {
      if (!synth || speechBroken) { resolve(false); return; }
      try {
        const u = new SpeechSynthesisUtterance(text);
        u.lang = "en-US";
        if (voice) u.voice = voice;
        u.rate = opts.rate == null ? 0.92 : opts.rate;
        u.pitch = opts.pitch == null ? 1.05 : opts.pitch;
        u.volume = 1;
        let done = false;
        const finish = (ok) => { if (done) return; done = true; clearTimeout(timer); resolve(ok); };
        u.onend = () => finish(true);
        u.onerror = () => finish(false);
        const timer = setTimeout(() => finish(true), opts.timeout || Math.max(1500, text.length * 420));
        try { if (synth.speaking || synth.pending) synth.cancel(); } catch (e) {}
        synth.speak(u);
      } catch (e) { speechBroken = true; resolve(false); }
    });
  }
  const pause = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ---------------- stars ---------------- */
  const starCountEl = $("#starCount");
  const starCounterEl = $("#starCounter");
  function paintStars() { if (starCountEl) starCountEl.textContent = String(totalStars); }
  function addStar() {
    totalStars += 1;
    store.set("sil_stars", totalStars);
    paintStars();
    if (starCounterEl) {
      starCounterEl.classList.remove("bump");
      void starCounterEl.offsetWidth;
      starCounterEl.classList.add("bump");
    }
  }
  paintStars();

  /* ---------------- confetti ---------------- */
  const confettiLayer = $("#confettiLayer");
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function confetti(n) {
    if (!confettiLayer || reduceMotion) return;
    const colors = ["#FF6B6B", "#F5A623", "#20C997", "#4C6EF5", "#9B5DE5", "#FFD43B"];
    for (let i = 0; i < (n || 18); i++) {
      const p = document.createElement("span");
      p.className = "confetti-piece";
      p.style.left = (15 + Math.random() * 70) + "%";
      p.style.background = colors[i % colors.length];
      p.style.setProperty("--dx", (Math.random() * 160 - 80) + "px");
      p.style.setProperty("--rot", (Math.random() * 720 - 360) + "deg");
      p.style.animationDuration = (1.1 + Math.random() * 0.7) + "s";
      p.style.animationDelay = (Math.random() * 0.15) + "s";
      if (i % 3 === 0) { p.style.borderRadius = "50%"; p.style.width = "9px"; p.style.height = "9px"; }
      confettiLayer.appendChild(p);
      setTimeout(() => p.remove(), 2200);
    }
  }

  /* ============================================================
     PART 1 — SOUND BOARD & BLENDING
     ============================================================ */
  const playSection = $("#play");
  const wordCard = $("#wordCard");
  const familyChip = $("#familyChip");
  const wordPos = $("#wordPos");
  const wordEmoji = $("#wordEmoji");
  const emojiBubble = $("#emojiBubble");
  const tilesEl = $("#tiles");
  const hintsEl = $("#soundHints");
  const tipEl = $("#wcTip");
  const stripEl = $("#wordStrip");
  const blendBtn = $("#blendBtn");
  const sayBtn = $("#sayBtn");
  const nextBtn = $("#nextBtn");

  const VOWEL_KEYS = VOWELS.slice();
  let state = {
    vowel: VOWEL_KEYS.includes(store.get("sil_vowel", "a")) ? store.get("sil_vowel", "a") : "a",
    index: parseInt(store.get("sil_index", "0"), 10) || 0
  };

  function wordsOf(vowel) { return WORDS.filter((w) => w.v === vowel); }
  function currentWord() {
    const list = wordsOf(state.vowel);
    if (state.index < 0 || state.index >= list.length) state.index = 0;
    return list[state.index];
  }
  const IPA = LETTER_IPA;

  function paintVowelTabs() {
    $$(".vowel-tab").forEach((tab) => {
      const on = tab.dataset.vowel === state.vowel;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.tabIndex = on ? 0 : -1;
    });
  }

  function buildStrip() {
    const list = wordsOf(state.vowel);
    stripEl.innerHTML = "";
    list.forEach((w, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "word-chip" + (mastered.has(w.w) ? " done" : "");
      b.setAttribute("role", "tab");
      b.dataset.i = String(i);
      b.innerHTML = '<span class="wc-emoji" aria-hidden="true">' + esc(w.e) + "</span>" + esc(w.w);
      b.addEventListener("click", () => selectWord(i, true));
      stripEl.appendChild(b);
    });
    paintStrip();
  }
  function paintStrip() {
    $$(".word-chip", stripEl).forEach((chip) => {
      const on = parseInt(chip.dataset.i, 10) === state.index;
      chip.setAttribute("aria-selected", on ? "true" : "false");
      const w = wordsOf(state.vowel)[parseInt(chip.dataset.i, 10)];
      chip.classList.toggle("done", mastered.has(w.w));
      if (on) {
        // Scroll only the strip horizontally — never jump the page.
        const left = chip.offsetLeft - 12;
        try { stripEl.scrollTo({ left: Math.max(0, left), behavior: reduceMotion ? "auto" : "smooth" }); } catch (e) { stripEl.scrollLeft = Math.max(0, left); }
      }
    });
  }

  function paintWord() {
    const w = currentWord();
    const list = wordsOf(state.vowel);
    playSection.dataset.vowel = state.vowel;
    familyChip.textContent = w.fam.replace("-", "−") + " family";
    wordPos.textContent = (state.index + 1) + " / " + list.length;
    wordEmoji.textContent = w.e;
    wordEmoji.setAttribute("aria-label", w.w);
    emojiBubble.classList.remove("pop");
    void emojiBubble.offsetWidth;
    emojiBubble.classList.add("pop");

    tilesEl.innerHTML = "";
    hintsEl.innerHTML = "";
    const letters = w.w.split("");
    letters.forEach((ch, i) => {
      const isVowel = i === 1;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "tile-btn" + (isVowel ? " vowel" : "");
      b.dataset.i = String(i);
      b.dataset.ch = ch;
      b.setAttribute("aria-label", "Letter " + ch + ", sound " + (IPA[ch] || ch));
      b.textContent = ch;
      b.addEventListener("click", () => {
        const seq = ++speechSeq;
        b.classList.remove("tapped");
        void b.offsetWidth;
        b.classList.add("tapped");
        b.classList.add("lit");
        speak(HINTS[ch] || ch, { rate: 0.66, pitch: isVowel ? 1.08 : 1.04, timeout: 1500 }).then(() => {
          if (seq === speechSeq) b.classList.remove("lit");
        });
        tipEl.innerHTML = "The letter <em>" + esc(ch) + "</em> says <em>" + esc(IPA[ch] || ch) + "</em> — “" + esc(HINTS[ch] || ch) + "”.";
      });
      tilesEl.appendChild(b);

      const h = document.createElement("span");
      h.textContent = IPA[ch] || ch;
      hintsEl.appendChild(h);
    });
    tipEl.innerHTML = "Tap a letter tile to hear its sound — say the <em>sound</em>, not the letter name.";
    paintStrip();
    store.set("sil_vowel", state.vowel);
    store.set("sil_index", state.index);
  }

  function selectWord(i, autoSpeak) {
    speechSeq++;
    state.index = i;
    paintWord();
    if (autoSpeak) {
      const w = currentWord();
      setTimeout(() => speak(w.w, { rate: 0.86 }), 60);
    }
  }

  $$(".vowel-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      if (tab.dataset.vowel === state.vowel) return;
      speechSeq++;
      state.vowel = tab.dataset.vowel;
      state.index = 0;
      paintVowelTabs();
      buildStrip();
      paintWord();
    });
  });

  async function blendWord() {
    const w = currentWord();
    const seq = ++speechSeq;
    const tileEls = $$(".tile-btn", tilesEl);
    blendBtn.disabled = true;
    blendBtn.style.opacity = "0.75";
    tipEl.textContent = "Stretch the sounds…";
    for (let i = 0; i < tileEls.length; i++) {
      if (seq !== speechSeq) { blendBtn.disabled = false; blendBtn.style.opacity = ""; return; }
      const t = tileEls[i];
      t.classList.add("lit");
      tipEl.innerHTML = "Sound " + (i + 1) + " of 3: <em>" + esc(IPA[t.dataset.ch] || t.dataset.ch) + "</em>";
      await speak(HINTS[t.dataset.ch] || t.dataset.ch, { rate: 0.62, pitch: 1.04, timeout: 1400 });
      if (seq !== speechSeq) { blendBtn.disabled = false; blendBtn.style.opacity = ""; return; }
      t.classList.remove("lit");
      await pause(120);
    }
    tileEls.forEach((t) => t.classList.add("lit"));
    tipEl.innerHTML = "Now blend it fast… <em>" + esc(w.w) + "</em>!";
    emojiBubble.classList.remove("pop"); void emojiBubble.offsetWidth; emojiBubble.classList.add("pop");
    await speak(w.w, { rate: 0.8, pitch: 1.02 });
    tileEls.forEach((t) => t.classList.remove("lit"));
    if (seq === speechSeq) {
      tipEl.innerHTML = "You read <em>" + esc(w.w) + "</em> — “" + esc(IPA[w.w[0]]) + " " + esc(IPA[w.w[1]]) + " " + esc(IPA[w.w[2]]) + "” = <em>" + esc(w.w) + "</em>!";
    }
    blendBtn.disabled = false;
    blendBtn.style.opacity = "";
  }

  blendBtn.addEventListener("click", blendWord);
  sayBtn.addEventListener("click", () => {
    speechSeq++;
    const w = currentWord();
    emojiBubble.classList.remove("pop"); void emojiBubble.offsetWidth; emojiBubble.classList.add("pop");
    speak(w.w, { rate: 0.86 });
    tipEl.innerHTML = "Listen: <em>" + esc(w.w) + "</em>. Now say it with me!";
  });
  nextBtn.addEventListener("click", () => {
    const list = wordsOf(state.vowel);
    selectWord((state.index + 1) % list.length, true);
  });

  paintVowelTabs();
  buildStrip();
  paintWord();

  /* ============================================================
     PART 2 — MINI GAMES
     ============================================================ */
  const gameCard = $("#gameCard");
  const gameNameEl = $("#gameName");
  const qNumEl = $("#qNum");
  const gameScoreEl = $("#gameScore");
  const gameStage = $("#gameStage");
  const gameFeedback = $("#gameFeedback");
  const gameNext = $("#gameNext");
  const gameRestart = $("#gameRestart");
  const gameHint = $("#gameHint");

  const ROUND_LEN = 10;
  const game = { mode: "listen", qIndex: 0, score: 0, queue: [], answered: false, firstTry: true, best: { listen: parseInt(store.get("sil_best_listen", "0"), 10) || 0, vowel: parseInt(store.get("sil_best_vowel", "0"), 10) || 0 } };

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pickQueue() {
    // 10 unique words, balanced across the 5 vowels
    const perVowel = VOWELS.map((v) => shuffle(wordsOf(v)).slice(0, 2));
    return shuffle([].concat.apply([], perVowel));
  }

  function paintGameHeader() {
    qNumEl.textContent = String(Math.min(game.qIndex + 1, ROUND_LEN));
    gameScoreEl.textContent = String(game.score);
  }

  function setMode(mode, silent) {
    game.mode = mode;
    $$(".game-tab").forEach((t) => {
      const on = t.dataset.mode === mode;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
    });
    gameNameEl.textContent = mode === "listen" ? "🎧 Listen & Pick" : "🅰️ Missing Vowel";
    gameHint.textContent = mode === "listen"
      ? "Tap the speaker to hear the word, then tap its picture."
      : "Say the word for the picture, then tap the missing vowel sound.";
  }

  function startRound(mode) {
    if (mode) setMode(mode);
    speechSeq++;
    game.queue = pickQueue();
    game.qIndex = 0;
    game.score = 0;
    game.answered = false;
    game.firstTry = true;
    gameFeedback.className = "game-feedback";
    gameFeedback.innerHTML = "";
    gameNext.hidden = true;
    paintGameHeader();
    renderQuestion();
  }

  function feedback(kind, title, small) {
    gameFeedback.className = "game-feedback show " + kind;
    gameFeedback.innerHTML = "<div><strong>" + title + "</strong>" + (small ? "<small>" + small + "</small>" : "") + "</div>";
  }

  function saySounds(w) {
    const s = typeof w === "string" ? w : w.w;
    return IPA[s[0]] + " " + IPA[s[1]] + " " + IPA[s[2]];
  }

  function renderQuestion() {
    const w = game.queue[game.qIndex];
    game.answered = false;
    game.firstTry = true;
    gameFeedback.className = "game-feedback";
    gameFeedback.innerHTML = "";
    gameNext.hidden = true;
    paintGameHeader();

    if (game.mode === "listen") {
      const others = shuffle(WORDS.filter((x) => x.w !== w.w && x.e !== w.e && x.v === w.v));
      const others2 = others.length >= 2 ? others.slice(0, 2) : shuffle(WORDS.filter((x) => x.w !== w.w && x.e !== w.e)).slice(0, 2);
      const options = shuffle([w].concat(others2));
      gameStage.innerHTML =
        '<p class="g-instruction">Listen, then pick the picture.<small>Tap the speaker as many times as you need.</small></p>' +
        '<button type="button" class="speaker-btn" id="speakerBtn"><span class="spk-ico" aria-hidden="true">🔊</span> Hear the word</button>' +
        '<div class="choices" role="group" aria-label="Choose the matching picture">' +
        options.map((o, oi) =>
          '<button type="button" class="choice-pic" data-word="' + esc(o.w) + '" aria-label="Picture option ' + (oi + 1) + '">' +
          '<span class="cp-emoji" aria-hidden="true">' + esc(o.e) + "</span>" +
          '<span class="cp-label" hidden>' + esc(o.w) + "</span></button>"
        ).join("") + "</div>";
      $("#speakerBtn").addEventListener("click", () => {
        speak(w.w, { rate: 0.82 });
      });
      $$(".choice-pic", gameStage).forEach((btn) => {
        btn.addEventListener("click", () => answerListen(btn, w));
      });
    } else {
      const blank = '<span class="vp-blank" aria-label="missing vowel">?</span>';
      const letters = w.w.split("");
      const pattern = letters.map((ch, i) => i === 1 ? blank : '<span class="vp-letter">' + esc(ch) + "</span>").join("");
      gameStage.innerHTML =
        '<p class="g-instruction">Say the word, then tap the missing vowel.<small>What sound is in the middle?</small></p>' +
        '<div class="vowel-prompt"><div class="vp-emoji" aria-hidden="true">' + esc(w.e) + "</div>" +
        '<div class="vp-word" aria-label="' + esc(w.w[0]) + ' blank ' + esc(w.w[2]) + '">' + pattern + "</div></div>" +
        '<div class="vowel-choices" role="group" aria-label="Choose the missing vowel">' +
        VOWELS.map((v) => '<button type="button" class="vowel-choice" data-v="' + v + '" aria-label="Vowel ' + v + '">' + v + "</button>").join("") +
        "</div>";
      $$(".vowel-choice", gameStage).forEach((btn) => {
        btn.addEventListener("click", () => answerVowel(btn, w));
      });
    }
  }

  function win(w, extraNote) {
    game.answered = true;
    if (game.firstTry) {
      game.score += 1;
      addStar();
      mastered.add(w.w);
      saveSet("sil_mastered", mastered);
      paintStrip();
      confetti(16);
    }
    paintGameHeader();
    feedback("good", "Yes! “" + esc(w.w) + "” — " + esc(saySounds(w)) + " → " + esc(w.w) + (game.firstTry ? " ⭐" : ""), extraNote || (game.firstTry ? "Great blending! You earned a star." : "You got it! Listen once more to make it stick."));
    speak(w.w, { rate: 0.8 }).then(() => pause(120)).then(() => { if (!game.firstTry) speak(w.w, { rate: 0.95 }); });
    gameNext.hidden = false;
    gameNext.textContent = game.qIndex >= ROUND_LEN - 1 ? "See results ›" : "Next question ›";
  }

  function answerListen(btn, w) {
    if (game.answered) return;
    if (btn.dataset.word === w.w) {
      $$(".choice-pic", gameStage).forEach((b) => {
        b.disabled = true;
        if (b.dataset.word === w.w) { b.classList.add("correct"); b.classList.remove("dim"); } else { b.classList.add("dim"); }
        const lab = $(".cp-label", b); if (lab) lab.hidden = false;
      });
      win(w);
    } else {
      game.firstTry = false;
      btn.classList.add("wrong");
      btn.disabled = true;
      feedback("bad", "Not quite — listen again.", "Say the sounds: " + saySounds(w) + ". Try another picture!");
      speak(w.w, { rate: 0.74 });
    }
  }

  function answerVowel(btn, w) {
    if (game.answered) return;
    if (btn.dataset.v === w.w[1]) {
      $$(".vowel-choice", gameStage).forEach((b) => {
        b.disabled = true;
        if (b.dataset.v === w.w[1]) b.classList.add("correct"); else b.classList.add("dim");
      });
      const blank = $(".vp-blank", gameStage);
      if (blank) { blank.textContent = w.w[1]; blank.style.animation = "none"; }
      win(w);
    } else {
      game.firstTry = false;
      btn.classList.add("wrong");
      btn.disabled = true;
      feedback("bad", "Not quite — try again.", "Say it slowly: " + saySounds(w) + ". Which vowel sound is in the middle?");
      speak(w.w, { rate: 0.7 });
    }
  }

  gameNext.addEventListener("click", () => {
    speechSeq++;
    if (game.qIndex >= ROUND_LEN - 1) { renderResults(); return; }
    game.qIndex += 1;
    renderQuestion();
  });
  gameRestart.addEventListener("click", () => startRound());

  function renderResults() {
    const score = game.score;
    const pct = Math.round((score / ROUND_LEN) * 100);
    if (score > (game.best[game.mode] || 0)) {
      game.best[game.mode] = score;
      store.set(game.mode === "listen" ? "sil_best_listen" : "sil_best_vowel", score);
    }
    let title, sub, badge;
    if (score === ROUND_LEN) { badge = "🏆"; title = "Perfect round!"; sub = "Ten out of ten — you are a blending superstar. Try the other game or raise the challenge with the printable pack!"; }
    else if (score >= 8) { badge = "🌟"; title = "Brilliant!"; sub = "Your sound blending is really clicking. One more round and you will hit ten!"; }
    else if (score >= 5) { badge = "🎉"; title = "Great job!"; sub = "Nice reading! Play again — the same words come back in a new order, which is exactly how it sticks."; }
    else { badge = "💪"; title = "Good start!"; sub = "Every try builds a reader. Slow down, say each sound, and blend it again. You have got this!"; }
    if (score > 0) confetti(score >= 8 ? 40 : 20);
    const other = game.mode === "listen" ? "vowel" : "listen";
    const otherLabel = other === "listen" ? "🎧 Try Listen & Pick" : "🅰️ Try Missing Vowel";
    const starsHtml = Array.from({ length: ROUND_LEN }, (_, i) => i < score ? "⭐" : "☆").join("");
    gameStage.innerHTML =
      '<div class="results">' +
        '<div class="results-badge" aria-hidden="true">' + badge + "</div>" +
        '<div class="results-score">' + score + "<span> / " + ROUND_LEN + "</span></div>" +
        '<div class="results-stars" aria-label="' + score + ' of 10 stars">' + starsHtml + "</div>" +
        '<div class="results-title">' + title + "</div>" +
        '<p class="results-sub">' + sub + "</p>" +
        '<p class="results-best" style="color:var(--muted);font-size:13.5px;font-weight:800">Your best ' + (game.mode === "listen" ? "Listen & Pick" : "Missing Vowel") + " score: " + game.best[game.mode] + " / " + ROUND_LEN + "</p>" +
        '<div class="results-actions">' +
          '<button type="button" class="btn primary" id="againBtn">↺ Play again</button>' +
          '<button type="button" class="btn ghost" id="otherBtn">' + otherLabel + "</button>" +
        "</div>" +
        '<p style="font-size:13.5px;color:var(--muted);font-weight:700;margin-top:6px">Want screen-free practice? <a href="#pack" style="color:#4C6EF5;font-weight:800">See the printable pack ↓</a></p>' +
      "</div>";
    gameFeedback.className = "game-feedback";
    gameFeedback.innerHTML = "";
    gameNext.hidden = true;
    gameHint.textContent = "Pick another round — every round mixes all five short vowels.";
    qNumEl.textContent = String(ROUND_LEN);
    $("#againBtn").addEventListener("click", () => startRound());
    $("#otherBtn").addEventListener("click", () => startRound(other));
  }

  $$(".game-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      if (tab.dataset.mode === game.mode) return;
      startRound(tab.dataset.mode);
    });
  });

  setMode("listen", true);
  startRound("listen");

  /* ============================================================
     PART 3 — MONETIZATION (Gumroad + Amazon)
     ============================================================ */
  const gumroadBtn = $("#gumroadBtn");
  if (gumroadBtn && typeof AFFILIATE !== "undefined") {
    gumroadBtn.href = AFFILIATE.gumroadUrl;
    gumroadBtn.innerHTML = "Get the Printable Pack — " + esc(AFFILIATE.gumroadPrice) + " &nbsp;↗";
  }
  const checkedOn = $("#checkedOn");
  if (checkedOn && typeof AFFILIATE !== "undefined" && AFFILIATE.checkedOn) checkedOn.textContent = AFFILIATE.checkedOn;

  const picksGrid = $("#picksGrid");
  if (picksGrid && typeof AFFILIATE !== "undefined") {
    const tag = AFFILIATE.amazonTag;
    picksGrid.innerHTML = AFFILIATE.books.map((b) => {
      const href = "https://www.amazon.com/dp/" + encodeURIComponent(b.asin) + "?tag=" + encodeURIComponent(tag);
      return '<a class="pick-card" href="' + href + '" target="_blank" rel="noopener sponsored" aria-label="' + esc(b.title) + ' on Amazon">' +
        '<div class="pick-cover" style="--c1:' + esc(b.c1) + ";--c2:" + esc(b.c2) + '">' +
          '<span class="pick-badge">' + esc(b.badge) + "</span>" +
          '<span aria-hidden="true">' + esc(b.emoji) + "</span>" +
        "</div>" +
        '<div class="pick-body">' +
          '<div class="pick-meta"><span class="pick-rating">★ ' + esc(b.rating) + " <span style=\"font-weight:700\">(" + esc(b.reviews) + ")</span></span><span>" + esc(b.ages || "Ages 4–7") + "</span></div>" +
          '<h3 class="pick-title">' + esc(b.title) + "</h3>" +
          '<p class="pick-author">' + esc(b.author) + " · " + esc(b.subtitle) + "</p>" +
          '<p class="pick-desc">' + esc(b.desc) + "</p>" +
          '<div class="pick-foot"><span class="pick-price">' + esc(b.price) + (b.listPrice ? " <s>" + esc(b.listPrice) + "</s>" : "") + '</span><span class="pick-cta">View on Amazon ↗</span></div>' +
        "</div></a>";
    }).join("");
  }

  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
