# Website SMK Negeri 2 Guguak (Prototipe)

**SMK Negeri 2 Kecamatan Guguak, Kabupaten Lima Puluh Kota, Sumatera Barat**

> Situs ini adalah **prototipe proyek tim**, belum menjadi situs resmi sekolah.

Tagline: **Unggul, Terampil & Berkarakter**
Judul utama beranda: *Membentuk Generasi Unggul di Era Digital & Bisnis Global*

Demo (GitHub Pages): https://revhandaniel6.github.io/smkn2guguak-web/

---

## Isi situs

**Beranda (`index.html`)**
- Intro animasi logo (otomatis hilang saat halaman selesai dimuat, maksimal 3 detik; dilewati jika perangkat memakai pengaturan "kurangi animasi")
- Hero dengan tombol Tanya Sekarang, Jelajahi Sekolah, dan Daftar PPDB 2026/2027
- Kartu akses cepat: PPDB, Program Keahlian, BKK, dan Lingkungan Sekolah
- Tentang Kami dengan Visi & Misi, profil pimpinan, dan statistik sekolah
- **6 Program Keahlian**, masing-masing dengan jendela detail jurusan:
  - PPLG (Pengembangan Perangkat Lunak & Gim)
  - TJKT (Teknik Jaringan Komputer & Telekomunikasi)
  - DKV (Desain Komunikasi Visual)
  - AKL (Akuntansi & Keuangan Lembaga)
  - MPLB (Manajemen Perkantoran & Layanan Bisnis)
  - KDS (Kecantikan dan Spa)
- Keunggulan sekolah, tur fasilitas (Lab PPLG, TJKT, KDS, DKV, MPLB, AKL), dan Prestasi
- Kalender agenda (agenda yang sudah lewat otomatis diredupkan) dan Portal BKK
- Formulir Konsultasi Pendaftaran. Situs ini statis dan tidak punya server, jadi isi formulir dibuka sebagai pesan WhatsApp.
- Jendela PPDB, Visi & Misi, dan Kebijakan Privasi

**Halaman Berita (`berita.html`)**: daftar berita dengan filter kategori dan kolom pencarian.

---

## Struktur berkas

```
smkn2guguak-web/
├── assets/
│   ├── logo.png
│   ├── gedung-smkn2guguak.jpg
│   ├── kepala-sekolah.jpg
│   ├── suasana-sekolah.jpg
│   ├── berita-terbaru.jpg
│   ├── berita-lks.jpg
│   ├── berita-pkl.webp
│   ├── lab-pplg.jpg
│   ├── lab-tkj.jpg
│   ├── lab-dkv.jpg
│   ├── lab-akl.jpg
│   ├── lab-mplb.jpg
│   └── lab-kecantikan.jpg
├── penghargaan-uks-wide.jpg   # foto berita UKS (dipakai di berita.html)
├── index.html                 # Beranda
├── berita.html                # Halaman berita
├── style.css                  # Gaya tambahan (di luar Tailwind)
├── app.js                     # Interaksi: intro, menu, modal, tur fasilitas, formulir
├── lenis.min.js               # Smooth scroll (lokal)
├── lucide.min.js              # Ikon (lokal)
└── README.md
```

Semua path ditulis **relatif** (misalnya `assets/logo.png`, tanpa `/` di depan), karena situs berjalan di subfolder `/smkn2guguak-web/`. Nama file di GitHub Pages peka huruf besar/kecil: `Logo.png` dan `logo.png` dianggap file yang berbeda.

---

## Menjalankan di komputer

1. Download atau clone repo ini.
2. Buka `index.html` di Chrome atau Edge. Bisa langsung dibuka dengan klik dua kali, atau lewat ekstensi *Live Server* di VS Code.

Butuh koneksi internet untuk Tailwind CSS (CDN) dan Google Fonts.

---

## Cara publish (GitHub Pages)

1. Buka repo di GitHub, lalu pilih **Add file → Upload files**.
2. Seret **file-filenya langsung** (`index.html`, `style.css`, `app.js`, dan seterusnya), **jangan file .zip**. Kalau perlu, extract zip dulu di komputer.
3. Klik **Commit changes** (di tampilan bahasa Indonesia: *Lakukan perubahan*).
4. Untuk publish pertama kali: buka **Settings → Pages**, pilih *Deploy from a branch*, branch `main`, folder `/ (root)`, lalu **Save**.
5. Tunggu 1–2 menit, lalu buka https://revhandaniel6.github.io/smkn2guguak-web/
6. Kalau tampilan masih versi lama, tekan **Ctrl + Shift + R**. Nomor versi di `style.css?v=..` dan `app.js?v=..` di `index.html` juga perlu dinaikkan setiap kali file itu diubah.

---

## Catatan data

Angka statistik, prestasi, akreditasi, dan nomor WhatsApp di situs ini masih perlu dikonfirmasi ke sekolah. Di kode, bagian tersebut ditandai komentar `<!-- VERIFIKASI ... -->`.
