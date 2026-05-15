(function () {
  const nav = document.querySelector(".nav-links");
  const toggle = document.querySelector(".mobile-toggle");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      nav.classList.toggle("open");
    });

    nav.querySelectorAll("a").forEach(function (item) {
      item.addEventListener("click", function () {
        nav.classList.remove("open");
      });
    });
  }

  const reveals = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          io.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2,
    }
  );

  reveals.forEach(function (el) {
    io.observe(el);
  });

  const counters = document.querySelectorAll("[data-counter]");
  const countObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }

        const node = entry.target;
        const to = Number(node.dataset.counter || 0);
        const suffix = node.dataset.suffix || "";
        const duration = 1300;
        const start = performance.now();

        function frame(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const value = Math.floor(to * eased);
          node.textContent = value + suffix;
          if (progress < 1) {
            requestAnimationFrame(frame);
          }
        }

        requestAnimationFrame(frame);
        countObserver.unobserve(node);
      });
    },
    {
      threshold: 0.45,
    }
  );

  counters.forEach(function (el) {
    countObserver.observe(el);
  });

  const parallaxNodes = document.querySelectorAll("[data-parallax]");
  if (parallaxNodes.length) {
    window.addEventListener("scroll", function () {
      const y = window.scrollY;
      parallaxNodes.forEach(function (el) {
        const speed = Number(el.dataset.parallax) || 0.08;
        const rawOffset = y * speed * -1;
        const maxOffset = 42;
        const clampedOffset = Math.max(-maxOffset, Math.min(maxOffset, rawOffset));
        el.style.transform = "translateY(" + clampedOffset + "px)";
      });
    });
  }

  document.querySelectorAll("[data-year]").forEach(function (node) {
    node.textContent = String(new Date().getFullYear());
  });
})();
