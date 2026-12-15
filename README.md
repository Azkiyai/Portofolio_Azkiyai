# Product Requirements Document (PRD): Personal Portfolio & Mini CMS

> **Petunjuk Singkat Peserta:** Isi bagian yang berada di dalam tanda kurung siku `[seperti ini]` pada **Bab 0 (Ideate)** sesuai dengan profil, minat, dan karya kamu. **Bab 1, 2, dan 3** tidak perlu diubah. Setelah Bab 0 selesai diisi, salin seluruh isi dokumen ini dan tempelkan ke AI pada tahap **Foundation**.

---

## Bab 0: Profil & Konsep Portofolio (Isi Sesuai Dirimu)

- **1. Nama Pemilik:** Muhammad Azka Azkiyai

- **2. Role / Judul Profesi atau Minat:** Siswa RPL

- **3. Perkenalan Singkat (1-2 Kalimat):** Halo Nama Saya Muhammad Azka Azkiyai dari kelas 10 RPL 2,Saya Sedang Mempelajari Coding untuk membuat sistem web atau aplikasi"

- **4. 3 Fokus Utama / Minat (Ditampilkan dalam 3 kolom agar halaman rapi):**

  1. **\[Judul Fokus 1, misal: Web Development\]:**  Mempelajari html untuk merekayasa web,dan css untuk merekayasa tampilan web  
  2. **\[Judul Fokus 2, misal: Hobi & Kreativitas\]:** Bermain sepak bola dan mendengarkan musik juga mengkresiakan kreativitas dengan cara menggambar 
  3. **\[Judul Fokus 3, misal: Target Belajar\]:**  Memahami Secara lebih dalam lagi tentang coding dan AI dan bermanfaat untuk orang lain.
- **5. Kalimat Penutup / Motto (1 Kalimat):** Dunia punya ribuan alasan untuk membuatmu hancur tapi kamu hanya butuh satu alsan untuk bangkit kembali

- **6. Tema Konten Portofolio:** menggabungkan semua minat yang saya suka yang dikemas menjadi web interaktif yang menarik
Isi Konten nya = 
 Web Development: Kumpulan hasil proyek website sederhana.
 Galeri Kreativitas: Kumpulan gambar, sketsa, dan ilustrasi.
 Coding & AI: Catatan belajar, eksperimen coding, dan pengetahuan tentang AI.
 Hobi & Inspirasi: Cerita tentang sepak bola, musik, dan hal-hal yang menginspirasi.

- **7\. Tautan Sosial Media:** Github = @Azkiyai Instagram = @azkiyaii

---

## Bab 1: Tech Stack & Arsitektur File (WAJIB DIPATUHI AI)

- **STRICT FRONTEND-ONLY STACK:** Aplikasi ini 100% hanya menggunakan **HTML5, CSS3, dan Vanilla JavaScript (ES6+)** murni yang berjalan langsung di browser.  
- **LARANGAN KERAS (STRICT EXCLUSION):** **DILARANG** menggunakan Python (Flask, Django, FastAPI), PHP, Node.js, Express, React, Vue, Next.js, Tailwind CSS, atau server backend tambahan dalam bentuk apa pun. Jangan menyertakan instruksi instalasi `pip`, `npm`, atau terminal server.  
- **Struktur File (Tepat 4 File dalam 1 Folder):**  
  1. `index.html` — Halaman Utama Portofolio Publik (Hanya untuk dibaca pengunjung).  
  2. `admin.html` — Halaman Khusus Login & Dashboard Mini CMS (Terpisah total dari halaman publik).  
  3. `style.css` — Satu file stylesheet eksternal untuk mengatur tampilan kedua halaman.  
  4. `app.js` — Satu file script eksternal untuk mengatur logika halaman publik, autentikasi admin, dan koneksi database.  
- **Database & Autentikasi:** Menggunakan **Supabase** langsung dari sisi client melalui CDN (`https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2`).  
- **Hosting:** Vercel (Static Site Deployment via GitHub).

---

## Bab 2: Fitur Wajib (Minimum Viable Product)

### 2.1 Halaman Publik (`index.html`) — Dilarang Memuat Fitur CMS

- **Aturan Pemisahan:** `index.html` **TIDAK BOLEH** memiliki form tambah data, form login, tombol edit, maupun tombol hapus. Halaman ini murni tampilan portofolio publik.  
- **Struktur Bagian Berurutan:**  
  1. **Hero Section:** Menampilkan **Nama Pemilik**, **Role / Judul Profesi**, **Perkenalan Singkat**, dan tombol **Tautan Sosial Media** dari Bab 0\.  
  2. **Section 3 Fokus Utama (Grid 3 Kolom Statis):** Menampilkan **3 Fokus Utama / Minat** dari Bab 0 secara sejajar dalam 3 kartu/kolom agar halaman terlihat terstruktur.  
  3. **Galeri / Daftar Karya Dinamis (Read):**  
     - Menampilkan daftar karya/artikel yang sesuai dengan **Tema Konten Portofolio** dari database dalam bentuk *grid cards* (gambar sampul, judul, kategori, ringkasan singkat).  
     - **Fallback Gambar Otomatis:** Jika kolom `image_url` kosong atau gagal dimuat (`onerror`), otomatis tampilkan gambar placeholder dari `https://placehold.co/600x400`.  
     - **Modal Detail Karya:** Ketika salah satu *card* diklik, muncul *popup/modal* berisi judul lengkap, gambar, kategori, dan isi lengkap karya/artikel tersebut, disertai tombol tutup modal.  
  4. **Section Penutup:** Menampilkan 1 blok kutipan **Kalimat Penutup / Motto** dari Bab 0 sebelum masuk ke bagian footer.  
  5. **Footer:** Menampilkan hak cipta sederhana dan satu tautan kecil bertuliskan *"Admin Login"* yang mengarah ke file `admin.html`.

