"use client";

import React, { useState } from "react";
import {
  Briefcase,
  PenTool,
  PieChart,
  TrendingUp,
  Terminal,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  PlusCircle,
  Check,
  Calendar,
  Zap,
  Globe,
  BrainCircuit,
  ChevronDown,
  Award,
  Megaphone,
  Settings,
  Layers,
  Users,
} from "lucide-react";

const LINK_BITLY_PENDAFTARAN = "https://bit.ly/betterlife_apply";

interface DivisionGroup {
  label: string;
  items: string[];
}

interface DivisionSubSection {
  heading: string;
  focus?: string;
  lead?: string;
  groups: DivisionGroup[];
}

interface DivisionItem {
  id: string;
  title: string;
  shortDesc: string;
  quote: string;
  icon: React.ComponentType<{ className?: string }>;
  respLabel?: string;
  reqLabel?: string;
  responsibilities: string[];
  requirements: string[];
  aiWorkflow?: string[];
  plusPoints: string[];
  subSections?: DivisionSubSection[];
  noteBox?: {
    title: string;
    body: string;
  };
}

const divisions: DivisionItem[] = [
  {
    id: "partner-relations-qa",
    title: "Partner Relations & Quality Assurance",
    shortDesc: "Kemitraan Ahli, Standarisasi Mutu, dan Kepatuhan Layanan",
    quote:
      '"SPESIFIKASI TANGGUNG JAWAB & KRITERIA — Kemitraan Ahli, Standarisasi Mutu, dan Kepatuhan Layanan"',
    icon: ShieldCheck,
    respLabel: "TANGGUNG JAWAB UTAMA (WHAT YOU DO)",
    reqLabel: "KRITERIA WAJIB (MUST HAVE)",
    responsibilities: [
      "Scouting & Onboarding: Melakukan mapping, pendekatan, dan seleksi ketat terhadap Psikolog Klinis dan Life Coach potensial yang berintegritas dan memiliki taksu dalam bidangnya.",
      "Kepatuhan & Kontrak: Memastikan seluruh mitra melengkapi dokumen legalitas (SIP/sertifikasi) dan menandatangani Perjanjian Kerja Sama (PKS) yang sah dan sesuai standar.",
      "Relationship Management: Menjadi titik kontak utama bagi mitra ahli, membangun komunikasi yang suportif dan profesional.",
      "Performance & Quality Control: Memantau kepatuhan jadwal, standar layanan, dan efektivitas sesi (berdasarkan feedback pengguna dan data AI) untuk menjaga kualitas tinggi yang dijanjikan BetterLife.",
      "Admin & Revenue Sharing: Mengelola administrasi penjadwalan mitra dan memverifikasi data sesi agar proses revenue sharing (bagi hasil) berjalan akurat dan tepat waktu.",
    ],
    requirements: [
      "Wanita, usia maksimal 25 tahun (sesuai mandat CEO).",
      "Pendidikan minimal S1 Psikologi (untuk memahami latar belakang mitra) atau jurusan komunikasi/manajemen dengan peminatan SDM/kemitraan.",
      "Memiliki pengalaman kerja riil 1–2 tahun (masuk kategori Junior Professional) dalam bidang partnership, talent acquisition, atau community relations.",
      "Memiliki empati tinggi, kemampuan komunikasi asertif, dan ketelitian administratif yang kuat.",
    ],
    plusPoints: [
      "Memiliki jaringan luas di komunitas psikolog/coach di Indonesia.",
      "Berpengalaman menggunakan platform manajemen hubungan (CRM tools atau spreadsheet lanjutan) untuk operasional mitra.",
      "Memiliki sertifikasi atau pemahaman mendalam tentang coaching atau prinsip-prinsip psikologi.",
    ],
  },
  {
    id: "expert-partner",
    title: "Expert Partner",
    shortDesc: "Kemitraan Ahli Klinis, Konsultan & Wellness Coach",
    quote:
      '"Prinsip Expertise over Age berlaku mutlak untuk seluruh mitra eksternal"',
    icon: Users,
    respLabel: "JOBDESK INTI (SEMUA KATEGORI PARTNER)",
    reqLabel: "KEBIJAKAN UMUM & KRITERIA WAJIB",
    responsibilities: [
      "Melaksanakan sesi/program sesuai penugasan BTC (paket Weekly Reset, Monthly Recovery, Monthly Growth, Transformation) dan/atau program BTB (Starter, Growth, Strategic—online, offline, maupun hybrid).",
      "Menyusun catatan sesi, action plan/rekomendasi, serta evaluasi perkembangan klien sesuai format/SOP BetterLife.",
      "Mengikuti onboarding, lisensi/standarisasi internal BetterLife, supervisi/pengembangan kompetensi, serta tinjauan kinerja berkala.",
    ],
    requirements: [
      "Prinsip Expertise over Age berlaku mutlak untuk seluruh mitra eksternal: penilaian berbasis jam terbang praktik, rekam jejak penanganan kasus/program, etika profesi, dan standar mutu BetterLife—bukan usia biologis.",
      "Rekam Jejak & Jam Terbang Terverifikasi: Memiliki bukti pengalaman praktik nyata, portofolio klien/program, serta jam terbang yang terukur sesuai jenjang grading (Associate, Professional, Senior, Principal).",
      "Kepatuhan Etik & Kerahasiaan: Mematuhi kode etik profesi, menjaga keamanan emosional pengguna, dan melindungi kerahasiaan data klien/perusahaan.",
      "Standar Operasional & Kualitas: Menggunakan mekanisme resmi BetterLife (jadwal, dokumentasi, pelaporan, dan auto matching berbasis asesmen) serta memenuhi target mutu layanan (ketepatan jadwal, respons, dan evaluasi).",
      "Kesiapan Kolaborasi Lintas Peran: Mampu bekerja sama dalam ekosistem Mental Health & Productivity (rujukan/kolaborasi antar-ahli, monitoring program, dan continuous improvement).",
    ],
    subSections: [
      {
        heading: "1. Kebijakan Umum & Kriteria Wajib BetterLife Expert Partner",
        lead: "Prinsip Expertise over Age berlaku mutlak untuk seluruh mitra eksternal: penilaian berbasis jam terbang praktik, rekam jejak penanganan kasus/program, etika profesi, dan standar mutu BetterLife—bukan usia biologis.",
        groups: [
          {
            label: "Kriteria Wajib (Semua Kategori Partner)",
            items: [
              "Rekam Jejak & Jam Terbang Terverifikasi: Memiliki bukti pengalaman praktik nyata, portofolio klien/program, serta jam terbang yang terukur sesuai jenjang grading (Associate, Professional, Senior, Principal).",
              "Kepatuhan Etik & Kerahasiaan: Mematuhi kode etik profesi, menjaga keamanan emosional pengguna, dan melindungi kerahasiaan data klien/perusahaan.",
              "Standar Operasional & Kualitas: Menggunakan mekanisme resmi BetterLife (jadwal, dokumentasi, pelaporan, dan auto matching berbasis asesmen) serta memenuhi target mutu layanan (ketepatan jadwal, respons, dan evaluasi).",
              "Kesiapan Kolaborasi Lintas Peran: Mampu bekerja sama dalam ekosistem Mental Health & Productivity (rujukan/kolaborasi antar-ahli, monitoring program, dan continuous improvement).",
            ],
          },
          {
            label: "Jobdesk Inti (Semua Kategori Partner)",
            items: [
              "Melaksanakan sesi/program sesuai penugasan BTC (paket Weekly Reset, Monthly Recovery, Monthly Growth, Transformation) dan/atau program BTB (Starter, Growth, Strategic—online, offline, maupun hybrid).",
              "Menyusun catatan sesi, action plan/rekomendasi, serta evaluasi perkembangan klien sesuai format/SOP BetterLife.",
              "Mengikuti onboarding, lisensi/standarisasi internal BetterLife, supervisi/pengembangan kompetensi, serta tinjauan kinerja berkala.",
            ],
          },
        ],
      },
      {
        heading: "2. Psikolog S1 (Konsultan)",
        focus:
          "Fokus: Konseling non-klinis, edukasi psikologis, asesmen/pemetaan awal non-patologis, serta pendampingan penyesuaian hidup, karier, dan produktivitas.",
        groups: [
          {
            label: "Kriteria Wajib",
            items: [
              "Kualifikasi Pendidikan: Sarjana Psikologi (S1 Psikologi) dengan rekam jejak praktik konseling/konsultasi psikologis atau pengembangan SDM yang relevan.",
              "Jam Terbang & Pengalaman: Jam terbang konseling/pendampingan terukur (minimal pada level Associate/Professional sesuai grading) dengan pengalaman menangani isu stres kerja/akademik, burnout awal, transisi karier, relasi, dan manajemen produktivitas.",
              "Batas Kewenangan Klinis: Memahami dan mematuhi batas kompetensi S1—tidak melakukan diagnosis gangguan klinis maupun psikoterapi klinis; wajib merujuk kasus berisiko tinggi/klinis ke Psikolog Klinis atau psikiater sesuai SOP.",
            ],
          },
          {
            label: "Jobdesk Utama",
            items: [
              "Melaksanakan sesi konsultasi/konseling individu (BTC) dan sesi pendampingan peserta program perusahaan (BTB) dalam ruang lingkup non-klinis.",
              "Menyusun personal wellness mapping, action plan harian/mingguan, dan progress check bersama klien.",
              "Menjadi fasilitator/narasumber webinar, edukasi, atau workshop tematik (manajemen stres, work-life balance, kebiasaan kerja sehat).",
            ],
          },
        ],
      },
      {
        heading: "3. Psikolog Klinis",
        focus:
          "Fokus: Asesmen psikologis mendalam, penanganan kondisi klinis/emosional yang lebih kompleks, intervensi klinis, serta supervisi/penanganan kasus berisiko tinggi.",
        groups: [
          {
            label: "Kriteria Wajib",
            items: [
              "Kualifikasi & Legalitas Profesi: Magister Psikologi Profesi (S2/Psikolog Klinis) dengan izin/registrasi/kredensial profesi yang berlaku sesuai regulasi dan asosiasi profesi.",
              "Jam Terbang Klinis: Jam terbang praktik klinis yang matang dan terverifikasi (asesmen klinis, perumusan kasus, dan intervensi psikologis), dengan bobot jam terbang dan spesialisasi lebih tinggi untuk jenjang Senior dan Principal.",
              "Kesiapan Penanganan Krisis & Rujukan: Memiliki ketepatan keputusan klinis, manajemen batas profesional, serta protokol penanganan risiko/krisis dan rujukan medis/psikiatrik.",
            ],
          },
          {
            label: "Jobdesk Utama",
            items: [
              "Melakukan asesmen psikologis, interpretasi hasil asesmen, penyusunan treatment plan, dan sesi konseling/terapi psikologis pada kasus individu maupun rujukan internal.",
              "Menangani kasus dengan kompleksitas emosional/klinis yang lebih tinggi (misalnya kecemasan signifikan, burnout berat, trauma/konflik kompleks) serta memberikan second opinion atau rujukan lanjutan bila diperlukan.",
              "Mendukung program BTB tingkat lanjut (employee assistance, leadership/executive wellbeing, konsultasi klinis/HR, serta clinical supervision atau penyusunan standar klinis sesuai grade).",
            ],
          },
        ],
      },
      {
        heading: "4. Wellness Coach",
        focus:
          "Fokus: Perubahan perilaku berkelanjutan (behavior change), pembentukan kebiasaan sehat, manajemen produktivitas, transisi/arah karier, dan holistic wellbeing.",
        groups: [
          {
            label: "Kriteria Wajib",
            items: [
              "Kredensial & Jam Terbang Coaching: Memiliki sertifikasi/pelatihan coaching atau wellness/productivity coaching yang kredibel serta jam terbang sesi coaching atau pendampingan program yang terdokumentasi.",
              "Rekam Jejak Hasil Pendampingan: Terbukti mampu mendampingi klien/tim mencapai target perilaku, kebiasaan, dan performa terukur secara konsisten.",
              "Batas Peran Klinis: Menjaga batas peran jelas sebagai coach (berorientasi tujuan, strategi, akuntabilitas, dan kebiasaan ke depan)—bukan terapi psikologis atau penanganan gangguan klinis; berkoordinasi dengan psikolog/admin bila muncul indikasi klinis.",
            ],
          },
          {
            label: "Jobdesk Utama",
            items: [
              "Menjalankan sesi wellness & productivity coaching pada paket BTC (terutama penguatan kebiasaan, growth roadmap, dan transformasi gaya hidup/produktivitas) serta pendampingan pasca-sesi.",
              "Membantu klien menyusun target terukur, habit tracking, dan evaluasi kemajuan mingguan/bulanan.",
              "Memfasilitasi coaching kelompok/eksekutif, workshop produktivitas/habit building, atau program wellbeing BTB.",
              "Memiliki pengalaman di bidang Yoga/Meditasi lebih diminati dan menjadi nilai plus.",
            ],
          },
        ],
      },
    ],
    noteBox: {
      title: "Catatan Oprek Tahap Awal (Expert Partner)",
      body: "*Skema bagi hasil, tarif penugasan, dan insentif khusus diterapkan secara transparan berdasarkan hasil evaluasi seleksi, kategori keahlian/grading, serta jenis layanan atau paket proyek, dan akan dijelaskan secara rinci pada tahap interview/onboarding.",
    },
    plusPoints: [
      "Memiliki pengalaman di bidang Yoga/Meditasi lebih diminati dan menjadi nilai plus",
    ],
  },
  {
    id: "marketing-brand-community",
    title: "Marketing, Brand & Community",
    shortDesc: "Akuisisi Pengguna & Mitra, Identitas Brand, dan Komunitas",
    quote:
      '"Menggerakkan pertumbuhan akuisisi pengguna dan mitra, menjaga konsistensi identitas brand, serta membangun ruang komunitas yang suportif"',
    icon: Megaphone,
    responsibilities: [
      "Menyusun dan mengeksekusi kampanye pemasaran digital dan kemitraan untuk mendorong pendaftaran pengguna maupun expert partner.",
      "Menjaga keselarasan visual, pesan, dan tone komunikasi brand di seluruh kanal publik.",
      "Mengelola dan mengaktifkan komunitas agar tetap relevan, aman, dan berdaya.",
    ],
    requirements: [
      "Memahami strategi kampanye digital, komunikasi brand, dan pengelolaan komunitas.",
      "Mampu menyusun pesan yang empatik, jelas, dan selaras dengan isu kesehatan mental.",
      "Inisiatif, adaptif, dan terbiasa memantau hasil kampanye secara terukur.",
    ],
    plusPoints: [
      "Memperoleh pengalaman langsung membangun brand dan ekosistem komunitas kesehatan mental dari fase awal dengan dampak sosial nyata serta portofolio kampanye terukur",
    ],
  },
  {
    id: "service-operation",
    title: "Service Operation",
    shortDesc: "Kelancaran Operasional Harian, Penjadwalan, dan Kualitas Layanan",
    quote:
      '"Menjaga kelancaran operasional layanan harian, koordinasi session/program, serta kualitas pengalaman pengguna dan mitra"',
    icon: Settings,
    responsibilities: [
      "Mengatur alur operasional layanan, penjadwalan, dan koordinasi administratif antara pengguna, tim, dan mitra layanan.",
      "Menangani customer support, eskalasi kendala, serta pemantauan standar kualitas layanan (SLA/kepuasan pengguna).",
      "Menyusun dan merapikan SOP serta alur kerja operasional agar efisien dan minim hambatan.",
    ],
    requirements: [
      "Teliti, sigap, dan terorganisir dalam mengelola jadwal serta alur kerja harian.",
      "Komunikatif dan responsif dalam menangani kebutuhan pengguna maupun mitra layanan.",
      "Mampu merapikan dokumentasi proses dan SOP agar mudah dijalankan tim.",
    ],
    plusPoints: [
      "Menguasai manajemen operasional layanan digital dan koordinasi stakeholder secara praktis, melatih ketelitian sistem kerja, serta memahami anatomi operasional bisnis jasa dari balik layar",
    ],
  },
  {
    id: "product-program-development",
    title: "Product & Program Development",
    shortDesc: "Perancangan Produk Digital dan Program Layanan Berdampak",
    quote:
      '"Merancang, mengembangkan, dan menyempurnakan produk digital serta program layanan kesehatan mental BetterLife"',
    icon: Layers,
    responsibilities: [
      "Merumuskan requirement produk, alur fitur, dan kerangka program layanan bersama tim lintas fungsi dan mitra ahli.",
      "Menguji kelayakan produk/program, mengumpulkan feedback pengguna, serta melakukan iterasi perbaikan berkelanjutan.",
      "Menyelaraskan pengembangan produk dan program dengan kebutuhan pasar, standar kualitas, dan target bisnis.",
    ],
    requirements: [
      "Memiliki pola pikir terstruktur dalam merancang alur produk atau program layanan.",
      "Mampu menerjemahkan kebutuhan pengguna dan masukan mitra ahli menjadi kerangka kerja yang jelas.",
      "Terbuka terhadap iterasi, riset pengguna, dan kolaborasi lintas divisi.",
    ],
    plusPoints: [
      "Mendapatkan pengalaman langsung merancang arsitektur produk dan program kesehatan mental dari nol, melatih product thinking dan program design berbasis kebutuhan nyata, serta membangun portofolio pengembangan produk/program yang aplikatif",
    ],
  },
  {
    id: "admin-bisnis",
    title: "Business Administration",
    shortDesc: "Struktur, Dokumen, dan Kesiapan Investor",
    quote: '"Struktur, dokumen, dan kesiapan investor"',
    icon: Briefcase,
    responsibilities: [
      "Merapikan & menyusun pitch deck draft & executive summary",
      "Menyiapkan dokumen pendukung investasi",
      "Mengelola timeline, versioning, dan data room awal",
      "Support administratif founder",
    ],
    requirements: [
      "Detail-oriented & rapi",
      "Kemampuan olah data menjadi dokumen terstruktur",
      "Familiar dengan Google Workspace / Notion",
    ],
    aiWorkflow: [
      "Structuring dokumen & ringkasan eksekutif",
      "Drafting laporan & notulensi",
      "Organisasi data room",
    ],
    plusPoints: [
      "Pengalaman administratif atau sekretaris proyek",
      "Paham alur dokumen fundraising startup",
    ],
  },
  {
    id: "tim-design",
    title: "Design Team",
    shortDesc: "Cerita Visual dan Kejelasan Ide",
    quote: '"Visual story & clarity of idea"',
    icon: PenTool,
    responsibilities: [
      "Desain pitch deck investor",
      "Visual konsep platform",
      "Grand design brand BetterLife",
      "Menyederhanakan ide kompleks menjadi visual jelas",
    ],
    requirements: [
      "Menguasai PPT / Google Slides / Figma",
      "Visual storytelling yang kuat",
      "Iteratif & cepat dalam revisi",
      "Sensitif terhadap isu mental health",
    ],
    aiWorkflow: [
      "Generasi ide visual",
      "Pembuatan moodboard",
      "Eksplorasi layout alternatif",
    ],
    plusPoints: [
      "Pernah mendesain pitch deck startup",
      "Paham branding digital product",
    ],
  },
  {
    id: "finance",
    title: "Finance",
    shortDesc: "Angka Masuk Akal dan Ramah Investor",
    quote: '"Angka masuk akal & investor-friendly"',
    icon: PieChart,
    responsibilities: [
      "Estimasi biaya awal & proyeksi 12–36 bulan",
      "Valuasi awal & unit economics",
      "Kolaborasi erat dengan tim strategi",
    ],
    requirements: [
      "Paham Cashflow, burn rate, runway",
      "Bisa menjelaskan angka ke orang non-finance",
      "Rasional & tidak overclaim",
    ],
    aiWorkflow: [
      "Simulasi skenario keuangan",
      "Sensitivity analysis",
      "Perbandingan model bisnis",
    ],
    plusPoints: ["Pengalaman di startup early-stage"],
  },
  {
    id: "business-strategy",
    title: "Business Strategy",
    shortDesc: "Validasi Kelayakan dan Skalabilitas Ide",
    quote: '"Validasi kelayakan & skalabilitas ide"',
    icon: TrendingUp,
    responsibilities: [
      "Analisa Market nasional & global",
      "Segmentasi user & Positioning BetterLife",
      "Business model & early GTM",
      "Sinkronisasi strategi dengan finance",
    ],
    requirements: [
      "Strategic thinking kuat",
      "Paham TAM, SAM, SOM",
      "Analisa competitive landscape",
      "Visioner tapi tetap rasional",
    ],
    aiWorkflow: [
      "Market research mendalam",
      "Trend analysis",
      "Growth scenario simulation",
    ],
    plusPoints: [
      "Pengalaman di Health-tech / ed-tech",
      "Pernah terlibat strategi awal startup",
    ],
  },
  {
    id: "system-it",
    title: "System IT",
    shortDesc: "Pengembangan MVP dan Fondasi Teknis",
    quote: '"MVP Development & Technical Foundation"',
    icon: Terminal,
    responsibilities: [
      "Pengembangan website MVP (landing page + fitur dasar)",
      "Implementasi struktur halaman & user flow sederhana",
      "Integrasi form, konten dasar, dan kebutuhan teknis awal",
      "Diskusi teknis terkait struktur web yang rapi & scalable",
    ],
    requirements: [
      "Menguasai dasar frontend (HTML, CSS, JS atau framework relevan)",
      "Terbiasa bekerja berbasis proyek dan milestone",
      "Komunikatif dan bertanggung jawab pada output",
      "Memiliki pengalaman pengembangan website",
    ],
    aiWorkflow: [
      "AI Assisted Coding & Refactoring",
      "Debugging & Error Analysis",
      "Automated Documentation",
    ],
    plusPoints: [
      "Familiar dengan React / Tailwind",
      "Paham konsep dasar deployment (Vercel/Netlify)",
    ],
  },
  {
    id: "legal-compliance",
    title: "Legal & Corporate Compliance",
    shortDesc: "Kontrak, Kepatuhan Hukum, dan Tata Kelola",
    quote: '"Kontrak, kepatuhan hukum, dan tata kelola"',
    icon: ShieldCheck,
    respLabel: "FOKUS PERAN",
    reqLabel: "KUALIFIKASI WAJIB",
    responsibilities: [
      "Pengelolaan kontrak, dokumen hukum, & perjanjian kerja sama.",
      "Kepatuhan hukum, perizinan usaha, & regulasi.",
      "Perlindungan aset intelektual (HKI/merek, data, & dokumen perusahaan).",
      "Dukungan legalitas aksi korporasi & tata kelola perusahaan.",
    ],
    requirements: [
      "Memahami kontrak, regulasi bisnis, & kepatuhan hukum.",
      "Teliti, berintegritas, & bertanggung jawab penuh terhadap akurasi dokumen.",
      "Selaras dengan nilai & budaya kerja BetterLife.",
    ],
    aiWorkflow: [
      "Legal clause review & drafting",
      "Compliance checklist & regulatory mapping",
      "Structuring dokumen perjanjian & HKI",
    ],
    plusPoints: [
      "Familiar dengan regulasi startup digital / health-tech",
      "Memahami dasar perjanjian investasi & perlindungan data pribadi",
    ],
  },
];

