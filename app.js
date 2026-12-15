// ============================================================================
// 1. DATA DUMMY AWAL & KONFIGURASI PLACEHOLDER SUPABASE
// ============================================================================

const FALLBACK_IMAGE_URL = "https://placehold.co/600x400";
const LOCAL_STORAGE_ITEMS_KEY = "azkiyai_portfolio_items_v1";
const LOCAL_STORAGE_SESSION_KEY = "azkiyai_admin_session_v1";

// TODO: INTEGRASI SUPABASE - Ganti dengan URL dan Anon Key proyek Supabase milikmu
const SUPABASE_URL = "https://bznrzpqirgrcxxtvcdnp.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_q2wHDtcBZUMTrII6u7TmLg_f7evWdDR";

// Data dummy awal yang relevan dengan Tema Konten Portofolio pada Bab 0
const DUMMY_PORTFOLIOS = [
  {
    id: "dummy-1",
    title: "Website Profil Kelas 10 RPL 2",
    category: "Web Development",
    summary: "Proyek latihan membangun halaman profil web statis menggunakan HTML5 semantik dan CSS3.",
    content:
      "Proyek ini dibuat untuk mempraktikkan dasar-dasar rekayasa web menggunakan HTML5 dan CSS3. Fokus utamanya adalah menyusun struktur semantik, membuat tata letak grid yang rapi, dan memastikan tampilan nyaman dibaca di layar desktop maupun ponsel.",
    image_url: "https://placehold.co/600x400?text=Web+Development",
    created_at: "2026-12-10T08:00:00Z"
  },
  {
    id: "dummy-2",
    title: "Sketsa Ilustrasi Karakter Digital",
    category: "Galeri Kreativitas",
    summary: "Kumpulan gambar dan sketsa manual yang dituangkan menjadi ilustrasi bertema teknologi.",
    content:
      "Menggambar adalah salah satu cara saya menyalurkan kreativitas di luar jam belajar coding. Karya ini menampilkan eksplorasi bentuk, bayangan, dan komposisi karakter sederhana yang terinspirasi dari dunia teknologi dan musik.",
    image_url: "https://placehold.co/600x400?text=Galeri+Kreativitas",
    created_at: "2026-12-12T10:30:00Z"
  },
  {
    id: "dummy-3",
    title: "Catatan Belajar Dasar Coding & AI",
    category: "Coding & AI",
    summary: "Rangkuman eksperimen awal memahami logika pemrograman dan pemanfaatan AI untuk belajar.",
    content:
      "Di catatan ini saya mendokumentasikan cara kerja logika dasar JavaScript, struktur DOM, serta bagaimana memanfaatkan kecerdasan buatan (AI) sebagai asisten belajar untuk memecahkan bug dan merancang aplikasi yang bermanfaat.",
    image_url: "https://placehold.co/600x400?text=Coding+%26+AI",
    created_at: "2026-12-14T14:15:00Z"
  },
  {
    id: "dummy-4",
    title: "Semangat Sepak Bola & Playlist Musik",
    category: "Hobi & Inspirasi",
    summary: "Cerita tentang kerja sama tim di lapangan hijau dan musik pengiring saat ngoding.",
    content:
      "Bermain sepak bola mengajarkan arti kerja sama tim, strategi, dan tidak mudah menyerah saat tertinggal. Dipadukan dengan mendengarkan musik favorit saat belajar coding, suasana hati menjadi lebih fokus dan bersemangat.",
    image_url: "",
    created_at: "2026-12-15T09:00:00Z"
  }
];

// Simulasi akun admin dummy untuk pengetesan lokal sebelum integrasi Supabase Auth
const DUMMY_ADMIN_CREDENTIALS = {
  email: "admin@azkiyai.com",
  password: "admin123"
};

