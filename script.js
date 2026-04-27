// Hot Beans Web - small interactions

// Mobile nav toggle
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      links.classList.toggle("open");
    });
    document.addEventListener("click", (e) => {
      if (!toggle.contains(e.target) && !links.contains(e.target)) {
        links.classList.remove("open");
      }
    });
  }

  // Reveal on scroll
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && items.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("in"));
  }

  // Application form
  const form = document.getElementById("applicationForm");
  if (form) {
    const success = form.querySelector(".form-success");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll(".field").forEach((f) => f.classList.remove("invalid"));

      const required = form.querySelectorAll("[data-required]");
      required.forEach((input) => {
        const wrap = input.closest(".field");
        const val = (input.value || "").trim();
        if (!val) {
          wrap.classList.add("invalid");
          valid = false;
          return;
        }
        if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          wrap.classList.add("invalid");
          valid = false;
        }
      });

      const consent = form.querySelector("#consent");
      if (consent && !consent.checked) {
        consent.closest(".field").classList.add("invalid");
        valid = false;
      }

      if (!valid) {
        const firstBad = form.querySelector(".field.invalid");
        if (firstBad) firstBad.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      if (success) {
        success.classList.add("show");
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      form.reset();
    });
  }
});