const generalRequirements = [
  "AI digunakan strategis (bukan sekadar prompt), tapi untuk riset, analisa, dan simulasi.",
  "Mandiri & deadline-driven.",
  "Sensitif & etis terhadap isu mental health.",
  "Long-term thinking (bukan hit & run).",
];

const specialNotes = [
  "Memberikan prioritas khusus pada pengerjaan proyek ke tahap awal dan berkomitmen tidak mengganggu ritme kerja tim (khusus bagi pelamar yang memiliki pekerjaan di tempat lain).",
];

const timeline = [
  { step: "STEP 1", title: "Registrasi", active: true },
  { step: "STEP 2", title: "Skill Test", active: false },
  { step: "STEP 3", title: "Interview", active: false },
  { step: "STEP 4", title: "Agreement", active: false },
];

export default function Home() {
  const [openDivisionId, setOpenDivisionId] = useState<string | null>(null);

  const toggleDivision = (id: string) => {
    setOpenDivisionId((prev) => (prev === id ? null : id));
  };

  return (
    /* LATAR PALING BELAKANG: WARNA KREM (#F7F4F2) SESUAI SOP */
    <div
      style={{ backgroundColor: "#F7F4F2" }}
      className="min-h-screen w-full text-[#232323] font-[family-name:var(--font-inter)] font-normal antialiased scroll-smooth"
    >
      {/* LATAR TEKS UTAMA: KOLOM PUTIH BERSIH TERPUSAT DENGAN EFEK SHADOW PREMIUM */}
      <div
        style={{
          backgroundColor: "#FFFFFF",
          boxShadow: "0 12px 42px rgba(35, 35, 35, 0.08)",
        }}
        className="max-w-md mx-auto min-h-screen overflow-hidden"
      >
        {/* HERO & OPEN POSITIONS SECTION */}
        <header className="px-6 pt-12 pb-12">
          {/* Badge Top */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F7F4F2] border border-slate-200/60 text-[11px] font-[family-name:var(--font-poppins)] font-semibold tracking-widest uppercase text-[#232323]/75">
            <span className="w-2 h-2 rounded-full bg-[#69BEEF]" />
            SEED FUNDING STAGE
          </div>

          {/* Brand Logo Resmi Utama */}
          <div className="my-10 flex flex-col items-center justify-center text-center">
            <img
              src="/logo.png"
              alt="BetterLife Logo"
              className="w-64 sm:w-72 h-auto object-contain"
            />
          </div>

          {/* Tagline */}
          <div className="space-y-1">
            <p className="text-lg font-[family-name:var(--font-poppins)] font-semibold text-slate-500">
              Mental Health Platform
            </p>
            <h1 className="text-2xl font-[family-name:var(--font-poppins)] font-bold text-[#69BEEF] tracking-tight">
              Nasional &amp; Global Stage
            </h1>
          </div>

          {/* Stage Indicator: Idea - MVP - Growth */}
          <div className="mt-8 flex items-center gap-4 text-sm font-normal">
            <span className="text-slate-400">Idea</span>
            <span className="h-[1px] w-8 bg-slate-200" />
            <span className="font-[family-name:var(--font-poppins)] font-bold text-[#69BEEF]">
              MVP
            </span>
            <span className="h-[1px] w-8 bg-slate-200" />
            <span className="text-slate-400">Growth</span>
          </div>

          {/* Team Principles (100% Online) */}
          <div className="mt-12">
            <h2 className="text-[11px] font-[family-name:var(--font-poppins)] font-semibold tracking-widest uppercase text-slate-400 mb-4">
              TEAM PRINCIPLES
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#F7F4F2]/75 border border-slate-100 p-4">
                <Zap className="w-5 h-5 text-[#232323] mb-3" />
                <h3 className="font-[family-name:var(--font-poppins)] font-semibold text-[#232323] text-sm">
                  Builder Mindset
                </h3>
                <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                  Doers, not just thinkers
                </p>
              </div>

              <div className="rounded-2xl bg-[#F7F4F2]/75 border border-slate-100 p-4">
                <Globe className="w-5 h-5 text-[#69BEEF] mb-3" />
                <h3 className="font-[family-name:var(--font-poppins)] font-semibold text-[#232323] text-sm">
                  100% Online
                </h3>
                <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                  Full remote &amp; flexible collaboration
                </p>
              </div>
            </div>
          </div>

          {/* General Requirements */}
          <div className="mt-10">
            <h2 className="text-[11px] font-[family-name:var(--font-poppins)] font-semibold tracking-widest uppercase text-slate-400 mb-4">
              GENERAL REQUIREMENTS
            </h2>
            <ul className="space-y-3.5 text-[14px] text-[#232323]/85 leading-relaxed">
              {generalRequirements.map((req) => (
                <li key={req} className="flex items-start gap-3">
                  <BrainCircuit className="w-5 h-5 text-[#69BEEF] mt-0.5 shrink-0" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>

            {/* Catatan Khusus di bawah General Requirements */}
            <div className="mt-6 rounded-2xl bg-[#BCF2F6]/35 border border-[#A0DEFF] p-4">
              <div className="flex items-center gap-2 mb-2.5">
                <Award className="w-4 h-4 text-[#69BEEF]" />
                <h3 className="text-xs font-[family-name:var(--font-poppins)] font-semibold tracking-wider uppercase text-[#69BEEF]">
                  Catatan Khusus
                </h3>
              </div>
              <ul className="space-y-2 text-[13px] text-slate-700 leading-relaxed">
                {specialNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#69BEEF] mt-2 shrink-0" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* OPEN POSITIONS (ACCORDION / KERTAS LIPAT RINGKAS) */}
          <div id="divisi" className="mt-14 pt-10 border-t border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[11px] font-[family-name:var(--font-poppins)] font-semibold tracking-widest uppercase text-[#232323]">
                OPEN POSITIONS
              </h2>
              <span className="text-xs text-slate-400">Tap untuk rincian</span>
            </div>

            <div className="space-y-3">
              {divisions.map((div) => {
                const IconComponent = div.icon;
                const isOpen = openDivisionId === div.id;

                return (
                  <div
                    key={div.id}
                    id={div.id}
                    className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                      isOpen
                        ? "bg-white border-[#69BEEF]/60 shadow-sm"
                        : "bg-[#F7F4F2]/75 hover:bg-[#A0DEFF]/20 border-slate-100"
                    }`}
                  >
                    {/* Header Kartu Ringkas (Selalu Tampil) */}
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleDivision(div.id)}
                      className="w-full text-left p-4 flex items-center justify-between gap-3 group cursor-pointer"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition ${
                            isOpen
                              ? "bg-[#69BEEF] text-white"
                              : "bg-[#BCF2F6]/60 text-[#69BEEF]"
                          }`}
                        >
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <h3
                            className={`font-[family-name:var(--font-poppins)] font-semibold text-[15px] transition ${
                              isOpen
                                ? "text-[#69BEEF]"
                                : "text-[#232323] group-hover:text-[#69BEEF]"
                            }`}
                          >
                            {div.title}
                          </h3>
                          <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                            {div.shortDesc}
                          </p>
                        </div>
                      </div>

                      <div
                        className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isOpen
                            ? "bg-[#69BEEF]/10 border-[#69BEEF]/40 text-[#69BEEF] rotate-180"
                            : "bg-white border-slate-100 text-slate-400 group-hover:text-[#69BEEF] group-hover:border-[#69BEEF]/40"
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </button>

                    {/* Rincian Divisi (Terlipat / Tersembunyi Secara Default) */}
                    {isOpen && (
                      <div className="px-4 pb-6 pt-3 border-t border-slate-100 bg-white">
                        <p className="text-[14px] font-[family-name:var(--font-poppins)] font-semibold text-[#69BEEF] leading-relaxed">
                          {div.quote}
                        </p>

                        {/* Tanggung Jawab / Fokus Peran */}
                        <div className="mt-5">
                          <div className="flex items-center gap-2.5 mb-2.5">
                            <span className="w-1 h-4 bg-[#69BEEF] rounded-full" />
                            <h4 className="text-xs font-[family-name:var(--font-poppins)] font-semibold tracking-wider uppercase text-[#232323]">
                              {div.respLabel || "TANGGUNG JAWAB"}
                            </h4>
                          </div>
                          <ul className="space-y-2 text-slate-600 text-[13.5px] leading-relaxed">
                            {div.responsibilities.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-2 shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Card Kriteria Wajib & AI Workflow */}
                        <div className="mt-5 rounded-2xl bg-[#F7F4F2]/75 border border-slate-100 p-4">
                          <div className="flex items-center gap-2 mb-3">
                            <CheckCircle2 className="w-4 h-4 text-[#232323]" />
                            <h4 className="text-xs font-[family-name:var(--font-poppins)] font-semibold tracking-wider uppercase text-[#232323]">
                              {div.reqLabel || "KRITERIA WAJIB"}
                            </h4>
                          </div>
                          <ul className="space-y-2.5 text-[#232323]/85 text-[13.5px] leading-relaxed">
                            {div.requirements.map((req) => (
                              <li key={req} className="flex items-start gap-2.5">
                                <CheckCircle2 className="w-4 h-4 text-[#69BEEF] mt-0.5 shrink-0" />
                                <span>{req}</span>
                              </li>
                            ))}
                          </ul>

                          {div.aiWorkflow && div.aiWorkflow.length > 0 && (
                            <>
                              <hr className="my-4 border-slate-200/70" />

                              <div className="flex items-center gap-2 mb-2.5">
                                <Sparkles className="w-4 h-4 text-slate-500" />
                                <h4 className="text-xs font-[family-name:var(--font-poppins)] font-semibold tracking-wider uppercase text-slate-500">
                                  AI WORKFLOW
                                </h4>
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {div.aiWorkflow.map((tag) => (
                                  <span
                                    key={tag}
                                    className="px-3 py-1.5 rounded-lg bg-white border border-slate-200/80 text-xs font-normal text-slate-600"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </>
                          )}
                        </div>

                        {/* Sub-Kategori / Jalur Peran (Khusus Divisi dengan Jalur Rinci) */}
                        {div.subSections && div.subSections.length > 0 && (
                          <div className="mt-5 space-y-3.5">
                            {div.subSections.map((sub) => (
                              <div
                                key={sub.heading}
                                className="rounded-2xl bg-[#F7F4F2]/60 border border-slate-200/70 p-4"
                              >
                                <h4 className="text-[13.5px] font-[family-name:var(--font-poppins)] font-bold text-[#232323]">
                                  {sub.heading}
                                </h4>
                                {sub.focus && (
                                  <p className="mt-1 text-xs font-[family-name:var(--font-poppins)] font-semibold text-[#69BEEF] leading-relaxed">
                                    {sub.focus}
                                  </p>
                                )}
                                {sub.lead && (
                                  <p className="mt-2 text-[13px] text-slate-700 leading-relaxed">
                                    {sub.lead}
                                  </p>
                                )}
                                <div className="mt-3 space-y-3">
                                  {sub.groups.map((grp) => (
                                    <div key={grp.label}>
                                      <p className="text-[11px] font-[family-name:var(--font-poppins)] font-semibold tracking-wider uppercase text-slate-700">
                                        {grp.label}
                                      </p>
                                      <ul className="mt-1.5 space-y-1.5 text-[13px] text-slate-600 leading-relaxed">
                                        {grp.items.map((pt) => (
                                          <li
                                            key={pt}
                                            className="flex items-start gap-2.5"
                                          >
                                            <span className="w-1.5 h-1.5 rounded-full bg-[#69BEEF] mt-2 shrink-0" />
                                            <span>{pt}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Catatan Khusus Divisi (Jika Ada) */}
                        {div.noteBox && (
                          <div className="mt-5 rounded-2xl bg-[#BCF2F6]/35 border border-[#A0DEFF] p-4">
                            <h4 className="text-xs font-[family-name:var(--font-poppins)] font-semibold tracking-wider uppercase text-[#69BEEF]">
                              {div.noteBox.title}
                            </h4>
                            <p className="mt-2 text-[13px] text-slate-700 leading-relaxed">
                              {div.noteBox.body}
                            </p>
                          </div>
                        )}

                        {/* Nilai Tambah */}
                        <div className="mt-5">
                          <div className="flex items-center gap-2 mb-2">
                            <PlusCircle className="w-4 h-4 text-slate-500" />
                            <h4 className="text-xs font-[family-name:var(--font-poppins)] font-semibold tracking-wider uppercase text-slate-500">
                              NILAI TAMBAH
                            </h4>
                          </div>
                          <ul className="space-y-1.5 text-[13px] italic text-slate-500">
                            {div.plusPoints.map((plus) => (
                              <li key={plus}>+ {plus}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </header>

        {/* BENEFITS & COMPENSATION (CHARCOAL #232323 PENUH DI DALAM KOLOM KARTU) */}
        <section
          style={{ backgroundColor: "#232323" }}
          className="text-white py-14 px-6"
        >
          <h2 className="text-2xl font-[family-name:var(--font-poppins)] font-bold leading-tight">
            Benefits &amp; <br />
            Compensation
          </h2>

          <div className="mt-8 border-l-2 border-[#69BEEF] pl-5">
            <h3 className="text-base font-[family-name:var(--font-poppins)] font-semibold text-white">
              Pre Investment: Project-Based
            </h3>
            <p className="mt-2 text-sm text-white/75 leading-relaxed">
              Project-based: bukan gaji bulanan tetapi bagi hasil di akhir proyek.
              Besaran bagi hasil berdasarkan kontribusi nyata.
            </p>
          </div>

          <div className="mt-7 border-l-2 border-[#A0DEFF] pl-5">
            <h3 className="text-base font-[family-name:var(--font-poppins)] font-semibold text-white">
              Pasca Investment: PKWT
            </h3>
            <p className="mt-2 text-sm text-white/75 leading-relaxed">
              PKWT dengan gajih dan tunjangan lengkap sesuai standar kerja dengan
              standar UMR Jakarta Selatan.
            </p>
          </div>

          <div className="mt-8 border-l-2 border-white/20 pl-5">
            <h3 className="text-base font-[family-name:var(--font-poppins)] font-semibold text-white">
              Performance Matrix
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-white/80">
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#69BEEF]" />
                <span>Kualitas Output</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#69BEEF]" />
                <span>Ketepatan Waktu</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#69BEEF]" />
                <span>Efektivitas penggunaan AI</span>
              </li>
            </ul>
          </div>

          <div className="mt-9 rounded-2xl bg-white/5 border border-white/10 p-5">
            <h3 className="text-xs font-[family-name:var(--font-poppins)] font-semibold tracking-widest uppercase text-[#A0DEFF] mb-4">
              LONG TERM VALUE
            </h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#69BEEF]" />
                <span>Peluang menjadi Core Team (Equity)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#69BEEF]" />
                <span>Portofolio Nyata (Startup Stage)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#69BEEF]" />
                <span>Lingkungan Mental-Health Aware</span>
              </li>
            </ul>
          </div>
        </section>

        {/* RECRUITMENT TIMELINE (STEP 1 - STEP 4 TANPA TANGGAL) */}
        <section className="px-6 py-14">
          <div className="flex items-center gap-2.5 mb-8">
            <Calendar className="w-5 h-5 text-[#69BEEF]" />
            <h2 className="text-xl font-[family-name:var(--font-poppins)] font-bold text-[#232323]">
              Recruitment Timeline
            </h2>
          </div>

          <div className="relative pl-7 border-l border-slate-200 space-y-8 ml-2">
            {timeline.map((item) => (
              <div key={item.step} className="relative">
                <span
                  className={`absolute -left-[34px] top-1.5 w-3 h-3 rounded-full ring-4 ring-white ${
                    item.active ? "bg-[#69BEEF]" : "bg-slate-300"
                  }`}
                />
                <p className="text-xs font-[family-name:var(--font-poppins)] font-semibold tracking-wider uppercase text-[#69BEEF]">
                  {item.step}
                </p>
                <p className="mt-1 text-base font-[family-name:var(--font-poppins)] font-semibold text-[#232323]">
                  {item.title}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-10 text-center text-xs italic text-slate-400">
            *Seluruh proses dilakukan secara online
          </p>
        </section>

        {/* CTA FOOTER (TOMBOL DAFTAR SEKARANG LANGSUNG KE LINK PERTAMA) */}
        <footer id="daftar" className="px-6 pb-14">
          <div className="rounded-3xl bg-[#F7F4F2] border border-slate-200/60 px-6 py-10 text-center">
            <h2 className="text-2xl font-[family-name:var(--font-poppins)] font-bold text-[#232323]">
              Ready to Build?
            </h2>
            <p className="mt-3 text-sm text-slate-500 leading-relaxed">
              Bergabung dengan BetterLife dan bangun masa depan kesehatan mental.
            </p>

            <div className="mt-7">
              <a
                href={LINK_BITLY_PENDAFTARAN}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-4 rounded-xl bg-[#232323] text-white font-[family-name:var(--font-poppins)] font-semibold text-sm hover:bg-black transition shadow-sm"
              >
                Daftar Sekarang
              </a>
            </div>

            {/* Logo Footer (Berbeda dari Logo Utama) */}
            <div className="mt-10 flex justify-center">
              <img
                src="/logo-footer.png"
                alt="BetterLife Footer Logo"
                className="h-12 w-auto object-contain"
              />
            </div>

            <p className="mt-4 text-xs text-slate-400">
              © 2026 BetterLife Platform. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}