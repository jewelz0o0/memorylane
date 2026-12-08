(() => {
  const nav = document.querySelector(".top nav.nav");
  const btn = nav && nav.querySelector(".menu");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const BALLOON = "assets/balloon.webp";

  // the balloon: the painted icon blown up to cover the whole screen
  const cover = () => Math.hypot(innerWidth, innerHeight) * 1.25;
  const makeBalloon = () => {
    const D = cover();
    const b = document.createElement("img");
    b.src = BALLOON; b.alt = ""; b.className = "balloon";
    Object.assign(b.style, { width: D + "px", height: D + "px", left: (innerWidth - D) / 2 + "px", top: (innerHeight - D) / 2 + "px" });
    document.body.appendChild(b);
    return { b, D };
  };

  // arriving on a page after a menu click: start full, then pop softly
  let popping = false;
  try { popping = sessionStorage.getItem("mlPop") === "1"; sessionStorage.removeItem("mlPop"); } catch (e) {}
  const pop = (b) => {
    const a = b.animate(
      [{ transform: "scale(1) rotate(0deg)", opacity: 1, filter: "blur(0px)" },
       { transform: "scale(1.08) rotate(-2deg)", opacity: 1, filter: "blur(0px)", offset: 0.25 },
       { transform: "scale(1.45) rotate(3deg)", opacity: 0, filter: "blur(10px)" }],
      { duration: 650, easing: "cubic-bezier(.3,.7,.3,1)", fill: "forwards" });
    a.onfinish = () => { b.remove(); document.documentElement.classList.remove("popping"); };
  };
  if (popping && !calm) {
    const { b } = makeBalloon();
    const go = () => { document.documentElement.classList.remove("popping"); setTimeout(() => pop(b), 120); };
    if (b.complete) go(); else { b.onload = go; b.onerror = go; }
  } else document.documentElement.classList.remove("popping");

  if (!btn) return;
  const set = (open) => { nav.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); };
  btn.addEventListener("click", (e) => { e.stopPropagation(); set(!nav.classList.contains("open")); });
  document.addEventListener("click", (e) => { if (!nav.contains(e.target)) set(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { set(false); btn.focus(); } });

  // warm the big image as soon as someone reaches for the menu
  const warm = () => { const i = new Image(); i.src = BALLOON; };
  nav.addEventListener("pointerenter", warm, { once: true });
  btn.addEventListener("focus", warm, { once: true });

  // picking a link: the icon swells to fill the page, then the new page pops in
  nav.querySelectorAll(".links a").forEach((a) => a.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return set(false);
    e.preventDefault();
    a.blur(); btn.blur();
    const url = new URL(a.href, location.href);
    const samePage = url.pathname.replace(/index\.html$/, "") === location.pathname.replace(/index\.html$/, "");
    const arrive = () => {
      if (samePage) {
        if (url.hash) { const t = document.querySelector(url.hash); history.replaceState(null, "", url.hash); if (t) t.scrollIntoView({ behavior: "auto" }); else scrollTo(0, 0); }
        else { history.replaceState(null, "", url.pathname); scrollTo(0, 0); }
      } else location.href = url.href;
    };
    if (calm) {
      // Reduce Motion: the whole icon fades in at the centre, rests, then fades away; no zooming
      set(false);
      const { b, D } = makeBalloon();
      const fit = (Math.min(innerWidth, innerHeight) * 0.72) / D;
      b.style.transform = `scale(${fit})`;
      const show = b.animate([{ opacity: 0 }, { opacity: 1, offset: 0.35 }, { opacity: 1 }], { duration: 1500, fill: "forwards" });
      show.onfinish = () => {
        if (samePage) { arrive(); b.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }).onfinish = () => b.remove(); }
        else arrive();
      };
      return;
    }
    const r = btn.getBoundingClientRect();
    const { b, D } = makeBalloon();
    const dx = r.left + r.width / 2 - innerWidth / 2, dy = r.top + r.height / 2 - innerHeight / 2;
    const s0 = r.width / D;
    set(false);
    // 1) float to the middle at a size where the whole painting shows, 2) rest there, 3) swell to fill the page
    const fit = (Math.min(innerWidth, innerHeight) * 0.72) / D;
    const grow = b.animate(
      [{ transform: `translate(${dx}px,${dy}px) scale(${s0}) rotate(0deg)`, easing: "cubic-bezier(.35,0,.25,1)" },
       { transform: `translate(0,0) scale(${fit}) rotate(-4deg)`, offset: 0.38, easing: "ease-in-out" },
       { transform: `translate(0,0) scale(${fit * 1.04}) rotate(2deg)`, offset: 0.52, easing: "ease-in-out" },
       { transform: `translate(0,0) scale(${fit}) rotate(0deg)`, offset: 0.64, easing: "cubic-bezier(.6,0,.3,1)" },
       { transform: "translate(0,0) scale(1) rotate(3deg)" }],
      { duration: 3000, fill: "forwards" });
    grow.onfinish = () => {
      if (samePage) { arrive(); setTimeout(() => pop(b), 150); }
      else { try { sessionStorage.setItem("mlPop", "1"); } catch (err) {} arrive(); }
    };
  }));
})();
