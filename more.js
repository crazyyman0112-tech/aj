(() => {
const ME = { birthday: "04-19", gifted: "01-01" }; // "MM-DD"
const $ = id => document.getElementById(id), dlg = document.querySelector("dialog.bc"), body = document.body;
const make = (p, tag, text = "", cls = "") => { const e = document.createElement(tag); e.textContent = text; e.className = cls; p.append(e); return e; };
const btn = (p, t, fn) => { const b = make(p, "button", t, "bc-btn"); b.type = "button"; b.onclick = () => fn(b); return b; };
const sec = t => { const d = make(dlg, "details"); make(d, "summary", t); return make(d, "div"); };
const pick = a => a[Math.random()*a.length|0];
const get = k => { try { return JSON.parse(localStorage.getItem("mo_"+k)); } catch { return null; } };
const set = (k, v) => { try { localStorage.setItem("mo_"+k, JSON.stringify(v)); return true; } catch { return false; } };
function burst(n = 30) { if (body.dataset.still === "1") return; for (let i = 0; i < n; i++) { const s = make(dlg.open ? dlg : body, "span", i%2 ? "★" : "💙", "px-bit"); s.style.left = Math.random()*100+"vw"; s.style.top = "0"; s.animate([{opacity:1},{transform:`translateY(100vh) rotate(180deg)`,opacity:0}], 2000+Math.random()*2000).onfinish = () => s.remove(); } }
const voice = () => $("voice-audio")?.play().catch(() => {});
const breathe = p => { const r = make(p, "div", "Breathe in… 4", "mo-ring"); let t = 0; const id = setInterval(() => { t++; const s = t % 19; r.textContent = s < 4 ? `Breathe in… ${4-s}` : s < 11 ? `Hold… ${11-s}` : `Breathe out… ${19-s}`; r.style.scale = s < 11 ? 1.3 : .8; if (t >= 57) { clearInterval(id); r.textContent = "Well done 💙"; } }, 1000); };

let s = sec("🌈 My mood sky"), o = make(s, "div");
[["Happy",40,"Stay glowing. I love this for you."],["Tired",-30,"Rest, Vandrii. The stars can wait."],["Overthinking",-70,"One breath at a time."],["Missing You",70,"I’m right here. Press play."]].forEach(([m,h,t]) => btn(s, m, () => {
  document.querySelector(".px-tint").style.backgroundColor = `hsl(${230+h} 70% 55% / .16)`;
  document.querySelectorAll(".px-stars i").forEach(x => x.style.animationDuration = m === "Happy" ? "2s" : "10s");
  o.replaceChildren(); make(o, "p", t, "bc-note"); if (m === "Overthinking") breathe(o); if (m === "Missing You") btn(o, "▶ Play my voice", voice); }));

s = sec("💌 Open when…");
[["you’re overthinking","Not every thought needs an answer tonight.",breathe],["you miss me","Missing you too. Here’s my voice.",p => btn(p,"▶ Play",voice)],["you’re having a bad day","Silly joke 1: certified chaos on duty. 2: your overthinking needs a day off. 3: I’d fight your bad day, but I’d need snacks. 🤗",() => burst()],["you need to smile","",p => btn(p,"Compliment me",b => b.textContent = pick(["Your laugh is contagious.","You make kindness look easy.","Main character energy.","The world is nicer with you."]))],["you can’t sleep","Close your eyes, Sweetheart. The moon has the night shift."],["you’re proud of yourself","I’m proud of you too! 🎉",() => burst(50)]].forEach(([n,t,x]) => { const d = make(s,"details"); make(d,"summary","✉️ "+n); if (t) make(d,"p",t); x && (n.includes("overthinking") ? btn(d,"Start breathing",() => x(d)) : n.includes("bad") || n.includes("proud") ? btn(d,"Open 🎁",x) : x(d)); });

s = sec("🎨 If you were…");
[["a color","Royal blue: calm, deep and hard to look away from."],["a season","Monsoon: you make everything feel fresh."],["a sky","The one just after sunset, soft and full."],["a song","The one I never skip."],["a flower","A sunflower: you find the light."]].forEach(([k,v]) => btn(s,`If you were ${k} ↻`,b => b.textContent = b.textContent === v ? `If you were ${k} ↻` : v));

s = sec("🫙 Promise star jar"); o = make(s,"p","","bc-note");
btn(s,"🫙✨ Tap the jar",() => o.textContent = "⭐ " + pick(["One surprise coffee date.","I’ll answer your late-night rants.","A hundred more silly photos.","I’ll cheer for you loudly.","I’ll be honest, kindly."]));

s = sec("🌌 Constellation builder");
const c = make(s,"canvas","","mo-sky"); c.width = 320; c.height = 320; const x = c.getContext("2d"); let pts = [];
const draw = () => { x.fillStyle="#0b0719"; x.fillRect(0,0,320,320); x.strokeStyle="#91A9E8"; x.beginPath(); pts.forEach(([a,b]) => x.lineTo(a,b)); x.stroke(); x.fillStyle="#fff"; x.textAlign="center"; pts.forEach(([a,b]) => { x.beginPath(); x.arc(a,b,4,0,7); x.fill(); }); if (pts.length >= 5) { x.font="14px serif"; x.fillText("The Dikuu Constellation",160,292); x.fillText("Official 2027 Edition",160,310); } };
c.onclick = e => { const r = c.getBoundingClientRect(); if (pts.length < 7) pts.push([(e.clientX-r.left)*320/r.width,(e.clientY-r.top)*320/r.height]); draw(); }; draw();
const download = (cv,name) => { const a = document.createElement("a"); a.href = cv.toDataURL(); a.download = name; a.click(); };
make(s,"p","Tap 5 to 7 stars."); btn(s,"Clear",() => { pts=[]; draw(); }); btn(s,"Save PNG",() => download(c,"dikuu-constellation.png"));

s = sec("🖼️ Lock screen wallpaper");
btn(s,"Make my wallpaper",() => { const w = document.createElement("canvas"); w.width=1080; w.height=2340; const g = w.getContext("2d"), gr = g.createLinearGradient(0,0,0,2340); gr.addColorStop(0,"#0b0719"); gr.addColorStop(1,"#4f5fa8"); g.fillStyle=gr; g.fillRect(0,0,1080,2340); g.fillStyle="#fff"; for (let i=0;i<220;i++) g.fillRect(Math.random()*1080,Math.random()*2340,3,3); g.textAlign="center"; g.font="italic 110px serif"; g.fillText("Anjali",540,1500); g.font="44px serif"; g.fillText(pick(["You carry your own sunshine.","Be gentle with yourself.","Keep shining."]),540,1600); g.fillText(new Date().toLocaleDateString("en-IN",{dateStyle:"long"}),540,1690); download(w,"anjali-sky.png"); });

s = sec("🃏 Memory match"); const grid = make(s,"div","","mo-grid"); let first = null, lock = false, found = 0;
const deal = () => { grid.replaceChildren(); first = null; lock = false; found = 0; o2.textContent = "";
  [1,2,3,4,5,6,7,1,2,3,4,5,6,7].sort(() => Math.random()-.5).forEach(n => { const b = btn(grid,"✦",() => { if (lock || b === first || b.dataset.done) return; const i = make(b,"img"); b.firstChild.remove(); i.src = `anjali-${n}.jpg`; i.alt = "Photo "+n; b.dataset.n = n;
    if (!first) return first = b; const f = first; first = null;
    if (f.dataset.n === b.dataset.n) { f.dataset.done = b.dataset.done = 1; o2.textContent = pick(["That smile!","So pretty.","Vandrii approved.","Favourite one."]); if (++found === 7) burst(60); }
    else { lock = true; setTimeout(() => { f.textContent = b.textContent = "✦"; lock = false; },800); } }); }); };
const o2 = make(s,"p","","bc-note"); btn(s,"Shuffle again",() => deal()); deal();

s = sec("🎡 Spin the universe"); const wheel = make(s,"div","✦","mo-wheel"); o = make(s,"p","","bc-note"); let turn = 0;
const picks = ["Eat something sweet 🍰","Watch a cozy movie 🎬","Text Mihir for a rant 📱","Take a nap 😴","Play your favourite song 🎧","Drink some water, Vandrii! 💧"];
btn(s,"Spin",b => { b.disabled = true; o.textContent = "…"; turn += 1440 + Math.random()*360; wheel.style.rotate = turn+"deg"; setTimeout(() => { o.textContent = pick(picks); b.disabled = false; },2000); });

s = sec("⏳ Time capsule"); const ta = make(s,"textarea","","bc-input"); ta.placeholder = "Dear me in December 2027…"; o = make(s,"p","","bc-note");
const show = () => { const v = get("capsule"); ta.hidden = !!v; save.hidden = !!v; if (!v) return; o.textContent = new Date() >= new Date(2027,11,1) ? v.text : `🔒 Locked on ${v.date}. Opens 1 December 2027.`; };
const save = btn(s,"Lock it",() => { if (ta.value.trim() && !set("capsule",{text:ta.value,date:new Date().toLocaleDateString("en-IN")})) o.textContent = "This browser couldn’t save it."; show(); }); show();

s = sec("🌠 Wish to the stars"); const wi = make(s,"input","","bc-input"); wi.placeholder = "A wish for 2027"; const sky = make(s,"div","","bc-sky");
btn(s,"Release to the sky",() => { if (!wi.value.trim()) return; const w = make(sky,"span",wi.value,"bc-lantern"); wi.value = ""; setTimeout(() => { w.remove(); make(sky,"span","✨","mo-star").style.left = Math.random()*90+"%"; },5000); });

s = sec("🎧 Soft sounds"); let ac; const on = {};
const stop = k => { on[k]?.(); delete on[k]; };
["Rain","Wind","Chimes"].forEach(k => btn(s,k,() => { if (on[k]) return stop(k); ac ||= new AudioContext(); ac.resume(); const g = ac.createGain(); g.connect(ac.destination);
  if (k === "Chimes") { g.gain.value = .05; const id = setInterval(() => { const os = ac.createOscillator(), e = ac.createGain(); os.frequency.value = pick([880,988,1175,1319]); e.gain.setValueAtTime(1,ac.currentTime); e.gain.exponentialRampToValueAtTime(.001,ac.currentTime+2); os.connect(e).connect(g); os.start(); os.stop(ac.currentTime+2); },1400); on[k] = () => { clearInterval(id); g.disconnect(); }; }
  else { const buf = ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate); buf.getChannelData(0).forEach((_,i,d) => d[i] = Math.random()*2-1); const n = ac.createBufferSource(), f = ac.createBiquadFilter(); n.buffer = buf; n.loop = true; f.frequency.value = k === "Rain" ? 2500 : 350; g.gain.value = k === "Rain" ? .04 : .09; n.connect(f).connect(g); n.start(); on[k] = () => { n.stop(); g.disconnect(); }; } }));
$("voice-audio")?.addEventListener("play",() => Object.keys(on).forEach(stop));

s = sec("💬 Tell me"); ["Send a ❤️","That made me smile","Call me rn"].forEach(t => btn(s,t,() => open("https://wa.me/?text="+encodeURIComponent(t),"_blank","noopener")));
btn(s,"✨ Replay the magic",() => { try { sessionStorage.clear(); } catch {} scrollTo(0,0); location.reload(); });

const h = new Date().getHours(), md = new Date().toLocaleDateString("en-CA").slice(5);
const hi = h >= 5 && h < 12 ? "Good morning, Sweetheart. Hope today is gentle with you." : h >= 12 && h < 17 ? "Good afternoon, Dikuu." : h >= 17 && h < 22 ? "Good evening, Dikuu." : "Late night scrolling, Vandrii? Get some rest after this.";
const special = { "01-01":"Happy New Year 2027! 🎆", [ME.birthday]:"Happy birthday, Anjali! 🎂", [ME.gifted]:"Your universe’s special day 💙" }[md] || (new Date().toDateString() === new Date(2027,7,1).toDateString() ? "Happy Friendship Day! 🤝" : "");
dlg.querySelector("h2").after(Object.assign(document.createElement("p"),{className:"bc-note",textContent:special || hi}));
document.querySelector(".bc-fab").addEventListener("click",() => special && burst(), { once:true });

// three hidden moons
const eggs = new Set(); [...document.querySelectorAll("section.world")].filter((_,i) => [0,2,5].includes(i)).forEach((w,i) => { const e = make(w,"button","🌙","mo-egg"); e.type="button"; e.setAttribute("aria-label","Hidden moon"); e.onclick = () => { eggs.add(i); e.remove(); alert(eggs.size < 3 ? `Hidden moon ${eggs.size}/3 🌙` : "🏅 Official Finder of Hidden Magic: Certified Dikuu"); }; });

// side thread and swipe
const thread = make(body,"div","","mo-thread"); for (let i=0;i<8;i++) make(thread,"i");
const light = () => [...thread.children].forEach((d,i) => d.classList.toggle("lit", i < +body.dataset.world)); light(); new MutationObserver(light).observe(body,{attributes:true,attributeFilter:["data-world"]});
let sx = 0, shown = 0; const box = $("lightbox");
box.addEventListener("touchstart",e => sx = e.touches[0].clientX,{passive:true});
box.addEventListener("touchend",e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) < 50) return; const cards = [...$("polaroid-grid").children]; shown = cards.findIndex(k => k.querySelector("img").src === $("lightbox-img").src); cards[(shown + (d<0?1:6)) % 7].click(); });
const moons = dlg.querySelector(".bc-grid"); let mi = -1, mx = 0;
moons.parentElement.addEventListener("touchstart",e => mx = e.touches[0].clientX,{passive:true});
moons.parentElement.addEventListener("touchend",e => { const d = e.changedTouches[0].clientX - mx; if (Math.abs(d) > 50) { mi = (mi + (d<0?1:11)) % 12; moons.children[mi].click(); } });

$("gate-card")?.append(Object.assign(document.createElement("p"),{className:"px-caption",textContent:"Only the universe’s favorite person knows the magic word."}));
const L = document.querySelector(".px-load"); if (L) L.textContent = "✦ Gathering moonlight, polishing the stars, and packing a thousand smiles for you…";
$("typewriter-output")?.parentElement.querySelector(".letter-coda")?.append(Object.assign(document.createElement("p"),{textContent:"No matter how big the world gets, you will always have a little universe right here waiting for you."}));
document.querySelector("main")?.prepend(Object.assign(document.createElement("p"),{className:"px-caption",textContent:"A quiet little corner of the internet where every star knows your name."}));
})();
