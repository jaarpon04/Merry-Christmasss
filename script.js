// Photos
const PHOTOS = ["images/cutie.jpg"];
// Text shown under the photo
const CAPTIONS = ["Favorite smile", "You look so cute here!", "Maybe gift 1 is for me 😝"];
// My song

const SONG = "music/song.mp4";
const LETTER = "Merry Christmas! 🎄❤️\n\nI wanted to give you something I made just for you, something simple but special, because you deserve little things that make you smile. You make ordinary days feel a little brighter, and I'm really glad I got to know you. Even the smallest moments feel a little more special whenever you're around.\n\nI hope you know how much you are appreciated, not just today but every day. You have a way of making people smile without even realizing it, and I hope life gives you a thousand reasons to smile just as much.\n\nI hope your Christmas is full of good food, warm hugs, laughter, beautiful memories, and lots of reasons to be happy.\n\nI may not have the biggest or most expensive gift to give you, but I hope this little surprise reminds you that someone is thinking of you and wanted to make your Christmas a little more special.\n\nThank you for being you. Never forget how special you are. I hope you enjoy this little gift I made for you.\n\nMerry Christmas once again! Stay happy, keep smiling, and take care of yourself always.\n\nFrom Me 😝💌";
const ICONS = [
  '<path d="M15 8 2 3v14zM15 8l13-5v14zM15 8 7 29M15 8l8 21" fill="#ff4d5e" stroke="#fff" stroke-width="2.5"/>',
  '<path d="M3 10h25v20H3z" fill="#fff"/><path d="M15 10v20M3 18h25M15 10 8 3M15 10l7-7" stroke="#ff4d5e" stroke-width="3"/>',
  '<path d="M9 3h13v16q-4 12-17 9-5-7 4-11z" fill="#ff6b76" stroke="#fff" stroke-width="2"/><path d="M8 4h15" stroke="#fff" stroke-width="6"/>',
  '<path d="M15 1Q32 17 15 29Q-2 17 15 1z" fill="#ff4d5e" stroke="#fff" stroke-width="3"/>',
];
[
  [4, 190, 2],
  [11, 280, 0],
  [18, 110, 1],
  [27, 70, 3],
  [38, 40, 0],
  [50, 20, 1],
  [62, 50, 3],
  [73, 80, 1],
  [82, 250, 0],
  [89, 130, 2],
  [96, 170, 3],
].forEach(([x, h, k], i) =>
  document
    .getElementById("hang")
    .insertAdjacentHTML(
      "beforeend",
      `<div style="left:${x}%;height:${h}px;animation-delay:-${i * 0.4}s"><svg viewBox="0 0 31 31">${ICONS[k]}</svg></div>`,
    ),
);
document.getElementById("go").onclick = () => document.body.classList.add("on");
const BOX3 = `<span class="c3"><span class="b3"><i></i><i></i><i></i><i></i></span><span class="l3"><i></i><i></i><i></i><i></i><i></i><svg viewBox="0 0 60 36" fill="#e11b26" stroke="#8f0a12"><path d="M30 30C8 34-2 16 12 13s18 9 18 17zM30 30c22 4 32-14 18-17s-18 9-18 17zM30 30C16 20 14 2 24 4s10 16 6 26zM30 30c14-10 16-28 6-26s-10 16-6 26z"/><circle cx="30" cy="29" r="6"/></svg></span></span>`;
document.querySelectorAll(".box").forEach((b) => (b.innerHTML = BOX3));
const $ = (s) => document.querySelector(s),
  dlg = $("dialog"),
  box = $("#content");
let n = 0,
  typer;
function stop() {
  clearInterval(typer);
  player.pause();
  player.onerror = null;
}
function photos() {
  box.innerHTML = "<h2>The prettiest view</h2>";
  if (!PHOTOS.length) {
    box.innerHTML += '<div class="photo">📸 Her photos go here</div>';
    return;
  }
  PHOTOS.forEach((src) => {
    const img = new Image();
    img.className = "photo";
    img.style.marginBottom = "10px";
    img.alt = "A photo of you";
    img.onerror = () => {
      img.alt = "Photo not found: " + src;
    };
    img.src = src;
    box.append(img);
  });
  CAPTIONS.forEach((text) => {
    const p = document.createElement("p");
    p.className = "caption";
    p.textContent = text;
    box.append(p);
  });
}
const player = new Audio(SONG);
player.controls = true;
player.style.width = "100%";
function song() {
  box.innerHTML = "<h2>A song for you</h2>";
  if (player.error) {
    youtube();
    return;
  }
  box.append(player);
  player.onerror = youtube;
}

