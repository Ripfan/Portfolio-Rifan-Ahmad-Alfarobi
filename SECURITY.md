# Tinjauan keamanan portofolio

## Ruang lingkup dan kesimpulan

Tinjauan defensif atas kode, konfigurasi, SQL, dan alur aplikasi lokal. Pengujian produksi terbatas pada pembacaan konten publik oleh beranda. Tidak ada perubahan data, pengujian kredensial, pengiriman email, atau pengujian hak tulis pada layanan produksi. Hasil ini tidak membuktikan situs bebas risiko maupun bahwa pernah terjadi kebocoran.

Tangkapan layar memperlihatkan daftar direktori di server lokal 127.0.0.1. Daftar itu mengungkap nama file yang tersedia bagi browser. Gambar tersebut sendiri tidak menunjukkan bahwa orang lain memperoleh akses ke database atau sesi admin. Pengaturan hosting menentukan file yang disajikan. Pengaturan Supabase menentukan siapa yang boleh membaca dan mengubah data.

## Prioritas sebelum menerbitkan

| Prioritas | Temuan dan dampak | Perubahan dan status |
| --- | --- | --- |
| Tinggi | SQL lama mengandalkan alamat email pada token. Hak admin dapat mengikuti perubahan kepemilikan alamat. Kebijakan aktif di produksi belum diketahui. | Frontend memakai RPC yang sama dengan RLS. Skrip baru mengikat izin ke UID tetap. Perlu diterapkan dan ditinjau di Supabase. |
| Tinggi | Folder gambar, CV, kontak, isi tabel serta objek di bucket publik dapat dilihat siapa pun yang memiliki alamatnya. | Daftar objek dibatasi untuk admin di SQL baru. File di bucket publik tetap bisa diakses. Tinjau isi CV, sertifikat dan foto sebelum unggah. |
| Tinggi | Atribut event lama menggabungkan nilai dinamis dengan kode JavaScript. Jika data yang tidak tepercaya sampai ke tampilan, ada risiko skrip berjalan dalam konteks sesi. | Nilai dinamis diperlakukan sebagai teks atau data, nama aksi dibatasi dan CSP memblokir skrip inline. Uji lokal lulus. |
| Sedang | Root server lokal menyajikan folder kode, berkas pengembangan dan metadata. | Hanya sajikan `docs/`. Direktori aset memiliki halaman pengganti dan `/Source/` sudah dihapus. Pengaturan hosting aktual perlu disesuaikan. |
| Sedang | Email admin dahulu disalin ke frontend. Penanda sesi browser dan enkripsi buatan aplikasi menambah kompleksitas. | Email admin dan mekanisme tersebut dihapus. Login memakai Supabase Auth, pemeriksaan pengguna dan RPC. Alamat kontak publik yang dipilih pemilik tetap ada. |
| Sedang | Ketergantungan skrip CDN sebelumnya mengikuti versi mayor yang bisa berubah. | Versi SDK dikunci, integritas SDK dan CSS ikon diverifikasi dengan SRI. Perbarui versi, hash dan CSP bersamaan ketika memperbarui SDK. |
| Sedang | Batas unggahan hanya di browser tidak menjamin aturan berlaku di layanan. | Validasi JPEG, PNG, WebP dan 10 MiB di aplikasi. Terapkan batas bucket yang sama melalui SQL. Nama file baru menggunakan UUID. |
| Rendah | Pengalihan dari dashboard membocorkan rute login kepada pengunjung biasa. | Pengguna yang ditolak kembali ke beranda. Tidak ada referensi rute login di dashboard atau robots.txt. File situs statis tetap dapat ditemukan. |

## Otorisasi database dan Storage

Semua baris pada empat tabel dianggap konten terbit. Kolom yang diminta frontend dibatasi tetapi kebijakan baca masih meliputi semua kolom tabel. Pisahkan data privat dan draf sebelum menambahkannya. Jangan gunakan tabel publik untuk nomor identitas, data akun atau dokumen pribadi.

