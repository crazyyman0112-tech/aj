(() => {
// ===== EDIT YOUR WORDS HERE =====
const MY = {
  phone: "+918200156755",  // your WhatsApp number with country code, e.g. "9198XXXXXXXX"
  memory: "Write your real memory here: the day she showed up for you, what she did, and how it felt.",
  myWish: "I wish you a year that is as kind to you as you are to me.",
  surprise: "One treat of your choice, paid by me 🍫",
  moons: ["A fresh start. I’m on your side.","You are loved, not only in February.","May something you’ve waited for bloom.","Laugh until your stomach hurts.","Rest. You don’t have to earn it.","Let the rain wash off the heavy days.","Halfway! I’m proud of you.","Friendship month: you’re my favourite one.","Try the thing you’re scared of.","Dance, even badly. Especially badly.","Thank you for being you.","One whole year, and I’d still choose you as my friend."],
  dict: [["Dikuu","noun","The soft one who deserves all good things."],["Vandrii","noun","Certified chaos, deeply loved."],["Sweetheart","noun","Emergency word for when she is being too cute."]],
  plans: ["Café date ☕","Sunset walk 🌇","Movie night 🍿","Street food hunt 🌮"],
  flowers: [["🌻","You make my days brighter."],["🌷","You are gentle in the best way."],["🌸","You make ordinary days pretty."],["🌹","A friend this rare is treasured."],["🌼","You’re my easy, happy place."]],
  fortunes: ["Someone is very lucky to have you. It’s me.","A snack is in your near future.","Your smile will fix somebody’s day.","You will win an argument. Probably with me."],
  comfort: [["🤗 Hug","Big, long, squishy hug. Stay as long as you like."],["☕ Chai","Go make a cup. Pretend I’m complaining next to you."],["💬 One line","You don’t have to be okay to be loved."]],
  story: "Ten years later: two cups of chai gone cold, because neither of you stopped talking. Vandrii says “just one more story” for the ninth time. You still send each other blurry photos. You still know who to call first."
};
const $ = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
const save = (k, v) => { try { localStorage.setItem("bc_" + k, JSON.stringify(v)); } catch {} };
const load = (k, d) => { try { return JSON.parse(localStorage.getItem("bc_" + k)) ?? d; } catch { return d; } };
const out = () => $("p", "", "bc-note");
const btn = (box, label, fn) => { const b = $("button", label, "bc-btn"); b.type = "button"; b.onclick = () => fn(b); box.append(b); return b; };

const items = {
"🌙 12 Moons for 2027": b => { const o = out(), g = $("div","","bc-grid");
  MY.moons.forEach((t,i) => { const d = new Date(2027,i,1), m = d.toLocaleString("en",{month:"short"});
    const open = new Date() >= d;
    btn(g, (open?"🌕 ":"🔒 ")+m, () => o.textContent = open ? t : `This moon opens on 1 ${m} 2027.`); }); b.append(g,o); },
"📖 Our Secret Dictionary": b => MY.dict.forEach(([w,t,m]) => { const p=$("p"); p.append($("strong",w),$("em",` (${t}) `),m); b.append(p); }),
"🛂 Friendship Passport": b => { const done = load("plans",{}); MY.plans.forEach(p => btn(b,"",x => { done[p]=!done[p]; save("plans",done); paint(x); }));
  function paint(x){ const p = MY.plans[[...b.children].indexOf(x)]; x.textContent = p + (done[p]?"  ✅ Done together":"  ○ Someday"); }
  [...b.children].forEach(paint); },
"🫶 The day you showed up for me": b => b.append($("p",MY.memory,"bc-hand")),
"💐 Flower bouquet": b => { const v=$("div","","bc-big"), o=out(); let i=0;
  btn(b,"Add a flower",x => { const [f,t]=MY.flowers[i++]; v.append(f); o.textContent=t; if(i===MY.flowers.length){x.disabled=true;o.textContent=t+" Your bouquet is complete 🎀";} }); b.append(v,o); },
"📜 Bestie Certificate": b => { const c=$("div","","bc-cert"); c.append($("div","☾","bc-big"),$("p","This certifies that"),$("h3","Anjali"),$("p","is officially the World’s Best Vandrii, with unlimited rights to annoy her bestie."),$("p","Signed: your favourite human 🖊️","bc-hand")); b.append(c); },
"✨ Scratch card": b => { const w=$("div","","bc-scratch"), c=$("canvas"); w.append($("span",MY.surprise),c); c.width=300; c.height=120;
  const x=c.getContext("2d"); x.fillStyle="#A88BE8"; x.fillRect(0,0,300,120); x.fillStyle="#17112E"; x.font="18px sans-serif"; x.textAlign="center"; x.fillText("✦ rub the stardust ✦",150,66); x.globalCompositeOperation="destination-out";
  const rub=e=>{ const r=c.getBoundingClientRect(); x.beginPath(); x.arc((e.clientX-r.left)*300/r.width,(e.clientY-r.top)*120/r.height,20,0,7); x.fill(); };
  c.onpointerdown=c.onpointermove=e=>{ if(e.buttons) rub(e); }; b.append(w); btn(b,"Reveal without scratching",()=>c.remove()); },
"🥠 Fortune cookies": b => { const o=out(); btn(b,"Crack a cookie 🥠",()=>o.textContent=MY.fortunes[Math.random()*MY.fortunes.length|0]); b.append(o); },
"🏮 Moonlight lanterns": b => { const i=$("input","","bc-input"), sky=$("div","","bc-sky"); i.placeholder="Write your wish…"; i.setAttribute("aria-label","Your wish"); b.append($("p","My wish for you: "+MY.myWish),i);
  btn(b,"Release lantern",()=>{ if(!i.value.trim())return; const l=$("span","🏮","bc-lantern"); l.style.left=Math.random()*80+"%"; l.title=i.value; sky.append(l); i.value=""; setTimeout(()=>l.remove(),5000); }); b.append(sky); },
"🧸 Comfort box": b => { const o=out(); MY.comfort.forEach(([n,t])=>btn(b,n,()=>o.textContent=t)); b.append(o); },
"👵 Us in 10 years": b => b.append($("p",MY.story,"bc-hand")),
"🌗 Matching charms": b => { const c=$("div","","bc-charms bc-big"), o=out(); c.append($("span","🌙"),$("span","⭐")); b.append(c);
  btn(b,"Join them",()=>{ c.classList.add("joined"); o.textContent="Two halves, one little universe 💜"; }); b.append(o); },
"🎙️ From my heart": b => b.append($("p","My dear Vandruu, I love you, love you a lot. I’m always blessing your success, your health and your happiness. 💜","bc-hand")),
"💌 Send a hug back": b => { const a=$("a","Send my hug on WhatsApp","bc-btn"); a.href=`https://wa.me/${MY.phone}?text=`+encodeURIComponent("I reached the end of my universe, come here 🥹💜"); a.target="_blank"; a.rel="noopener"; b.append(a); }
};

const dlg = $("dialog","","bc"); dlg.setAttribute("aria-label","Bestie Corner");
btn(dlg,"Close ✕",()=>dlg.close()).classList.add("bc-close");
dlg.append($("h2","Our Bestie Corner"),$("p","Little things made only for you. Open any one 💜"));
for (const [name, build] of Object.entries(items)) { const d=$("details"), body=$("div"); d.append($("summary",name),body); build(body); dlg.append(d); }
const fab = $("button","💜 Bestie Corner","bc-fab"); fab.type="button"; fab.onclick=()=>dlg.showModal();
document.body.append(fab, dlg);
})();
