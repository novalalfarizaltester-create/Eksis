/* Konfigurasi Supabase — isi dengan Project URL dan Anon Key proyek Anda */
const SUPABASE_CONFIG = {
  url: "",
  anonKey: ""
};

const THEME_STORAGE_KEY = "eksis_theme";
const LOCAL_MESSAGES_KEY = "eksis_noval_messages_v1";

const PROJECTS = [
  {
    id: "eksis-portfolio",
    title: "Portofolio Pribadi Modern Fullstack",
    category: "Web & Sistem",
    badge: "Project EKSIS",
    year: "2026",
    summary: "Website portofolio responsif dengan mode terang/gelap persisten serta formulir kontak dan buku tamu terhubung Supabase.",
    highlights: [
      "Tata letak monokrom minimalis adaptif untuk smartphone, tablet, dan desktop.",
      "Preferensi tema gelap/terang tersimpan otomatis di localStorage.",
      "Validasi form client-side, sensor email publik, proteksi XSS, dan fallback mode lokal."
    ],
    tags: ["HTML5", "CSS3", "JavaScript", "Supabase", "Vercel"]
  },
  {
    id: "acarya-homestay",
    title: "Perancangan Sistem Pemesanan Kos — Acarya Homestay",
    category: "Web & Sistem",
    badge: "Perancangan Sistem",
    year: "2026",
    summary: "Dokumen analisis dan perancangan sistem pemesanan kamar kos berbasis web untuk merapikan alur reservasi dan informasi hunian.",
    highlights: [
      "Perancangan alur pemesanan kamar kos berbasis web dari pencatatan hingga konfirmasi.",
      "Dokumentasi revisi terstruktur (mayor dan minor) mengikuti standar penulisan akademik.",
      "Dirancang untuk memudahkan calon penghuni dan pengelola Acarya Homestay."
    ],
    tags: ["Sistem Informasi", "Analisis Sistem", "Web App", "Dokumentasi"]
  },
  {
    id: "home-service-kopma",
    title: "Operasional & Buku Kas Home Service KOPMA",
    category: "Web & Sistem",
    badge: "IT Support & KKL",
    year: "2026",
    summary: "Pengelolaan pencatatan kas harian layanan servis laptop serta rancangan sistem manajemen tiket servis berbasis web.",
    highlights: [
      "Pengelolaan spreadsheet Buku Kas Harian Home Service KOPMA.",
      "Perencanaan sistem pelacakan tiket servis, inventaris spare-part, dan nota digital.",
      "Orientasi implementasi menggunakan stack gratis Supabase dan Vercel."
    ],
    tags: ["Manajemen Servis", "Buku Kas", "Supabase", "Vercel"]
  },
  {
    id: "ml-pengiriman-ecommerce",
    title: "Perbandingan Model Machine Learning — E-Commerce",
    category: "Data & ML",
    badge: "Data Mining",
    year: "2026",
    summary: "Eksperimen notebook Python di Google Colab untuk membandingkan performa algoritma klasifikasi pada studi kasus pengiriman e-commerce.",
    highlights: [
      "Evaluasi dan perbandingan Decision Tree, SVM, Random Forest, dan Logistic Regression.",
      "Analisis metrik evaluasi klasifikasi serta visualisasi performa model di notebook.",
      "Didokumentasikan pada Google Colab (Pertemuan 6)."
    ],
    tags: ["Python", "Google Colab", "Machine Learning", "Data Mining"]
  },
  {
    id: "psa-hadir-tapi-tidak-ada",
    title: "PSA Animasi: Hadir Tapi Tidak Ada",
    category: "Multimedia",
    badge: "Animasi & Storyboard",
    year: "2026",
    summary: "Proyek layanan masyarakat (PSA) bertema keterlibatan sosial di era digital dalam bentuk presentasi storyboard dan aset animasi.",
    highlights: [
      "Penyusunan alur cerita dan aset storyboard pada presentasi PSA.",
      "Pengembangan visual dan eksplorasi animasi untuk mata kuliah Aplikasi Multimedia dan Animasi.",
      "Pengorganisasian aset terstruktur di Google Drive."
    ],
    tags: ["Storyboard", "Animasi 2D", "Presentasi", "Multimedia"]
  },
  {
    id: "tkti-spbe",
    title: "Analisis Tata Kelola TI & Kerangka SPBE",
    category: "Tata Kelola TI",
    badge: "IT Governance",
    year: "2026",
    summary: "Kajian risiko tata kelola TI, interoperabilitas SPBE, pembagian peran COBIT/ITIL/ISO 38500, serta perancangan KPI layanan.",
    highlights: [
      "Identifikasi risiko vendor lock-in, fragmentasi data, dan keamanan informasi (CIA).",
      "Pemetaan peran framework ISO/IEC 38500, COBIT, dan ITIL beserta roadmap implementasi.",
      "Perumusan kontrak berbasis kinerja dan indikator terukur (Availability, MTTR, Indeks SPBE)."
    ],
    tags: ["SPBE", "COBIT", "ITIL", "ISO/IEC 38500"]
  }
];

