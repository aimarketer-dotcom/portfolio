(function () {
  "use strict";

  const header = document.getElementById("header");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav__link");
  const contactForm = document.getElementById("contactForm");
  const yearEl = document.getElementById("year");

  /* Footer year */
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* Header scroll state */
  function updateHeader() {
    if (!header) return;
    header.classList.toggle("header--scrolled", window.scrollY > 40);
  }

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  /* Mobile navigation */
  function closeNav() {
    navMenu?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
    navToggle?.setAttribute("aria-label", "메뉴 열기");
    document.body.style.overflow = "";
  }

  function openNav() {
    navMenu?.classList.add("is-open");
    navToggle?.setAttribute("aria-expanded", "true");
    navToggle?.setAttribute("aria-label", "메뉴 닫기");
    document.body.style.overflow = "hidden";
  }

  navToggle?.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      closeNav();
    } else {
      openNav();
    }
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeNav();
  });

  /* Active nav link on scroll */
  const sections = document.querySelectorAll("section[id]");

  function setActiveNav() {
    const scrollY = window.scrollY + 120;

    sections.forEach((section) => {
      const id = section.getAttribute("id");
      const top = section.offsetTop;
      const height = section.offsetHeight;

      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach((link) => {
          const href = link.getAttribute("href");
          link.classList.toggle("active", href === `#${id}`);
        });
      }
    });
  }

  window.addEventListener("scroll", setActiveNav, { passive: true });
  setActiveNav();

  /* Scroll reveal */
  const revealTargets = document.querySelectorAll(
    ".section-header, .project-card, .contact-form, .section-header--left"
  );

  revealTargets.forEach((el) => el.classList.add("reveal"));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealTargets.forEach((el) => revealObserver.observe(el));

  /* Contact form validation */
  const fields = {
    name: {
      el: document.getElementById("name"),
      error: document.getElementById("nameError"),
      validate(value) {
        if (!value.trim()) return "이름을 입력해 주세요.";
        if (value.trim().length < 2) return "이름은 2자 이상이어야 합니다.";
        return "";
      },
    },
    email: {
      el: document.getElementById("email"),
      error: document.getElementById("emailError"),
      validate(value) {
        if (!value.trim()) return "이메일을 입력해 주세요.";
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!pattern.test(value.trim())) return "올바른 이메일 형식이 아닙니다.";
        return "";
      },
    },
    subject: {
      el: document.getElementById("subject"),
      error: document.getElementById("subjectError"),
      validate(value) {
        if (!value.trim()) return "제목을 입력해 주세요.";
        if (value.trim().length < 3) return "제목은 3자 이상이어야 합니다.";
        return "";
      },
    },
    message: {
      el: document.getElementById("message"),
      error: document.getElementById("messageError"),
      validate(value) {
        if (!value.trim()) return "메시지를 입력해 주세요.";
        if (value.trim().length < 10) return "메시지는 10자 이상이어야 합니다.";
        return "";
      },
    },
  };

  function showFieldError(key, message) {
    const field = fields[key];
    if (!field.el || !field.error) return;
    field.el.classList.toggle("invalid", Boolean(message));
    field.error.textContent = message;
  }

  function validateField(key) {
    const field = fields[key];
    if (!field.el) return true;
    const message = field.validate(field.el.value);
    showFieldError(key, message);
    return !message;
  }

  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    field.el?.addEventListener("blur", () => validateField(key));
    field.el?.addEventListener("input", () => {
      if (field.el.classList.contains("invalid")) {
        validateField(key);
      }
    });
  });

  contactForm?.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formSuccess = document.getElementById("formSuccess");
    const submitBtn = contactForm.querySelector('button[type="submit"]');

    let isValid = true;
    Object.keys(fields).forEach((key) => {
      if (!validateField(key)) isValid = false;
    });

    if (!isValid) return;

    formSuccess?.setAttribute("hidden", "");
    submitBtn?.classList.add("btn--loading");
    submitBtn.disabled = true;

    await new Promise((resolve) => setTimeout(resolve, 1200));

    submitBtn?.classList.remove("btn--loading");
    submitBtn.disabled = false;
    contactForm.reset();
    Object.keys(fields).forEach((key) => showFieldError(key, ""));

    if (formSuccess) {
      formSuccess.removeAttribute("hidden");
      formSuccess.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });
})();
