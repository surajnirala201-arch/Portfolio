// Typing effect for the hero role line
(function () {
  var el = document.getElementById("role");
  var roles = ["B.Tech Student", "Web Developer", "Problem Solver"];
  if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var r = 0, i = roles[0].length, deleting = true;
  function tick() {
    var word = roles[r];
    el.textContent = word.slice(0, i);
    if (deleting) {
      i--;
      if (i < 0) { deleting = false; r = (r + 1) % roles.length; i = 0; }
      return setTimeout(tick, 45);
    }
    i++;
    if (i > roles[r].length) { deleting = true; i = roles[r].length; return setTimeout(tick, 1600); }
    setTimeout(tick, 80);
  }
  setTimeout(tick, 1600);
})();

// Highlight the nav link of the section in view
(function () {
  var links = document.querySelectorAll("nav a");
  if (!("IntersectionObserver" in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (a) {
        a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id);
      });
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("section[id]").forEach(function (s) { io.observe(s); });
})();

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
