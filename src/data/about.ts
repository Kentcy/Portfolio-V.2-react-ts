import { publicAssetUrl } from '../utils/publicAssetUrl'

export interface SkillCategory {
  id: 'web' | 'uiux' | 'backend' | 'tools'
  title: string
  description: string
  skills: string[]
  tools: string[]
}

export interface CertificateDocument {
  label: string
  file: string
}

export interface Certificate {
  title: string
  issuer: string
  date: string
  description: string
  details: string
  documents: CertificateDocument[]
  verificationUrl?: string
}

export interface Experience {
  period: string
  title: string
  organization: string
  summary: string
  details: string
  image?: string
}

export interface Achievement {
  year: string
  title: string
  context: string
  href: string
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'web',
    title: 'Web Development',
    description: 'Membangun antarmuka web modern dan responsif',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Materialize CSS', 'Responsive Design', 'GitHub Pages'],
    tools: ['VS Code', 'Node.js / npm', 'Git', 'GitHub', 'Live Server', 'Chrome DevTools'],
  },
  {
    id: 'uiux',
    title: 'UI/UX Design',
    description: 'Merancang wireframe, mockup, dan alur pengguna',
    skills: ['Figma', 'Wireframing', 'Prototyping', 'UI/UX Design', 'User Flow', 'Mockup Design'],
    tools: ['Figma', 'Canva', 'Design System'],
  },
  {
    id: 'backend',
    title: 'Backend & Data',
    description: 'Mengembangkan fondasi back-end dan pengolahan data',
    skills: ['Python', 'Django', 'Machine Learning (Dasar)', 'Data Preprocessing', 'Decision Support System (SPK)'],
    tools: ['PowerShell', 'Git', 'GitHub', 'Microsoft Excel'],
  },
  {
    id: 'tools',
    title: 'Tools & Productivity',
    description: 'Workflow pengembangan, version control, dan dokumentasi',
    skills: ['Git & GitHub', 'VS Code', 'Figma', 'PowerShell', 'Microsoft Word', 'Microsoft Excel', 'Microsoft PowerPoint'],
    tools: ['Canva', 'GitHub Pages', 'Pull Request Workflow'],
  },
]

