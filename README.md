# Portfolio Website — Muhamad Farhan

Website portofolio pribadi untuk menampilkan profil, pengalaman organisasi dan volunteer, sertifikasi, serta proyek pengembangan web dan UI/UX.

- **Live Demo:** `https://kentcy.github.io/portofolio/`
- **Repository:** `https://github.com/Kentcy/portofolio`

## Deskripsi Aplikasi (Application Description)

Website ini terdiri dari tiga halaman utama:

- **Halaman utama (`index.html`)** menampilkan profil singkat dengan desain minimalis, navigasi responsif, dukungan dark mode, dan preview tiga proyek unggulan. Tautan **View All Projects** membuka daftar proyek lengkap.
- **Halaman profil (`about.html`)** berisi informasi akademik, keterampilan, pencapaian, serta pengalaman organisasi dan volunteer. Bagian tertentu menyediakan tombol **Lihat Selengkapnya** untuk menampilkan item tambahan. Halaman ini juga memiliki lebih dari 10 kartu sertifikasi dan kompetisi dengan modal/lightbox hybrid untuk melihat gambar maupun dokumen PDF.
- **Halaman proyek (`projects.html`)** menampilkan daftar proyek lengkap, termasuk *Wedding Invitation Website*, *Company Profile Website*, *Kalkulator JavaScript*, dan *UI/UX Case Study* yang berstatus *Coming Soon*.

Setiap halaman menyediakan area kontak dan footer, serta tombol **Back to Top**.

## Technology Stack

- **Markup & Structure:** HTML5
- **Styling:** Tailwind CSS melalui CDN dan Custom CSS (`css/custom.css`)
- **Interactivity:** Vanilla JavaScript (`js/main.js`)
- **Deployment / Hosting:** GitHub Pages

## Library & Tools yang Digunakan

- **Tailwind CSS Play CDN** untuk utility CSS dan konfigurasi tema.
- **Inter, system-ui, -apple-system, sans-serif** sebagai urutan font pada konfigurasi Tailwind. Tidak ada font CDN eksternal yang dimuat.
- **Browser Web APIs** seperti `localStorage`, `IntersectionObserver`, dan elemen audio untuk mendukung interaksi, tema, animasi saat scroll, dan pemutar musik.
- **Visual Studio Code** dan ekstensi **Live Server** dapat digunakan untuk pengembangan lokal.

Tidak ditemukan dependensi library JavaScript eksternal lain yang dimuat oleh halaman.

## Arsitektur dan Struktur File

```text
portofolio/
├── README.md
├── index.html
├── about.html
├── projects.html
├── googlecc6fd721d8f07d6b.html
├── css/
│   └── custom.css
├── js/
│   └── main.js
└── assets/
    ├── audio/
    │   ├── .gitkeep
    │   └── about-music.mp3
    ├── cv/
    │   └── CV_Muhamad_Farhan.pdf
    ├── img/
    │   ├── .gitkeep
    │   ├── cv/  (folder kosong)
    │   ├── about-preview.jpg
    │   ├── edu-1.jpg
    │   ├── edu-2.jpg
    │   ├── edu-3.jpg
    │   ├── Organisasi1.jpg
    │   ├── Organisasi2.jpg
    │   ├── profile.jpg
    │   ├── project-company-profile.jpg
    │   ├── project-kalkulator.jpg
    │   ├── projectwedding.jpg
    │   ├── volunteer1.jpg
    │   ├── volunteer2.jpg
    │   └── volunteer3.jpg
    ├── sertif_keahlian/
    │   ├── basic_ai.pdf
    │   ├── dasar_pemogramanweb.pdf
    │   ├── frontend.pdf
    │   ├── lombaui.jpg
    │   ├── sertifikat js.pdf
    │   └── visual_data.pdf
    └── sertif_volunteer&organisasi/
        ├── e-sertifikat pob 2025-44.pdf
        ├── gatnas_sertif.pdf
        ├── Jawa Barat_Muhammad Farhan.pdf
        ├── junkjournal_ttj.png
        ├── pkmubsi.pdf
        └── Tebet Ecopark, Jakarta Selatan_M.Farhan.pdf
```

- `index.html`, `about.html`, dan `projects.html` adalah halaman utama, profil, dan daftar proyek.
- `css/custom.css` berisi animasi serta gaya komponen khusus yang melengkapi Tailwind CSS.
- `js/main.js` mengatur interaksi bersama, termasuk dark mode, navigasi, toggle konten, lightbox sertifikat, galeri, dan pemutar musik.
- `assets/img/`, `assets/audio/`, dan `assets/cv/` menyimpan gambar, musik, serta berkas CV yang dipakai situs.
- `assets/sertif_keahlian/` dan `assets/sertif_volunteer&organisasi/` menyimpan gambar dan PDF sertifikat/kompetisi.
- `googlecc6fd721d8f07d6b.html` adalah berkas verifikasi Google Search Console.

## Cara Menjalankan di Lokal

1. Clone repository:

   ```bash
   git clone https://github.com/Kentcy/portofolio.git
   ```

2. Buka folder `portofolio` di Visual Studio Code.
3. Pasang ekstensi **Live Server** jika belum tersedia.
4. Klik kanan `index.html`, lalu pilih **Open with Live Server**.

Tailwind CSS dimuat melalui CDN, jadi koneksi internet diperlukan saat membuka situs.

## Catatan Deployment

Project dipublikasikan melalui GitHub Pages dari branch `main`; branch `backup` digunakan sebagai titik simpanan aman. GitHub Pages menyajikan situs statis dari root repository. Nama dan path file aset bersifat *case-sensitive*, sehingga kapitalisasi serta ejaan pada referensi aset harus sama persis dengan nama file.