const DEFAULT_MESSAGES = [
  {
    id: 3,
    name: "Dimas Wahyu",
    email: "dimas.wahyu@example.com",
    message: "Tampilan portofolionya bersih dan rapi. Semangat terus menyelesaikan program EKSIS 2026!",
    created_at: "2026-12-28T09:15:00+07:00"
  },
  {
    id: 2,
    name: "Siti Aisyah",
    email: "siti.aisyah@example.com",
    message: "Suka banget sama bagian perbandingan model ML dan rancangan sistem Acarya Homestay.",
    created_at: "2026-12-26T16:40:00+07:00"
  },
  {
    id: 1,
    name: "Budi Santoso",
    email: "budi.santoso@example.com",
    message: "Konsep minimalis monokromnya enak dibaca di mode gelap maupun terang.",
    created_at: "2026-12-24T11:20:00+07:00"
  }
];

const MONTHS_ID = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

let supabaseClient = null;
let activeCategory = "Semua";
let alertTimer = null;

function isSupabaseConfigured() {
  return Boolean(
    SUPABASE_CONFIG.url &&
    SUPABASE_CONFIG.anonKey &&
    typeof window !== "undefined" &&
    window.supabase &&
    typeof window.supabase.createClient === "function"
  );
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function maskEmail(email) {
  const parts = String(email || "").trim().split("@");
  if (parts.length !== 2 || !parts[0]) return "***";
  return parts[0].charAt(0) + "***@" + parts[1];
}

function formatDate(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "-";
  const day = String(date.getDate()).padStart(2, "0");
  const month = MONTHS_ID[date.getMonth()];
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, "0");
  const mins = String(date.getMinutes()).padStart(2, "0");
  return day + " " + month + " " + year + ", " + hours + ":" + mins;
}

function safeGetStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch (e) {
    return null;
  }
}

function safeSetStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (e) {
    /* abaikan jika storage dibatasi */
  }
}

function loadLocalMessages() {
  const raw = safeGetStorage(LOCAL_MESSAGES_KEY);
  if (!raw) return DEFAULT_MESSAGES.slice();
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : DEFAULT_MESSAGES.slice();
  } catch (e) {
    return DEFAULT_MESSAGES.slice();
  }
}

function saveLocalMessages(list) {
  safeSetStorage(LOCAL_MESSAGES_KEY, JSON.stringify(list.slice(0, 20)));
}

/* Theme */
function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  const moon = document.getElementById("theme-icon-moon");
  const sun = document.getElementById("theme-icon-sun");
  const btn = document.getElementById("theme-toggle");
  if (moon && sun) {
    moon.classList.toggle("hidden", isDark);
    sun.classList.toggle("hidden", !isDark);
  }
  if (btn) {
    btn.setAttribute("aria-label", isDark ? "Ganti ke mode terang" : "Ganti ke mode gelap");
  }
}

