(() => {
  const nav = document.querySelector(".top nav.nav");
  const btn = nav && nav.querySelector(".menu");
  if (!btn) return;
  const set = (open) => { nav.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); };
  btn.addEventListener("click", (e) => { e.stopPropagation(); set(!nav.classList.contains("open")); });
  document.addEventListener("click", (e) => { if (!nav.contains(e.target)) set(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { set(false); btn.focus(); } });
  nav.querySelectorAll(".links a").forEach((a) => a.addEventListener("click", () => set(false)));
})();