// Inisialisasi client Supabase jika URL & Key sudah diisi dan SDK tersedia
function getSupabaseClient() {
  if (
    SUPABASE_URL && 
    SUPABASE_ANON_KEY &&
    window.supabase &&
    typeof window.supabase.createClient === "function"
  ) {
    return window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
  return null;
}

// Helper penyimpanan lokal untuk mode dummy agar perubahan CMS langsung terasa di index.html
function loadDummyPortfolios() {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_ITEMS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (error) {
    console.warn("Gagal membaca localStorage, menggunakan data dummy bawaan.", error);
  }
  localStorage.setItem(LOCAL_STORAGE_ITEMS_KEY, JSON.stringify(DUMMY_PORTFOLIOS));
  return [...DUMMY_PORTFOLIOS];
}

function saveDummyPortfolios(items) {
  try {
    localStorage.setItem(LOCAL_STORAGE_ITEMS_KEY, JSON.stringify(items));
  } catch (error) {
    console.warn("Gagal menyimpan ke localStorage.", error);
  }
}

// ============================================================================
// 2. FUNGSI ASYNC DATA & AUTENTIKASI (SIAP INTEGRASI SUPABASE)
// ============================================================================

async function fetchPortfolios() {
  const supabase = getSupabaseClient();

  if (supabase) {
    // TODO: INTEGRASI SUPABASE - Mengambil seluruh data dari tabel 'portfolios'
    const { data, error } = await supabase
      .from("portfolios")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      throw new Error(error.message);
    }
    return data || [];
  }

  // Mode Dummy Lokal
  return loadDummyPortfolios();
}

async function createPortfolioItem(payload) {
  const supabase = getSupabaseClient();

  if (supabase) {
    // TODO: INTEGRASI SUPABASE - Menambahkan 1 baris baru ke tabel 'portfolios'
    const { data, error } = await supabase
      .from("portfolios")
      .insert([payload])
      .select();

    if (error) {
      throw new Error(error.message);
    }
    return data ? data[0] : null;
  }

  // Mode Dummy Lokal
  const currentItems = loadDummyPortfolios();
  const newItem = {
    id: "dummy-" + Date.now(),
    title: payload.title,
    category: payload.category,
    summary: payload.summary,
    content: payload.content,
    image_url: payload.image_url || "",
    created_at: new Date().toISOString()
  };
  const updatedItems = [newItem, ...currentItems];
  saveDummyPortfolios(updatedItems);
  return newItem;
}

async function deletePortfolioItem(id) {
  const supabase = getSupabaseClient();

  if (supabase) {
    // TODO: INTEGRASI SUPABASE - Menghapus data berdasarkan id di tabel 'portfolios'
    const { error } = await supabase
      .from("portfolios")
      .delete()
      .eq("id", id);

    if (error) {
      throw new Error(error.message);
    }
    return true;
  }

  // Mode Dummy Lokal
  const currentItems = loadDummyPortfolios();
  const updatedItems = currentItems.filter((item) => item.id !== id);
  saveDummyPortfolios(updatedItems);
  return true;
}

async function checkAuthSession() {
  const supabase = getSupabaseClient();

  if (supabase) {
    // TODO: INTEGRASI SUPABASE - Mengecek sesi login aktif dari Supabase Auth
    const { data, error } = await supabase.auth.getSession();
    if (error) {
      return null;
    }
    return data.session;
  }

  // Mode Dummy Lokal
  return localStorage.getItem(LOCAL_STORAGE_SESSION_KEY) === "true"
    ? { user: { email: DUMMY_ADMIN_CREDENTIALS.email } }
    : null;
}

async function signInAdmin(email, password) {
  const supabase = getSupabaseClient();

  if (supabase) {
    // TODO: INTEGRASI SUPABASE - Login menggunakan Email & Password Supabase Auth
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      throw new Error(error.message);
    }
    return data.session;
  }

  // Mode Dummy Lokal
  if (
    email.trim() === DUMMY_ADMIN_CREDENTIALS.email &&
    password === DUMMY_ADMIN_CREDENTIALS.password
  ) {
    localStorage.setItem(LOCAL_STORAGE_SESSION_KEY, "true");
    return { user: { email } };
  }
  throw new Error("Email atau password salah. Gunakan akun simulasi yang tertera.");
}

async function signOutAdmin() {
  const supabase = getSupabaseClient();

  if (supabase) {
    // TODO: INTEGRASI SUPABASE - Logout dari Supabase Auth
    const { error } = await supabase.auth.signOut();
    if (error) {
      throw new Error(error.message);
    }
    return true;
  }

  // Mode Dummy Lokal
  localStorage.removeItem(LOCAL_STORAGE_SESSION_KEY);
  return true;
}

// ============================================================================
// 3. LOGIKA HALAMAN PUBLIK (index.html)
// ============================================================================

function resolveImageUrl(url) {
  if (typeof url === "string" && url.trim() !== "") {
    return url.trim();
  }
  return FALLBACK_IMAGE_URL;
}

function attachImageFallback(imgElement) {
  imgElement.onerror = function () {
    this.onerror = null;
    this.src = FALLBACK_IMAGE_URL;
  };
}