export const certificates: Certificate[] = [
  {
    title: 'Belajar Membuat Front-End Web untuk Pemula',
    issuer: 'Dicoding Indonesia',
    date: '09 Februari 2025 (Berlaku s.d. Feb 2028)',
    description: 'Membangun aplikasi front-end web interaktif dengan manipulasi DOM, event, dan Web Storage (45 jam).',
    details: 'Menguasai Browser Object Model (BOM), Document Object Model (DOM), interaktivitas berbasis Event, dan penyimpanan data menggunakan Web Storage serta lulus submission proyek akhir.',
    documents: [{ label: 'Sertifikat PDF', file: publicAssetUrl('assets/sertif_keahlian/frontend.pdf') }],
    verificationUrl: 'https://www.dicoding.com/certificates/98XWEG83LXM3',
  },
  {
    title: 'Belajar Dasar Pemrograman JavaScript',
    issuer: 'Dicoding Indonesia',
    date: '13 Januari 2025 (Berlaku s.d. Jan 2028)',
    description: 'Menguasai fondasi JavaScript untuk pengembangan aplikasi web dan Node.js (46 jam).',
    details: 'Mempelajari sintaksis dasar, struktur data, function, OOP, Functional Programming, asynchronous process (Promise & async-await), modularisasi ES Module, hingga code quality.',
    documents: [{ label: 'Sertifikat PDF', file: publicAssetUrl('assets/sertif_keahlian/sertifikat%20js.pdf') }],
    verificationUrl: 'https://www.dicoding.com/certificates/QLZ931QN7Z5D',
  },
  {
    title: 'Belajar Dasar Pemrograman Web',
    issuer: 'Dicoding Indonesia',
    date: '26 November 2024 (Berlaku s.d. Nov 2027)',
    description: 'Fondasi pembuatan website modern menggunakan HTML semantik, CSS, dan Flexbox responsif (41 jam).',
    details: 'Mendalami struktur dokumen HTML semantik, styling CSS, box model, positioning, media query, serta layout responsif menggunakan Flexbox.',
    documents: [{ label: 'Sertifikat PDF', file: publicAssetUrl('assets/sertif_keahlian/dasar_pemogramanweb.pdf') }],
    verificationUrl: 'https://www.dicoding.com/certificates/N9ZOYJJO8PG5',
  },
  {
    title: 'Belajar Dasar AI',
    issuer: 'Dicoding Indonesia',
    date: '12 Februari 2025 (Berlaku s.d. Feb 2028)',
    description: 'Memahami konsep dasar Artificial Intelligence, data untuk AI, Machine Learning, dan Deep Learning (10 jam).',
    details: 'Mengidentifikasi konsep penting dalam kecerdasan buatan (AI), pemanfaatan data, pengantar Machine Learning, hingga penerapan dasar Deep Learning.',
    documents: [{ label: 'Sertifikat PDF', file: publicAssetUrl('assets/sertif_keahlian/basic_ai.pdf') }],
    verificationUrl: 'https://www.dicoding.com/certificates/2VX3K610VXYQ',
  },
  {
    title: 'Belajar Dasar Visualisasi Data',
    issuer: 'Dicoding Indonesia',
    date: '03 Juni 2025 (Berlaku s.d. Jun 2028)',
    description: 'Membuat visualisasi data efektif menggunakan Google Sheets sesuai praktik terbaik industri (16 jam).',
    details: 'Mengolah data dengan Google Sheets, memilih visual yang tepat, menerapkan prinsip Gestalt dan Preattentive Attributes, serta menyusun cerita dan visualisasi data yang efektif.',
    documents: [{ label: 'Sertifikat PDF', file: publicAssetUrl('assets/sertif_keahlian/visual_data.pdf') }],
    verificationUrl: 'https://www.dicoding.com/certificates/1RXYE5O8QZVM',
  },
  {
    title: 'UI/UX Design Competition UINIC 8.0',
    issuer: 'HMPS Informatika UIN Sunan Kalijaga',
    date: 'November 2026 · No. 736.470/B-1/UINIC/HMPS-IT/UIN-SK/XI/2026',
    description: "Peserta cabang lomba UI/UX Design Competition UINIC 8.0 bertema 'Designing Human-Centered Digital Experiences for a Sustainable Future'.",
    details: "Berpartisipasi sebagai peserta dalam cabang lomba UI/UX Design Competition UINIC 8.0 bersama tim dengan tema 'Designing Human-Centered Digital Experiences for a Sustainable Future', diselenggarakan oleh HMPS Informatika UIN Sunan Kalijaga.",
    documents: [{ label: 'Lihat sertifikat', file: publicAssetUrl('assets/sertif_keahlian/lombaui.jpg') }],
  },
  {
    title: 'Pekan Olahraga Binaniaga & Diesnatalis UNBIN',
    issuer: 'Universitas Binaniaga Indonesia',
    date: '26 April 2026',
    description: 'Penghargaan atas partisipasi dalam kegiatan Pekan Olahraga Binaniaga & Diesnatalis Universitas Binaniaga Indonesia.',
    details: 'Berpartisipasi dalam kegiatan Pekan Olahraga Binaniaga & Diesnatalis Universitas Binaniaga Indonesia yang diselenggarakan pada 26 April 2026.',
    documents: [{ label: 'Sertifikat PDF', file: publicAssetUrl('assets/sertif_volunteer&organisasi/e-sertifikat%20pob%202025-44.pdf') }],
  },
  {
    title: 'Peserta Gathering Nasional TurunTangan 2025',
    issuer: 'Gerakan TurunTangan',
    date: '13 Februari 2026',
    description: 'Apresiasi atas partisipasi dan kontribusi aktif dalam Gathering Nasional TurunTangan 2025.',
    details: 'Mengikuti Gathering Nasional TurunTangan 2025 dan berkontribusi aktif dalam forum nasional. Sertifikat apresiasi diterbitkan di Jakarta pada 13 Februari 2026.',
    documents: [{ label: 'Sertifikat PDF', file: publicAssetUrl('assets/sertif_volunteer&organisasi/gatnas_sertif.pdf') }],
  },
  {
    title: 'Green Generation Indonesia Forum & Beraksi',
    issuer: 'Green Generation Indonesia',
    date: '27 Desember 2025 dan 1 Januari 2026',
    description: 'Partisipasi dalam International Green Forum dan Green Generation Beraksi 2026.',
    details: 'Mengikuti International Green Forum, webinar internasional Green Generation Indonesia pada 27 Desember 2025, serta Green Generation Beraksi 2026 pada 1 Januari 2026.',
    documents: [
      { label: 'Sertifikat International Green Forum', file: publicAssetUrl('assets/sertif_volunteer&organisasi/Jawa%20Barat_Muhammad%20Farhan.pdf') },
      { label: 'Sertifikat Green Generation Beraksi', file: publicAssetUrl('assets/sertif_volunteer&organisasi/Tebet%20Ecopark,%20Jakarta%20Selatan_M.Farhan.pdf') },
    ],
  },
  {
    title: 'Workshop Junk Journal TurunTangan Jakarta',
    issuer: 'Gerakan TurunTangan Jakarta',
    date: '14 Desember 2025',
    description: 'Peserta Workshop Junk Journal TurunTangan Jakarta.',
    details: 'Berpartisipasi dalam Workshop Junk Journal TurunTangan Jakarta pada 14 Desember 2025.',
    documents: [{ label: 'Lihat sertifikat', file: publicAssetUrl('assets/sertif_volunteer&organisasi/junkjournal_ttj.png') }],
  },
  {
    title: 'Pengabdian Masyarakat & BEM Mengajar',
    issuer: 'BEM UBSI Bogor',
    date: '2026',
    description: 'Peserta kegiatan bertema Pemuda Bergerak, Desa Terdampak.',
    details: 'Mengikuti kegiatan Pengabdian Masyarakat & BEM Mengajar yang diselenggarakan oleh BEM UBSI Bogor dengan tema “Pemuda Bergerak, Desa Terdampak” pada tahun 2026.',
    documents: [{ label: 'Sertifikat PDF', file: publicAssetUrl('assets/sertif_volunteer&organisasi/pkmubsi.pdf') }],
  },
]

