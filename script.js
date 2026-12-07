/* Edit these company details before publishing. */
const SITE_CONFIG = {
  email: "info@systemsandsolutions.co.in",
  phone: "+91 9420382646",
  phoneLink: "+919420382646",
  alternatePhone: "+91 9503626742",
  alternatePhoneLink: "+919503626742",
  whatsapp: "919420382646",
  address: "30, Morya Nagar, Opposite Puneshi Petrol Pump, Dhule Road, Chalisgaon, Dist. Jalgaon (MH), India - 424101",
  city: "Chalisgaon, Jalgaon, Maharashtra"
};

document.documentElement.classList.add("js-enabled");

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");
  const backToTop = document.querySelector(".back-to-top");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll("[data-contact-email]").forEach((element) => {
    element.textContent = SITE_CONFIG.email;
    element.href = `mailto:${SITE_CONFIG.email}`;
  });
  document.querySelectorAll("[data-contact-email-link]").forEach((element) => {
    element.href = `mailto:${SITE_CONFIG.email}`;
  });
  document.querySelectorAll("[data-contact-phone]").forEach((element) => {
    element.textContent = SITE_CONFIG.phone;
    element.href = `tel:${SITE_CONFIG.phoneLink}`;
  });
  document.querySelectorAll("[data-contact-phone-secondary]").forEach((element) => {
    element.textContent = SITE_CONFIG.alternatePhone;
    element.href = `tel:${SITE_CONFIG.alternatePhoneLink}`;
  });
  document.querySelectorAll("[data-contact-address]").forEach((element) => {
    element.textContent = SITE_CONFIG.address;
  });
  document.querySelectorAll("[data-contact-city]").forEach((element) => {
    element.textContent = SITE_CONFIG.city;
  });
  document.querySelectorAll("[data-map-link]").forEach((element) => {
    element.href = `https://maps.google.com/?q=${encodeURIComponent(SITE_CONFIG.address)}`;
  });
  document.querySelectorAll("[data-map-embed]").forEach((element) => {
    element.src = `https://maps.google.com/maps?q=${encodeURIComponent(SITE_CONFIG.address)}&output=embed`;
  });
  document.querySelectorAll("[data-whatsapp-link]").forEach((element) => {
    element.href = `https://wa.me/${SITE_CONFIG.whatsapp}`;
  });
  document.getElementById("current-year").textContent = new Date().getFullYear();

  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    navigation.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navigation.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });
  navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  const updateScrollState = () => {
    const scrolled = window.scrollY > 24;
    header.classList.toggle("is-compact", scrolled);
    backToTop.classList.toggle("is-visible", window.scrollY > 500);
  };
  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" }));

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const counters = document.querySelectorAll(".counter");
  const animateCounter = (counter) => {
    const target = Number(counter.dataset.target);
    const duration = reducedMotion ? 0 : 1200;
    const start = performance.now();
    const render = (now) => {
      const progress = duration === 0 ? 1 : Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.round(target * eased).toLocaleString();
      if (progress < 1) window.requestAnimationFrame(render);
    };
    window.requestAnimationFrame(render);
  };
  if ("IntersectionObserver" in window && !reducedMotion) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach((counter) => counterObserver.observe(counter));
  } else {
    counters.forEach(animateCounter);
  }

  document.querySelectorAll(".filter-button").forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      document.querySelectorAll(".filter-button").forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      document.querySelectorAll(".project-card").forEach((card) => {
        card.classList.toggle("is-hidden", filter !== "all" && card.dataset.category !== filter);
      });
    });
  });

  const testimonialCards = Array.from(document.querySelectorAll(".testimonial-card"));
  let currentTestimonial = 0;
  const showTestimonial = (index) => {
    currentTestimonial = (index + testimonialCards.length) % testimonialCards.length;
    testimonialCards.forEach((card, cardIndex) => {
      const active = cardIndex === currentTestimonial;
      card.classList.toggle("is-current", active);
      card.setAttribute("aria-hidden", String(!active));
    });
    document.getElementById("slide-current").textContent = String(currentTestimonial + 1).padStart(2, "0");
  };
  document.querySelectorAll("[data-slide]").forEach((button) => {
    button.addEventListener("click", () => {
      showTestimonial(currentTestimonial + (button.dataset.slide === "next" ? 1 : -1));
    });
  });
  showTestimonial(0);

  document.querySelectorAll("[data-course]").forEach((link) => {
    link.addEventListener("click", () => {
      const serviceSelect = document.getElementById("contact-service");
      serviceSelect.value = "Training";
      const message = document.getElementById("contact-message");
      message.value = `I'm interested in the ${link.dataset.course} course.`;
    });
  });

  document.querySelectorAll("[data-mailto-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const message = form.querySelector(".form-message");
      if (!form.reportValidity()) return;

      const formData = new FormData(form);
      const lines = Array.from(formData.entries())
        .filter(([, value]) => String(value).trim() !== "")
        .map(([name, value]) => `${name}: ${value}`);
      const subject = form.dataset.subject || "Website enquiry";
      const mailto = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;

      message.textContent = `Your email app should open with your ${subject.toLowerCase()} ready to send.`;
      window.location.href = mailto;
    });
  });
});
