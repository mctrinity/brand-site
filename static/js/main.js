// WOW animations (safe even if not present on page)
try { new WOW().init(); } catch (e) { console.warn("WOW init skipped:", e); }

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".navbar.fixed-top");
  const headerH = header?.offsetHeight || 64;

  // Footer year
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Sections to track
  const anchors = ['hero','client-engagement','about','services','work','contact'];
  const sections = anchors.map(id => document.getElementById(id)).filter(Boolean);
  const navLinks = anchors
    .map(id => document.querySelector(`.navbar a.nav-link[href="#${id}"]`))
    .filter(Boolean);

  if (sections.length && navLinks.length) {
    // Scrollspy: highlight active nav link
    const setActive = (id) => {
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
    };

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, {
      // Consider a section active when ~60% visible, accounting for header
      root: null,
      rootMargin: `-${headerH}px 0px -45% 0px`,
      threshold: 0.6
    });

    sections.forEach(s => obs.observe(s));
  }

  // Smooth anchor clicks with header offset (for browsers w/o perfect scroll-margin-top)
  document.querySelectorAll('a.nav-link[href^="#"]').forEach(a => {
    a.addEventListener("click", (e) => {
      const hash = a.getAttribute("href");
      if (!hash || hash === "#") return;
      const id = hash.slice(1);
      const target = document.getElementById(id);
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - headerH;
      window.scrollTo({ top, behavior: "smooth" });
      history.pushState(null, "", `#${id}`);
    });
  });
});
