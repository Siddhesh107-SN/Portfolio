window.addEventListener("load", () => {
  const loader = document.getElementById("site-loader");
  if (loader) {
    loader.classList.add("hidden");
    // Optionally remove it completely after the fade transition
    setTimeout(() => loader.remove(), 600);
  }
});

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Scroll reveal
const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
reveals.forEach((el) => observer.observe(el));

// Cursor glow follower
const glow = document.querySelector(".cursor-glow");
if (glow && !prefersReduced) {
  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;
  let tx = x;
  let ty = y;
  let raf = 0;

  const tick = () => {
    x += (tx - x) * 0.12;
    y += (ty - y) * 0.12;
    glow.style.left = `${x}px`;
    glow.style.top = `${y}px`;
    raf = requestAnimationFrame(tick);
  };

  const onMove = (e) => {
    document.body.classList.add("is-pointer");
    tx = e.clientX;
    ty = e.clientY;
    if (!raf) raf = requestAnimationFrame(tick);
  };

  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener(
    "pointerleave",
    () => {
      document.body.classList.remove("is-pointer");
    },
    { passive: true }
  );
}

// Word rail (looping words like in modern portfolios)
const rail = document.querySelector(".word-rail-inner");
if (rail) {
  const raw = rail.getAttribute("data-words") || "";
  const words = raw
    .split(",")
    .map((w) => w.trim())
    .filter(Boolean);

  if (words.length) {
    rail.innerHTML = "";
    words.forEach((w) => {
      const s = document.createElement("span");
      s.className = "word-rail-word";
      s.textContent = w;
      rail.appendChild(s);
    });

    let i = 0;
    const step = () => {
      i = (i + 1) % words.length;
      rail.style.transform = `translateY(${-i * 1.4}em)`;
    };

    if (!prefersReduced) setInterval(step, 2200);
  }
}

// Magnetic buttons (subtle hover pull)
const magnets = document.querySelectorAll(".magnetic");
if (magnets.length && !prefersReduced) {
  magnets.forEach((el) => {
    const strength = 10;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${(dx / r.width) * strength}px, ${(dy / r.height) * strength}px)`;
    };
    const onLeave = () => {
      el.style.transform = "translate(0px, 0px)";
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
  });
}

