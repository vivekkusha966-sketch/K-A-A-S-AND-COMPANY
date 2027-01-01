document.addEventListener("DOMContentLoaded", () => {
  // Set footer year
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

  // Certificate Image Lightbox
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const closeLightbox = document.getElementById("closeLightbox");

  document.querySelectorAll(".cert-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      lightboxImg.src = btn.dataset.src;
      lightboxTitle.textContent = btn.dataset.title || "Certificate Preview";
      lightboxModal.classList.remove("hidden");
    });
  });

  if (closeLightbox && lightboxModal) {
    closeLightbox.addEventListener("click", () => lightboxModal.classList.add("hidden"));
    lightboxModal.addEventListener("click", (e) => {
      if (e.target === lightboxModal) lightboxModal.classList.add("hidden");
    });
  }

  // Statutory Due Dates Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const dueRows = document.querySelectorAll("#dueDatesBody tr");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("active", "bg-[#0F2942]", "text-white");
        b.classList.add("bg-white", "text-slate-700", "border", "border-slate-300");
      });
      btn.classList.add("active");
      btn.classList.remove("bg-white", "text-slate-700");

      const category = btn.dataset.filter;
      dueRows.forEach((row) => {
        row.style.display = category === "all" || row.dataset.category === category ? "" : "none";
      });
    });
  });

  // Direct WhatsApp Inquiry Form
  const queryForm = document.getElementById("whatsappQueryForm");
  if (queryForm) {
    queryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("clientName").value.trim();
      const topic = document.getElementById("clientTopic").value;
      const msg = document.getElementById("clientMessage").value.trim();

      const text = `Hello K A A S & COMPANY,\nName: ${name}\nSubject: ${topic}\nQuery: ${msg}`;
      const url = `https://wa.me/919669546064?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
    // Direct WhatsApp & Telegram Inquiry Form
  const queryForm = document.getElementById("whatsappQueryForm");
  const sendTelegramBtn = document.getElementById("sendTelegramBtn");

  function buildInquiryText() {
    const name = document.getElementById("clientName").value.trim();
    const topic = document.getElementById("clientTopic").value;
    const msg = document.getElementById("clientMessage").value.trim();
    return `Hello K A A S & COMPANY,\nName: ${name}\nSubject: ${topic}\nQuery: ${msg}`;
  }

  if (queryForm) {
    // WhatsApp submit
    queryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = buildInquiryText();
      const url = `https://wa.me/919669546064?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });

    // Telegram button click
    if (sendTelegramBtn) {
      sendTelegramBtn.addEventListener("click", () => {
        if (!queryForm.reportValidity()) return;
        const text = buildInquiryText();
        const url = `https://t.me/+919669546064?text=${encodeURIComponent(text)}`;
        window.open(url, "_blank", "noopener,noreferrer");
      });
    }
  }
  }
});
