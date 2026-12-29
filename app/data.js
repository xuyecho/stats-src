// NusaData — the numbers behind the site.
//
// Every figure here is a real published figure, each with its source and
// reference period. Main source: Badan Pusat Statistik (BPS), via its Berita
// Resmi Statistik releases and the publication Statistik Indonesia. Other
// sources are named where they are used (APJII for internet users). Figures
// are the latest available at the time this site was built (November 2026):
// full-year 2025 figures released by BPS in early 2026, and 2025 mid-year
// population figures. Nothing here is invented, rounded beyond the source,
// or fetched from the network — the site is fully offline.

export const META = {
  siteName: 'NusaData',
  country: 'Indonesia',
  updated: '26 November 2026',
  note: 'Angka terbaru yang dirilis BPS hingga November 2026.',
};

// ---- Headline indicators (Beranda) ---------------------------------------
// value: display string. delta: change vs the previous comparable period.
// source: short source label shown under the card. detail: one-line context.
export const HEADLINES = [
  {
    id: 'penduduk',
    label: 'Penduduk',
    value: '284,44 jt',
    unit: 'jiwa',
    delta: '+1,09% per tahun',
    detail: 'Pertengahan 2025 — negara ke-4 terpadat di dunia.',
    source: 'BPS, proyeksi penduduk pertengahan 2025',
    route: '#/penduduk',
  },
  {
    id: 'pdb',
    label: 'PDB 2025',
    value: 'Rp23.821 T',
    unit: 'harga berlaku',
    delta: '+5,11% (yoy)',
    detail: 'PDB per kapita Rp83,7 juta atau US$5.083.',
    source: 'BPS, PDB 2025 (rilis Feb 2026)',
    route: '#/ekonomi',
  },
  {
    id: 'inflasi',
    label: 'Inflasi 2025',
    value: '2,92%',
    unit: 'tahun kalender',
    delta: 'dalam sasaran 2,5% ±1%',
    detail: 'Inflasi 2024 sebesar 1,57%; 2023 sebesar 2,61%.',
    source: 'BPS, IHK 2025',
    route: '#/ekonomi',
  },
  {
    id: 'pengangguran',
    label: 'Pengangguran Terbuka',
    value: '4,85%',
    unit: 'Agustus 2025',
    delta: '7,46 juta orang',
    detail: 'Turun dari 4,91% pada Agustus 2024.',
    source: 'BPS, Sakernas Agustus 2025',
    route: '#/kerja',
  },
  {
    id: 'kemiskinan',
    label: 'Penduduk Miskin',
    value: '8,25%',
    unit: 'September 2025',
    delta: '23,36 juta orang',
    detail: 'Turun dari 8,57% pada September 2024.',
    source: 'BPS, Susenas September 2025',
    route: '#/penduduk',
  },
  {
    id: 'ipm',
    label: 'Indeks Pembangunan Manusia',
    value: '75,90',
    unit: 'tahun 2025',
    delta: '+0,88 poin',
    detail: 'Kategori tinggi; 2024 sebesar 75,02.',
    source: 'BPS, IPM 2025',
    route: '#/penduduk',
  },
];

// ---- Economic growth: GDP growth, % yoy ---------------------------------
export const GDP_GROWTH = {
  title: 'Pertumbuhan ekonomi (PDB, % yoy)',
  years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
  values: [5.03, 5.07, 5.17, 5.02, -2.07, 3.7, 5.31, 5.05, 5.03, 5.11],
  unit: '%',
  source: 'BPS, PDB harga konstan 2010',
  note: '2020 terkontraksi −2,07% karena pandemi COVID-19; sejak 2022 pertumbuhan kembali di atas 5%.',
};

