(function() {
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const navList = document.getElementById('nav-list');

  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    root.classList.add('dark');
    themeToggle && themeToggle.setAttribute('aria-pressed', 'true');
  }

  themeToggle && themeToggle.addEventListener('click', function() {
    const isDark = root.classList.toggle('dark');
    themeToggle.setAttribute('aria-pressed', String(isDark));
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });

  // Scrollspy
  const links = navList ? Array.from(navList.querySelectorAll('a[href^="#"]')) : [];
  const sectionById = new Map();
  links.forEach(link => {
    const id = link.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) sectionById.set(id, el);
    link.addEventListener('click', (e) => {
      e.preventDefault();
      el && el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.id;
      const link = navList && navList.querySelector(`a[href="#${id}"]`);
      if (!link) return;
      if (entry.isIntersecting) {
        links.forEach(a => a.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px', threshold: [0, 1] });

  sectionById.forEach((el) => observer.observe(el));
})();


