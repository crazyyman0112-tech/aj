(() => {
const $ = id => document.getElementById(id), body = document.body;
const el = (cls, parent = body, tag = "div") => { const e = document.createElement(tag); e.className = cls; parent.append(e); return e; };
const still = () => body.dataset.still === "1" || matchMedia("(prefers-reduced-motion: reduce)").matches;
el("px-tint"); const warp = el("px-warp");
const layers = [1,2,3].map(n => { const l = el("px-stars"); for (let i = 0; i < 16; i++) { const s = el(n === 3 ? "px-fly" : "px-star", l, "i"); s.style.cssText = `left:${Math.random()*100}%;top:${n === 3 ? (Math.random() < .5 ? Math.random()*12 : 88 + Math.random()*10) : Math.random()*100}%;animation-delay:-${Math.random()*8}s`; } return l; });
const shift = (x, y) => { if (!still()) layers.forEach((l, i) => l.style.transform = `translate(${x*(i+1)*7}px,${y*(i+1)*7}px)`); };
const tilt = e => shift(Math.max(-1, Math.min(1, (e.gamma || 0)/30)), Math.max(-1, Math.min(1, ((e.beta || 45)-45)/30)));
addEventListener("deviceorientation", tilt);
addEventListener("click", () => window.DeviceOrientationEvent?.requestPermission?.().catch(() => {}), { once: true });
function burst(x, y, n, fall, host = body) {
  if (still()) return;
  for (let i = 0; i < n; i++) {
    const p = el("px-bit", host, "span"); p.textContent = i % 2 ? "★" : "💙";
    const sx = fall ? Math.random()*innerWidth : x, sy = fall ? -20 : y, a = i/n*6.28;
    p.style.left = sx + "px"; p.style.top = sy + "px";
    p.animate([{ transform: "none", opacity: 1 }, { transform: fall ? `translate(${Math.random()*80-40}px,${innerHeight}px) rotate(200deg)` : `translate(${Math.cos(a)*45}px,${Math.sin(a)*45}px)`, opacity: 0 }], { duration: fall ? 2500 + Math.random()*2000 : 700, easing: "ease-out" }).onfinish = () => p.remove();
  }
}
let last = 0;
addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; shift(e.clientX/innerWidth*2-1, e.clientY/innerHeight*2-1); if (e.timeStamp - last > 90) { last = e.timeStamp; burst(e.clientX, e.clientY, 2, false); } });
addEventListener("pointerdown", e => { if (e.pointerType === "touch") burst(e.clientX, e.clientY, 8, false, e.target.closest("dialog") || body); });
const watch = (node, attr, fn) => node && new MutationObserver(fn).observe(node, { attributes: true, attributeFilter: [attr] });
watch(body, "data-world", () => { if (!still()) warp.animate([{opacity:0},{opacity:.85},{opacity:0}], 700); });
watch($("password-gate"), "hidden", () => burst(0, 0, 50, true));
watch($("secret8-reveal"), "hidden", () => { if (!$("secret8-reveal").hidden) burst(0, 0, 60, true); });
const scratch = document.querySelector(".bc-scratch canvas");
scratch?.addEventListener("pointerup", function done() { const d = scratch.getContext("2d").getImageData(0,0,300,120).data; let clear = 0; for (let i = 3; i < d.length; i += 4) if (!d[i]) clear++; if (clear > 12000) { scratch.removeEventListener("pointerup", done); scratch.remove(); burst(0, 0, 40, true, document.querySelector("dialog.bc")); } });

// Lightbox: flip to a secret note on the back. Edit these 7 notes.
const NOTES = ["This smile is my favourite.","A day worth keeping.","You look like happiness here.","I’m glad you exist.","Proof that you’re adorable.","Keep shining, Vandrii.","Here’s to many more memories."];
const img = $("lightbox-img"), cap = $("lightbox-caption");
if (img && cap) { const back = el("px-back", img.parentElement, "p"), b = el("btn-ghost btn-sm", img.parentElement, "button"); b.textContent = "Flip photo ↻"; back.hidden = true;
  b.onclick = () => { back.hidden = !back.hidden; img.hidden = !back.hidden; };
  watch(img, "src", () => { back.textContent = NOTES[(img.src.match(/anjali-(\d)/)?.[1] || 1) - 1]; back.hidden = true; img.hidden = false; }); }
document.querySelectorAll("#polaroid-grid img").forEach(i => { i.loading = "lazy"; i.decoding = "async"; });

// Voice pill player
const a = $("voice-audio");
if (a) { a.controls = false; a.preload = "metadata";
  const pill = document.createElement("button"); pill.type = "button"; pill.className = "px-pill";
  const icon = el("", pill, "b"), wave = el("px-wave", pill, "span"); for (let i = 0; i < 18; i++) el("", wave, "i").style.animationDelay = `-${Math.random()}s`;
  const time = el("", pill, "span"), note = document.createElement("p"); note.className = "px-caption"; note.textContent = "A few words of love and blessings, just for you 💙";
  a.after(pill, note);
  const sync = () => { icon.textContent = a.paused ? "▶" : "❚❚"; pill.classList.toggle("on", !a.paused); pill.setAttribute("aria-label", a.paused ? "Play voice note" : "Pause voice note"); const t = Math.floor(a.currentTime); time.textContent = `0:${String(t).padStart(2,"0")}`; };
  ["play","pause","ended","timeupdate"].forEach(n => a.addEventListener(n, sync)); pill.onclick = () => a.paused ? a.play().catch(() => {}) : a.pause(); sync(); }

// Star loader while the first two photos arrive (never waits over 4s)
const load = el("px-load"); load.textContent = "✦";
Promise.race([Promise.all([1,2].map(n => new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = `anjali-${n}.jpg`; }))), new Promise(r => setTimeout(r, 4000))]).then(() => load.remove());
})();