function initTheme() {
  const saved = safeGetStorage(THEME_STORAGE_KEY);
  if (saved === "dark" || saved === "light") {
    applyTheme(saved);
  } else {
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(prefersDark ? "dark" : "light");
  }

  const toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      safeSetStorage(THEME_STORAGE_KEY, next);
    });
  }
}

/* Mobile Nav */
function initMobileNav() {
  const mobileBtn = document.getElementById("mobile-toggle");
  const navLinks = document.getElementById("nav-links");
  const iconOpen = document.getElementById("menu-icon-open");
  const iconClose = document.getElementById("menu-icon-close");
  if (!mobileBtn || !navLinks) return;

  function setMenu(open) {
    navLinks.classList.toggle("open", open);
    mobileBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if (iconOpen && iconClose) {
      iconOpen.classList.toggle("hidden", open);
      iconClose.classList.toggle("hidden", !open);
    }
  }

  mobileBtn.addEventListener("click", () => {
    setMenu(!navLinks.classList.contains("open"));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });
}

/* Projects & Filters */
function getCategories() {
  const cats = ["Semua"];
  PROJECTS.forEach((p) => {
    if (!cats.includes(p.category)) cats.push(p.category);
  });
  return cats;
}

function renderFilters() {
  const container = document.getElementById("project-filters");
  if (!container) return;
  container.innerHTML = getCategories()
    .map((cat) => {
      const active = cat === activeCategory;
      return '<button type="button" class="filter-btn' + (active ? " active" : "") + '" role="tab" aria-selected="' + (active ? "true" : "false") + '" data-category="' + escapeHTML(cat) + '">' + escapeHTML(cat) + "</button>";
    })
    .join("");

  container.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.getAttribute("data-category") || "Semua";
      renderFilters();
      renderProjects();
    });
  });
}

function renderProjects() {
  const grid = document.getElementById("project-grid");
  if (!grid) return;
  const filtered = activeCategory === "Semua"
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeCategory);

  grid.innerHTML = filtered
    .map((p) => {
      const tagsHTML = p.tags.map((t) => '<span class="tag">' + escapeHTML(t) + "</span>").join("");
      return (
        '<button type="button" class="project-card" data-project-id="' + escapeHTML(p.id) + '">' +
          '<div>' +
            '<div class="project-meta">' +
              '<span class="project-badge">' + escapeHTML(p.badge) + '</span>' +
              '<span class="project-year">' + escapeHTML(p.year) + '</span>' +
            '</div>' +
            '<h3>' + escapeHTML(p.title) + '</h3>' +
            '<p class="project-desc">' + escapeHTML(p.summary) + '</p>' +
          '</div>' +
          '<div class="project-foot">' +
            '<div class="tag-group">' + tagsHTML + '</div>' +
            '<span class="project-cta">Lihat Detail →</span>' +
          '</div>' +
        '</button>'
      );
    })
    .join("");

  grid.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => {
      const id = card.getAttribute("data-project-id");
      openProjectModal(id);
    });
  });
}

/* Modal */
function openProjectModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  const modal = document.getElementById("project-modal");
  if (!project || !modal) return;

  document.getElementById("modal-category").textContent = project.badge + " · " + project.year;
  document.getElementById("modal-title").textContent = project.title;
  document.getElementById("modal-desc").textContent = project.summary;
  document.getElementById("modal-highlights").innerHTML = project.highlights
    .map((h) => "<li>" + escapeHTML(h) + "</li>")
    .join("");
  document.getElementById("modal-tags").innerHTML = project.tags
    .map((t) => '<span class="tag">' + escapeHTML(t) + "</span>")
    .join("");

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

function initModal() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");
  if (closeBtn) closeBtn.addEventListener("click", closeProjectModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProjectModal();
  });
}

