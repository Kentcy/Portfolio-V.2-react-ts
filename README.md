# Portfolio Website v2 — Muhamad Farhan

Portofolio pribadi yang dibangun ulang dari HTML, CSS, dan JavaScript vanilla menjadi aplikasi React dengan Vite dan TypeScript. Versi ini berfokus pada desain modern dan responsif, interaksi yang nyaman, serta animasi dan transisi yang halus.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-15-EF008F?logo=framer&logoColor=white)](https://www.framer.com/motion/)

## Fitur Utama

- **Halaman dan navigasi:** routing multi-halaman dengan React Router pada `/`, `/about`, dan `/projects`.
- **Light Mode dan Dark Mode:** tema tersimpan di `localStorage`, dengan transisi warna yang halus.
- **Navigasi responsif:** Scroll Spy pada floating sidebar di desktop untuk landing page, serta floating bottom navbar untuk perangkat mobile.
- **Animasi interaktif:** scroll reveal, staggered list, hover dan tap, serta animasi masuk konten menggunakan Framer Motion.
- **Global Music Player:** pemutar musik berbasis elemen audio HTML5 dan React Context yang tetap berjalan saat berpindah halaman. Kontrol Play/Pause tersedia di sidebar, dengan seek bar di sidebar dan widget **Now Playing** pada halaman About.
- **Portofolio proyek:** halaman proyek dengan filter kategori, tombol menuju demo/repository/Figma, dan preview gambar lewat modal non-fullscreen. Thumbnail pada seluruh kartu proyek dapat dibuka.
- **Preview sertifikat:** detail sertifikat dapat dibuka dalam modal yang mendukung dokumen gambar maupun PDF.
- **Konten About:** informasi pendidikan, skills dan tools, pengalaman, organisasi, sertifikasi, serta pencapaian.
- **Kontak interaktif:** footer kontak ditampilkan di landing page, dilengkapi tombol salin email dengan feedback berhasil atau gagal dan tautan media sosial.
- **Aksesibilitas dasar:** navigasi menggunakan tautan dan tombol, label untuk kontrol interaktif, serta dukungan menutup modal dengan tombol Escape.

## Tech Stack

| Kategori | Teknologi |
| --- | --- |
| UI | React 19, React DOM 19 |
| Bahasa | TypeScript 7 |
| Build dan development server | Vite 8 |
| Styling | Tailwind CSS v4 melalui `@tailwindcss/vite` |
| Routing | React Router DOM 7 |
| Animasi | Framer Motion 15 |
| Ikon | Lucide React |
| Plugin Vite | `@vitejs/plugin-react` |
| Lint | Oxlint |
| Type definitions | `@types/react`, `@types/react-dom`, `@types/node` |

## Struktur Proyek

```text
.
├── public/
│   └── assets/
│       ├── audio/                       # Musik latar
│       ├── cv/                          # CV
│       ├── foto_projek/                 # Thumbnail proyek
│       ├── img/                         # Foto profil, pendidikan, dan dokumentasi
│       ├── sertif_keahlian/             # Sertifikat keahlian dan kompetisi
│       └── sertif_volunteer&organisasi/ # Sertifikat kegiatan dan organisasi
├── src/
│   ├── components/                      # Navbar, footer, kartu, modal, dan komponen UI
│   ├── context/                         # Music Provider dan React Context
│   ├── data/                            # Data proyek, profil, skills, dan pengalaman
│   ├── pages/                           # Home, About, dan Projects
│   ├── utils/                           # Utilitas pemutar musik
│   ├── App.tsx                          # Routing dan layout aplikasi
│   ├── index.css                        # Tailwind CSS dan global styles
│   └── main.tsx                         # Entry point React
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```

## Setup dan Menjalankan Secara Lokal

### Prasyarat

- Node.js LTS yang kompatibel dengan Vite 8.
- npm, yang disertakan bersama Node.js. Jika mengelola versi Node.js dengan **fnm**, aktifkan versi Node.js sebelum menjalankan perintah npm.
- Git.

### Clone dan instal dependensi

```bash
git clone https://github.com/Kentcy/portfolio-react-ts.git
cd portfolio-react-ts
npm install
```

### Mode development

```bash
npm run dev
```

Buka alamat yang ditampilkan Vite, biasanya [http://localhost:5173](http://localhost:5173).

### Build dan preview produksi

```bash
npm run build
npm run preview
```

Perintah `build` menjalankan pemeriksaan TypeScript sebelum membuat hasil build produksi. `preview` menyajikan hasil build tersebut secara lokal.

### Lint

```bash
npm run lint
```

## Deployment ke GitHub Pages

Workflow [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) akan membangun dan menerbitkan folder `dist` secara otomatis setiap kali ada push ke branch `main`. Untuk deployment pertama, pastikan pengaturan repository **Settings → Pages → Build and deployment → Source** menggunakan **GitHub Actions**.

Website diterbitkan di [https://kentcy.github.io/Portfolio-V.2-react-ts/](https://kentcy.github.io/Portfolio-V.2-react-ts/).

## Kredit & Kontak

- **Nama:** Muhamad Farhan
- **Email:** [farhangentong6@gmail.com](mailto:farhangentong6@gmail.com)
- **GitHub:** [github.com/Kentcy](https://github.com/Kentcy)
- **Lokasi:** Kabupaten Bogor, Indonesia

© 2026 Muhamad Farhan. All rights reserved.