// used only if your song file can't be loaded
function youtube() {
  box.innerHTML =
    '<h2>A song for you</h2><p>Snowman by Sia</p><iframe style="width:100%;aspect-ratio:16/9;min-height:200px;border:0;border-radius:10px" src="https://www.youtube.com/embed/AQMZT8pf1HQ?autoplay=1&playsinline=1" title="Sia, Snowman, official audio" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><p><a href="https://www.youtube.com/watch?v=AQMZT8pf1HQ" target="_blank" rel="noopener">Video not playing? Open it here</a></p>';
}
function letter() {
  box.innerHTML = '<h2>My letter</h2><p style="white-space:pre-wrap;text-align:left"></p>';
  const p = box.querySelector("p"),
    c = [...LETTER];
  let i = 0;
  typer = setInterval(() => {
    p.textContent += c[i++];
    if (i >= c.length) clearInterval(typer);
  }, 35);
}
document.addEventListener("securitypolicyviolation", (e) => {
  const f = box.querySelector("iframe");
  if (f && /frame|child/.test(e.effectiveDirective)) {
    f.nextElementSibling.remove();
    f.outerHTML =
      '<p>The video can’t play inside this viewer.</p><a class="btn" style="display:inline-block;text-decoration:none" href="https://www.youtube.com/watch?v=AQMZT8pf1HQ" target="_blank" rel="noopener">Play Snowman</a><br>';
  }
});
document.querySelectorAll(".gift").forEach(
  (g, i) =>
    (g.onclick = () => {
      if (document.querySelector(".gift.opening")) return;
      g.classList.add("opening");

      // start the song right on the tap, so phones allow it
      if (i == 1 && !player.error) {
        player.currentTime = 0;
        player.play().catch(() => {});
      }
      const r = g.getBoundingClientRect();
      for (let k = 0; k < 16; k++) {
        const s = document.createElement("span");
        s.className = "spark";
        s.textContent = "❄️";
        s.style.cssText = `left:${r.x + r.width / 2}px;top:${r.y + 20}px;--x:${Math.random() * 200 - 100}px;--y:${-Math.random() * 180}px`;
        document.body.append(s);
        setTimeout(() => s.remove(), 1000);
      }
      setTimeout(() => {
        [photos, song, letter][i]();
        dlg.showModal();
        g.classList.remove("opening");
      }, 800);
    }),
);
$("#close").onclick = () => dlg.close();
dlg.onclose = () => {
  stop();
  box.innerHTML = "";
};
const cv = $("#snow"),
  x = cv.getContext("2d"),
  flakes = Array.from({ length: 90 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1 + Math.random() * 2.5,
  }));
