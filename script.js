(() => {
  "use strict";

  // =========================================================
  // EASY CUSTOMIZATION CONFIG (Edit only this block!)
  // =========================================================
  const CONFIG = {
    // Secret password gate (case-insensitive)
    acceptedPasswords: ["dikuu", "vandrii", "sweetheart", "anjali"],
    passwordHint: "Hint: Try one of the cute names I call you (Dikuu, Vandrii, Sweetheart) or your own name!",

    // When your friendship started (YYYY-MM-DDTHH:MM:SS+05:30)
    friendshipStartDate: "2026-08-18T00:00:00+05:30",
    friendshipStartLabel: "Aug 18, 2026",

    // Typewriter speed (80ms per char matches design spec; Reveal button lets her skip anytime)
    letterCharMs: 80,

    // Optional: set true only if you drop a file at bg-music.mp3
    useCustomBgMusicMp3: false,
    autoStartMusicOnUnlock: true,

    worlds: [
      { id: 1, short: "01", name: "The Invitation" },
      { id: 2, short: "02", name: "Cloud Pavilion Letters" },
      { id: 3, short: "03", name: "Your Beautiful World" },
      { id: 4, short: "04", name: "Heart Constellation" },
      { id: 5, short: "05", name: "Music & Happiness" },
      { id: 6, short: "06", name: "A Thousand Wishes" },
      { id: 7, short: "07", name: "Moonlit Finale" },
      { id: 8, short: "08", name: "Secret Message" }
    ],

    photos: [
      { src: "anjali-1.jpg", caption: "The kind of smile that quietly fixes the whole day.", objectPosition: "center 18%", wide: false },
      { src: "anjali-2.jpg", caption: "Proof that some people carry their own sunshine.", objectPosition: "center 18%", wide: false },
      { src: "anjali-3.jpg", caption: "One of my absolute favorite chapters.", objectPosition: "center 22%", wide: false },
      { src: "anjali-5.jpg", caption: "Effortlessly golden, even on ordinary days.", objectPosition: "center 18%", wide: false },
      { src: "anjali-6.jpg", caption: "Just being you, and somehow that’s always enough.", objectPosition: "center 16%", wide: false },
      { src: "anjali-7.jpg", caption: "A memory I’d replay a hundred times.", objectPosition: "center 15%", wide: false },
      { src: "anjali-4.jpg", caption: "Main character energy, always.", objectPosition: "center 20%", wide: true }
    ],

    timeline: [
      { date: "Day One", title: "The Day We First Met", note: "Who knew a simple hello would quietly turn into my favorite friendship?" },
      { date: "First Chaos", title: "Vandrii Mode Officially Unlocked", note: "Nonstop teasing, dramatic reactions, and laughing till it hurts became our normal." },
      { date: "Comfort Zone", title: "Late Talks & Endless Rants", note: "Somewhere between random stories and honest chats, talking to you felt like home." },
      { date: "Favorite Memory", title: "Unplanned Days & Best Photos", note: "Zero big plans needed — just good vibes, bright smiles, and moments worth keeping." },
      { date: "Today & Always", title: "Still My #1 Dikuu", note: "Built this little universe so you never forget how special you truly are." }
    ],

    openWhen: [
      {
        id: "sad",
        icon: "🌧",
        title: "Open when you're sad",
        message: `Hey Dikuu — take a slow breath.

You don't have to pretend to be strong all the time. Bad days pass, loud feelings soften, and you are never alone in this. Text me anytime, even if you just want to sit quietly or complain about everything.`
      },
      {
        id: "miss",
        icon: "☾",
        title: "Open when you miss me",
        message: `Look up at the same moon for ten seconds, Sweetheart.

I'm probably thinking of one of our dumbest jokes right now too. Call me, send a random sticker, or spam three voice notes — I'm always just one message away.`
      },
      {
        id: "motivation",
        icon: "✦",
        title: "Open when you need motivation",
        message: `Stop doubting yourself, Anjali.

You have handled hard days before, learned things that once felt impossible, and kept your kind heart through all of it. Take one tiny step today — I'm cheering for you the loudest.`
      },
      {
        id: "laughing",
        icon: "😂",
        title: "Open when you're laughing",
        message: `WAIT — full Vandrii mode detected!

I hope whatever made you laugh this hard becomes one of those stories you retell ten times with extra drama. Save some of that chaotic energy to tell me later!`
      },
      {
        id: "lonely",
        icon: "♡",
        title: "Open when you feel lonely",
        message: `Even in the quietest midnight room, someone out here is genuinely grateful you exist.

You matter more than your tired brain tells you at 2 AM. Come back to this little universe whenever you need proof.`
      }
    ],

    futureLetter: `Dear Anjali (today's version of me),

I'm writing to you from a few years ahead just to whisper one thing: keep going.

Every dream you quietly carry right now — even the ones that feel intimidating — is worth trusting. There will be unexpected turns, new cities, proud milestones, and days when you finally realize how capable you truly were all along.

Stay soft without letting the world dim your spark. Keep laughing with your whole heart. Keep the people who protect your peace close. I'm so proud of who you're becoming.

With endless love,
Your Future Self ✧`,

    // 10 Stars plotted in a crisp HEART shape inside viewBox 600x480
    constellationStars: [
      { x: 300, y: 145, num: 1, label: "Star 01 · Your Laugh", msg: "Your laugh — the kind that instantly makes everyone around you smile too." },
      { x: 222, y: 88,  num: 2, label: "Star 02 · Vandrii Chaos", msg: "How you act like a total Vandrii and tease me nonstop, yet care more than anyone." },
      { x: 122, y: 130, num: 3, label: "Star 03 · Quiet Care", msg: "The way you always check in when you know something is on my mind, Dikuu." },
      { x: 108, y: 232, num: 4, label: "Star 04 · Blockbuster Stories", msg: "Your dramatic storytelling — even a 2-minute story becomes a blockbuster movie." },
      { x: 188, y: 332, num: 5, label: "Star 05 · Safe Space", msg: "How safe and easy it feels to just sit and talk to you about literally anything." },
      { x: 300, y: 422, num: 6, label: "Star 06 · Golden Heart", msg: "Your kind, soft heart that always wants the best for the people you love." },
      { x: 412, y: 332, num: 7, label: "Star 07 · Inside Jokes", msg: "Our inside jokes that nobody else on earth would ever understand." },
      { x: 492, y: 232, num: 8, label: "Star 08 · Spark", msg: "The way your eyes light up when you talk about the things you love." },
      { x: 478, y: 130, num: 9, label: "Star 09 · Sweetheart", msg: "How you stay my Sweetheart even on chaotic, messy, tiring days." },
      { x: 378, y: 88,  num: 10, label: "Star 10 · Forever", msg: "And honestly, I could write a thousand more." }
    ],

    messageCapsules: [
      { icon: "🫙", title: "A little reminder", body: "You never have to earn rest, kindness, or being loved. You already deserve all three just by being you." },
      { icon: "✨", title: "A reason to smile", body: "Reminder: you survived 100% of your hardest days — and looked iconic in royal blue while doing it." },
      { icon: "☾", title: "A future wish", body: "May you wake up one day living a life that feels even softer and brighter than your daydream journal." },
      { icon: "💫", title: "Something I never told you", body: "Your random check-in messages have fixed way more bad days for me than you probably realize, Dikuu." },
      { icon: "🌸", title: "A message for a difficult day", body: "When everything feels like too much, shrink the day down to the next peaceful hour. Breathe. You've got this." }
    ],

    // 5 original dreamy ambient tracks (optionally replace with mp3 by adding src: "song-1.mp3")
    musicRoomTracks: [
      {
        title: "Moonlight Over Dikuu",
        mood: "Soft Midnight Piano",
        reason: "Reminds me of calm late-night talks when the world goes quiet and talking feels effortless.",
        chords: [[220, 261.63, 329.63, 392], [174.61, 220, 261.63, 329.63], [196, 246.94, 293.66, 392], [164.81, 196, 246.94, 329.63]],
        wave: "sine"
      },
      {
        title: "Vandrii Chaos Waltz",
        mood: "Playful Starlight Chimes",
        reason: "For the exact second your mischievous smile shows up and everyone knows trouble is coming.",
        chords: [[261.63, 329.63, 392, 493.88], [293.66, 349.23, 440, 523.25], [246.94, 293.66, 392, 493.88], [220, 261.63, 329.63, 440]],
        wave: "triangle"
      },
      {
        title: "Pink Cloud Drift",
        mood: "Dreamy Lo-Fi Pad",
        reason: "Feels like golden hour by the sea — light, breezy, and effortlessly happy.",
        chords: [[174.61, 220, 261.63, 349.23], [146.83, 174.61, 220, 293.66], [196, 233.08, 293.66, 392], [130.81, 164.81, 196, 261.63]],
        wave: "sine"
      },
      {
        title: "Rainy Chai & Stories",
        mood: "Warm Acoustic Glow",
        reason: "For the days we turn a 2-minute story into an unforgettable hangout session.",
        chords: [[196, 246.94, 293.66, 369.99], [164.81, 196, 246.94, 329.63], [174.61, 220, 261.63, 329.63], [146.83, 185, 220, 293.66]],
        wave: "triangle"
      },
      {
        title: "Rare Star Lullaby",
        mood: "Gentle Celeste Notes",
        reason: "A soft reminder before sleep that you are appreciated beyond words, Sweetheart.",
        chords: [[261.63, 329.63, 392, 523.25], [220, 261.63, 329.63, 440], [174.61, 220, 261.63, 349.23], [196, 246.94, 293.66, 392]],
        wave: "sine"
      }
    ],

    // Funny "How Well Do You Know Yourself?" quiz
    quizQuestions: [
      {
        q: "When you say 'I'll sleep early tonight', what actually happens?",
        options: [
          { text: "Random reel spiral until way past midnight", type: "chaos" },
          { text: "Overthinking 14 imaginary scenarios peacefully", type: "dreamer" },
          { text: "One quick chat that turns into a 2-hour rant", type: "sunshine" }
        ]
      },
      {
        q: "Pick your official Vandrii superpower:",
        options: [
          { text: "Teasing your bestie with zero mercy", type: "chaos" },
          { text: "Giving unexpectedly deep life advice", type: "dreamer" },
          { text: "Fixing the whole mood just by smiling", type: "sunshine" }
        ]
      },
      {
        q: "What fuels your happiest day?",
        options: [
          { text: "Good food + zero alarms + dramatic gossip", type: "chaos" },
          { text: "Quiet clouds, music, and aesthetic photos", type: "dreamer" },
          { text: "Unplanned hangouts and loud laughs", type: "sunshine" }
        ]
      },
      {
        q: "When a small story happens to you, how do you tell it?",
        options: [
          { text: "Full movie trailer with sound effects", type: "chaos" },
          { text: "Calm recap with 10 hidden poetic details", type: "dreamer" },
          { text: "Half laughing before you even finish sentence one", type: "sunshine" }
        ]
      },
      {
        q: "Honestly, how iconic are you in royal blue?",
        options: [
          { text: "Illegal levels of iconic ✧", type: "sunshine" },
          { text: "100% moon-approved main character", type: "dreamer" },
          { text: "Even the mirror got jealous", type: "chaos" }
        ]
      }
    ],

    quizResults: {
      chaos: { title: "Certified Moonlit Vandrii 🙈", body: "Sweet Message #1 Unlocked: 60% mischief, 40% golden heart, 100% irreplaceable. Never tone down your hilarious energy!" },
      dreamer: { title: "The Midnight Stargazer ☾", body: "Sweet Message #1 Unlocked: Soft, wise, and quietly brilliant. Your imagination turns ordinary days into galaxies." },
      sunshine: { title: "The Rare Shooting Star ✧", body: "Sweet Message #1 Unlocked: You literally walk into rooms and make the lighting warmer. Pure comfort-person magic!" }
    },

    coupons: [
      { id: "ice-cream", icon: "🍦", title: "1 Free Ice Cream Date", desc: "Your favorite flavor, my treat — zero excuses allowed.", code: "DIKUU-ICE" },
      { id: "rant-session", icon: "🗣", title: "Unlimited Rant Session", desc: "Full active listening, zero interruptions, on your team.", code: "DIKUU-RANT" },
      { id: "vandrii-pass", icon: "🙈", title: "Vandrii Chaos Forgiveness", desc: "One free pass for extra teasing or forgetting to reply.", code: "VANDRII-PASS" },
      { id: "chai-run", icon: "☕", title: "Emergency Chai & Snacks Run", desc: "Stressful day? Redeem anytime for warm snacks & laughs.", code: "BESTIE-CHAI" },
      { id: "hangout-choice", icon: "🎬", title: "Your Choice Movie / Hangout", desc: "You pick the movie, playlist, or spot — zero complaints.", code: "SWEET-CHOICE" }
    ],

    wishes: [
      { cat: "Happiness", text: "May your days always be filled with genuine, unforced laughter, Dikuu.", x: 24, y: 66 },
      { cat: "Success", text: "May every hard-earned goal you chase turn into your proudest achievement.", x: 58, y: 70 },
      { cat: "Dreams", text: "May the quiet dreams you keep in your heart bloom bigger than you imagined.", x: 40, y: 48 },
      { cat: "Peace", text: "May you always find calm mornings, soft evenings, and people who protect your peace.", x: 18, y: 40 },
      { cat: "Future", text: "May your future hold beautiful places, exciting chapters, and zero regrets.", x: 66, y: 44 },
      { cat: "Strength", text: "Whenever life feels heavy, may you remember how strong and resilient you are.", x: 32, y: 24 },
      { cat: "Adventures", text: "May we still be making silly Vandrii memories years from now!", x: 60, y: 22 },
      { cat: "Kindness", text: "May the kindness you give so freely always come back to you tenfold, Sweetheart.", x: 42, y: 78 }
    ],

    finaleLines: [
      "In this huge universe, there are billions of stars.",
      "But some people shine differently.",
      "And you're one of those rare stars.",
      "Never stop shining."
    ]
  };

  // =========================================================
  // GLOBAL STATE
  // =========================================================
  const state = {
    currentWorld: 1,
    visitedWorlds: new Set([1]),
    isTransitioning: false,
    reducedMotion: window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    foundTreasures: new Set(),
    litStars: new Set(),
    openedCapsules: new Set(),
    unlockedGames: new Set(),
    openedWishes: new Set(),
    logoClicks: 0,
    logoTimer: null,
    isBgPlaying: false,
    isRoomPlaying: false,
    pausedBgForRoom: false,
    pausedForVoice: false,
    currentTrackIdx: 0
  };

  if (state.reducedMotion) document.body.classList.add("reduced-motion");

  // =========================================================
  // TOAST & SHARED STORY MODAL HELPERS (100% XSS-Safe)
  // =========================================================
  const dreamToast = document.getElementById("dream-toast");
  let toastTimeout = null;
  function showToast(msg, ms = 3200) {
    dreamToast.textContent = msg;
    dreamToast.removeAttribute("hidden");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => dreamToast.setAttribute("hidden", ""), ms);
  }

  const storyModal = document.getElementById("story-modal");
  const storyModalIcon = document.getElementById("story-modal-icon");
  const storyModalTag = document.getElementById("story-modal-tag");
  const storyModalTitle = document.getElementById("story-modal-title");
  const storyModalBody = document.getElementById("story-modal-body");

  function openStoryModal({ icon = "✦", tag = "Secret Note", title = "", body = "" }) {
    storyModalIcon.textContent = icon;
    storyModalTag.textContent = tag;
    storyModalTitle.textContent = title;
    storyModalBody.textContent = body;
    storyModal.removeAttribute("hidden");
  }

  function closeStoryModal() {
    storyModal.setAttribute("hidden", "");
  }

  document.getElementById("story-modal-close").addEventListener("click", closeStoryModal);
  document.getElementById("story-modal-ok").addEventListener("click", closeStoryModal);
  document.getElementById("story-modal-backdrop").addEventListener("click", closeStoryModal);

  // =========================================================
  // UNIFIED CANVAS: Starfield, Mouse Parallax, Trail, Click Sparkles
  // =========================================================
  const canvas = document.getElementById("universe-canvas");
  const ctx = canvas.getContext("2d");
  const isCoarsePointer = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

  let width = 0;
  let height = 0;
  let stars = [];
  let sparkles = [];
  let mouseX = 0.5;
  let mouseY = 0.5;
  let warpActive = false;

  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = width < 768 ? 68 : 126;
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.7 + Math.random() * 1.9,
      depth: 0.4 + Math.random() * 1.1,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.025, // 2–4s twinkle range
      color: ["#FFF5FF", "#F3A9D0", "#91A9E8", "#A88BE8"][Math.floor(Math.random() * 4)]
    }));
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  function spawnSparkleBurst(x, y, count = 18, heartMix = false) {
    if (state.reducedMotion) return;
    const colors = ["#FFF5FF", "#F3A9D0", "#A88BE8", "#91A9E8"];
    const cap = width < 768 ? 14 : count;
    for (let i = 0; i < cap; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const spd = 1.4 + Math.random() * 4.2;
      sparkles.push({
        x, y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - 0.8,
        size: 2 + Math.random() * 3.4,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1,
        decay: 0.028 + Math.random() * 0.022, // ~500ms
        isHeart: heartMix && Math.random() > 0.65
      });
    }
    if (sparkles.length > 180) sparkles.splice(0, sparkles.length - 180);
  }

  // Desktop glowing star cursor trail; touch devices trigger bursts on tap
  let lastTrailTime = 0;
  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX / Math.max(1, width);
    mouseY = e.clientY / Math.max(1, height);
    if (isCoarsePointer || state.reducedMotion) return;
    const now = performance.now();
    if (now - lastTrailTime > 38) {
      lastTrailTime = now;
      sparkles.push({
        x: e.clientX,
        y: e.clientY,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6 - 0.3,
        size: 1.8 + Math.random() * 1.8,
        color: Math.random() > 0.4 ? "#F3A9D0" : "#FFF5FF",
        life: 0.9,
        decay: 0.036,
        isHeart: false
      });
    }
  });

  document.addEventListener("click", (e) => {
    // Sparkle explosion on clicks anywhere (lightweight & joyful)
    spawnSparkleBurst(e.clientX, e.clientY, 16, false);
  });

  function renderUniverse(ts) {
    ctx.clearRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * 0.5;
    const offsetX = state.reducedMotion ? 0 : (mouseX - 0.5) * 28;
    const offsetY = state.reducedMotion ? 0 : (mouseY - 0.5) * 22;

    for (let i = 0; i < stars.length; i += 1) {
      const s = stars[i];
      if (warpActive && !state.reducedMotion) {
        // Tiny stars rush toward center during cinematic tunnel transition
        s.x += (cx - s.x) * 0.14;
        s.y += (cy - s.y) * 0.14;
        if (Math.hypot(cx - s.x, cy - s.y) < 12) {
          s.x = Math.random() * width;
          s.y = Math.random() * height;
        }
      }
      const alpha = state.reducedMotion ? 0.65 : 0.35 + 0.62 * (0.5 + 0.5 * Math.sin(ts * 0.002 + s.phase * 4 + s.speed * 100));
      ctx.globalAlpha = alpha;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x - offsetX * s.depth, s.y - offsetY * s.depth, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = sparkles.length - 1; i >= 0; i -= 1) {
      const p = sparkles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;
      if (p.life <= 0) {
        sparkles.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      if (p.isHeart) {
        ctx.font = `${Math.round(p.size * 4)}px sans-serif`;
        ctx.fillText("♡", p.x, p.y);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(renderUniverse);
  }
  requestAnimationFrame(renderUniverse);

  // Subtle ambient rising hearts
  const ambientHearts = document.getElementById("ambient-hearts");
  for (let i = 0; i < 8; i += 1) {
    const h = document.createElement("span");
    h.className = "sky-heart";
    h.textContent = i % 2 === 0 ? "♡" : "✦";
    h.style.left = `${6 + Math.random() * 88}%`;
    h.style.fontSize = `${12 + Math.random() * 14}px`;
    h.style.animationDuration = `${11 + Math.random() * 9}s`;
    h.style.animationDelay = `${Math.random() * 10}s`;
    ambientHearts.appendChild(h);
  }

  // Periodic clickable shooting star
  const shootingStarBtn = document.getElementById("shooting-star-btn");
  function launchShootingStar() {
    if (state.reducedMotion) return;
    shootingStarBtn.classList.remove("streaking");
    shootingStarBtn.style.top = `${8 + Math.random() * 24}%`;
    void shootingStarBtn.offsetWidth;
    shootingStarBtn.classList.add("streaking");
  }
  setInterval(launchShootingStar, 14000);
  setTimeout(launchShootingStar, 5500);

  shootingStarBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    spawnSparkleBurst(e.clientX, e.clientY, 28, true);
    openStoryModal({
      icon: "🌠",
      tag: "Shooting Star Wish",
      title: "You Caught a Shooting Star!",
      body: "Close your eyes for three seconds and make one quiet wish for yourself, Dikuu. I hope the universe says yes."
    });
  });

  // =========================================================
  // WEB AUDIO ENGINE (Shared Soft Ambient + Music Room Tracks)
  // =========================================================
  let audioCtx = null;
  let bgInterval = null;
  let customBgAudio = null;
  let roomInterval = null;
  let roomAudioEl = null;
  let roomChordIdx = 0;
  let roomProgress = 0;
  let roomProgressTimer = null;

  const musicToggleBtn = document.getElementById("music-toggle-btn");
  const musicIcon = document.getElementById("music-icon");

  function ensureAudioCtx() {
    if (!audioCtx) {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (Ctor) audioCtx = new Ctor();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playChordNotes(freqs, waveType = "sine", peak = 0.024, dur = 2.4) {
    const ac = ensureAudioCtx();
    if (!ac || ac.state !== "running") return;
    const now = ac.currentTime;
    freqs.forEach((f, idx) => {
      const osc = ac.createOscillator();
      const filter = ac.createBiquadFilter();
      const gain = ac.createGain();
      osc.type = idx === 0 ? "sine" : waveType;
      osc.frequency.setValueAtTime(f, now + idx * 0.22);
      filter.type = "lowpass";
      filter.frequency.value = 980;
      gain.gain.setValueAtTime(0.0001, now + idx * 0.22);
      gain.gain.linearRampToValueAtTime(idx === 0 ? peak * 1.2 : peak, now + idx * 0.22 + 0.14);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.22 + dur);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ac.destination);
      osc.start(now + idx * 0.22);
      osc.stop(now + idx * 0.22 + dur + 0.1);
    });
  }

  function updateBgMusicUI() {
    musicToggleBtn.classList.toggle("playing", state.isBgPlaying);
    musicToggleBtn.setAttribute("aria-pressed", String(state.isBgPlaying));
    musicIcon.textContent = state.isBgPlaying ? "🎵" : "🔇";
  }

  function startBgMusic() {
    if (state.isBgPlaying || state.isRoomPlaying) return;
    if (CONFIG.useCustomBgMusicMp3) {
      if (!customBgAudio) {
        customBgAudio = new Audio("bg-music.mp3");
        customBgAudio.loop = true;
        customBgAudio.volume = 0.24;
      }
      customBgAudio.play().then(() => {
        state.isBgPlaying = true;
        updateBgMusicUI();
      }).catch(() => {});
      return;
    }
    const progression = [
      [174.61, 220, 261.63, 329.63],
      [164.81, 196, 246.94, 293.66],
      [146.83, 174.61, 220, 261.63],
      [130.81, 164.81, 196, 246.94]
    ];
    let step = 0;
    ensureAudioCtx();
    playChordNotes(progression[0], "triangle", 0.02, 2.5);
    step = 1;
    clearInterval(bgInterval);
    bgInterval = setInterval(() => {
      playChordNotes(progression[step % progression.length], "triangle", 0.02, 2.5);
      step += 1;
    }, 2650);
    state.isBgPlaying = true;
    updateBgMusicUI();
  }

  function stopBgMusic() {
    clearInterval(bgInterval);
    bgInterval = null;
    if (customBgAudio) customBgAudio.pause();
    state.isBgPlaying = false;
    updateBgMusicUI();
  }

  musicToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    state.pausedForVoice = false;
    if (state.isBgPlaying) {
      stopBgMusic();
      showToast("Ambient music muted 🔇", 1800);
    } else {
      if (state.isRoomPlaying) stopRoomTrack();
      startBgMusic();
      showToast("Dreamy piano ambience playing 🎵", 2000);
    }
  });

  // =========================================================
  // REDUCED MOTION TOGGLE
  // =========================================================
  const motionToggleBtn = document.getElementById("motion-toggle-btn");
  const motionIcon = document.getElementById("motion-icon");
  function syncMotionBtn() {
    document.body.dataset.still = state.reducedMotion ? "1" : "0";
    document.body.classList.toggle("reduced-motion", state.reducedMotion);
    motionToggleBtn.setAttribute("aria-pressed", String(state.reducedMotion));
    motionIcon.textContent = state.reducedMotion ? "○" : "✧";
    motionToggleBtn.title = state.reducedMotion ? "Reduced motion active — click to restore" : "Click to reduce motion";
  }
  syncMotionBtn();
  motionToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    state.reducedMotion = !state.reducedMotion;
    syncMotionBtn();
    showToast(state.reducedMotion ? "Gentle reduced-motion mode enabled" : "Full magical animations enabled ✧", 2200);
  });

  // =========================================================
  // EASTER EGGS (Moon Double-Click, Logo x5, Hold Heart, Butterfly)
  // =========================================================
  document.getElementById("nav-moon-btn").addEventListener("dblclick", (e) => {
    e.stopPropagation();
    openStoryModal({
      icon: "☾",
      tag: "Secret Moon Note",
      title: "You Double-Clicked the Moon!",
      body: "Secret whisper: out of all the quiet nights this year, talking to you has been the brightest part of the sky."
    });
  });

  document.getElementById("universe-logo-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    state.logoClicks += 1;
    clearTimeout(state.logoTimer);
    state.logoTimer = setTimeout(() => { state.logoClicks = 0; }, 1800);
    if (state.logoClicks >= 5) {
      state.logoClicks = 0;
      spawnSparkleBurst(window.innerWidth / 2, window.innerHeight / 2, 42, true);
      openStoryModal({
        icon: "🌌",
        tag: "Hidden Galaxy Unlocked",
        title: "Five Taps — Secret Screen!",
        body: "Okay detective Vandrii, you really explored every corner! Bonus truth: you're my favorite human to make laugh."
      });
    }
  });

  // Press & Hold Glowing Heart
  const holdHeartBtn = document.getElementById("hold-heart-btn");
  const heartBloomOverlay = document.getElementById("heart-bloom-overlay");
  let holdTimer = null;
  function startHeartHold() {
    holdHeartBtn.classList.add("holding");
    clearTimeout(holdTimer);
    holdTimer = setTimeout(() => {
      holdHeartBtn.classList.remove("holding");
      heartBloomOverlay.removeAttribute("hidden");
      spawnSparkleBurst(window.innerWidth / 2, window.innerHeight / 2, 45, true);
      setTimeout(() => heartBloomOverlay.setAttribute("hidden", ""), 1450);
    }, 620);
  }
  function cancelHeartHold() {
    holdHeartBtn.classList.remove("holding");
    clearTimeout(holdTimer);
  }
  holdHeartBtn.addEventListener("pointerdown", startHeartHold);
  holdHeartBtn.addEventListener("pointerup", cancelHeartHold);
  holdHeartBtn.addEventListener("pointerleave", cancelHeartHold);
  holdHeartBtn.addEventListener("pointercancel", cancelHeartHold);

  // Hidden Butterfly (World 06)
  document.getElementById("hidden-butterfly-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    spawnSparkleBurst(e.clientX, e.clientY, 34, true);
    openStoryModal({
      icon: "🦋",
      tag: "Bonus Butterfly Letter",
      title: "You Found the Hidden Butterfly!",
      body: `Butterflies never see the colors on their own wings — maybe that's like you, Dikuu.

You don't always realize how much light, warmth, and laughter you bring to everyone around you. Thank you for simply being you.`
    });
  });

  // =========================================================
  // SECRET TREASURE HUNT (5 Objects Across Worlds 01–05)
  // =========================================================
  const treasureCountText = document.getElementById("treasure-count-text");
  document.querySelectorAll(".treasure-item").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = btn.dataset.treasureId;
      const name = btn.dataset.treasureName;
      const msg = btn.dataset.treasureMsg;
      const isNew = !state.foundTreasures.has(id);
      state.foundTreasures.add(id);
      btn.classList.add("found");
      treasureCountText.textContent = `${state.foundTreasures.size}/5`;
      spawnSparkleBurst(e.clientX, e.clientY, 26, true);

      if (isNew && state.foundTreasures.size === 5) {
        setTimeout(() => {
          openStoryModal({
            icon: "👑",
            tag: "Treasure Hunt Complete!",
            title: "All 5 Secret Objects Found!",
            body: "You explored every single world in your little universe! Secret reward unlocked: whenever you're having a rough day, send me the word 'STARLIGHT' and I owe you a surprise treat + instant hype call. ♡"
          });
        }, 420);
      } else {
        showToast(`${name} found! (${state.foundTreasures.size}/5) — ${msg}`, 4200);
      }
    });
  });

  document.getElementById("treasure-pill").addEventListener("click", (e) => {
    e.stopPropagation();
    const hints = [
      { id: "key", label: "World 01 · Starlight Key" },
      { id: "feather", label: "World 02 · Crystal Feather" },
      { id: "shell", label: "World 03 · Moon Shell" },
      { id: "crystal", label: "World 04 · Lavender Crystal" },
      { id: "compass", label: "World 05 · Star Compass" }
    ];
    const lines = hints.map((h) => `${state.foundTreasures.has(h.id) ? "✓" : "○"} ${h.label}`).join("\n");
    openStoryModal({
      icon: "🗝",
      tag: `Treasure Hunt · ${state.foundTreasures.size}/5`,
      title: "Secret Objects in Your Universe",
      body: lines + "\n\nFind all five glowing icons tucked inside Worlds 01–05 to unlock a secret reward!"
    });
  });

  // =========================================================
  // PASSWORD GATE
  // =========================================================
  const GATE_KEY = "anjali_little_universe_unlocked_v3";
  const passwordGate = document.getElementById("password-gate");
  const gateCard = document.getElementById("gate-card");
  const gateForm = document.getElementById("gate-form");
  const gateInput = document.getElementById("gate-input");
  const gateError = document.getElementById("gate-error");
  const gateHintBtn = document.getElementById("gate-hint-btn");
  const gateHint = document.getElementById("gate-hint");
  const floatingNav = document.getElementById("floating-nav");
  const universeMain = document.getElementById("universe-main");
  const journeyBar = document.getElementById("journey-bar");

  gateHint.textContent = CONFIG.passwordHint;
  gateHintBtn.addEventListener("click", () => {
    const hidden = gateHint.hasAttribute("hidden");
    if (hidden) {
      gateHint.removeAttribute("hidden");
      gateHintBtn.textContent = "Hide hint";
    } else {
      gateHint.setAttribute("hidden", "");
      gateHintBtn.textContent = "Need a starlight hint?";
    }
  });

  function unlockUniverse(withFx) {
    passwordGate.setAttribute("hidden", "");
    floatingNav.removeAttribute("hidden");
    universeMain.removeAttribute("hidden");
    journeyBar.removeAttribute("hidden");
    try { sessionStorage.setItem(GATE_KEY, "true"); } catch {}
    if (withFx) {
      spawnSparkleBurst(width / 2, height / 2, 48, true);
      showToast("Welcome to your little universe, Dikuu ✧", 2800);
      if (CONFIG.autoStartMusicOnUnlock) startBgMusic();
    }
  }

  try {
    if (sessionStorage.getItem(GATE_KEY) === "true") unlockUniverse(false);
  } catch {}

  gateForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = gateInput.value.trim().toLowerCase();
    const ok = CONFIG.acceptedPasswords.map((p) => p.toLowerCase().trim()).includes(val);
    if (ok) {
      gateError.setAttribute("hidden", "");
      unlockUniverse(true);
    } else {
      gateError.textContent = "Almost! Try one of my favorite nicknames for you ♡";
      gateError.removeAttribute("hidden");
      gateCard.classList.remove("shake");
      void gateCard.offsetWidth;
      gateCard.classList.add("shake");
      gateInput.select();
    }
  });

  // =========================================================
  // LIVE FRIENDSHIP COUNTER
  // =========================================================
  const startMs = new Date(CONFIG.friendshipStartDate).getTime();
  document.getElementById("counter-since-label").textContent = `Counting every smile since ${CONFIG.friendshipStartLabel}`;
  const cntDays = document.getElementById("cnt-days");
  const cntHours = document.getElementById("cnt-hours");
  const cntMins = document.getElementById("cnt-mins");
  const cntSecs = document.getElementById("cnt-secs");
  const finaleLiveSummary = document.getElementById("finale-live-summary");

  function tickCounter() {
    if (Number.isNaN(startMs)) return;
    const secsTotal = Math.floor(Math.max(0, Date.now() - startMs) / 1000);
    const d = Math.floor(secsTotal / 86400);
    const h = Math.floor((secsTotal % 86400) / 3600);
    const m = Math.floor((secsTotal % 3600) / 60);
    const s = secsTotal % 60;
    cntDays.textContent = String(d);
    cntHours.textContent = String(h).padStart(2, "0");
    cntMins.textContent = String(m).padStart(2, "0");
    cntSecs.textContent = String(s).padStart(2, "0");
    finaleLiveSummary.textContent = `${d} days, ${h} hrs & ${m} mins of Dikuu magic ☾`;
  }
  tickCounter();
  setInterval(tickCounter, 1000);

  // =========================================================
  // FLOATING PLANET MENU & CINEMATIC TRANSITION (920ms)
  // =========================================================
  const worldSections = Array.from(document.querySelectorAll(".world"));
  const transitionOverlay = document.getElementById("transition-overlay");
  const journeyStepLabel = document.getElementById("journey-step-label");
  const prevWorldBtn = document.getElementById("prev-world-btn");
  const nextWorldBtn = document.getElementById("next-world-btn");
  const planetMenuBtn = document.getElementById("planet-menu-btn");
  const planetOrbitModal = document.getElementById("planet-orbit-modal");
  const orbitRingStage = document.getElementById("orbit-ring-stage");
  const orbitLegend = document.getElementById("orbit-legend");

  function buildPlanetMenu() {
    // Clear existing orbs except center moon
    orbitRingStage.querySelectorAll(".planet-orb").forEach((el) => el.remove());
    orbitLegend.textContent = "";

    const radiusPct = 43;
    const total = CONFIG.worlds.length;
    CONFIG.worlds.forEach((w, idx) => {
      const angle = (idx / total) * Math.PI * 2 - Math.PI / 2;
      const x = 50 + radiusPct * Math.cos(angle);
      const y = 50 + radiusPct * Math.sin(angle);

      const orb = document.createElement("button");
      orb.type = "button";
      orb.className = "planet-orb";
      if (w.id === state.currentWorld) orb.classList.add("current");
      if (w.id === 8) orb.classList.add("secret-planet");
      orb.style.left = `${x}%`;
      orb.style.top = `${y}%`;
      orb.textContent = w.id === 8 ? "✦" : w.short;
      orb.title = w.name;
      orb.setAttribute("aria-label", `Visit ${w.name}`);
      orb.addEventListener("click", () => {
        closePlanetMenu();
        travelToWorld(w.id);
      });
      orbitRingStage.appendChild(orb);

      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = w.id === state.currentWorld ? "legend-chip active" : "legend-chip";
      chip.textContent = w.id === 8 ? "✦ Secret 08" : `${w.short} ${w.name}`;
      chip.addEventListener("click", () => {
        closePlanetMenu();
        travelToWorld(w.id);
      });
      orbitLegend.appendChild(chip);
    });
  }

  function openPlanetMenu() {
    buildPlanetMenu();
    planetOrbitModal.removeAttribute("hidden");
    planetMenuBtn.setAttribute("aria-expanded", "true");
  }
  function closePlanetMenu() {
    planetOrbitModal.setAttribute("hidden", "");
    planetMenuBtn.setAttribute("aria-expanded", "false");
  }

  planetMenuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (planetOrbitModal.hasAttribute("hidden")) openPlanetMenu(); else closePlanetMenu();
  });
  document.getElementById("orbit-close-btn").addEventListener("click", closePlanetMenu);
  document.getElementById("orbit-backdrop").addEventListener("click", closePlanetMenu);

  function syncJourneyBar() {
    if (state.currentWorld <= 7) {
      journeyStepLabel.textContent = `${String(state.currentWorld).padStart(2, "0")} / 07`;
      prevWorldBtn.disabled = state.currentWorld === 1;
      nextWorldBtn.disabled = false;
      nextWorldBtn.textContent = state.currentWorld === 7 ? "Secret 08 ✧" : "Next world →";
    } else {
      journeyStepLabel.textContent = "✦ 08 / SECRET";
      prevWorldBtn.disabled = false;
      nextWorldBtn.disabled = true;
    }
  }

  function travelToWorld(targetWorld) {
    if (targetWorld < 1 || targetWorld > 8 || targetWorld === state.currentWorld || state.isTransitioning) return;
    state.isTransitioning = true;

    const doSwitch = () => {
      state.currentWorld = targetWorld;
      state.visitedWorlds.add(targetWorld);
      document.body.dataset.world = String(targetWorld);
      document.body.classList.remove("finale-pure", "world-dark-secret");

      worldSections.forEach((sec) => {
        const wId = Number(sec.dataset.world);
        if (wId === targetWorld) {
          sec.removeAttribute("hidden");
          sec.classList.add("active");
        } else {
          sec.setAttribute("hidden", "");
          sec.classList.remove("active");
        }
      });

      syncJourneyBar();
      window.scrollTo({ top: 0, behavior: "auto" });

      if (targetWorld === 2) startTypewriter();
      if (targetWorld !== 3) stopSlideshow();
      if (targetWorld !== 5) stopHeartsSpawner();
      if (targetWorld === 8) startSecret8Sequence();
    };

    if (state.reducedMotion) {
      doSwitch();
      state.isTransitioning = false;
      return;
    }

    // Exact cinematic sequence: darken -> pink ring -> stars rush center -> zoom -> fade in (920ms)
    warpActive = true;
    transitionOverlay.removeAttribute("hidden");
    transitionOverlay.classList.remove("active");
    void transitionOverlay.offsetWidth;
    transitionOverlay.classList.add("active");

    setTimeout(() => doSwitch(), 440);
    setTimeout(() => {
      warpActive = false;
      transitionOverlay.classList.remove("active");
      transitionOverlay.setAttribute("hidden", "");
      state.isTransitioning = false;
    }, 920);
  }

  prevWorldBtn.addEventListener("click", () => travelToWorld(Math.max(1, state.currentWorld - 1)));
  nextWorldBtn.addEventListener("click", () => travelToWorld(Math.min(8, state.currentWorld + 1)));
  syncJourneyBar();

  // =========================================================
  // WORLD 01: ENVELOPE & COUNTDOWN
  // =========================================================
  const envelope = document.getElementById("envelope");
  const beginBtn = document.getElementById("begin-btn");
  const countdownBox = document.getElementById("countdown-box");
  const countdownNum = document.getElementById("countdown-num");
  const countdownFill = document.getElementById("countdown-fill");
  let countdownRunning = false;

  function triggerStart() {
    if (countdownRunning) return;
    countdownRunning = true;
    envelope.classList.add("open");
    beginBtn.disabled = true;
    countdownBox.removeAttribute("hidden");
    let n = 3;
    countdownNum.textContent = "3";
    countdownFill.style.width = "18%";

    const iv = setInterval(() => {
      n -= 1;
      if (n > 0) {
        countdownNum.textContent = String(n);
        countdownFill.style.width = n === 2 ? "56%" : "88%";
      } else {
        clearInterval(iv);
        countdownNum.textContent = "✧";
        countdownFill.style.width = "100%";
        setTimeout(() => {
          countdownRunning = false;
          beginBtn.disabled = false;
          countdownBox.setAttribute("hidden", "");
          travelToWorld(2);
        }, 300);
      }
    }, 520);
  }

  beginBtn.addEventListener("click", triggerStart);
  envelope.addEventListener("click", triggerStart);
  envelope.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); triggerStart(); }
  });

  // =========================================================
  // WORLD 02: TYPEWRITER LETTER (80ms/char), OPEN WHEN & FUTURE LETTER
  // =========================================================
  const personalLetter = `I wanted to build something magical — a whole little universe just for you, Dikuu.

One moment you're my chaotic Vandrii making me laugh until my sides hurt, and the next you're the kindest Sweetheart anyone could ever hope to have beside them.

Thank you for every honest conversation, every silly moment, and for making ordinary days glow.`;

  const typewriterOutput = document.getElementById("typewriter-output");
  const letterEnding = document.getElementById("letter-ending");
  let typeTimer = null;
  let letterDone = false;

  function revealFullLetter() {
    clearInterval(typeTimer);
    typewriterOutput.textContent = personalLetter;
    letterEnding.removeAttribute("hidden");
    letterDone = true;
  }

  function startTypewriter() {
    if (letterDone) return;
    clearInterval(typeTimer);
    typewriterOutput.textContent = "";
    letterEnding.setAttribute("hidden", "");
    if (state.reducedMotion) { revealFullLetter(); return; }
    const lines = personalLetter.split("\n");
    let idx = 0;
    const next = () => {
      const span = document.createElement("span");
      span.className = "px-line";
      span.textContent = lines[idx++];
      typewriterOutput.append(span, "\n");
      if (idx >= lines.length) { clearInterval(typeTimer); letterEnding.removeAttribute("hidden"); letterDone = true; }
    };
    typeTimer = setInterval(next, 1100);
    next();
  }
  document.getElementById("skip-typewriter-btn").addEventListener("click", revealFullLetter);

  // Open When Digital Envelopes
  const openWhenGrid = document.getElementById("open-when-grid");
  CONFIG.openWhen.forEach((item) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "open-when-card";
    const ic = document.createElement("span"); ic.className = "ow-env-icon"; ic.textContent = item.icon;
    const lbl = document.createElement("h4"); lbl.className = "ow-label"; lbl.textContent = item.title;
    const hnt = document.createElement("span"); hnt.className = "ow-hint"; hnt.textContent = "Tap to unseal ♡";
    card.append(ic, lbl, hnt);
    card.addEventListener("click", () => {
      spawnSparkleBurst(window.innerWidth / 2, window.innerHeight / 2, 22, true);
      openStoryModal({ icon: item.icon, tag: "Open When Letter", title: item.title, body: item.message });
    });
    openWhenGrid.appendChild(card);
  });

  // Letter From the Future
  const toggleFutureBtn = document.getElementById("toggle-future-btn");
  const futureLetterBody = document.getElementById("future-letter-body");
  futureLetterBody.textContent = CONFIG.futureLetter;
  toggleFutureBtn.addEventListener("click", () => {
    const isHidden = futureLetterBody.hasAttribute("hidden");
    if (isHidden) {
      futureLetterBody.removeAttribute("hidden");
      toggleFutureBtn.setAttribute("aria-expanded", "true");
      toggleFutureBtn.textContent = "Fold future letter";
      spawnSparkleBurst(window.innerWidth / 2, window.innerHeight / 2, 24, false);
    } else {
      futureLetterBody.setAttribute("hidden", "");
      toggleFutureBtn.setAttribute("aria-expanded", "false");
      toggleFutureBtn.textContent = "Open letter from future you ✧";
    }
  });

  // =========================================================
  // WORLD 03: POLAROIDS, LIGHTBOX, SLIDESHOW & TIMELINE
  // =========================================================
  const polaroidGrid = document.getElementById("polaroid-grid");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");

  CONFIG.photos.forEach((p) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = p.wide ? "polaroid wide-polaroid" : "polaroid";
    const img = document.createElement("img");
    img.src = p.src;
    img.alt = p.caption;
    img.loading = "lazy";
    img.style.objectPosition = p.objectPosition;
    const cap = document.createElement("p");
    cap.className = "polaroid-cap";
    cap.textContent = p.caption;
    card.append(img, cap);
    card.addEventListener("click", () => {
      lightboxImg.src = p.src;
      lightboxImg.alt = p.caption;
      lightboxCaption.textContent = p.caption;
      lightbox.removeAttribute("hidden");
    });
    polaroidGrid.appendChild(card);
  });

  function closeLightbox() { lightbox.setAttribute("hidden", ""); }
  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-backdrop").addEventListener("click", closeLightbox);

  const slideshowToggleBtn = document.getElementById("slideshow-toggle-btn");
  const slideshowBanner = document.getElementById("slideshow-banner");
  const slideshowImg = document.getElementById("slideshow-img");
  const slideshowCaption = document.getElementById("slideshow-caption");
  const slideshowCount = document.getElementById("slideshow-count");
  let slideIdx = 0;
  let slideTimer = null;

  function showSlide(i) {
    slideIdx = (i + CONFIG.photos.length) % CONFIG.photos.length;
    const item = CONFIG.photos[slideIdx];
    slideshowImg.src = item.src;
    slideshowImg.alt = item.caption;
    slideshowImg.style.objectPosition = item.objectPosition;
    slideshowCaption.textContent = item.caption;
    slideshowCount.textContent = `${slideIdx + 1} / ${CONFIG.photos.length}`;
  }
  function stopSlideshow() {
    clearInterval(slideTimer);
    slideTimer = null;
    slideshowToggleBtn.textContent = "▶ Play Slideshow";
  }
  slideshowToggleBtn.addEventListener("click", () => {
    if (slideTimer) {
      stopSlideshow();
    } else {
      slideshowBanner.removeAttribute("hidden");
      showSlide(slideIdx);
      slideTimer = setInterval(() => showSlide(slideIdx + 1), 3200);
      slideshowToggleBtn.textContent = "⏸ Pause Slideshow";
    }
  });
  document.getElementById("slide-prev-btn").addEventListener("click", () => showSlide(slideIdx - 1));
  document.getElementById("slide-next-btn").addEventListener("click", () => showSlide(slideIdx + 1));
  document.getElementById("slide-stop-btn").addEventListener("click", () => { stopSlideshow(); slideshowBanner.setAttribute("hidden", ""); });

  const timelineList = document.getElementById("timeline-list");
  CONFIG.timeline.forEach((step) => {
    const item = document.createElement("article");
    item.className = "timeline-item";
    const dot = document.createElement("span"); dot.className = "timeline-dot";
    const dt = document.createElement("span"); dt.className = "timeline-date"; dt.textContent = step.date;
    const h = document.createElement("h4"); h.textContent = step.title;
    const n = document.createElement("p"); n.textContent = step.note;
    item.append(dot, dt, h, n);
    timelineList.appendChild(item);
  });

  // =========================================================
  // WORLD 04: 10-STAR HEART CONSTELLATION & MESSAGE CAPSULES
  // =========================================================
  const SVG_NS = "http://www.w3.org/2000/svg";
  const constSvg = document.getElementById("constellation-svg");
  const starCountEl = document.getElementById("star-count");
  const starCardLabel = document.getElementById("star-card-label");
  const starCardText = document.getElementById("star-card-text");
  const starHeartComplete = document.getElementById("star-heart-complete");
  const starLines = [];

  CONFIG.constellationStars.forEach((s, idx) => {
    const next = CONFIG.constellationStars[(idx + 1) % CONFIG.constellationStars.length];
    const line = document.createElementNS(SVG_NS, "line");
    line.setAttribute("x1", String(s.x));
    line.setAttribute("y1", String(s.y));
    line.setAttribute("x2", String(next.x));
    line.setAttribute("y2", String(next.y));
    line.setAttribute("class", "c-line");
    constSvg.appendChild(line);
    starLines.push(line);
  });

  CONFIG.constellationStars.forEach((s, idx) => {
    const g = document.createElementNS(SVG_NS, "g");
    g.setAttribute("class", "c-star-group");
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "button");
    g.setAttribute("aria-label", s.label);

    const halo = document.createElementNS(SVG_NS, "circle");
    halo.setAttribute("cx", String(s.x));
    halo.setAttribute("cy", String(s.y));
    halo.setAttribute("r", "22");
    halo.setAttribute("class", "c-star-halo");

    const core = document.createElementNS(SVG_NS, "circle");
    core.setAttribute("cx", String(s.x));
    core.setAttribute("cy", String(s.y));
    core.setAttribute("r", "8.5");
    core.setAttribute("class", "c-star-core");

    const lbl = document.createElementNS(SVG_NS, "text");
    lbl.setAttribute("x", String(s.x));
    lbl.setAttribute("y", String(s.y - 16));
    lbl.setAttribute("text-anchor", "middle");
    lbl.setAttribute("class", "c-star-num");
    lbl.textContent = String(s.num);

    g.append(halo, core, lbl);

    const activateStar = () => {
      g.classList.add("lit");
      state.litStars.add(idx);
      starCountEl.textContent = String(state.litStars.size);
      starCardLabel.textContent = s.label;
      starCardText.textContent = s.msg;
      starLines[idx].classList.add("lit");
      const prevIdx = (idx - 1 + starLines.length) % starLines.length;
      if (state.litStars.has(prevIdx)) starLines[prevIdx].classList.add("lit");

      if (state.litStars.size === CONFIG.constellationStars.length) {
        starLines.forEach((l) => l.classList.add("lit"));
        starHeartComplete.removeAttribute("hidden");
        spawnSparkleBurst(window.innerWidth / 2, window.innerHeight / 2, 48, true);
      }
    };

    g.addEventListener("click", activateStar);
    g.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activateStar(); }
    });
    constSvg.appendChild(g);
  });

  // Floating Glass Message Capsules
  const capsulesTray = document.getElementById("capsules-tray");
  CONFIG.messageCapsules.forEach((cap, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "capsule-orb";
    const ic = document.createElement("span"); ic.textContent = cap.icon;
    const t = document.createElement("span"); t.textContent = cap.title;
    btn.append(ic, t);
    btn.addEventListener("click", () => {
      btn.classList.add("opened");
      state.openedCapsules.add(idx);
      spawnSparkleBurst(window.innerWidth / 2, window.innerHeight / 2, 24, true);
      openStoryModal({ icon: cap.icon, tag: "Glass Message Capsule", title: cap.title, body: cap.body });
    });
    capsulesTray.appendChild(btn);
  });

  // =========================================================
  // WORLD 05: MUSIC ROOM, QUIZ, MINI GAMES & COUPONS
  // =========================================================
  const trackTitleEl = document.getElementById("track-title");
  const trackMoodEl = document.getElementById("track-mood");
  const trackReasonEl = document.getElementById("track-reason");
  const trackPlayBtn = document.getElementById("track-play-btn");
  const trackProgressFill = document.getElementById("track-progress-fill");
  const vinylDisc = document.getElementById("vinyl-disc");
  const trackListEl = document.getElementById("track-list");

  function renderTrackList() {
    trackListEl.textContent = "";
    CONFIG.musicRoomTracks.forEach((t, idx) => {
      const row = document.createElement("button");
      row.type = "button";
      row.className = idx === state.currentTrackIdx ? "track-row active" : "track-row";
      const name = document.createElement("span"); name.textContent = `${idx + 1}. ${t.title}`;
      const meta = document.createElement("span"); meta.className = "track-row-meta"; meta.textContent = t.mood;
      row.append(name, meta);
      row.addEventListener("click", () => {
        state.currentTrackIdx = idx;
        loadTrackDetails();
        startRoomTrack();
      });
      trackListEl.appendChild(row);
    });
  }

  function loadTrackDetails() {
    const t = CONFIG.musicRoomTracks[state.currentTrackIdx];
    trackTitleEl.textContent = t.title;
    trackMoodEl.textContent = t.mood;
    trackReasonEl.textContent = `“${t.reason}”`;
    renderTrackList();
  }

  function stopRoomTrack() {
    clearInterval(roomInterval);
    clearInterval(roomProgressTimer);
    roomInterval = null;
    roomProgressTimer = null;
    if (roomAudioEl) { roomAudioEl.pause(); roomAudioEl = null; }
    state.isRoomPlaying = false;
    vinylDisc.classList.remove("spinning");
    trackPlayBtn.textContent = "▶ Play Song";
    if (state.pausedBgForRoom && !state.pausedForVoice) {
      state.pausedBgForRoom = false;
      startBgMusic();
    }
  }

  function startRoomTrack() {
    if (state.isBgPlaying) {
      state.pausedBgForRoom = true;
      stopBgMusic();
    }
    clearInterval(roomInterval);
    clearInterval(roomProgressTimer);
    const track = CONFIG.musicRoomTracks[state.currentTrackIdx];
    state.isRoomPlaying = true;
    vinylDisc.classList.add("spinning");
    trackPlayBtn.textContent = "⏸ Pause Song";
    roomProgress = 0;
    trackProgressFill.style.width = "0%";

    if (track.src) {
      roomAudioEl = new Audio(track.src);
      roomAudioEl.play().catch(() => {});
      roomAudioEl.addEventListener("ended", () => {
        state.currentTrackIdx = (state.currentTrackIdx + 1) % CONFIG.musicRoomTracks.length;
        loadTrackDetails();
        startRoomTrack();
      });
      return;
    }

    ensureAudioCtx();
    roomChordIdx = 0;
    playChordNotes(track.chords[0], track.wave, 0.032, 2.2);
    roomChordIdx = 1;
    roomInterval = setInterval(() => {
      playChordNotes(track.chords[roomChordIdx % track.chords.length], track.wave, 0.032, 2.2);
      roomChordIdx += 1;
    }, 2200);

    roomProgressTimer = setInterval(() => {
      roomProgress = (roomProgress + 2) % 100;
      trackProgressFill.style.width = `${roomProgress}%`;
    }, 220);
  }

  trackPlayBtn.addEventListener("click", () => {
    if (state.isRoomPlaying) stopRoomTrack(); else startRoomTrack();
  });
  document.getElementById("track-prev-btn").addEventListener("click", () => {
    state.currentTrackIdx = (state.currentTrackIdx - 1 + CONFIG.musicRoomTracks.length) % CONFIG.musicRoomTracks.length;
    loadTrackDetails();
    if (state.isRoomPlaying) startRoomTrack();
  });
  document.getElementById("track-next-btn").addEventListener("click", () => {
    state.currentTrackIdx = (state.currentTrackIdx + 1) % CONFIG.musicRoomTracks.length;
    loadTrackDetails();
    if (state.isRoomPlaying) startRoomTrack();
  });
  loadTrackDetails();

  // Games Tabs & Unlock Tracker
  const gamesUnlockedCount = document.getElementById("games-unlocked-count");
  function markGameDone(key) {
    state.unlockedGames.add(key);
    gamesUnlockedCount.textContent = String(state.unlockedGames.size);
    const tab = document.querySelector(`.game-tab[data-game="${key}"]`);
    if (tab) tab.classList.add("done");
  }

  const gameTabs = document.querySelectorAll(".game-tab");
  const gamePanels = document.querySelectorAll(".game-panel");
  gameTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.game;
      gameTabs.forEach((t) => {
        const act = t.dataset.game === target;
        t.classList.toggle("active", act);
        t.setAttribute("aria-selected", String(act));
      });
      gamePanels.forEach((p) => {
        if (p.id === `game-${target}`) p.removeAttribute("hidden"); else p.setAttribute("hidden", "");
      });
    });
  });

  // Activity 1: Funny Personality Quiz
  let qIdx = 0;
  let scores = { chaos: 0, dreamer: 0, sunshine: 0 };
  const quizStep = document.getElementById("quiz-step");
  const quizQuestion = document.getElementById("quiz-question");
  const quizOptions = document.getElementById("quiz-options");
  const quizResultBox = document.getElementById("quiz-result-box");

  function renderQuiz() {
    const item = CONFIG.quizQuestions[qIdx];
    quizStep.textContent = `Question ${qIdx + 1} of ${CONFIG.quizQuestions.length}`;
    quizQuestion.textContent = item.q;
    quizOptions.textContent = "";
    item.options.forEach((opt) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "quiz-opt-btn";
      b.textContent = opt.text;
      b.addEventListener("click", () => {
        scores[opt.type] += 1;
        qIdx += 1;
        if (qIdx < CONFIG.quizQuestions.length) {
          renderQuiz();
        } else {
          const winner = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
          const res = CONFIG.quizResults[winner];
          quizResultBox.textContent = "";
          const h = document.createElement("h4"); h.className = "quiz-result-title"; h.textContent = res.title;
          const p = document.createElement("p"); p.textContent = res.body;
          quizResultBox.append(h, p);
          quizResultBox.removeAttribute("hidden");
          markGameDone("quiz");
          spawnSparkleBurst(window.innerWidth / 2, window.innerHeight / 2, 34, true);
          qIdx = 0;
          scores = { chaos: 0, dreamer: 0, sunshine: 0 };
          renderQuiz();
        }
      });
      quizOptions.appendChild(b);
    });
  }
  renderQuiz();

  // Activity 2: Catch 8 Floating Hearts
  const heartsArena = document.getElementById("hearts-arena");
  const heartsScoreEl = document.getElementById("hearts-score");
  const rewardHearts = document.getElementById("reward-hearts");
  let heartsCaught = 0;
  let heartSpawner = null;
  function stopHeartsSpawner() { clearInterval(heartSpawner); heartSpawner = null; }
  function spawnCatchHeart() {
    const h = document.createElement("button");
    h.type = "button";
    h.className = "catch-heart";
    h.textContent = Math.random() > 0.35 ? "♡" : "✧";
    h.style.left = `${8 + Math.random() * 82}%`;
    h.style.top = `${10 + Math.random() * 72}%`;
    h.addEventListener("click", () => {
      h.remove();
      heartsCaught += 1;
      heartsScoreEl.textContent = String(heartsCaught);
      if (heartsCaught >= 8) {
        stopHeartsSpawner();
        heartsArena.textContent = "";
        const done = document.createElement("p");
        done.textContent = "All 8 glowing hearts caught! ✧";
        done.style.color = "#F3A9D0";
        done.style.fontWeight = "700";
        heartsArena.appendChild(done);
        rewardHearts.textContent = "Sweet Message #2 Unlocked: You caught every heart — just like you won a permanent spot in my favorite memories, Dikuu ♡";
        rewardHearts.removeAttribute("hidden");
        markGameDone("hearts");
        spawnSparkleBurst(window.innerWidth / 2, window.innerHeight / 2, 32, true);
      }
    });
    heartsArena.appendChild(h);
    setTimeout(() => h.remove(), 2200);
  }
  document.getElementById("start-hearts-btn").addEventListener("click", () => {
    heartsCaught = 0;
    heartsScoreEl.textContent = "0";
    heartsArena.textContent = "";
    stopHeartsSpawner();
    spawnCatchHeart();
    heartSpawner = setInterval(spawnCatchHeart, 680);
  });

  // Activity 3: Choose Mood
  const rewardMood = document.getElementById("reward-mood");
  const moodMap = {
    happy: "Sweet Message #3 Unlocked: Keep that gorgeous smile glowing, Sweetheart! Your happiness lights up the whole universe.",
    vandrii: "Sweet Message #3 Unlocked: Full Vandrii mode confirmed! Proceed with extra teasing and zero regrets 🙈",
    tired: "Sweet Message #3 Unlocked: Rest your eyes, drink water, and know I'm always proud of how hard you try ☾",
    hug: "Sweet Message #3 Unlocked: Sending the warmest cosmic hug right through the screen! Always here for you ♡"
  };
  document.querySelectorAll(".mood-btn").forEach((b) => {
    b.addEventListener("click", () => {
      rewardMood.textContent = moodMap[b.dataset.mood];
      rewardMood.removeAttribute("hidden");
      markGameDone("mood");
    });
  });

  // Coupon Book (persistent localStorage)
  const COUPON_KEY = "anjali_universe_coupons_v3";
  const couponGrid = document.getElementById("coupon-grid");
  const couponCountEl = document.getElementById("coupon-count");
  let redeemed = new Set();
  try {
    const raw = localStorage.getItem(COUPON_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) redeemed = new Set(parsed);
  } catch {}

  function saveCoupons() {
    try { localStorage.setItem(COUPON_KEY, JSON.stringify(Array.from(redeemed))); } catch {}
  }

  function renderCoupons() {
    couponGrid.textContent = "";
    couponCountEl.textContent = String(redeemed.size);
    CONFIG.coupons.forEach((c) => {
      const done = redeemed.has(c.id);
      const card = document.createElement("article");
      card.className = done ? "coupon-ticket redeemed" : "coupon-ticket";

      const body = document.createElement("div"); body.className = "coupon-body";
      const ic = document.createElement("span"); ic.className = "coupon-icon"; ic.textContent = c.icon;
      const t = document.createElement("h4"); t.className = "coupon-title"; t.textContent = c.title;
      const d = document.createElement("p"); d.className = "coupon-desc"; d.textContent = c.desc;
      const code = document.createElement("span"); code.className = "coupon-code"; code.textContent = c.code;
      body.append(ic, t, d, code);

      const stub = document.createElement("div"); stub.className = "coupon-stub";
      if (done) {
        const st = document.createElement("span"); st.className = "coupon-stamp"; st.textContent = "REDEEMED ♡";
        stub.appendChild(st);
      } else {
        const btn = document.createElement("button"); btn.type = "button"; btn.className = "btn-pink btn-sm"; btn.textContent = "Redeem";
        btn.addEventListener("click", () => {
          redeemed.add(c.id);
          saveCoupons();
          renderCoupons();
          spawnSparkleBurst(window.innerWidth / 2, window.innerHeight / 2, 28, true);
          showToast(`Redeemed "${c.title}"! Send code ${c.code} to claim ✧`, 4400);
        });
        stub.appendChild(btn);
      }
      card.append(body, stub);
      couponGrid.appendChild(card);
    });
  }
  renderCoupons();
  document.getElementById("reset-coupons-btn").addEventListener("click", () => {
    redeemed.clear();
    saveCoupons();
    renderCoupons();
    showToast("Coupons reset cleanly ✨", 2000);
  });

  // =========================================================
  // WORLD 06: WISHING JAR
  // =========================================================
  const wishingJar = document.getElementById("wishing-jar");
  const wishCategoryEl = document.getElementById("wish-category");
  const wishTextEl = document.getElementById("wish-text");
  const wishCountEl = document.getElementById("wish-count");

  CONFIG.wishes.forEach((w, idx) => {
    const s = document.createElement("button");
    s.type = "button";
    s.className = "jar-star";
    s.textContent = "★";
    s.style.left = `${w.x}%`;
    s.style.top = `${w.y}%`;
    s.setAttribute("aria-label", `Wish for ${w.cat}`);
    s.addEventListener("click", () => {
      s.classList.add("opened");
      state.openedWishes.add(idx);
      wishCategoryEl.textContent = `Wish for Your ${w.cat} ✦`;
      wishTextEl.textContent = w.text;
      wishCountEl.textContent = String(state.openedWishes.size);
    });
    wishingJar.appendChild(s);
  });

  // =========================================================
  // WORLD 07: FULL-SCREEN MOONLIT CINEMATIC FINALE
  // =========================================================
  const giftStage = document.getElementById("gift-stage");
  const cinematicFinale = document.getElementById("cinematic-finale");
  const finaleLines = document.getElementById("finale-lines");
  const finaleGlowHeart = document.getElementById("finale-glow-heart");
  const finaleActions = document.getElementById("finale-actions");

  document.getElementById("gift-box-btn").addEventListener("click", () => {
    giftStage.setAttribute("hidden", "");
    cinematicFinale.removeAttribute("hidden");
    document.body.classList.add("finale-pure");
    spawnSparkleBurst(window.innerWidth / 2, window.innerHeight * 0.35, 65, true);

    finaleLines.textContent = "";
    finaleGlowHeart.setAttribute("hidden", "");
    finaleActions.setAttribute("hidden", "");

    CONFIG.finaleLines.forEach((line, idx) => {
      setTimeout(() => {
        const p = document.createElement("p");
        p.className = "finale-line-item";
        p.textContent = line;
        finaleLines.appendChild(p);
      }, idx * 950);
    });

    setTimeout(() => {
      finaleGlowHeart.removeAttribute("hidden");
      finaleActions.removeAttribute("hidden");
      spawnSparkleBurst(window.innerWidth / 2, window.innerHeight * 0.65, 42, true);
    }, CONFIG.finaleLines.length * 950 + 300);
  });

  document.getElementById("restore-chrome-btn").addEventListener("click", () => {
    document.body.classList.remove("finale-pure");
  });
  document.getElementById("launch-secret8-btn").addEventListener("click", () => travelToWorld(8));

  // =========================================================
  // SECRET 8TH EXPERIENCE: 7 PLANETS -> HEART -> MOON ENVELOPE -> VOICE
  // =========================================================
  const secret8PlanetsWrap = document.getElementById("secret8-planets");
  const heartConnectPath = document.getElementById("heart-connect-path");
  const convergenceCaption = document.getElementById("convergence-caption");
  const planetHeartStage = document.getElementById("planet-heart-stage");
  const moonEnvelopeDrop = document.getElementById("moon-envelope-drop");
  const secret8Reveal = document.getElementById("secret8-reveal");

  // 7 target coordinates forming a glowing heart around (300, 220) inside 600x420
  const heartCoords = [
    { x: 50, y: 80 },  // bottom tip
    { x: 32, y: 60 },
    { x: 24, y: 39 },
    { x: 34, y: 23 },
    { x: 50, y: 36 },  // center notch
    { x: 66, y: 23 },
    { x: 76, y: 39 }
  ];

  function startSecret8Sequence() {
    document.body.classList.add("world-dark-secret");
    planetHeartStage.removeAttribute("hidden");
    moonEnvelopeDrop.setAttribute("hidden", "");
    secret8Reveal.setAttribute("hidden", "");
    heartConnectPath.classList.remove("drawn");
    secret8PlanetsWrap.textContent = "";
    convergenceCaption.textContent = "Gathering all seven worlds into one heart...";

    const nodes = [];
    for (let i = 0; i < 7; i += 1) {
      const ang = (i / 7) * Math.PI * 2;
      const node = document.createElement("div");
      node.className = "conv-planet";
      node.textContent = String(i + 1);
      node.style.left = `${50 + 38 * Math.cos(ang)}%`;
      node.style.top = `${50 + 38 * Math.sin(ang)}%`;
      secret8PlanetsWrap.appendChild(node);
      nodes.push(node);
    }

    setTimeout(() => {
      nodes.forEach((node, i) => {
        node.style.left = `${heartCoords[i].x}%`;
        node.style.top = `${heartCoords[i].y}%`;
      });
      heartConnectPath.classList.add("drawn");
      convergenceCaption.textContent = "Seven worlds. One glowing heart.";
    }, state.reducedMotion ? 120 : 650);

    setTimeout(() => {
      planetHeartStage.setAttribute("hidden", "");
      moonEnvelopeDrop.removeAttribute("hidden");
      spawnSparkleBurst(window.innerWidth / 2, window.innerHeight * 0.35, 36, true);
    }, state.reducedMotion ? 500 : 2900);
  }

  document.getElementById("final-moon-envelope-btn").addEventListener("click", () => {
    moonEnvelopeDrop.setAttribute("hidden", "");
    secret8Reveal.removeAttribute("hidden");
    spawnSparkleBurst(window.innerWidth / 2, window.innerHeight * 0.4, 58, true);
  });

  // Voice Note Player (Auto-pauses ambient & Music Room!)
  const voiceAudio = document.getElementById("voice-audio");
  const voiceStatus = document.getElementById("voice-status");
  const voiceFallback = document.getElementById("voice-fallback");

  voiceAudio.addEventListener("play", () => {
    if (state.isRoomPlaying) stopRoomTrack();
    if (state.isBgPlaying) {
      state.pausedForVoice = true;
      stopBgMusic();
      voiceStatus.textContent = "Playing my voice message (music paused) 🎧";
    }
  });
  function onVoiceStop() {
    voiceStatus.textContent = "Press play anytime to replay my voice message ♡";
    if (state.pausedForVoice) {
      state.pausedForVoice = false;
      startBgMusic();
    }
  }
  voiceAudio.addEventListener("pause", onVoiceStop);
  voiceAudio.addEventListener("ended", onVoiceStop);
  voiceAudio.addEventListener("error", () => voiceFallback.removeAttribute("hidden"));
  const vSrc = voiceAudio.querySelector("source");
  if (vSrc) vSrc.addEventListener("error", () => voiceFallback.removeAttribute("hidden"));

  document.getElementById("play-chime-btn").addEventListener("click", () => {
    if (state.isRoomPlaying) stopRoomTrack();
    if (state.isBgPlaying) { state.pausedForVoice = true; stopBgMusic(); }
    playChordNotes([261.63, 329.63, 392, 523.25], "sine", 0.04, 1.8);
    showToast("Gentle moon chime played ♪ Add voice-note.mp3 anytime!", 3200);
    setTimeout(onVoiceStop, 1800);
  });

  document.getElementById("back-to-world7-btn").addEventListener("click", () => travelToWorld(7));
  document.getElementById("replay-universe-btn").addEventListener("click", () => {
    envelope.classList.remove("open");
    giftStage.removeAttribute("hidden");
    cinematicFinale.setAttribute("hidden", "");
    travelToWorld(1);
  });

  // Escape closes any open modal cleanly
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!storyModal.hasAttribute("hidden")) closeStoryModal();
      if (!lightbox.hasAttribute("hidden")) closeLightbox();
      if (!planetOrbitModal.hasAttribute("hidden")) closePlanetMenu();
    }
  });
})();
