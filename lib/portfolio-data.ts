
// Edit file ini untuk menyesuaikan isi portfolio.

export const profile = {
  name: 'Gilang Setya Adji',
  role: 'Mahasiswa Teknik Informatika & Backend Developer',
  email: 'gilangajimagelang@gmail.com',
  github: 'https://github.com/gilangajimagelang-hash',
  linkedin: 'https://www.linkedin.com/in/your-username',
  location: 'Indonesia',
}

export const navItems = [
  { label: 'Beranda', href: '#home' },
  { label: 'Tentang Saya', href: '#about' },
  { label: 'Keahlian', href: '#skills' },
  { label: 'Proyek', href: '#projects' },
  { label: 'Pendidikan', href: '#experience' },
  { label: 'Kontak', href: '#contact' },
] as const

export type SkillIcon =
  | 'html'
  | 'css'
  | 'javascript'
  | 'react'
  | 'php'
  | 'node'
  | 'mysql'
  | 'postgresql'
  | 'supabase'
  | 'git'
  | 'github'
  | 'vscode'

export const skillGroups: {
  title: string
  description: string
  skills: { name: string; icon: SkillIcon }[]
}[] = [
  {
    title: 'Pengembangan Frontend',
    description: 'Membangun antarmuka website yang modern, responsif, dan interaktif.',
    skills: [
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'React', icon: 'react' },
    ],
  },
  {
    title: 'Pengembangan Backend',
    description: 'Mengembangkan logika server, alur aplikasi, dan sistem autentikasi.',
    skills: [
      { name: 'PHP', icon: 'php' },
      { name: 'Node.js', icon: 'node' },
    ],
  },
  {
    title: 'Pengelolaan Database',
    description: 'Merancang database relasional, mengelola data, dan menggunakan SQL.',
    skills: [
      { name: 'MySQL', icon: 'mysql' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'Supabase', icon: 'supabase' },
    ],
  },
  {
    title: 'Perangkat Pengembangan',
    description: 'Menggunakan berbagai perangkat untuk kolaborasi dan pengembangan aplikasi.',
    skills: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'VS Code', icon: 'vscode' },
    ],
  },
]

export type ProjectCategory = 'Web & Full-Stack' | 'Backend & Database'

export type Project = {
  id: string
  index: string
  title: string
  category: ProjectCategory
  role: string
  description: string
  highlights: string[]
  image: string
  tech: string[]
  liveUrl: string | null
  sourceUrl: string | null
}