function openDetailModal(item) {
  const modal = document.getElementById("detail-modal");
  const modalImage = document.getElementById("modal-image");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalContent = document.getElementById("modal-content");

  if (!modal || !modalImage || !modalCategory || !modalTitle || !modalContent) {
    return;
  }

  attachImageFallback(modalImage);
  modalImage.src = resolveImageUrl(item.image_url);
  modalImage.alt = item.title || "Detail Karya";
  modalCategory.textContent = item.category || "Umum";
  modalTitle.textContent = item.title || "";
  modalContent.textContent = item.content || item.summary || "";

  modal.classList.remove("hidden");
}

function closeDetailModal() {
  const modal = document.getElementById("detail-modal");
  if (modal) {
    modal.classList.add("hidden");
  }
}

async function renderPublicPortfolioGrid() {
  const grid = document.getElementById("portfolio-grid");
  if (!grid) {
    return;
  }

  grid.innerHTML = '<p class="empty-state">Memuat daftar karya...</p>';

  try {
    const items = await fetchPortfolios();
    grid.innerHTML = "";

    if (items.length === 0) {
      grid.innerHTML = '<p class="empty-state">Belum ada karya yang ditampilkan.</p>';
      return;
    }

    items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "card portfolio-card";
      card.tabIndex = 0;

      const img = document.createElement("img");
      img.className = "portfolio-card-image";
      attachImageFallback(img);
      img.src = resolveImageUrl(item.image_url);
      img.alt = item.title || "Sampul Karya";

      const body = document.createElement("div");
      body.className = "portfolio-card-body";

      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = item.category || "Umum";

      const title = document.createElement("h3");
      title.className = "portfolio-card-title";
      title.textContent = item.title || "Tanpa Judul";

      const summary = document.createElement("p");
      summary.className = "portfolio-card-summary";
      summary.textContent = item.summary || "";

      body.appendChild(badge);
      body.appendChild(title);
      body.appendChild(summary);

      card.appendChild(img);
      card.appendChild(body);

      card.addEventListener("click", () => openDetailModal(item));
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openDetailModal(item);
        }
      });

      grid.appendChild(card);
    });
  } catch (error) {
    grid.innerHTML = `<p class="empty-state">Gagal memuat data: ${error.message}</p>`;
  }
}

function initPublicPage() {
  const portfolioGrid = document.getElementById("portfolio-grid");
  if (!portfolioGrid) {
    return;
  }

  renderPublicPortfolioGrid();

  const closeModalBtn = document.getElementById("close-modal-btn");
  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeDetailModal);
  }

  const modalBackdrop = document.getElementById("modal-backdrop");
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", closeDetailModal);
  }

  document.addEventListener("keydown", (event) => {
    const modal = document.getElementById("detail-modal");
    if (event.key === "Escape" && modal && !modal.classList.contains("hidden")) {
      closeDetailModal();
    }
  });
}

// ============================================================================
// 4. LOGIKA HALAMAN ADMIN / MINI CMS (admin.html)
// ============================================================================

function showStatusMessage(elementId, message, isError) {
  const el = document.getElementById(elementId);
  if (!el) {
    return;
  }
  el.textContent = message;
  el.classList.remove("hidden", "is-error", "is-success");
  el.classList.add(isError ? "is-error" : "is-success");
}

function clearStatusMessage(elementId) {
  const el = document.getElementById(elementId);
  if (!el) {
    return;
  }
  el.textContent = "";
  el.classList.add("hidden");
  el.classList.remove("is-error", "is-success");
}

function updateAdminVisibility(isLoggedIn) {
  const loginSection = document.getElementById("login-section");
  const cmsDashboard = document.getElementById("cms-dashboard");
  const logoutBtn = document.getElementById("logout-btn");

  if (loginSection) {
    loginSection.classList.toggle("hidden", isLoggedIn);
  }
  if (cmsDashboard) {
    cmsDashboard.classList.toggle("hidden", !isLoggedIn);
  }
  if (logoutBtn) {
    logoutBtn.classList.toggle("hidden", !isLoggedIn);
  }
}