// ---- GDP level: nominal GDP and per capita --------------------------------
export const GDP_LEVEL = [
  { year: 2020, nominal: 15443.4, perCapitaRp: null, perCapitaUsd: null },
  { year: 2021, nominal: 16976.7, perCapitaRp: null, perCapitaUsd: null },
  { year: 2022, nominal: 19588.5, perCapitaRp: 71.0, perCapitaUsd: null },
  { year: 2023, nominal: 20892.4, perCapitaRp: 75.0, perCapitaUsd: null },
  { year: 2024, nominal: 22139.0, perCapitaRp: 78.6, perCapitaUsd: 4960 },
  { year: 2025, nominal: 23821.1, perCapitaRp: 83.7, perCapitaUsd: 5083 },
];
// nominal: Rp triliun, harga berlaku. perCapitaRp: Rp juta. perCapitaUsd: US$.
// Per-capita figures are shown only for years BPS published them in the
// releases quoted on this site; other cells show "—". Source: BPS, PDB.

// ---- Inflation: calendar-year yoy, % --------------------------------------
export const INFLATION = {
  title: 'Inflasi tahun kalender (yoy, %)',
  years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
  values: [3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57, 2.92],
  unit: '%',
  source: 'BPS, Indeks Harga Konsumen',
  note: 'Inflasi 2022 melonjak ke 5,51% setelah penyesuaian harga BBM; 2024–2025 kembali ke kisaran sasaran Bank Indonesia (2,5% ± 1%).',
};

// ---- Trade: exports and imports, US$ billion ------------------------------
export const TRADE = {
  title: 'Ekspor dan impor barang (US$ miliar)',
  years: [2020, 2021, 2022, 2023, 2024, 2025],
  exports: [163.19, 231.61, 291.9, 258.82, 266.53, 282.91],
  imports: [141.57, 196.2, 237.52, 221.89, 235.2, 241.86],
  source: 'BPS, Statistik Perdagangan Luar Negeri',
  note: 'Neraca perdagangan surplus 68 bulan beruntun sejak Mei 2020; surplus 2025 sebesar US$41,05 miliar, rekor tahunan.',
};

export const TRADE_2025 = {
  exports: 282.91,
  exportsGrowth: 6.15,
  imports: 241.86,
  importsGrowth: 2.83,
  surplus: 41.05,
  nonOilExports: 269.84,
  oilExports: 13.07,
  destinations: [
    { country: 'Tiongkok', value: 64.82 },
    { country: 'Amerika Serikat', value: 30.96 },
    { country: 'India', value: 18.32 },
  ],
  destinationsNote: 'Tiga tujuan ekspor nonmigas terbesar 2025 menurut BPS.',
};

// ---- Population: census / survey points, million --------------------------
export const POPULATION = {
  title: 'Jumlah penduduk (juta jiwa)',
  years: [2010, 2015, 2020, 2025],
  values: [237.64, 255.18, 270.2, 284.67],
  unit: 'juta jiwa',
  source: 'BPS, Sensus Penduduk 2010 & 2020, SUPAS 2015 & 2025',
  note: 'Laju pertumbuhan melambat: 1,08% per tahun (2020–2025) dari 1,10% (2015–2020). 55,65% penduduk tinggal di Pulau Jawa.',
};

// Generational shares, SUPAS 2025 (% of population). Only the two largest
// cohorts were published as shares; the rest is shown as one remainder bar
// (100% minus the two published shares), so nothing here is estimated.
export const GENERATIONS = [
  { name: 'Gen Z (lahir 1997–2012)', share: 24.93 },
  { name: 'Milenial (lahir 1981–1996)', share: 24.34 },
  { name: 'Generasi lainnya (Gen X, Boomer, dst.)', share: 50.73 },
];