export const projects: Project[] = [
  {
    id: 'showrum',
    index: '01',
    title: 'Showrum V8 Automobile',
    category: 'Web & Full-Stack',
    role: 'Full-Stack Web Developer',
    description:
      'Aplikasi website showroom mobil yang menyediakan katalog kendaraan, fitur pencarian dan penyaringan, autentikasi pengguna, pengelolaan pemesanan, serta dashboard administrator.',
    highlights: [
      'Membangun katalog kendaraan dengan fitur pencarian dan penyaringan dinamis.',
      'Mengimplementasikan sistem autentikasi pengguna dan alur pemesanan kendaraan.',
      'Menyediakan dashboard administrator untuk pengelolaan data unit dan pesanan.',
    ],
    image: '/images/tampilan shorum.png',
    tech: ['PHP', 'MySQL', 'JavaScript', 'CSS'],
    liveUrl: null,
    sourceUrl: 'https://github.com/gilangajimagelang-hash/project_shorummobil',
  },
  {
    id: 'postgresql-oltp',
    index: '02',
    title: 'PostgreSQL — OLTP 3NF',
    category: 'Backend & Database',
    role: 'Database Designer',
    description:
      'Proyek perkuliahan sistem basis data yang berfokus pada perancangan struktur database ternormalisasi, relasi antartabel, dan penerapan perintah SQL menggunakan skema OLTP 3NF.',
    highlights: [
      'Merancang struktur tabel ternormalisasi hingga bentuk Normal Ketiga (3NF).',
      'Mendefinisikan primary key, foreign key, dan relasi antartabel yang konsisten.',
      'Menerapkan query SQL untuk pengolahan data transaksional berbasis PostgreSQL.',
    ],
    image: '/images/project-database.png',
    tech: ['PostgreSQL', 'SQL', '3NF', 'Perancangan Database'],
    liveUrl: null,
    sourceUrl: null,
  },
  {
    id: 'mysql-database',
    index: '03',
    title: 'MySQL — Pengelolaan Database',
    category: 'Backend & Database',
    role: 'Database Engineer',
    description:
      'Implementasi database untuk aplikasi Showrum V8 Automobile yang mendukung pengelolaan data kendaraan, akun pengguna, pemesanan, dan kebutuhan operasional aplikasi.',
    highlights: [
      'Merancang Entity Relationship Diagram (ERD) untuk data kendaraan, pengguna, dan transaksi.',
      'Mengimplementasikan relasi tabel di MySQL/MariaDB untuk mendukung fitur aplikasi showroom.',
      'Menjaga konsistensi data operasional antara antarmuka pengguna dan panel admin.',
    ],
    image: '/images/project-database.png',
    tech: ['MySQL', 'MariaDB', 'SQL', 'ERD'],
    liveUrl: null,
    sourceUrl: 'https://github.com/gilangajimagelang-hash/project_shorummobil',
  },
  {
    id: 'supabase-database',
    index: '04',
    title: 'Supabase — Integrasi Database',
    category: 'Backend & Database',
    role: 'Backend & Database Collaborator',
    description:
      'Eksplorasi penggunaan Supabase untuk kolaborasi database dan integrasi backend, dengan fokus pada koordinasi alur kerja antara tim database dan backend.',
    highlights: [
      'Mengonfigurasi database PostgreSQL berbasis cloud menggunakan platform Supabase.',
      'Menyelaraskan struktur tabel dan akses data bersama tim backend.',
      'Mendukung kebutuhan integrasi layanan aplikasi web modern.',
    ],
    image: '/images/project-database.png',
    tech: ['Supabase', 'PostgreSQL', 'Backend', 'Database'],
    liveUrl: null,
    sourceUrl: null,
  },
  {
    id: 'interactive',
    index: '05',
    title: 'Aplikasi Web Interaktif',
    category: 'Web & Full-Stack',
    role: 'Frontend & Full-Stack Learner',
    description:
      'Proyek pengembangan aplikasi web yang mempelajari pembuatan antarmuka interaktif, penggunaan komponen yang dapat digunakan kembali, dan praktik pengembangan frontend modern.',
    highlights: [
      'Menyusun antarmuka web berbasis komponen React yang modular dan responsif.',
      'Mempelajari integrasi alur data antara frontend, Node.js, dan Supabase.',
      'Menerapkan praktik pengembangan web modern yang rapi dan mudah dirawat.',
    ],
    image: '/images/project-interactive.png',
    tech: ['React', 'Node.js', 'Supabase'],
    liveUrl: null,
    sourceUrl: null,
  },
  {
    id: 'student-school-origin',
    index: '06',
    title: 'student-information-backend',
    category: 'Backend & Database',
    role: 'Backend Developer',
    description:
      'Proyek pengembangan sistem informasi yang dikerjakan secara kolaboratif bersama tim untuk mengelola data asal sekolah mahasiswa. Berkontribusi sebagai Backend Developer dengan fokus pada pengembangan logika backend, pengelolaan database, dan fungsionalitas sistem.',
    highlights: [
      'Mengembangkan logika backend untuk pengelolaan data asal sekolah mahasiswa.',
      'Menangani integrasi database agar penyimpanan dan pengambilan data berjalan akurat.',
      'Berkolaborasi bersama tim melalui alur kerja GitHub pada repositori bersama.',
    ],
    image: '/images/foto api.png',
    tech: ['Backend Development', 'Database', 'Team Collaboration'],
    liveUrl: null,
    sourceUrl:'https://github.com/rahayuseptini-23/Sistem-analisis-informasi-asal-sekolah-mahasiswa/tree/main/backend',
  },
]

export const timeline: {
  type: 'education' | 'experience'
  period: string
  title: string
  place: string
  description: string
}[] = [
  {
    type: 'education',
    period: 'Saat Ini',
    title: 'Sarjana Teknik Informatika',
    place: 'STMIK Bina Patria',
    description:
      'Mempelajari rekayasa perangkat lunak, struktur data, sistem basis data, dan interaksi manusia dengan komputer.',
  },
  {
    type: 'experience',
    period: '2026',
    title: 'Showrum V8 Automobile',
    place: 'Proyek Akademik',
    description:
      'Mengembangkan website showroom mobil dengan fitur katalog kendaraan, pencarian, autentikasi pengguna, dan dashboard administrator.',
  },
  {
    type: 'experience',
    period: '2026',
    title: 'student-information-backend',
    place: 'Proyek Kolaborasi Tim',
    description:
      'Berperan sebagai Backend Developer dalam pengembangan sistem informasi untuk pengelolaan data asal sekolah mahasiswa bersama tim.',
  },
  {
    type: 'experience',
    period: '2026',
    title: 'Proyek Sistem Basis Data',
    place: 'Proyek Perkuliahan',
    description:
      'Merancang struktur database relasional, menerapkan relasi antartabel, dan mempraktikkan query SQL menggunakan PostgreSQL.',
  },
  {
    type: 'education',
    period: '—',
    title: 'Sekolah Menengah Atas',
    place: 'Sekolah Menengah Atas',
    description:
      'Mempelajari matematika dan ilmu pengetahuan alam serta mulai mengenal dasar-dasar pemrograman.',
  },
]

// =========================================================
// KONFIGURASI CV ATS-FRIENDLY
// Edit data di bawah ini dengan data pribadi Anda untuk
// tampilan Pratinjau & Ekspor PDF CV ATS.
// =========================================================

export type CvEducationItem = {
  degree: string
  institution: string
  location: string
  period: string
  gpa?: string
  highlights: string[]
}

export type CvExperienceItem = {
  role: string
  organization: string
  period: string
  bullets: string[]
}

export type CvProjectItem = {
  name: string
  role: string
  period: string
  tech: string
  bullets: string[]
}