### 2.2 Halaman CMS Terpisah (`admin.html`) — Wajib Login

- **Proteksi Halaman (Auth Guard):** Saat `admin.html` dibuka, `app.js` wajib mengecek status sesi login terlebih dahulu:  
  - **Jika BELUM login:** Sembunyikan seluruh dashboard CMS dan **hanya tampilkan Form Login** (input Email dan Password). Tidak perlu fitur Register/Sign Up karena akun admin dibuat langsung dari dashboard Supabase.  
  - **Jika SUDAH login:** Sembunyikan Form Login dan tampilkan **Dashboard Mini CMS**, link kembali ke `index.html`, serta tombol **Logout**.  
- **Form Tambah Konten (Create):** Form di dalam dashboard admin untuk menambahkan konten baru (Judul, Kategori, URL Gambar \[opsional\], Ringkasan Singkat, dan Isi Lengkap).  
- **Daftar Kelola & Hapus Konten (Read & Delete):** Menampilkan daftar seluruh konten yang ada dalam bentuk tabel atau *list* sederhana khusus admin, dilengkapi tombol **Hapus** pada setiap item.

---

## Bab 3: Aturan Teknis & Output untuk AI (Tahap Foundation)

### 3.1 Standar Penamaan ID HTML & Keamanan DOM

- Berikan atribut `id` yang eksplisit dan konsisten pada setiap kontainer utama, section, form, input, modal, dan tombol di `index.html` maupun `admin.html` (contoh: `id="portfolio-grid"`, `id="detail-modal"`, `id="login-section"`, `id="login-form"`, `id="cms-dashboard"`, `id="add-content-form"`, `id="admin-content-list"`).  
- **Dilarang mengubah nama-nama `id` tersebut** pada tahap *redesign*/styling berikutnya agar logika JavaScript tidak terputus.  
- Karena `index.html` dan `admin.html` berbagi satu file `app.js`, wajib gunakan pengecekan elemen (`if (document.getElementById('...'))`) sebelum memasang *event listener* agar tidak terjadi error `Cannot read properties of null` saat berpindah halaman.

### 3.2 Spesifikasi Output yang Diminta dari AI

1. **Source Code Lengkap:** Berikan kode siap jalan untuk 4 file: `index.html`, `admin.html`, `style.css`, dan `app.js`.  
2. **Styling Minimalis:** Pada tahap Foundation ini, buat tampilan CSS minimalis dan polos dulu (fokus pada tata letak grid/flex yang rapi dan fungsi berjalan lancar sebelum tahap styling visual).  
3. **Data Dummy & Struktur Async:** Gunakan data dummy (*array of objects*) di bagian paling atas file `app.js` (serta simulasi login dummy sederhana untuk tes awal) agar aplikasi langsung bisa dicoba di browser tanpa error. Siapkan struktur fungsi `async` terpisah dengan komentar penanda `// TODO: INTEGRASI SUPABASE` (beserta placeholder variabel `SUPABASE_URL` dan `SUPABASE_ANON_KEY`) agar siap dihubungkan ke database.  
4. **Skrip Database (PostgreSQL):** Sediakan SQL Query PostgreSQL siap salin untuk Supabase SQL Editor yang mencakup:  
   - Pembuatan tabel `portfolios` dengan kolom: `id` (`uuid primary key default gen_random_uuid()`), `title` (`text`), `category` (`text`), `summary` (`text`), `content` (`text`), `image_url` (`text`), dan `created_at` (`timestamptz default now()`).  
   - Query `INSERT` untuk mengisi 3 data dummy awal yang relevan dengan **Tema Konten Portofolio** pada Bab 0\.  
   - Pemberian izin dasar (`GRANT USAGE ON SCHEMA public TO anon, authenticated; GRANT SELECT ON TABLE public.portfolios TO anon, authenticated; GRANT INSERT, UPDATE, DELETE ON TABLE public.portfolios TO authenticated;`) serta pengaturan *Row Level Security (RLS)*: aktifkan RLS pada tabel `portfolios`, buat policy agar publik (`anon`) dan user login (`authenticated`) bisa membaca data (`SELECT`), sedangkan hanya user yang terautentikasi (`authenticated`) yang dapat menambah (`INSERT`) dan menghapus (`DELETE`) data.
   - 