// ---- Provinces: population mid-2025 projection, million -------------------
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 50.35, share: 17.7 },
  { name: 'Jawa Timur', pop: 41.81, share: 14.7 },
  { name: 'Jawa Tengah', pop: 38.49, share: 13.5 },
  { name: 'Sumatera Utara', pop: 15.59, share: 5.5 },
  { name: 'Banten', pop: 12.59, share: 4.4 },
  { name: 'DKI Jakarta', pop: 10.56, share: 3.7 },
  { name: 'Sulawesi Selatan', pop: 9.36, share: 3.3 },
  { name: 'Lampung', pop: 9.32, share: 3.3 },
  { name: 'Sumatera Selatan', pop: 9.03, share: 3.2 },
  { name: 'Riau', pop: 7.01, share: 2.5 },
];
// Source: BPS, proyeksi penduduk pertengahan 2025 (Statistik Indonesia 2025).
// Shares are of the national 284,44 juta.

// ---- Poverty: March series, % ----------------------------------------------
export const POVERTY = {
  title: 'Persentase penduduk miskin, Maret (% )',
  years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
  values: [10.7, 10.12, 9.82, 9.22, 9.78, 9.71, 9.57, 9.36, 9.03, 8.47],
  unit: '%',
  source: 'BPS, Susenas Maret',
  note: 'September 2025: 8,25% (23,36 juta orang). Kemiskinan ekstrem Maret 2025: 0,85% (2,38 juta orang).',
};

// ---- Gini ratio, March series ----------------------------------------------
export const GINI = {
  title: 'Gini ratio, Maret',
  years: [2020, 2021, 2022, 2023, 2024, 2025],
  values: [0.381, 0.384, 0.381, 0.379, 0.379, 0.375],
  unit: 'indeks 0–1',
  source: 'BPS, Susenas Maret',
  note: 'September 2025: 0,363. Tertinggi antarprovinsi (Sep 2025): Papua Selatan 0,426; terendah: Kep. Bangka Belitung 0,214.',
};

// ---- Human development -----------------------------------------------------
export const HDI = {
  title: 'Indeks Pembangunan Manusia',
  years: [2020, 2021, 2022, 2023, 2024, 2025],
  values: [72.81, 73.16, 73.77, 74.39, 75.02, 75.9],
  unit: 'indeks',
  source: 'BPS, IPM',
  components2024: [
    { name: 'Umur harapan hidup saat lahir', value: '74,15 tahun' },
    { name: 'Harapan lama sekolah', value: '13,21 tahun' },
    { name: 'Rata-rata lama sekolah (25 th+)', value: '8,85 tahun' },
    { name: 'Pengeluaran riil per kapita/thn', value: 'Rp12,34 juta' },
  ],
  note: 'Kategori “tinggi” (70–80) sejak 2021. IPM 2025 naik 0,88 poin dari 2024.',
};

// ---- Labour: open unemployment rate, August series, % -----------------------
export const UNEMPLOYMENT = {
  title: 'Tingkat pengangguran terbuka, Agustus (%)',
  years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
  values: [5.61, 5.5, 5.34, 5.23, 7.07, 6.49, 5.86, 5.32, 4.91, 4.85],
  unit: '%',
  source: 'BPS, Sakernas Agustus',
  note: 'Agustus 2025: 7,46 juta penganggur; TPAK 70,59%; pekerja informal 57,80% (84,58 juta orang); upah rata-rata buruh Rp3,33 juta/bulan; setengah penganggur 7,91% (11,60 juta orang).',
};

export const LABOUR_2025 = [
  { label: 'Tingkat partisipasi angkatan kerja', value: '70,59%', note: 'Dari penduduk usia kerja, Agustus 2025' },
  { label: 'Pekerja penuh waktu', value: '67,32%', note: 'Bekerja ≥35 jam/minggu' },
  { label: 'Pekerja paruh waktu', value: '24,77%', note: 'Bekerja <35 jam/minggu' },
  { label: 'Pekerja informal', value: '57,80%', note: '84,58 juta orang' },
  { label: 'Setengah penganggur', value: '7,91%', note: '11,60 juta orang, <35 jam & mencari kerja' },
  { label: 'Upah rata-rata buruh', value: 'Rp3,33 jt/bln', note: 'Agustus 2025' },
];