export type CvCertificationItem = {
  name: string
  issuer: string
  year: string
}

export const cvData = {
  // Informasi Pribadi (Isi sesuai data asli Anda)
  fullName: 'GILANG SETYA ADJI',
  targetRole: 'Web & Backend Developer',
  phone: '', // Contoh: '+62 812-3456-7890' (kosongkan jika tidak ingin ditampilkan)
  email: profile.email,
  location: 'Indonesia', // Contoh: 'Magelang, Jawa Tengah, Indonesia'
  portfolioUrl: 'https://gilangsetya-adji.vercel.app',
  githubUrl: profile.github,
  linkedinUrl: profile.linkedin, // Ganti profile.linkedin di atas dengan URL LinkedIn asli Anda

  // Ringkasan Profesional (2-4 kalimat padat, fokus keahlian & tujuan kerja)
  summary:
    'Mahasiswa Teknik Informatika di STMIK Bina Patria dengan fokus pada pengembangan aplikasi web, logika backend menggunakan PHP dan Node.js, serta perancangan database relasional MySQL dan PostgreSQL (skema 3NF). Berpengalaman membangun aplikasi web secara mandiri maupun kolaboratif menggunakan GitHub, dengan perhatian pada struktur kode yang rapi, keamanan data, dan antarmuka responsif.',

  // Riwayat Pendidikan
  education: [
    {
      degree: 'S1 Teknik Informatika',
      institution: 'STMIK Bina Patria',
      location: 'Magelang, Jawa Tengah',
      period: 'Saat Ini',
      gpa: '', // Contoh: '3.75 / 4.00' (kosongkan jika belum ingin dicantumkan)
      highlights: [
        'Fokus mata kuliah: Rekayasa Perangkat Lunak, Sistem Basis Data, Struktur Data, dan Interaksi Manusia & Komputer.',
      ],
    },
  ] satisfies CvEducationItem[],

  // Pengalaman Organisasi / Kepanitiaan / Kerja (opsional, edit atau tambah sesuai pengalaman)
  experience: [
    {
      role: 'Divisi Hubungan Masyarakat (HUMAS)',
      organization: 'HIMTI — STMIK Bina Patria',
      period: 'Aktif',
      bullets: [
        'Berkoordinasi dalam penyampaian informasi kegiatan organisasi mahasiswa dan komunikasi antaranggota.',
        'Mendukung kolaborasi tim pada kegiatan akademik dan pengembangan teknologi informasi di lingkungan kampus.',
      ],
    },
  ] satisfies CvExperienceItem[],

  // Proyek Utama untuk CV ATS (disusun dengan poin kata kerja aktif)
  projects: [
    {
      name: 'Showrum V8 Automobile',
      role: 'Full-Stack Web Developer',
      period: '2026',
      tech: 'PHP, MySQL, JavaScript, CSS',
      bullets: [
        'Mengembangkan aplikasi web katalog kendaraan dengan fitur pencarian dan penyaringan unit secara dinamis.',
        'Membangun sistem autentikasi pengguna, pengelolaan pemesanan, dan dashboard administrator berbasis PHP dan MySQL.',
      ],
    },
    {
      name: 'student-information-backend',
      role: 'Backend Developer (Proyek Kolaborasi Tim)',
      period: '2026',
      tech: 'Backend Development, Database, GitHub',
      bullets: [
        'Merancang dan mengembangkan logika backend untuk sistem pengelolaan data asal sekolah mahasiswa.',
        'Menangani integrasi database serta berkolaborasi dengan tim frontend melalui alur kerja GitHub.',
      ],
    },
    {
      name: 'Perancangan Database OLTP 3NF',
      role: 'Database Designer',
      period: '2026',
      tech: 'PostgreSQL, SQL, ERD, Normalisasi 3NF',
      bullets: [
        'Merancang skema database relasional ternormalisasi hingga bentuk Normal Ketiga (3NF) untuk menjaga integritas data.',
        'Menulis query SQL dan mendefinisikan relasi antartabel (primary key & foreign key) untuk kebutuhan sistem transaksional.',
      ],
    },
  ] satisfies CvProjectItem[],

  // Keahlian Teknis (format kategori satu kolom agar mudah dibaca mesin ATS)
  skills: [
    {
      category: 'Bahasa & Frontend',
      items: ['HTML5', 'CSS3', 'JavaScript', 'React'],
    },
    {
      category: 'Backend Development',
      items: ['PHP', 'Node.js', 'REST API', 'Autentikasi & Logika Server'],
    },
    {
      category: 'Database Management',
      items: ['MySQL', 'PostgreSQL', 'Supabase', 'SQL', 'ERD & Normalisasi 3NF'],
    },
    {
      category: 'Tools & Kolaborasi',
      items: ['Git', 'GitHub', 'VS Code'],
    },
  ],

  // Sertifikasi / Pelatihan (tambahkan jika Anda memiliki sertifikat)
  certifications: [] as CvCertificationItem[],

  // Bahasa
  languages: ['Bahasa Indonesia (Aktif / Native)', 'Bahasa Inggris (Menengah)'],
}
