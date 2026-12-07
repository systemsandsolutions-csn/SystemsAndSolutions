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
  const pageSections = Array.from(document.querySelectorAll("main [data-page]"));
  const pageLinks = document.querySelectorAll("[data-nav-page]");
  const pageNames = {
    home: "home",
    services: "services",
    academy: "training",
    work: "projects",
    about: "about",
    contact: "contact"
  };
  let currentPage = "home";

  const showPageForHash = (hash, shouldScroll) => {
    const targetId = decodeURIComponent(hash.replace(/^#/, ""));
    const target = targetId ? document.getElementById(targetId) : null;
    const targetSection = target && target.closest("[data-page]");
    const page = targetSection ? targetSection.dataset.page : currentPage;
    currentPage = page;

    pageSections.forEach((section) => {
      const visible = section.dataset.page === page;
      section.classList.toggle("page-hidden", !visible);
      section.setAttribute("aria-hidden", String(!visible));
    });
    pageLinks.forEach((link) => {
      const active = link.dataset.navPage === page;
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    if (shouldScroll) {
      const destination = target || document.getElementById(pageNames[page]);
      if (destination) {
        window.requestAnimationFrame(() => {
          destination.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
        });
      }
    }
  };

  const navigateToHash = (hash) => {
    if (window.location.hash !== hash) window.location.hash = hash;
    showPageForHash(hash, true);
  };

  showPageForHash(window.location.hash || "#home", Boolean(window.location.hash));
  window.addEventListener("hashchange", () => showPageForHash(window.location.hash, true));

  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute("href");
    if (hash === "#") return;
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!target && hash !== "#top") return;
    event.preventDefault();
    navigateToHash(hash);
  });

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
        const matches = filter === "all" || card.dataset.category === filter || card.dataset.sector === filter;
        card.classList.toggle("is-hidden", !matches);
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

  document.querySelectorAll("[data-prefill-service]").forEach((link) => {
    link.addEventListener("click", () => {
      document.getElementById("contact-service").value = link.dataset.prefillService;
      document.getElementById("contact-message").value = link.dataset.prefillMessage;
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

    const assistantPanel = document.getElementById("assistant-panel");
    const assistantLauncher = document.querySelector(".assistant-launcher");
    const assistantClose = document.querySelector(".assistant-close");
    const assistantMessages = document.getElementById("assistant-messages");
    const assistantForm = document.getElementById("assistant-form");
    const assistantInput = document.getElementById("assistant-input");

    const setAssistantOpen = (isOpen) => {
      assistantPanel.classList.toggle("is-open", isOpen);
      assistantPanel.setAttribute("aria-hidden", String(!isOpen));
      assistantPanel.inert = !isOpen;
      assistantLauncher.setAttribute("aria-expanded", String(isOpen));
      assistantLauncher.setAttribute("aria-label", isOpen ? "Close AI assistant" : "Open AI assistant");
      if (isOpen) assistantInput.focus();
    };
    assistantPanel.inert = true;
    assistantLauncher.addEventListener("click", () => {
      setAssistantOpen(assistantLauncher.getAttribute("aria-expanded") !== "true");
    });
    assistantClose.addEventListener("click", () => {
      setAssistantOpen(false);
      assistantLauncher.focus();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && assistantLauncher.getAttribute("aria-expanded") === "true") {
      setAssistantOpen(false);
      assistantLauncher.focus();
      }
    });

    const addAssistantMessage = (text, sender, actions) => {
      const message = document.createElement("div");
      message.className = `assistant-message assistant-message-${sender}`;
      message.textContent = text;
      (actions || []).forEach((action) => {
        const actionButton = document.createElement("button");
        actionButton.className = "assistant-action";
        actionButton.type = "button";
        actionButton.textContent = action.label;
        actionButton.addEventListener("click", () => {
          navigateToHash(action.hash);
          if (action.service) document.getElementById("contact-service").value = action.service;
          if (action.message) document.getElementById("contact-message").value = action.message;
          setAssistantOpen(false);
        });
        message.appendChild(actionButton);
      });
      assistantMessages.appendChild(message);
      assistantMessages.scrollTop = assistantMessages.scrollHeight;
    };

    const assistantTopics = [
      {
        name: "laboratory software",
        match: /\b(labs?|laboratory|laboratories|pathology|diagnostics?|specimens?|test results?)\b/,
        reply: "A laboratory platform can connect test requests, specimen tracking, work queues, result review, and report delivery. The exact workflow depends on your lab's processes.",
        enquiry: "I'm interested in laboratory or diagnostic center software."
      },
      {
        name: "healthcare software",
        match: /\b(hospitals?|clinics?|doctors?|medical|patients?|healthcare)\b/,
        reply: "Healthcare software can bring patient registration, appointments, clinical workflows, billing, and operational reporting into a system tailored to your facility.",
        enquiry: "I'm interested in hospital or medical practice software."
      },
      {
        name: "hotel software",
        match: /\b(hotels?|hospitality|resorts?|guests?|housekeeping|reservations?)\b/,
        reply: "A hotel system can connect reservations, front-desk operations, room status, housekeeping, guest billing, and daily reports.",
        enquiry: "I'm interested in hotel management software."
      },
      {
        name: "transport software",
        match: /\b(transport|fleet|travel agencies|travel agency|bus operators?|routes?|ticketing|dispatch)\b/,
        reply: "Transport agency software can organize bookings, schedules, routes, ticketing, fleet activity, agent workflows, and settlements.",
        enquiry: "I'm interested in transport agency or fleet management software."
      },
      {
        name: "billing software",
        match: /\b(billings?|invoices?|invoicing|point of sale|pos|checkout)\b/,
        reply: "Billing and point-of-sale tools can connect estimates, invoices, payments, stock movement, and day-end reporting.",
        enquiry: "I'm interested in billing or point-of-sale software."
      },
      {
        name: "business software",
        match: /\b(inventory|inventories|stock|suppliers?|education|schools?|colleges?|institutes?|custom software|automation|workflows?)\b/,
        reply: "We can shape business software around your processes—for example inventory, purchasing, admissions, attendance, approvals, integrations, or reporting.",
        enquiry: "I'm interested in custom business software for my organization."
      }
    ];
    let lastAssistantTopic = "";

    const getAssistantReply = (question) => {
      const text = question.toLowerCase();
      const topic = assistantTopics.find((item) => item.match.test(text));
      const pricingQuestion = /\b(price|pricing|cost|quote|budget|estimate)\b/.test(text);

      if (/^(hi|hello|hey|good morning|good afternoon)\b/.test(text)) {
        return {
          text: "Hello! I can help you find a software fit, compare our services, learn about training, or start a project enquiry. What kind of work would you like to make easier?",
          actions: [{ label: "Browse industry solutions", hash: "#projects" }]
        };
      }
      if (pricingQuestion) {
        const project = topic ? topic.name : lastAssistantTopic;
        return {
          text: `There isn't a fixed price${project ? ` for ${project}` : ""} because scope depends on users, workflows, integrations, and reporting needs. Tell us what you need and we'll help define a clear estimate.`,
          actions: [{
            label: "Request a tailored estimate",
            hash: "#contact",
            service: "Custom software",
            message: `I'd like an estimate${project ? ` for ${project}` : " for a software project"}.`
          }]
        };
      }
      if (topic) {
        lastAssistantTopic = topic.name;
        return {
          text: topic.reply,
          actions: [
            { label: "See solution examples", hash: "#projects" },
            { label: "Discuss this solution", hash: "#contact", service: "Custom software", message: topic.enquiry }
          ]
        };
      }
      if (/course|training|learn|python|student|academy/.test(text)) {
        return {
          text: "The Academy offers practical web development, Python, data analytics, networking and cloud, and cybersecurity courses. Courses include guided practice and portfolio projects; internships offer mentored project experience.",
          actions: [
            { label: "Explore courses", hash: "#training" },
            { label: "See internships", hash: "#internships" }
          ]
        };
      }
      if (/intern|job|career|apply|fresher/.test(text)) {
        return {
          text: "Internships are designed for students and freshers, with guided project work, mentor support, and career guidance. You can send an application from the Academy page.",
          actions: [{ label: "View internships", hash: "#internships" }]
        };
      }
      if (/timeline|how long|when can|launch date|delivery time/.test(text)) {
        return {
          text: "Timing depends on the features, integrations, data migration, and review process. We start by mapping priorities, then agree on milestones before development begins.",
          actions: [{ label: "Plan a project", hash: "#contact", service: "Custom software", message: "I'd like to discuss project scope and timeline." }]
        };
      }
      if (/contact|email|phone|call|whatsapp|address|location/.test(text)) {
        return {
          text: `You can email ${SITE_CONFIG.email}, call ${SITE_CONFIG.phone}, or use the contact form and WhatsApp link on our contact page.`,
          actions: [{ label: "Open contact options", hash: "#contact" }]
        };
      }
      if (/support|maintenance|existing system|already have|not built/.test(text)) {
        return {
          text: "We offer IT support and maintenance, and can assess existing software or systems. Share what you use, what's not working, and how urgent it is so the team can suggest a sensible next step.",
          actions: [{ label: "Ask about support", hash: "#contact", service: "IT support", message: "I'd like help with an existing system or IT support." }]
        };
      }
      if (/service|website|web|app|software|cloud|network|marketing|seo/.test(text)) {
        return {
          text: "Services include web and mobile development, custom software and automation, IT support, cloud and networking, and digital marketing. We can also scope industry systems for healthcare, labs, hotels, transport, billing, and other workflows.",
          actions: [
            { label: "Explore all services", hash: "#services" },
            { label: "Browse industry software", hash: "#projects" }
          ]
        };
      }
      if (/about|team|company|who are/.test(text)) {
        return {
          text: "Systems and Solutions builds practical digital tools and provides dependable IT support for businesses, while helping emerging talent develop job-ready skills.",
          actions: [{ label: "About the company", hash: "#about" }]
        };
      }
      if (/help|what can you|what do you do/.test(text)) {
        return {
          text: "I can point you to software for healthcare, labs, hotels, transport, billing, and business operations; explain services and training; or help prepare an enquiry. What's your industry and top priority?",
          actions: [{ label: "Browse industry solutions", hash: "#projects" }]
        };
      }
      if (lastAssistantTopic && /^(and|also|what about|how about|can it|does it|how would that work)\b/.test(text)) {
        return {
          text: `For ${lastAssistantTopic}, we would first map the people, steps, and tools involved, then agree on a focused feature set and delivery plan.`,
          actions: [{ label: "Discuss your workflow", hash: "#contact", service: "Custom software", message: `I'd like to discuss workflows for ${lastAssistantTopic}.` }]
        };
      }
      return {
        text: "I can give you a better recommendation with two details: what kind of organization do you run, and which task or process should the software improve first?",
        actions: [
          { label: "Browse solution examples", hash: "#projects" },
          { label: "Tell us what you need", hash: "#contact", service: "Custom software", message: "I'd like help choosing a software solution." }
        ]
      };
    };

    const sendAssistantMessage = (text) => {
      const question = text.trim();
      if (!question) return;
      addAssistantMessage(question, "user");
      const typing = document.createElement("div");
      typing.className = "assistant-message assistant-message-bot assistant-typing";
      typing.textContent = "Nova is thinking...";
      assistantMessages.appendChild(typing);
      assistantMessages.scrollTop = assistantMessages.scrollHeight;
      const reply = getAssistantReply(question);
      window.setTimeout(() => {
        typing.remove();
        addAssistantMessage(reply.text, "bot", reply.actions);
      }, 350);
    };

    assistantForm.addEventListener("submit", (event) => {
      event.preventDefault();
      sendAssistantMessage(assistantInput.value);
      assistantForm.reset();
      assistantInput.focus();
    });
    document.querySelectorAll("[data-assistant-prompt]").forEach((button) => {
      button.addEventListener("click", () => sendAssistantMessage(button.dataset.assistantPrompt));
    });
});