export const experiences: Experience[] = [
  {
    period: '2026 – 2027',
    title: 'Menteri Luar Negeri',
    organization: 'BEM KM UNBIN',
    summary: 'Memimpin program kementerian dan kegiatan kolaborasi mahasiswa di tingkat kampus.',
    details: 'Memimpin Kementerian Luar Kampus dengan empat program utama: seminar literasi digital dan keamanan siber, lapak baca rutin, PKM selama enam hari, serta kajian advokasi ke Pemda. Juga menjadi Ketua Pelaksana Makrab dan Campus Meet Up.',
    image: publicAssetUrl('assets/img/Organisasi1.jpg'),
  },
  {
    period: '2026',
    title: 'Koordinator Isu Ekonomi',
    organization: 'BEM se-Bogor',
    summary: 'Berkolaborasi dengan jejaring mahasiswa untuk kajian strategis dan advokasi kebijakan.',
    details: 'Berkolaborasi dalam forum aliansi BEM se-Bogor (BSB), termasuk penyusunan dokumen kajian strategis isu pendidikan dan advokasi kebijakan daerah.',
    image: publicAssetUrl('assets/img/Organisasi2.jpg'),
  },
  {
    period: '6 Bulan',
    title: 'Pengurus Divisi HRVA',
    organization: 'TurunTangan Kota Bogor (Batch 2)',
    summary: 'Mengelola sumber daya manusia internal dan relawan serta terlibat dalam tim kegiatan.',
    details: 'Mengelola sumber daya manusia internal dan relawan (Human Resource and Volunteer), menjadi tim logistik, serta membawakan orasi tim di sesi utama TurunTangan Festival.',
    image: publicAssetUrl('assets/img/volunteer1.jpg'),
  },
  {
    period: '2025',
    title: 'Peserta Gathering Nasional (Gatnas)',
    organization: 'TurunTangan',
    summary: 'Mengikuti program nasional untuk memperkuat jejaring relawan dan kolaborasi sosial.',
    details: 'Mengikuti program Gathering Nasional selama satu bulan penuh untuk memperkuat jejaring kerelawanan dan kolaborasi sosial lintas daerah.',
    image: publicAssetUrl('assets/img/volunteer2.jpg'),
  },
  {
    period: '2025',
    title: 'Master of Ceremonies (MC)',
    organization: 'Peringatan Hari Ibu',
    summary: 'Menjadi pembawa acara sukarela dalam kegiatan peringatan Hari Ibu.',
    details: 'Dipercaya menjadi pembawa acara (MC) sukarela pada kegiatan peringatan Hari Ibu, menjaga alur acara tetap kondusif, hangat, dan interaktif.',
    image: publicAssetUrl('assets/img/volunteer3.jpg'),
  },
]

const linkedinExperience = 'https://www.linkedin.com/in/muhamad-farhan-kentcy/details/experience/'