async function renderAdminContentList() {
  const listContainer = document.getElementById("admin-content-list");
  if (!listContainer) {
    return;
  }

  listContainer.innerHTML = '<p class="empty-state">Memuat daftar konten...</p>';

  try {
    const items = await fetchPortfolios();
    listContainer.innerHTML = "";

    if (items.length === 0) {
      listContainer.innerHTML = '<p class="empty-state">Belum ada konten. Tambahkan konten pertama melalui form di atas.</p>';
      return;
    }

    items.forEach((item) => {
      const row = document.createElement("div");
      row.className = "admin-list-item";

      const info = document.createElement("div");
      info.className = "admin-list-info";

      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = item.category || "Umum";

      const title = document.createElement("h3");
      title.className = "admin-list-title";
      title.textContent = item.title || "Tanpa Judul";

      const summary = document.createElement("p");
      summary.className = "admin-list-summary";
      summary.textContent = item.summary || "";

      info.appendChild(badge);
      info.appendChild(title);
      info.appendChild(summary);

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "btn btn-danger";
      deleteBtn.textContent = "Hapus";
      deleteBtn.addEventListener("click", async () => {
        const confirmed = window.confirm(`Hapus konten "${item.title}"?`);
        if (!confirmed) {
          return;
        }
        try {
          await deletePortfolioItem(item.id);
          await renderAdminContentList();
        } catch (error) {
          alert("Gagal menghapus konten: " + error.message);
        }
      });

      row.appendChild(info);
      row.appendChild(deleteBtn);
      listContainer.appendChild(row);
    });
  } catch (error) {
    listContainer.innerHTML = `<p class="empty-state">Gagal memuat konten: ${error.message}</p>`;
  }
}

async function initAdminPage() {
  const loginSection = document.getElementById("login-section");
  const cmsDashboard = document.getElementById("cms-dashboard");

  if (!loginSection || !cmsDashboard) {
    return;
  }

  // Auth Guard: Cek sesi login saat halaman admin dibuka
  const session = await checkAuthSession();
  const isLoggedIn = Boolean(session);
  updateAdminVisibility(isLoggedIn);

  if (isLoggedIn) {
    await renderAdminContentList();
  }

  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      clearStatusMessage("login-message");

      const emailInput = document.getElementById("login-email");
      const passwordInput = document.getElementById("login-password");
      const email = emailInput ? emailInput.value : "";
      const password = passwordInput ? passwordInput.value : "";

      try {
        await signInAdmin(email, password);
        updateAdminVisibility(true);
        loginForm.reset();
        await renderAdminContentList();
      } catch (error) {
        showStatusMessage("login-message", error.message, true);
      }
    });
  }

  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
      try {
        await signOutAdmin();
        updateAdminVisibility(false);
        clearStatusMessage("cms-form-message");
      } catch (error) {
        alert("Gagal logout: " + error.message);
      }
    });
  }

  const addContentForm = document.getElementById("add-content-form");
  if (addContentForm) {
    addContentForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      clearStatusMessage("cms-form-message");

      const titleInput = document.getElementById("content-title");
      const categoryInput = document.getElementById("content-category");
      const imageUrlInput = document.getElementById("content-image-url");
      const summaryInput = document.getElementById("content-summary");
      const bodyInput = document.getElementById("content-body");

      const payload = {
        title: titleInput ? titleInput.value.trim() : "",
        category: categoryInput ? categoryInput.value : "Web Development",
        image_url: imageUrlInput ? imageUrlInput.value.trim() : "",
        summary: summaryInput ? summaryInput.value.trim() : "",
        content: bodyInput ? bodyInput.value.trim() : ""
      };

      try {
        await createPortfolioItem(payload);
        addContentForm.reset();
        showStatusMessage("cms-form-message", "Konten berhasil ditambahkan.", false);
        await renderAdminContentList();
      } catch (error) {
        showStatusMessage("cms-form-message", "Gagal menyimpan konten: " + error.message, true);
      }
    });
  }
}

function initHeroRoster() {
  const rosterList = document.getElementById("hud-roster-list");
  if (!rosterList) {
    return;
  }

  const statEl = document.getElementById("hud-roster-stat");
  const descEl = document.getElementById("hud-roster-desc");
  const items = rosterList.querySelectorAll(".roster-item");

  items.forEach((btn) => {
    btn.addEventListener("click", () => {
      items.forEach((item) => item.classList.remove("is-active"));
      btn.classList.add("is-active");

      if (statEl && btn.dataset.rosterStat) {
        statEl.textContent = btn.dataset.rosterStat;
      }
      if (descEl && btn.dataset.rosterDesc) {
        descEl.textContent = btn.dataset.rosterDesc;
      }
    });
  });
}

// ============================================================================
// 5. ENTRY POINT APLIKASI
// ============================================================================

document.addEventListener("DOMContentLoaded", () => {
  initHeroRoster();
  initPublicPage();
  initAdminPage();
});
