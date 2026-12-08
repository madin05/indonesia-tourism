(function () {
  "use strict";

  function formatIDR(amount) {
    return "Rp " + Number(amount || 0).toLocaleString("id-ID");
  }

  function initNavigation() {
    const hamburger = document.getElementById("hamburger-btn");
    const mobileNav = document.getElementById("mobile-nav");

    if (hamburger && mobileNav) {
      const backdrop = document.createElement("div");
      backdrop.className = "mobile-nav-backdrop";
      backdrop.setAttribute("aria-hidden", "true");
      document.body.appendChild(backdrop);
      document.body.appendChild(mobileNav);

      if (!mobileNav.querySelector(".mobile-nav__header")) {
        const header = document.createElement("div");
        header.className = "mobile-nav__header";
        header.innerHTML = `
          <img src="assets/logo-color.png" alt="Indonesia Tourism" class="mobile-nav__logo">
          <button type="button" class="mobile-nav__close" aria-label="Tutup menu navigasi">&times;</button>
        `;
        mobileNav.prepend(header);
      }

      const closeBtn = mobileNav.querySelector(".mobile-nav__close");
      mobileNav.setAttribute("aria-hidden", "true");

      const setOpen = (isOpen) => {
        hamburger.setAttribute("aria-expanded", String(isOpen));
        mobileNav.classList.toggle("is-open", isOpen);
        mobileNav.setAttribute("aria-hidden", String(!isOpen));
        backdrop.classList.toggle("is-open", isOpen);
        document.body.style.overflow = isOpen ? "hidden" : "";

        if (isOpen && closeBtn) {
          closeBtn.focus();
        }
      };

      hamburger.addEventListener("click", () => {
        const current = hamburger.getAttribute("aria-expanded") === "true";
        setOpen(!current);
      });

      if (closeBtn) {
        closeBtn.addEventListener("click", () => {
          setOpen(false);
          hamburger.focus();
        });
      }

      backdrop.addEventListener("click", () => {
        setOpen(false);
        hamburger.focus();
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && mobileNav.classList.contains("is-open")) {
          setOpen(false);
          hamburger.focus();
        }
      });

      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setOpen(false));
      });
    }
  }

  function initReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((el) => observer.observe(el));
  }

  function createModalController() {
    const backdrop = document.getElementById("detail-modal");
    if (!backdrop) return null;

    const closeBtn = backdrop.querySelector("[data-modal-close]");
    const titleEl = backdrop.querySelector("#modal-title");
    const metaEl = backdrop.querySelector("#modal-meta");
    const imgEl = backdrop.querySelector("#modal-img");
    const bodyEl = backdrop.querySelector("#modal-body");
    const extraEl = backdrop.querySelector("#modal-extra");
    const ctaEl = backdrop.querySelector("#modal-cta");
    let lastTrigger = null;

    function close() {
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    function open(
      { title, meta, image, alt, body, extra, ctaText, ctaHref },
      trigger,
    ) {
      lastTrigger = trigger || document.activeElement;
      titleEl.textContent = title;
      metaEl.textContent = meta;
      imgEl.src = image;
      imgEl.alt = alt;
      bodyEl.textContent = body;
      extraEl.textContent = extra || "";
      if (ctaHref) {
        ctaEl.href = ctaHref;
        ctaEl.textContent = ctaText || "Buat Reservasi";
        ctaEl.style.display = "inline-flex";
      } else {
        ctaEl.style.display = "none";
      }
      backdrop.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
      if (closeBtn) closeBtn.focus();
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", close);
    }

    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) close();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && backdrop.classList.contains("is-open")) {
        close();
      }
    });

    return { open, close };
  }

  function initHeaderScroll() {
    const overlayHeader = document.querySelector(".site-header--overlay");
    if (!overlayHeader) return;

    const update = () => {
      overlayHeader.classList.toggle("is-scrolled", window.scrollY > 40);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  function initParallax() {
    const hero = document.querySelector(".hero-scenic");
    const bg = document.querySelector(".hero-scenic__bg");
    if (!hero || !bg) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ticking = false;

    const update = () => {
      const scrolled = Math.min(window.scrollY, hero.offsetHeight);
      bg.style.transform = `translate3d(0, ${-scrolled * 0.2}px, 0)`;
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true },
    );
  }

  function initWayangScroll() {
    const ornaments = document.querySelectorAll(".wayang-ornament");
    if (!ornaments.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ticking = false;

    const update = () => {
      const vh = window.innerHeight || 800;
      ornaments.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const progress = Math.max(-1, Math.min(1, (center - vh / 2) / vh));
        const angle = (progress * 12).toFixed(2);
        const shiftY = (progress * -18).toFixed(1);
        const flip = el.classList.contains("wayang-ornament--left") ? "scaleX(-1) " : "";
        el.style.transform = `${flip}translateY(${shiftY}px) rotate(${angle}deg)`;
      });
      ticking = false;
    };

    update();
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initHeaderScroll();
    initParallax();
    initWayangScroll();
    initReveal();
  });

  window.IndonesianTourismUtils = {
    formatIDR,
    createModalController,
  };
})();
