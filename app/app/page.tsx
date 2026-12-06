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
  shortDesc?: string;
  quote?: string;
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
    items: string[];
  };
}

const divisions: DivisionItem[] = [
  {
    id: "partner-relations-qa",
    title: "Partner Relations & Quality Assurance",
    shortDesc: "Kemitraan Ahli, Standarisasi Mutu, dan Kepatuhan Layanan",
    quote: '"SPESIFIKASI TANGGUNG JAWAB & KRITERIA"',
    icon: ShieldCheck,
    respLabel: "TANGGUNG JAWAB UTAMA",
    reqLabel: "KRITERIA WAJIB",
    responsibilities: [
      "Scouting & Onboarding: Melakukan mapping, pendekatan, dan seleksi ketat terhadap Psikolog Klinis dan Life Coach potensial yang berintegritas dan memiliki keahlian dalam bidangnya.",
      "Kepatuhan & Kontrak: Memastikan seluruh mitra melengkapi dokumen legalitas (SIP/sertifikasi) dan menandatangani Perjanjian Kerja Sama (PKS) yang sah dan sesuai standar.",
      "Relationship Management: Menjadi titik kontak utama bagi mitra ahli, membangun komunikasi yang suportif dan profesional.",
      "Performance & Quality Control: Memantau kepatuhan jadwal, standar layanan, dan efektivitas sesi (berdasarkan feedback pengguna dan data AI) untuk menjaga kualitas tinggi yang dijanjikan BetterLife.",
      "Admin & Revenue Sharing: Mengelola administrasi penjadwalan mitra dan memverifikasi data sesi agar proses revenue sharing (bagi hasil) berjalan akurat dan tepat waktu.",
    ],
    requirements: [
      "Pendidikan minimal S1 Psikologi (untuk memahami latar belakang mitra) atau jurusan komunikasi/manajemen dengan peminatan SDM/kemitraan.",
      "Memiliki pengalaman kerja riil 1–2 tahun dalam bidang partnership, talent acquisition, atau community relations.",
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
    shortDesc: "Praktisi Ahli untuk Sesi Individu, Perusahaan, dan Program",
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
      items: [
        "Skema bagi hasil, tarif penugasan, dan insentif khusus diterapkan secara transparan berdasarkan hasil evaluasi seleksi, kategori keahlian/grading, serta jenis layanan atau paket proyek, dan akan dijelaskan secara rinci pada tahap interview/onboarding.",
      ],
    },
    plusPoints: [
      "Memiliki pengalaman di bidang Yoga/Meditasi lebih diminati dan menjadi nilai plus",
    ],
  },
  {
    id: "marketing-brand-community",
    title: "Marketing, Brand & Community",
    shortDesc:
      "Akuisisi Pengguna & Expert Partner, Arah Brand & Komunitas",
    quote:
      '"Menggerakkan pertumbuhan akuisisi pengguna dan expert partner, menjaga konsistensi arah brand, serta membangun ruang komunitas yang suportif"',
    icon: Megaphone,
    respLabel: "TANGGUNG JAWAB",
    reqLabel: "KRITERIA WAJIB",
    responsibilities: [
      "Menyusun dan mengeksekusi kampanye pemasaran digital, edukasi, dan aktivasi untuk mendorong pendaftaran pengguna (BTC) maupun expert partner.",
      "Menjaga konsistensi brand messaging, tone of voice, narasi kisah/testimoni BTC & BTB (termasuk kepekaan/persetujuan publikasi), serta keselarasan arah komunikasi brand di kanal publik.",
      "Mengelola dan mengaktifkan komunitas agar tetap relevan, aman, dan berdaya.",
      "Memberikan arahan konten/narasi kepada Design Team untuk produksi aset visual & video, serta berkoordinasi dengan Corporate & Partnership terkait kampanye/aktivasi yang menyentuh mitra institusi atau korporasi.",
    ],
    requirements: [
      "Memahami strategi kampanye digital, brand messaging, komunikasi publik, dan pengelolaan komunitas.",
      "Mampu menyusun pesan yang empatik, jelas, dan selaras dengan isu mental health.",
      "Inisiatif, adaptif, rapi dalam koordinasi lintas tim, dan terbiasa memantau performa kampanye secara terukur.",
    ],
    aiWorkflow: [
      "Riset audiens, tren kampanye & ide sudut pandang konten",
      "Penyusunan copywriting, messaging & skrip/narasi kampanye",
      "Pemantauan performa kampanye & community engagement",
    ],
    plusPoints: [
      "Pengalaman mengelola kampanye akuisisi pengguna/komunitas di wellness, mental health, atau produk digital",
      "Terbiasa mengkurasi cerita/testimoni yang sensitif secara etika dan empatik",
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
      "Mengatur alur operasional layanan harian, penjadwalan, dan koordinasi administratif antara pengguna, tim, dan mitra layanan.",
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
    id: "people-organizational-support",
    title: "People & Organizational Support",
    shortDesc:
      "Mengelola rekrutmen tim internal, administrasi kepegawaian, budaya kerja berbasis kesehatan mental (mental wellbeing culture), dan pengembangan kompetensi internal",
    icon: Users,
    respLabel: "TANGGUNG JAWAB",
    reqLabel: "KRITERIA WAJIB",
    responsibilities: [
      "Menjalankan proses rekrutmen tim internal secara end-to-end (sourcing, screening, jadwal interview, hingga onboarding).",
      "Mengelola database kepegawaian, kontrak kerja, absensi, dan dokumen administrasi tim secara rapi dan rahasia.",
      "Merancang serta menjaga implementasi budaya kerja sehat (mental wellbeing culture) melalui check-in berkala dan aktivitas penguatan tim.",
      "Memfasilitasi program pengembangan kompetensi internal (learning & development) serta evaluasi kinerja rutin.",
      "Mengelola dukungan operasional harian, koordinasi virtual office/ruang kerja hybrid, serta pengadaan kebutuhan kerja berbasis prinsip lean dan asset-light.",
    ],
    requirements: [
      "Pendidikan dari jurusan Psikologi, Manajemen SDM, Administrasi Bisnis, atau bidang relevan.",
      "Memiliki komunikasi interpersonal yang empatik, terstruktur, dan mampu menjaga kerahasiaan data (confidentiality).",
      "Terbiasa bekerja secara remote-first atau hybrid dengan manajemen waktu dan administrasi digital yang rapi (Google Workspace / Notion).",
      "Memiliki ketertarikan kuat pada isu kesehatan mental dan pengembangan organisasi startup yang dinamis.",
    ],
    aiWorkflow: [
      "Screening & Recruitment Automation: Memanfaatkan AI untuk menyusun job description, menyaring CV berdasarkan matriks kompetensi, dan merangkum catatan hasil interview.",
      "HR Administration & SOP Drafting: Menggunakan AI untuk menyusun draf kontrak, SOP onboarding, kebijakan internal, serta template komunikasi kepegawaian secara cepat.",
      "Culture & Engagement Insights: Mengolah hasil survei kepuasan dan wellbeing check-in tim menggunakan AI untuk memetakan kebutuhan dukungan atau pelatihan internal.",
    ],
    plusPoints: [
      "Memiliki pengalaman mengelola rekrutmen, organisasi, atau administrasi SDM di startup atau komunitas.",
      "Memahami dasar-dasar ketenagakerjaan di Indonesia (PKWT, perjanjian kerja sama/freelance).",
      "Terbiasa menggunakan tools produktivitas modern seperti Notion, Airtable, atau Trello untuk pelacakan kandidat (ATS sederhana).",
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
    quote: '"Visual Story & Clarity of Idea"',
    icon: PenTool,
    respLabel: "TANGGUNG JAWAB",
    reqLabel: "KRITERIA WAJIB",
    responsibilities: [
      "Eksekusi layout visual pitch deck berdasarkan arahan konten & narasi tim terkait",
      "Editing video kampanye, testimoni/cerita BTB & BTC, dan materi dokumentasi yang empatik serta menyentuh emosi",
      "Pembuatan aset visual kampanye, konten media sosial, dan materi pendukung sesuai brand guideline",
      "Penyusunan sketsa/konsep visual antarmuka & materi program bersama tim produk/teknologi",
      "Menyederhanakan informasi atau ide kompleks menjadi visual dan video yang jelas serta mudah dipahami",
    ],
    requirements: [
      "Menguasai PPT / Google Slides / Figma serta tools editing visual & video (seperti CapCut / Premiere Pro / DaVinci / Canva)",
      "Visual & video storytelling yang kuat, peka ritme emosi, dan rapi dalam menata hierarki informasi",
      "Iteratif, cepat dalam revisi, dan konsisten mengikuti brand guideline",
      "Sensitif terhadap isu mental health serta menjaga kepekaan cerita audiens/klien",
    ],
    aiWorkflow: [
      "Generasi ide visual & konsep storyline/shot video",
      "Pembuatan moodboard & referensi pacing/warna",
      "Eksplorasi layout & cut alternatif",
    ],
    plusPoints: [
      "Pernah mengedit video cerita/testimoni/kampanye yang bernuansa emosional atau mental health",
      "Terbiasa bekerja cepat dalam sprint eksekusi dengan brand guideline yang sudah ada",
    ],
  },
  {
    id: "finance",
    title: "Finance",
    shortDesc: "Kontrol Anggaran & Kas",
    icon: PieChart,
    respLabel: "TANGGUNG JAWAB",
    reqLabel: "KRITERIA & KOMPETENSI KANDIDAT FINANCE",
    responsibilities: [
      "Mengelola realisasi anggaran per fase (milestone-based budgeting) agar pengeluaran terkunci pada kesiapan deliverable di roadmap, bukan sekadar kalender.",
      "Menjaga likuiditas, cash reserve, operating cash buffer, dan runway perusahaan dengan prinsip capital efficiency.",
      "Memantau burn rate dan memastikan tidak terjadi pembengkakan biaya operasional (overhead).",
      "Mengelola alur penagihan dan penerimaan pembayaran BTC (pembayaran penuh di muka) serta BTB (skema DP dan pelunasan berbasis milestone/termin kontrak).",
      "Melakukan rekonsiliasi transaksi dan potongan biaya payment gateway secara berkala.",
      "Menghitung dan memverifikasi pembagian pendapatan (revenue sharing) untuk layanan online dan offline, serta memproses payout manual ke psikolog/Expert Partner dengan akurat.",
      "Mengelola administrasi penggajian tim inti, manajemen, dan staf operasional sesuai tahapan rekrutmen dan evaluasi KPI tahunan.",
      "Memastikan kepatuhan perpajakan perusahaan dan mitra (PPh 21, PPh 23, PPN sesuai ketentuan) serta administrasi BPJS.",
      "Menyusun pencatatan akuntansi berbasis akrual (standar PSAK), laporan keuangan bulanan/tahunan, serta laporan transparansi berkala untuk jajaran direksi, komisaris, dan investor.",
      "Memantau struktur biaya langsung (COGS), efisiensi biaya venue/operasional program, serta rasio kesehatan unit economics pada segmen BTC maupun BTB.",
      "Menjadi penjaga single source of truth data keuangan lintas divisi dan menyederhanakan analisis angka menjadi rekomendasi keputusan bisnis yang rasional bagi CEO dan tim non-finance.",
    ],
    requirements: [
      "Memahami siklus akuntansi berbasis akrual (PSAK), perpajakan badan/mitra, dan pengelolaan payroll.",
      "Terbiasa melakukan rekonsiliasi transaksi digital (payment gateway), pengelolaan arus kas (cashflow), dan kontrol anggaran berbasis milestone.",
      "Teliti dalam verifikasi invoicing BTB, perhitungan revenue sharing, dan administrasi kontrak pembayaran.",
      "Mampu mengolah data keuangan menjadi laporan yang ringkas, jelas, dan mudah dipahami oleh manajemen maupun investor.",
    ],
    subSections: [
      {
        heading: "Budget & Cash Management",
        groups: [
          {
            label: "Fokus Kerja",
            items: [
              "Mengelola realisasi anggaran per fase (milestone-based budgeting) agar pengeluaran terkunci pada kesiapan deliverable di roadmap, bukan sekadar kalender.",
              "Menjaga likuiditas, cash reserve, operating cash buffer, dan runway perusahaan dengan prinsip capital efficiency.",
              "Memantau burn rate dan memastikan tidak terjadi pembengkakan biaya operasional (overhead).",
            ],
          },
        ],
      },
      {
        heading: "Operasional Pendapatan & Pembayaran Mitra (Revenue & Payout Operations)",
        groups: [
          {
            label: "Fokus Kerja",
            items: [
              "Mengelola alur penagihan dan penerimaan pembayaran BTC (pembayaran penuh di muka) serta BTB (skema DP dan pelunasan berbasis milestone/termin kontrak).",
              "Melakukan rekonsiliasi transaksi dan potongan biaya payment gateway secara berkala.",
              "Menghitung dan memverifikasi pembagian pendapatan (revenue sharing) untuk layanan online dan offline, serta memproses payout manual ke psikolog/Expert Partner dengan akurat.",
            ],
          },
        ],
      },
      {
        heading: "Penggajian, Pajak & Pelaporan Keuangan (Payroll, Tax & Financial Reporting)",
        groups: [
          {
            label: "Fokus Kerja",
            items: [
              "Mengelola administrasi penggajian tim inti, manajemen, dan staf operasional sesuai tahapan rekrutmen dan evaluasi KPI tahunan.",
              "Memastikan kepatuhan perpajakan perusahaan dan mitra (PPh 21, PPh 23, PPN sesuai ketentuan) serta administrasi BPJS.",
              "Menyusun pencatatan akuntansi berbasis akrual (standar PSAK), laporan keuangan bulanan/tahunan, serta laporan transparansi berkala untuk jajaran direksi, komisaris, dan investor.",
            ],
          },
        ],
      },
      {
        heading: "Pengawasan Unit Economics & Audit Internal",
        groups: [
          {
            label: "Fokus Kerja",
            items: [
              "Memantau struktur biaya langsung (COGS), efisiensi biaya venue/operasional program, serta rasio kesehatan unit economics pada segmen BTC maupun BTB.",
              "Menjadi penjaga single source of truth data keuangan lintas divisi dan menyederhanakan analisis angka menjadi rekomendasi keputusan bisnis yang rasional bagi CEO dan tim non-finance.",
            ],
          },
        ],
      },
    ],
    plusPoints: [],
  },
  {
    id: "business-strategy",
    title: "Corporate & Partnership",
    shortDesc: "Kemitraan Korporasi, Institusi & Relasi Investor",
    icon: TrendingUp,
    respLabel: "TANGGUNG JAWAB",
    reqLabel: "KRITERIA WAJIB",
    responsibilities: [
      "Menjalankan corporate sales, account management, dan koordinasi program korporasi untuk akuisisi serta retensi klien BTB.",
      "Mengembangkan kemitraan strategis dengan perusahaan, sekolah, kampus, pemerintah, dan komunitas.",
      "Mengelola komunikasi, pembaruan progres (investor update), serta kesiapan materi/data pendukung bagi investor.",
      "Mengawal pipeline kemitraan, klien korporasi, dan relasi investor secara terukur sesuai target bisnis.",
    ],
    requirements: [
      "Kuat di partnership, relasi korporasi/institusi, negosiasi, dan pengelolaan akun (account management).",
      "Mampu berkomunikasi secara profesional, terstruktur, dan kredibel dengan stakeholder eksternal maupun investor.",
      "Paham metrik bisnis & kemitraan (pipeline, konversi, retensi, nilai kerja sama, dan indikator pertumbuhan).",
      "Rapi dalam pencatatan/pelaporan, adaptif, dan berorientasi pada target.",
    ],
    aiWorkflow: [
      "Partnership, corporate & investor lead research",
      "Proposal, pitch deck, investor update & account brief drafting",
      "Partnership, BTB & investor outreach tracking",
    ],
    plusPoints: [
      "Pengalaman di B2B sales, business development, partnership, atau investor relations",
      "Memiliki jaringan korporasi, sekolah/kampus, institusi, komunitas, atau ekosistem investor",
    ],
  },
  {
    id: "system-it",
    title: "IT Internal",
    shortDesc: "Platform Terintegrasi dan Keamanan Sistem",
    icon: Terminal,
    respLabel: "TANGGUNG JAWAB UTAMA",
    reqLabel: "KUALIFIKASI WAJIB",
    responsibilities: [
      "Mengembangkan, memelihara, dan mengoptimalkan platform web terintegrasi untuk alur BTC (individu), BTB (perusahaan/klien), Expert Partner Portal, dan Admin Dashboard (mencakup assessment, auto scoring, auto matching, penjadwalan/sesi, voucher corporate, batch onboarding, serta pencatatan layanan dan transaksi)",
      "Mengelola dan mengintegrasikan alur backend, basis data, API, serta layanan pendukung seperti pembayaran digital, notifikasi email/WhatsApp, dan tautan pertemuan daring",
      "Menjaga keamanan sistem, kerahasiaan data pengguna, pembatasan hak akses berbasis peran (role-based access control), serta pencatatan aktivitas sistem (audit trail)",
      "Melakukan monitoring, troubleshooting, pemeliharaan rutin, pembaruan fitur bertahap, serta penyusunan dokumentasi teknis dan handover internal agar sistem mudah dikelola jangka panjang",
    ],
    requirements: [
      "Memahami pengembangan aplikasi web modern secara menyeluruh (frontend dan backend), termasuk alur data, API, dan pengelolaan basis data",
      "Memiliki pemahaman dasar hingga menengah terkait keamanan aplikasi, autentikasi, otorisasi peran pengguna, dan perlindungan data",
      "Terbiasa melakukan debugging, pengujian alur sistem, version control, dan deployment aplikasi web secara rapi",
      "Mampu menerjemahkan kebutuhan alur bisnis/operasional menjadi fitur sistem yang stabil dan terukur",
    ],
    subSections: [
      {
        heading: "Pola Kerja & Ekspektasi",
        groups: [
          {
            label: "Prinsip Kerja",
            items: [
              "Berorientasi pada operasional berkelanjutan, stabilitas sistem, dan perbaikan iteratif, bukan sekadar penyelesaian proyek satu kali",
              "Mampu bekerja secara terstruktur, mandiri, dan kolaboratif dalam tim yang ramping (lean) dengan prioritas yang jelas sesuai fase pengembangan produk",
              "Menjunjung tinggi akurasi, keandalan sistem, dan kerahasiaan data sensitif pengguna",
            ],
          },
        ],
      },
    ],
    aiWorkflow: [
      "Mampu memanfaatkan AI tools secara efektif untuk mempercepat coding, refactoring, analisis error/debugging, pengujian, dan penyusunan dokumentasi teknis",
      "Menerapkan pendekatan AI-assisted yang tetap menjaga kualitas kode, keamanan data, dan kesederhanaan arsitektur sesuai prioritas fase produk",
    ],
    plusPoints: [
      "Berpengalaman membangun dashboard multi-peran (admin/partner/user) dan sistem reservasi/penjadwalan atau asesmen daring",
      "Berpengalaman mengintegrasikan payment gateway (seperti Xendit), webhook, atau layanan notifikasi/perpesanan (seperti WhatsApp API)",
      "Memahami arsitektur modular, konfigurasi cloud/server, serta praktik terbaik keamanan dan privasi data aplikasi",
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
  "Berkomitmen untuk memberi prioritas khusus pada Proyek Kesehatan Mental yang sedang digarap (khusus bagi kandidat yang memiliki pekerjaan di tempat lain).",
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
    const isOpening = openDivisionId !== id;
    setOpenDivisionId(isOpening ? id : null);

    if (isOpening) {
      window.setTimeout(() => {
        const cardEl = document.getElementById(id);
        if (!cardEl) return;

        const topOffset = 16;
        const targetY =
          cardEl.getBoundingClientRect().top + window.scrollY - topOffset;

        window.scrollTo({
          top: Math.max(0, targetY),
          behavior: "smooth",
        });
      }, 220);
    }
  };

  return (
    /* LATAR PALING BELAKANG: WARNA KREM (#F7F4F2) SESUAI SOP */
    <div
      style={{ backgroundColor: "#F7F4F2", overflowAnchor: "none" }}
      className="min-h-screen w-full text-[#232323] font-[family-name:var(--font-inter)] font-normal antialiased"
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
                    className={`rounded-2xl border transition-colors duration-300 overflow-hidden ${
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
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-300 ${
                            isOpen
                              ? "bg-[#69BEEF] text-white"
                              : "bg-[#BCF2F6]/60 text-[#69BEEF]"
                          }`}
                        >
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <h3
                            className={`font-[family-name:var(--font-poppins)] font-semibold text-[15px] transition-colors duration-300 ${
                              isOpen
                                ? "text-[#69BEEF]"
                                : "text-[#232323] group-hover:text-[#69BEEF]"
                            }`}
                          >
                            {div.title}
                          </h3>
                          {div.shortDesc && (
                            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                              {div.shortDesc}
                            </p>
                          )}
                        </div>
                      </div>

                      <div
                        className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isOpen
                            ? "bg-[#69BEEF]/10 border-[#69BEEF]/40 text-[#69BEEF] rotate-180"
                            : "bg-white border-slate-100 text-slate-400 group-hover:text-[#69BEEF] group-hover:border-[#69BEEF]/40"
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </button>

                    {/* Rincian Divisi dengan Transisi Accordion Mulus */}
                    <div
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0 pointer-events-none"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-4 pb-6 pt-3 border-t border-slate-100 bg-white">
                          {div.quote && (
                            <p className="text-[14px] font-[family-name:var(--font-poppins)] font-semibold text-[#69BEEF] leading-relaxed">
                              {div.quote}
                            </p>
                          )}

                          {/* Tanggung Jawab / Fokus Peran */}
                          <div className={div.quote ? "mt-5" : "mt-1"}>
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
                              <ul className="mt-2 space-y-1.5 text-[13px] text-slate-700 leading-relaxed">
                                {div.noteBox.items.map((noteItem) => (
                                  <li
                                    key={noteItem}
                                    className="flex items-start gap-2.5"
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#69BEEF] mt-2 shrink-0" />
                                    <span>{noteItem}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* Nilai Tambah */}
                          {div.plusPoints.length > 0 && (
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
                          )}
                        </div>
                      </div>
                    </div>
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
              standar UMR Jakarta Selatan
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
          <p className="mt-1.5 text-center text-xs italic text-slate-400">
            *Batas registrasi: 24 Desember 2026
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
