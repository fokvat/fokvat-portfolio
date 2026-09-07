// Year
document.getElementById("year").textContent = new Date().getFullYear();

// Nav scroll state
const navEl = document.getElementById("siteNav");
window.addEventListener("scroll", () => {
  navEl.classList.toggle("scrolled", window.scrollY > 12);
});

// Mobile menu
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");
hamburger.addEventListener("click", () => mobileMenu.classList.toggle("open"));
mobileMenu
  .querySelectorAll("a")
  .forEach((a) =>
    a.addEventListener("click", () => mobileMenu.classList.remove("open")),
  );

// Scroll reveal
const revealEls = document.querySelectorAll(".reveal");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.15 },
);
revealEls.forEach((el) => io.observe(el));

// Skill bars animate on view
const skillRows = document.querySelectorAll(".skill-row");
const skillIO = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        const fill = e.target.querySelector(".bar-fill");
        fill.style.width = e.target.dataset.level + "%";
        skillIO.unobserve(e.target);
      }
    });
  },
  { threshold: 0.4 },
);
skillRows.forEach((el) => skillIO.observe(el));

// Typing code line
const codeLine = document.getElementById("codeLine");
const phrases = [
  'const role = "Full Stack Developer";',
  'const stack = ["React", "TypeScript", "Node.js"];',
  'const status = "Open to work";',
];
let pi = 0,
  ci = 0,
  deleting = false;

function renderCode(text) {
  // simple syntax coloring: highlight the string in quotes
  const parts = text.split(/(".*?")/);
  codeLine.innerHTML =
    parts
      .map((p) => {
        if (p.startsWith('"')) return '<span class="str">' + p + "</span>";
        if (p.includes("const"))
          return p.replace("const", '<span class="key">const</span>');
        return p;
      })
      .join("") + '<span class="caret"></span>';
}

function typeLoop() {
  const current = phrases[pi];
  if (!deleting) {
    ci++;
    renderCode(current.slice(0, ci));
    if (ci === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1600);
      return;
    }
  } else {
    ci--;
    renderCode(current.slice(0, ci));
    if (ci === 0) {
      deleting = false;
      pi = (pi + 1) % phrases.length;
    }
  }
  setTimeout(typeLoop, deleting ? 28 : 45);
}
typeLoop();

// Marquee content
const techs = [
  {
    n: "React",
    p: "M9 12l2 2 4-4",
  },
  {
    n: "TypeScript",
    p: "M13 2L3 14h7l-1 8 10-12h-7l1-8z",
  },
  {
    n: "Next.js",
    p: "M12 2a10 10 0 100 20 10 10 0 000-20z",
  },
  {
    n: "Redux Toolkit",
    p: "M4 12l8-8 8 8-8 8-8-8z",
  },
  {
    n: "Node.js",
    p: "M12 2l9 5v10l-9 5-9-5V7l9-5z",
  },
  {
    n: "Express.js",
    p: "M4 12h16M12 4v16",
  },
  {
    n: "GraphQL",
    p: "M12 2l9 5v10l-9 5-9-5V7l9-5z",
  },
  {
    n: "MongoDB",
    p: "M12 2c-2 4-4 7-4 11 0 4 3 7 8 9-1-4 0-7 2-11 1-3 0-6-6-9z",
  },
  {
    n: "MySQL",
    p: "M4 7h16v10H4z",
  },
  {
    n: "AWS",
    p: "M4 16c5 3 11 3 16 0",
  },
  {
    n: "Docker",
    p: "M3 13h18c-1 5-4 8-9 8-5 0-8-3-9-8z",
  },
  {
    n: "Webpack",
    p: "M12 2l9 5v10l-9 5-9-5V7l9-5z",
  },
];
const track = document.getElementById("marqueeTrack");
function buildMarquee() {
  let html = "";
  [...techs, ...techs].forEach((t) => {
    html += `<span class="mq-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="${t.p}"/></svg>${t.n}</span>`;
  });
  track.innerHTML = html;
}
buildMarquee();

// Carousel
const carTrack = document.getElementById("carTrack");
const cards = carTrack.querySelectorAll(".project-card");
const dotsWrap = document.getElementById("carDots");
let current = 0;
let autoplayTimer;

cards.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.className = "car-dot" + (i === 0 ? " active" : "");
  dot.setAttribute("aria-label", "Go to project " + (i + 1));
  dot.addEventListener("click", () => goTo(i));
  dotsWrap.appendChild(dot);
});
const dots = dotsWrap.querySelectorAll(".car-dot");

function goTo(i) {
  current = (i + cards.length) % cards.length;
  carTrack.style.transform = `translateX(-${current * 100}%)`;
  dots.forEach((d, idx) => d.classList.toggle("active", idx === current));
  restartAutoplay();
}
function restartAutoplay() {
  clearInterval(autoplayTimer);
  autoplayTimer = setInterval(() => goTo(current + 1), 5000);
}
document
  .getElementById("carNext")
  .addEventListener("click", () => goTo(current + 1));
document
  .getElementById("carPrev")
  .addEventListener("click", () => goTo(current - 1));
const carouselEl = document.getElementById("carousel");
carouselEl.addEventListener("mouseenter", () => clearInterval(autoplayTimer));
carouselEl.addEventListener("mouseleave", restartAutoplay);

// touch swipe
let touchStartX = 0;
carTrack.addEventListener(
  "touchstart",
  (e) => (touchStartX = e.touches[0].clientX),
  { passive: true },
);
carTrack.addEventListener(
  "touchend",
  (e) => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 40) diff < 0 ? goTo(current + 1) : goTo(current - 1);
  },
  { passive: true },
);

restartAutoplay();