[Dokumentasi kunci API Supabase](https://supabase.com/docs/guides/getting-started/api-keys) menjelaskan fungsi kunci publik. Kunci di browser memang dapat dibaca. Jangan memasukkan kunci rahasia atau service role ke frontend, commit, atau log. Jika pernah terpublikasi, cabut dan ganti kunci rahasia terkait serta periksa log. Menghapus file dari versi baru tidak menghapus riwayat Git atau salinan lama.

Skrip [database/setup.sql](database/setup.sql) menjalankan perubahan dalam satu transaksi. Skrip membatasi grant tabel, mengaktifkan [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security), memeriksa UID dengan `auth.uid()`, dan membatasi operasi Storage. Izin peran authenticated tetap diperiksa untuk setiap operasi. Halaman dashboard tersembunyi selama verifikasi. Jika fungsi tidak tersedia, akses dashboard ditolak.

### Penerapan oleh pemilik Supabase

1. Simpan cadangan konfigurasi dan kebijakan yang aktif. Periksa semua policy tambahan pada empat tabel dan `storage.objects`. Skrip hanya mengganti policy dengan nama yang dikenal. Policy permisif lain bisa tetap memberikan izin lebih luas.
2. Pastikan bucket `portfolio-images` memang berisi **hanya materi publik**. Skrip menetapkan bucket tersebut publik. Pindahkan materi privat ke bucket terpisah dengan aturan akses yang sesuai sebelum menjalankan skrip. [Dokumentasi Storage](https://supabase.com/docs/guides/storage/buckets/fundamentals) menjelaskan akses URL publik.
3. Salin SQL ke editor Supabase. Ganti `GANTI_UUID_ADMIN` di salinan editor dengan **User UID** akun pemilik dari Authentication → Users. Periksa kembali akun dan uji di staging. Jangan gunakan email atau kunci API sebagai pengganti. Jika akun dibuat ulang, UID harus diperbarui.
4. Tinjau grant tambahan yang diperlukan integrasi lain. Skrip mengatur ulang hak peran publik, anon dan authenticated pada empat tabel proyek. Setelah diterapkan, verifikasi matriks akses di staging sebelum mengandalkan hasilnya di produksi.

| Peran | Baca konten publik | Simpan atau hapus konten | Buka URL gambar publik | Daftar objek dan kelola bucket portofolio melalui aplikasi |
| --- | --- | --- | --- | --- |
| Tanpa sesi | Ya | Tidak | Ya | Tidak |
| Akun lain | Ya | Tidak | Ya | Tidak |
| Admin sesuai UID | Ya | Ya | Ya | Ya untuk objek |

## Sesi, pemulihan akun dan browser

- Sesi default memakai sessionStorage. Remember me memakai localStorage. Keduanya dapat diakses skrip pada origin yang sama. Hindari perangkat bersama dan pertimbangkan domain khusus jika ada aplikasi lain di origin GitHub Pages yang sama. Versi baru memakai nama penyimpanan sesi baru. Perubahan ini tidak mencabut sesi yang pernah dibuat sebelumnya.
- Alur pemulihan memakai [PKCE](https://supabase.com/docs/guides/auth/sessions/pkce-flow) dan memerlukan browser yang sama. Pastikan URL pemulihan lengkap diizinkan oleh Supabase. Pesan login dan pemulihan dibuat umum. Batasi pendaftaran jika situs hanya untuk satu akun, periksa [batas permintaan autentikasi](https://supabase.com/docs/guides/auth/rate-limits) serta log, dan lindungi email dan akun pengelola dengan MFA. Aplikasi ini belum menerapkan tantangan MFA sendiri.
- [Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP) membatasi JavaScript, CSS, formulir dan koneksi. Gambar HTTPS eksternal masih didukung. Host gambar dapat mengetahui IP pengunjung. Kebijakan no-referrer mengurangi pengiriman alamat halaman. Utamakan aset lokal atau Storage milik sendiri.
- Perlindungan framing dengan [frame-ancestors](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors) memerlukan header respons HTTP. Tag meta saja tidak cukup. Jika membutuhkan kontrol ini, gunakan lapisan hosting yang bisa mengirim header tersebut dan verifikasi respons aktual.
- Menghapus entri database tidak otomatis menghapus file di Storage. Tinjau objek yang tidak terpakai dan salinan cache saat menarik materi sensitif. Pemeriksaan MIME bukan pemeriksaan menyeluruh isi file.

## Bukti dan batas verifikasi

Sembilan tes otomatis dapat diulang dengan perintah pada README. Pengujian Chrome lokal menggunakan SDK asli dan respons Supabase simulasi untuk login, penolakan akses, navigasi, edit, logout dan pemulihan. Lima tab diperiksa pada lebar 320, 390, 768, 769, 960, 961, 1024, 1251, 1440 dan 1877 piksel. Pengujian PostgreSQL lokal menggunakan PGlite dengan skema Auth dan Storage simulasi. Skrip dijalankan dua kali, lalu diuji pembacaan publik, penulisan admin, pembatasan penghapusan oleh akun lain serta pembatasan daftar objek. Pengujian ini tidak mencakup pengiriman email nyata, validasi berkas oleh layanan Storage, konfigurasi HTTPS produksi atau kebijakan aktif akun Supabase.

## Penanganan kata sandi

Aplikasi mengirim nilai kata sandi dari formulir melalui SDK ke endpoint HTTPS Supabase Auth. TLS memberikan enkripsi selama perjalanan. Nilai tetap tersedia sementara bagi browser dan layanan Auth yang memprosesnya. Masking kolom password hanya menyamarkan tampilan. Kode proyek tidak menyimpan kata sandi di tabel konten, Web Storage, log atau URL. Token sesi dalam Web Storage tetap sensitif.

Menurut [dokumentasi keamanan kata sandi Supabase](https://supabase.com/docs/guides/auth/password-security), Supabase Auth menyimpan hash bcrypt dengan salt acak pada kolom bernama `encrypted_password`. Hash bersifat satu arah. Pemulihan menetapkan kata sandi baru. Audit ini tidak membaca tabel internal akun produksi.

- Saat admin mengganti kata sandi, aplikasi memeriksa izin, meminta autentikasi ulang dengan kata sandi sekarang, memeriksa UID dan mengirim `current_password` bersama kata sandi baru ke [API Supabase Auth](https://supabase.com/docs/guides/auth/passwords). Konfigurasikan kebijakan keamanan perubahan password di sisi Auth untuk melindungi permintaan langsung ke API. Uji pula alur pemulihan setelah perubahan kebijakan.
- Pemulihan memakai PKCE, pemeriksaan jenis alur dan izin admin. Sesi pemulihan memakai klien terpisah dengan token di memori. Verifier sementara disimpan di browser agar tautan dapat dibuka pada tab lain di origin yang sama. Jika halaman formulir dimuat ulang, minta tautan baru.
- Minimal 12 karakter diterapkan di UI. Selaraskan batas pada Supabase Auth agar kebijakan berlaku untuk semua klien. Pengiriman email asli, pengaturan SMTP, URL yang diizinkan dan konfigurasi Auth produksi belum diuji.
