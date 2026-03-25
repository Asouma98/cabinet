(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobile menu
  const toggleBtn = document.querySelector(".nav-toggle");
  const menu = document.querySelector("[data-menu]");
  if (toggleBtn && menu) {
    const setOpen = (open) => {
      menu.dataset.open = open ? "true" : "false";
      toggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
    };

    // Default closed
    setOpen(false);

    toggleBtn.addEventListener("click", () => {
      const isOpen = menu.dataset.open === "true";
      setOpen(!isOpen);
    });

    // Close on navigation click
    menu.addEventListener("click", (e) => {
      const target = e.target;
      if (target && target.tagName === "A") setOpen(false);
    });
  }

  // FAQ accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-q");
    const ans = item.querySelector(".faq-a");
    const icon = item.querySelector(".faq-icon");
    if (!btn || !ans) return;

    btn.addEventListener("click", () => {
      const isOpen = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!isOpen));
      ans.hidden = isOpen;
      if (icon) icon.textContent = isOpen ? "+" : "–";
    });
  });

  // Contact form -> mailto
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const to = "contact@ortho-asmaa-el-kaniar.ma";
      const name = (form.elements["name"] && form.elements["name"].value || "").trim();
      const phone = (form.elements["phone"] && form.elements["phone"].value || "").trim();
      const reason = (form.elements["reason"] && form.elements["reason"].value || "").trim();
      const message = (form.elements["message"] && form.elements["message"].value || "").trim();

      const subject = `Demande de rendez-vous — ${reason || "Orthoptie"}`;
      const bodyLines = [
        `Bonjour,`,
        ``,
        `Je souhaite prendre rendez-vous.`,
        ``,
        `Nom & prénom : ${name || "—"}`,
        `Téléphone : ${phone || "—"}`,
        `Motif : ${reason || "—"}`,
        ``,
        `Message :`,
        `${message || "—"}`,
        ``,
        `Merci de votre retour.`,
      ];

      const mailto = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        bodyLines.join("\n")
      )}`;

      window.location.href = mailto;
    });
  }
})();