// ---- Society extras ---------------------------------------------------------
export const SOCIETY = [
  {
    label: 'Pengguna internet',
    value: '221,56 jt',
    detail: '79,5% penduduk memakai internet (2024).',
    source: 'APJII, Survei Penetrasi Internet 2024',
  },
  {
    label: 'Wisatawan mancanegara',
    value: '13,90 jt',
    detail: 'Kunjungan 2024, naik 19,05% dari 2023.',
    source: 'BPS, Statistik Pariwisata 2024',
  },
  {
    label: 'Penduduk usia produktif',
    value: '68,94%',
    detail: 'Usia 15–64 tahun (SUPAS 2025) — bonus demografi.',
    source: 'BPS, SUPAS 2025',
  },
  {
    label: 'Penduduk lansia (60+)',
    value: '11,97%',
    detail: 'Melewati ambang 10% — Indonesia menuju ageing society.',
    source: 'BPS, SUPAS 2025',
  },
];

// ---- Latest releases --------------------------------------------------------
export const RELEASES = [
  { date: '5 Feb 2026', title: 'Pertumbuhan Ekonomi 2025: 5,11% (yoy)', source: 'BPS' },
  { date: '2 Feb 2026', title: 'Neraca Perdagangan 2025 surplus US$41,05 miliar', source: 'BPS' },
  { date: '5 Feb 2026', title: 'Gini Ratio September 2025: 0,363', source: 'BPS' },
  { date: '5 Nov 2025', title: 'Keadaan Ketenagakerjaan Agustus 2025: TPT 4,85%', source: 'BPS' },
  { date: 'Nov 2025', title: 'IPM 2025: 75,90, naik 0,88 poin', source: 'BPS' },
  { date: 'Feb 2026', title: 'Kemiskinan September 2025: 8,25%', source: 'BPS' },
];

// ---- Sources page ------------------------------------------------------------
export const SOURCES = [
  {
    name: 'Badan Pusat Statistik (BPS)',
    urlText: 'bps.go.id',
    items: [
      'Berita Resmi Statistik: PDB 2025 (5 Feb 2026); Perdagangan Luar Negeri 2025 (2 Feb 2026); Ketenagakerjaan Agustus 2025 (5 Nov 2025); Kemiskinan September 2025; Gini Ratio September 2025 (5 Feb 2026); IPM 2025.',
      'Publikasi: Statistik Indonesia 2025; Survei Penduduk Antar Sensus (SUPAS) 2025.',
      'Survei: Sakernas, Susenas, Survei Biaya Hidup (IHK).',
    ],
  },
  {
    name: 'Bank Indonesia',
    urlText: 'bi.go.id',
    items: ['Sasaran inflasi 2,5% ± 1% yang dipakai sebagai pembanding pada halaman Ekonomi.'],
  },
  {
    name: 'APJII (Asosiasi Penyelenggara Jasa Internet Indonesia)',
    urlText: 'apjii.or.id',
    items: ['Survei Penetrasi Internet Indonesia 2024: 221,56 juta pengguna.'],
  },
];

export const ABOUT = {
  title: 'Tentang NusaData',
  paragraphs: [
    'NusaData adalah situs statistik independen tentang Indonesia — bukan situs resmi Badan Pusat Statistik. Situs ini merangkum angka-angka resmi yang sudah dipublikasikan, lengkap dengan sumber dan periode acuannya, agar siapa pun bisa menemukan gambaran Indonesia dalam hitungan detik.',
    'Semua angka di situs ini berasal dari publikasi resmi (terutama BPS) dan ditampilkan apa adanya, termasuk periode dan catatan metodologinya. Jika sebuah angka memakai proyeksi atau pembanding, hal itu ditulis di tempat angka itu tampil.',
    'Situs ini berjalan sepenuhnya offline: tidak ada permintaan jaringan, tidak ada pelacak, dan semua data tersimpan di dalam berkas situs ini sendiri.',
  ],
};

export function formatId(n, decimals = 2) {
  return n.toLocaleString('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}