/* Alert */
function showAlert(message, type) {
  const box = document.getElementById("contact-alert");
  const text = document.getElementById("contact-alert-text");
  if (!box || !text) return;

  box.classList.remove("hidden", "alert-success", "alert-error");
  box.classList.add(type === "error" ? "alert-error" : "alert-success");
  text.textContent = message;

  if (alertTimer) clearTimeout(alertTimer);
  alertTimer = setTimeout(() => {
    box.classList.add("hidden");
  }, 6000);
}

/* Messages */
function renderMessages(messages) {
  const listEl = document.getElementById("message-list");
  if (!listEl) return;

  if (!messages || !messages.length) {
    listEl.innerHTML = '<p class="project-desc">Belum ada pesan. Jadilah yang pertama meninggalkan pesan.</p>';
    return;
  }

  listEl.innerHTML = messages
    .slice(0, 5)
    .map((msg) => (
      '<article class="message-item">' +
        '<div class="message-header">' +
          '<div>' +
            '<div class="message-author">' + escapeHTML(msg.name) + '</div>' +
            '<div class="message-email">' + escapeHTML(maskEmail(msg.email)) + '</div>' +
          '</div>' +
          '<time class="message-date">' + escapeHTML(formatDate(msg.created_at)) + '</time>' +
        '</div>' +
        '<p class="message-body">' + escapeHTML(msg.message) + '</p>' +
      '</article>'
    ))
    .join("");
}

async function fetchMessages() {
  const badge = document.getElementById("data-mode-badge");
  if (supabaseClient) {
    try {
      const { data, error } = await supabaseClient
        .from("messages")
        .select("id, name, email, message, created_at")
        .order("id", { ascending: false })
        .limit(5);
      if (error) throw error;
      if (badge) badge.textContent = "Supabase Cloud";
      renderMessages(data || []);
      return;
    } catch (e) {
      if (badge) badge.textContent = "Mode Lokal";
    }
  }
  renderMessages(loadLocalMessages());
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const msgInput = document.getElementById("message");
  const charCount = document.getElementById("char-count");
  const submitBtn = document.getElementById("submit-btn");
  const alertClose = document.getElementById("contact-alert-close");

  if (alertClose) {
    alertClose.addEventListener("click", () => {
      document.getElementById("contact-alert").classList.add("hidden");
    });
  }

  if (msgInput && charCount) {
    msgInput.addEventListener("input", () => {
      charCount.textContent = msgInput.value.length + " / 1000";
    });
  }

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = msgInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 2) {
      showAlert("Nama lengkap minimal 2 karakter.", "error");
      nameInput.focus();
      return;
    }
    if (!emailRegex.test(email)) {
      showAlert("Masukkan alamat email yang valid.", "error");
      emailInput.focus();
      return;
    }
    if (message.length < 5) {
      showAlert("Isi pesan minimal 5 karakter.", "error");
      msgInput.focus();
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Mengirim Pesan...";

    try {
      if (supabaseClient) {
        const { error } = await supabaseClient
          .from("messages")
          .insert([{ name, email, message }]);
        if (error) throw error;
        showAlert("Pesan berhasil dikirim ke Supabase Cloud.", "success");
      } else {
        const current = loadLocalMessages();
        const nextId = current.reduce((max, m) => Math.max(max, Number(m.id) || 0), 0) + 1;
        current.unshift({
          id: nextId,
          name,
          email,
          message,
          created_at: new Date().toISOString()
        });
        saveLocalMessages(current);
        showAlert("Pesan berhasil disimpan di mode simulasi lokal.", "success");
      }

      form.reset();
      if (charCount) charCount.textContent = "0 / 1000";
      await fetchMessages();
    } catch (err) {
      showAlert("Gagal mengirim pesan. Coba lagi beberapa saat lagi.", "error");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Kirim Pesan";
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (isSupabaseConfigured()) {
    try {
      supabaseClient = window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);
    } catch (e) {
      supabaseClient = null;
    }
  }
  initTheme();
  initMobileNav();
  renderFilters();
  renderProjects();
  initModal();
  initContactForm();
  fetchMessages();
});
