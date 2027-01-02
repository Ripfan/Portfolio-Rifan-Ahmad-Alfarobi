# Portofolio Rifan Ahmad Alfarobi

HTML, CSS dan modul JavaScript native. Supabase menyediakan Auth, PostgreSQL dan Storage. Pengembangan lokal tidak membutuhkan proses build.

## Menjalankan secara lokal

Dari direktori repositori, jalankan perintah berikut.

```powershell
python -m http.server 8080 --bind 127.0.0.1 --directory docs
```

Buka [portofolio lokal](http://127.0.0.1:8080/). Hentikan dengan Ctrl+C. Live Server di VS Code sudah diarahkan ke `/docs`. Restart Live Server setelah perubahan ini. Jika injeksi skrip pemuatan ulang otomatis diblokir oleh CSP, muat ulang secara manual. Hindari menyajikan seluruh repositori karena berisi file pengembangan dan metadata Git.

## Struktur

| Lokasi | Fungsi |
| --- | --- |
| `docs/index.html` | Beranda, profil, kontak dan tautan CV |
| `docs/admin/` dan `docs/login/` | Halaman dashboard dan autentikasi |
| `docs/app/models/` | Klien Supabase, otorisasi, data, CRUD dan unggahan |
| `docs/app/views/` | Komponen tampilan, pengamanan teks dan pengikatan aksi |
| `docs/app/controllers/` | Alur halaman, interaksi, formulir dan navigasi |
| `docs/assets/` | CSS, gambar dan CV publik |
| `database/setup.sql` | Skema dan kebijakan Supabase di luar folder web |
| `tests/` | Pengujian lokal tanpa login atau akses jaringan |

Pola MVC ringan. HTML menjadi kerangka halaman. Controller memanggil model dan mengatur tampilan. Sebagian markup dinamis khusus halaman masih berada dalam controller. Data lama dengan awalan `Source/poto/` dibaca sebagai `assets/images/` tanpa mengubah baris database. Tautan lama yang dibagikan langsung ke file di folder sebelumnya tidak dialihkan.

## Publikasi

1. Pastikan fungsi `public.is_portfolio_admin()` tersedia di Supabase dan dapat dipanggil peran `authenticated`. Fungsi pada SQL lama kompatibel dengan pemanggilan ini. Untuk penguatan berdasarkan UID, baca [audit keamanan](SECURITY.md) sebelum menerapkan skrip baru.
2. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) dapat menerbitkan branch **main** dari **/(root)** atau **/docs**. Dengan sumber root, Jekyll bawaan Pages memakai templat kecil di root untuk menghasilkan halaman dari HTML di `docs/`. File `_config.yml` mengecualikan SQL, tes dan dokumentasi. Jangan membuat `.nojekyll` di root. Jika memilih **/docs**, Pages langsung menyajikan situs statis tanpa templat penghubung.
3. Gunakan HTTPS. Pastikan Site URL dan daftar redirect Supabase memakai alamat final termasuk subdirektori nama repositori jika berlaku. Daftarkan alamat lengkap halaman login sebagai tujuan pemulihan. Hindari wildcard yang terlalu luas.
4. Buka alamat login yang sudah digunakan sebelumnya melalui bookmark. Setelah perubahan penyimpanan sesi, masuk kembali. Verifikasi baca data, tampilan mobile dan gambar. Lakukan uji perubahan dengan proyek Supabase pengujian terpisah.

Bila mengganti proyek Supabase, sesuaikan URL dan kunci publik di `docs/app/models/client.js` serta `connect-src` pada tiga HTML utama. Jangan menaruh secret atau service role key di direktori publik.

## Login dan pemulihan

Kedua pilihan sumber GitHub Pages menyajikan `docs/index.html` pada [URL beranda](https://ripfan.github.io/Portfolio-Rifan-Ahmad-Alfarobi/index.html). Edit konten langsung di `docs/`.

- **Ganti kata sandi** tersedia di sidebar admin, tepat di atas Logout. Masukkan kata sandi sekarang, kata sandi baru minimal 12 karakter dan konfirmasinya.
- **Lupa kata sandi?** tersedia di halaman login. Masukkan email admin dan gunakan tautan paling baru pada perangkat dan browser yang sama. Tab baru boleh digunakan. Setelah verifikasi, masukkan kata sandi baru dua kali dan masuk lagi.
- Di Supabase **Authentication → URL Configuration → Redirect URLs**, izinkan URL lengkap halaman login termasuk garis miring penutup. Untuk situs ini gabungkan `https://ripfan.github.io/Portfolio-Rifan-Ahmad-Alfarobi/` dengan jalur direktori login relatif terhadap `docs/`. Formulir menormalkan akhiran `index.html` menjadi `/`. Pengujian lokal perlu entri sendiri sesuai host dan port yang dipakai.
- Pastikan layanan email Supabase dapat mengirim ke alamat admin. Periksa [pengaturan SMTP](https://supabase.com/docs/guides/auth/auth-smtp) dan [daftar URL tujuan](https://supabase.com/docs/guides/auth/redirect-urls). Jangan menyimpan kredensial SMTP di frontend.

## Pengujian

Dengan Node.js 24, jalankan `node --test tests/site.test.mjs`. Node hanya digunakan untuk pengujian. Tes memeriksa struktur, referensi file, pembatasan skrip, akses admin simulasi, URL gambar, dan validasi unggahan.
