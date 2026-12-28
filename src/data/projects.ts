import { publicAssetUrl } from '../utils/publicAssetUrl'

export interface Project {
  id: string
  title: string
  category: 'Front-End Project' | 'UI/UX Design' | 'Python / BI & ML' | 'Python / Backend RBAC'
  featured?: boolean
  image: string
  description: string
  repoUrl?: string
  demoUrl?: string
  figmaUrl?: string
}

export const projects: Project[] = [
  {
    id: 'wedding-invitation',
    title: 'Wedding Invitation Website',
    category: 'Front-End Project',
    featured: true,
    image: publicAssetUrl('assets/foto_projek/projectwedding.jpg'),
    demoUrl: 'https://kentcy.github.io/weddingpage/',
    repoUrl: 'https://github.com/Kentcy/weddingpage',
    description: 'Website undangan pernikahan digital interaktif dengan countdown timer, musik latar, galeri foto responsif, dan animasi transisi yang halus.',
  },
  {
    id: 'company-profile',
    title: 'Company Profile Website',
    category: 'Front-End Project',
    featured: true,
    image: publicAssetUrl('assets/foto_projek/project-company-profile.jpg'),
    demoUrl: 'https://kentcy.github.io/company_profile-front-end/',
    repoUrl: 'https://github.com/Kentcy/company_profile-front-end',
    description: 'Website profil perusahaan responsif dengan navigasi rapi, section layanan, galeri, serta formulir kontak interaktif.',
  },
  {
    id: 'personal-finance-dashboard',
    title: 'Personal Finance Dashboard',
    category: 'UI/UX Design',
    featured: true,
    image: publicAssetUrl('assets/foto_projek/financeprojek.jpg'),
    figmaUrl: 'https://www.figma.com/design/qZSJxoLo8ndfpdloSINwwV/Personal-Finance-Dashboard--UX-Wireframe---UI-Design?node-id=49-598&t=FPLE0aU1kRbZFKJh-1',
    description: 'Perancangan wireframe UX dan antarmuka UI dashboard keuangan pribadi (FinanceFlow) untuk pencatatan pemasukan, pengeluaran, dan target tabungan.',
  },
  {
    id: 'predictive-bi-churn',
    title: 'Predictive BI Churn System',
    category: 'Python / BI & ML',
    image: publicAssetUrl('assets/foto_projek/predictive-bi-churn-system.jpg'),
    demoUrl: 'https://predictive-bi-churn-system-q8k8x3qz3dwserkx835hyj.streamlit.app/',
    repoUrl: 'https://github.com/Kentcy/predictive-bi-churn-system',
    description: 'Sistem Business Intelligence prediktif untuk menganalisis dan memprediksi risiko churn nasabah bank menggunakan database SQLite, model Machine Learning, dan dashboard interaktif Streamlit.',
  },
  {
    id: 'rbac-sales-intelligence',
    title: 'RBAC Sales Intelligence App',
    category: 'Python / Backend RBAC',
    image: publicAssetUrl('assets/foto_projek/rbac-sales-intelligence-app.jpg'),
    demoUrl: 'https://rbac-sales-intelligence-app-gus3v6hab6qejfar78poup.streamlit.app/',
    repoUrl: 'https://github.com/Kentcy/rbac-sales-intelligence-app',
    description: 'Aplikasi dashboard analitik penjualan berbasis Streamlit dengan sistem autentikasi dan kontrol akses berbasis peran (Role-Based Access Control / RBAC) yang aman dan terstruktur.',
  },
  {
    id: 'ui-perpustakaan',
    title: 'UI Perpustakaan',
    category: 'UI/UX Design',
    image: publicAssetUrl('assets/foto_projek/perpusui.jpg'),
    figmaUrl: 'https://www.figma.com/design/y6lXtn4rbGVEkmMtETbEQw/ui-perpustakaan?node-id=0-1&t=zg2ebNZfhhEsFRKO-1',
    description: 'Desain antarmuka sistem perpustakaan digital yang bersih dan intuitif untuk memudahkan pencarian, peminjaman, dan pengelolaan buku.',
  },
  {
    id: 'ui-lomba',
    title: 'UI/UX Competition Design',
    category: 'UI/UX Design',
    image: publicAssetUrl('assets/foto_projek/uilomba.jpg'),
    figmaUrl: 'https://www.figma.com/design/S4e6FBQtQusZmThVbtLcRk/ui-lomba?node-id=0-1&t=39Xbr3ykfi6I4Pp9-1',
    description: 'Karya desain antarmuka dan pengalaman pengguna yang dirancang untuk ajang kompetisi UI/UX Design dengan pendekatan human-centered.',
  },
  {
    id: 'kalkulator-js',
    title: 'Kalkulator JavaScript',
    category: 'Front-End Project',
    image: publicAssetUrl('assets/foto_projek/project-kalkulator.jpg'),
    demoUrl: 'https://kentcy.github.io/kalkulator_javascript/',
    repoUrl: 'https://github.com/Kentcy/kalkulator_javascript',
    description: 'Aplikasi kalkulator web ringan dengan operasi aritmatika dasar, validasi input, dan tampilan antarmuka yang bersih.',
  },
]