(function snow() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  function resize() {
    cv.width = Math.floor(innerWidth * dpr);
    cv.height = Math.floor(innerHeight * dpr);
    cv.style.width = innerWidth + "px";
    cv.style.height = innerHeight + "px";
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);
  function frame() {
    x.clearRect(0, 0, innerWidth, innerHeight);
    x.fillStyle = "#fffc";
    flakes.forEach((f) => {
      f.y = (f.y + f.r / 2000) % 1;
      x.beginPath();
      x.arc(f.x * innerWidth + Math.sin(f.y * 20) * 10, f.y * innerHeight, f.r, 0, Math.PI * 2);
      x.fill();
    });
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

(function () {
  const c = document.getElementById("tree3d"),
    g = c.getContext("2d"),
    TAU = Math.PI * 2;

  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const items = [];

  // [top, bottom, radius, branches] for each tier, top tier first
  [
    [95, 250, 105, 260],
    [170, 350, 145, 380],
    [250, 450, 185, 500],
    [330, 540, 220, 620],
  ].forEach(([top, bot, r, count]) => {
    for (let i = 0; i < count; i++) {
      const t = Math.sqrt(rnd()),
        a = rnd() * TAU,
        out = r * t * (0.85 + rnd() * 0.25),
        y = top + (bot - top) * t;
      items.push({
        type: 0,
        a,
        r: out,
        y: y + rnd() * 12,
        r0: out * 0.55,
        y0: y - 22,
        h: 135 + rnd() * 20,
        l: 18 + rnd() * 18,
        t,
      });
    }
    for (let i = 0; i < 9; i++) {
      const t = 0.55 + rnd() * 0.43;
      items.push({
        type: 1,
        a: (i * TAU) / 9 + rnd() * 0.5,
        r: r * t * 1.1,
        y: top + (bot - top) * t + 8,
        col: ["#ff4d5e", "#ffd76a", "#6fd3ff", "#f4f4ff"][i % 4],
      });
    }
  });
  for (let i = 0; i < 90; i++) {
    const t = i / 89;
    items.push({ type: 2, a: t * TAU * 6, r: 12 + t * 205, y: 120 + t * 405, i });
  }
  let spin = 0,
    last = 0,
    drag = null;
  function project(a, r, y) {
    const x = Math.sin(a + spin) * r,
      z = Math.cos(a + spin) * r,
      s = 1200 / (1200 - z);
    return { x: 300 + x * s, y: 340 + (y - 340) * s + z * 0.2, z, s };
  }
  function dot(x, y, r, col) {
    g.fillStyle = col;
    g.beginPath();
    g.arc(x, y, r, 0, TAU);
    g.fill();
  }
  function render(ms) {
    g.clearRect(0, 0, 600, 690);
    g.fillStyle = "#0004";
    g.beginPath();
    g.ellipse(300, 648, 190, 28, 0, 0, TAU);
    g.fill();
    const w = g.createLinearGradient(268, 0, 332, 0);
    w.addColorStop(0, "#3d2111");
    w.addColorStop(0.4, "#9a6238");
    w.addColorStop(1, "#3d2111");
    g.fillStyle = w;
    g.fillRect(270, 500, 60, 150);
    items.forEach((o) => {
      o.p = project(o.a, o.r, o.y);
    });
    items.sort((a, b) => a.p.z - b.p.z);
    g.lineCap = "round";
    for (const o of items) {
      const p = o.p,
        face = Math.cos(o.a + spin),
        side = Math.sin(o.a + spin);
      if (o.type === 0) {
        const q = project(o.a, o.r0, o.y0),
          light = Math.max(5, Math.min(62, 4 + o.t * o.t * 34 + face * 9 - side * 13));
        g.strokeStyle = `hsl(${o.h},55%,${light}%)`;
        g.lineWidth = o.l * 0.26 * p.s;
        g.beginPath();
        g.moveTo(q.x, q.y);
        g.lineTo(p.x, p.y);
        g.stroke();
      } else if (o.type === 1) {
        dot(p.x + 2, p.y + 3, 13 * p.s, "#0006");
        dot(p.x, p.y, 12 * p.s * p.s, o.col);
        dot(p.x - 4 * p.s, p.y - 4 * p.s, 3.5 * p.s, "#fffc");
      } else {
        const k = 0.65 + 0.35 * Math.sin(ms / 250 + o.i * 1.7);
        dot(p.x, p.y, 10 * p.s * k, "#ffd76a44");
        dot(p.x, p.y, 3.5 * p.s, "#fff3bd");
      }
    }

    // star turns in 3D with the tree
    g.shadowBlur = 30;
    g.shadowColor = g.fillStyle = "#ffd76a";
    g.beginPath();
    const wide = 0.25 + 0.75 * Math.abs(Math.cos(spin));
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 18 : 44,
        a = (i * Math.PI) / 5;
      g.lineTo(300 + Math.sin(a) * r * wide, 78 - Math.cos(a) * r);
    }
    g.fill();
    g.shadowBlur = 0;
  }

  // drag or swipe to turn the tree
  c.addEventListener("pointerdown", (e) => {
    drag = e.clientX;
    c.setPointerCapture(e.pointerId);
  });
  c.addEventListener("pointermove", (e) => {
    if (drag === null) return;
    spin += (e.clientX - drag) / 90;
    drag = e.clientX;
  });
  c.onpointerup = c.onpointercancel = () => {
    drag = null;
  };
  requestAnimationFrame(function loop(ms) {
    if (drag === null && last) spin += Math.min(ms - last, 50) / 2200;
    last = ms;
    render(ms);
    requestAnimationFrame(loop);
  });
})();
