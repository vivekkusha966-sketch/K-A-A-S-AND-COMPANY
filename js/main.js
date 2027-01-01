document.addEventListener("DOMContentLoaded", () => {
  // Set current footer year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ICAI Disclaimer Modal
  const icaiModal = document.getElementById("icaiModal");
  const agreeBtn = document.getElementById("agreeBtn");

  if (sessionStorage.getItem("kaas_icai_accepted") === "true" && icaiModal) {
    icaiModal.classList.add("hidden");
  }

  if (agreeBtn && icaiModal) {
    agreeBtn.addEventListener("click", () => {
      sessionStorage.setItem("kaas_icai_accepted", "true");
      icaiModal.classList.add("hidden");
    });
  }

  // Mobile Menu Toggle
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => mobileMenu.classList.add("hidden"));
    });
  }

  // Universal Lightbox (Certificates + Small Office Location Photo)
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const closeLightbox = document.getElementById("closeLightbox");

  document.querySelectorAll(".lightbox-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      lightboxImg.src = trigger.dataset.src;
      lightboxTitle.textContent = trigger.dataset.title || "Preview";
      lightboxModal.classList.remove("hidden");
    });
  });

  function hideLightbox() {
    if (lightboxModal) lightboxModal.classList.add("hidden");
  }

  if (closeLightbox) closeLightbox.addEventListener("click", hideLightbox);
  if (lightboxModal) {
    lightboxModal.addEventListener("click", (e) => {
      if (e.target === lightboxModal) hideLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") hideLightbox();
  });

  // Statutory Due Dates Category Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const dueRows = document.querySelectorAll("#dueDatesBody tr");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.classList.add("bg-white", "text-slate-700", "border", "border-slate-300");
      });
      btn.classList.add("active");
      btn.classList.remove("bg-white", "text-slate-700", "border", "border-slate-300");

      const category = btn.dataset.filter;
      dueRows.forEach((row) => {
        row.style.display = category === "all" || row.dataset.category === category ? "" : "none";
      });
    });
  });

  // Direct WhatsApp & Telegram Inquiry Form
  const inquiryForm = document.getElementById("inquiryForm");
  const sendTelegramBtn = document.getElementById("sendTelegramBtn");

  function buildInquiryText() {
    const name = document.getElementById("clientName").value.trim();
    const topic = document.getElementById("clientTopic").value;
    const msg = document.getElementById("clientMessage").value.trim();
    return `Hello K A A S & COMPANY,\nName: ${name}\nSubject: ${topic}\nQuery: ${msg}`;
  }

  if (inquiryForm) {
    inquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const url = `https://wa.me/919669546064?text=${encodeURIComponent(buildInquiryText())}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });

    if (sendTelegramBtn) {
      sendTelegramBtn.addEventListener("click", () => {
        if (!inquiryForm.reportValidity()) return;
        const url = `https://t.me/+919669546064?text=${encodeURIComponent(buildInquiryText())}`;
        window.open(url, "_blank", "noopener,noreferrer");
      });
    }
  }
});