export const achievements: Achievement[] = [
  { year: '2026', title: 'Menteri Luar Negeri BEM KM Universitas Binaniaga Indonesia', context: 'Kabinet 2026/2027 • Dilantik Des 2026', href: linkedinExperience },
  { year: '2026', title: 'Koordinator Isu Ekonomi BEM se-Bogor', context: 'Jaringan BEM Regional • 2026', href: linkedinExperience },
  { year: '2026', title: 'Volunteer Assistant — Gerakan TurunTangan', context: 'Jakarta Raya • Des 2026 – Saat ini', href: linkedinExperience },
  { year: '2026', title: 'Peserta UI/UX Design Competition UINIC 8.0', context: 'HMPS Informatika UIN Sunan Kalijaga • Nov 2026', href: linkedinExperience },
  { year: '2026', title: 'Pengabdian Masyarakat & BEM Mengajar 2026', context: 'BEM UBSI Bogor • 2026', href: linkedinExperience },
  { year: '2026', title: 'Pekan Olahraga Binaniaga & Diesnatalis 2026', context: 'Universitas Binaniaga Indonesia • Apr 2026', href: linkedinExperience },
  { year: '2026', title: 'Green Generation Beraksi & International Green Forum', context: 'Green Generation Indonesia • Des 2025 – Jan 2026', href: linkedinExperience },
  { year: '2025', title: 'Pengurus Divisi HRVA TurunTangan Kota Bogor', context: 'Batch 2 • Masa Bakti 6 Bulan', href: linkedinExperience },
  { year: '2025', title: 'Tim Logistik & Orasi Sesi Utama', context: 'TurunTangan Festival • 2025', href: linkedinExperience },
  { year: '2025', title: 'Peserta Gathering Nasional (Gathnas IX) TurunTangan', context: 'Akademi Relawan • Predikat Baik', href: linkedinExperience },
  { year: '2025', title: 'Workshop Junk Journal TurunTangan Jakarta', context: 'Relawan & Kreativitas • Des 2025', href: linkedinExperience },
  { year: '2025', title: 'Master of Ceremonies (MC) Peringatan Hari Ibu', context: 'Volunteer & Event • 2025', href: linkedinExperience },
  { year: '2025', title: 'Belajar Dasar Visualisasi Data', context: 'Dicoding Indonesia • Jun 2025', href: linkedinExperience },
  { year: '2025', title: 'Belajar Dasar AI', context: 'Dicoding Indonesia • Feb 2025', href: linkedinExperience },
  { year: '2025', title: 'Belajar Membuat Front-End Web untuk Pemula', context: 'Dicoding Indonesia • Feb 2025', href: linkedinExperience },
  { year: '2025', title: 'Belajar Dasar Pemrograman JavaScript', context: 'Dicoding Indonesia • Jan 2025', href: linkedinExperience },
  { year: '2024', title: 'Belajar Dasar Pemrograman Web', context: 'Dicoding Indonesia • Nov 2024', href: linkedinExperience },
]

export const aboutProfile = {
  birth: 'Lahir di Kabupaten Bogor pada 9 Maret 2006, tumbuh dari keluarga sederhana, dan belajar pelan-pelan bahwa mimpi besar sering kali dimulai dari langkah yang seadanya.',
  journey: 'Saya Muhamad Farhan. Buat saya, layar kode dan kanvas desain adalah tempat mengubah rasa penasaran jadi sesuatu yang benar-benar bisa dipakai orang. Awalnya cuma iseng merapikan tampilan di Figma, mainan HTML, CSS, JavaScript, Materialize CSS, sampai coba-coba PHP dan Laravel. Sekarang lagi fokus ngulik Python dan Django pelan tapi pasti menuju Full-Stack Developer.',
  purpose: 'Tidak muluk-muluk, saya cuma ingin terus bikin karya yang berguna, tumbuh lebih jauh dari kemarin, dan membuktikan kalau dari mana pun kita berangkat, proses selalu punya cara untuk membawa kita sampai.',
  education: 'Saat ini saya kuliah di Sistem Informasi, Universitas Binaniaga Indonesia (UNBIN), Kota Bogor, dengan IPK kumulatif 3.58 / 4.00 sampai semester 5. Di kampus, saya coba bagi waktu seadil mungkin antara kuliah, ngoding, organisasi, dan kegiatan sosial.',
  technical: 'Dari sisi teknis, saya sudah menyelesaikan kelas Front-End Web Development dan Machine Learning di Dicoding, pernah ikut ajang kompetisi UI/UX Design, dan bikin beberapa proyek seperti company-profile dan kalkulator_javascript di GitHub. Di luar kelas, saya dipercaya jadi Menteri Luar Negeri BEM KM UNBIN (2026/2027) dan Koordinator Isu Ekonomi BEM se-Bogor, serta pernah aktif enam bulan sebagai pengurus Divisi HRVA TurunTangan Kota Bogor (Batch 2) dan beberapa kegiatan volunteer lainnya.',
  growth: 'Semua itu cukup jadi pengingat kalau saya bisa kalau mau usaha. Tapi jujur, masih banyak yang belum saya tahu dan belum saya capai jadi fokus saya sekarang ya terus belajar, ambil tantangan baru, dan bikin progres yang lebih nyata lagi ke depannya.',
  quote: '“Yakinkan dengan iman, usahakan dengan ilmu, sampaikan dengan amal maka yakin usaha akan sampai.”',
}
