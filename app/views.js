// NusaData views — one function per page. Each view returns HTML; its mount
// runs after the HTML is in the document and draws the charts and wires the
// controls (toggles, sorting, search). All controls do real work: a toggle
// redraws its chart, a column header re-sorts its table, the search box
// filters its rows live.

import {
  META, HEADLINES, GDP_GROWTH, GDP_LEVEL, INFLATION, TRADE, TRADE_2025,
  POPULATION, GENERATIONS, PROVINCES, POVERTY, GINI, HDI, UNEMPLOYMENT,
  LABOUR_2025, SOCIETY, RELEASES, SOURCES, ABOUT, formatId,
} from './data.js';
import { drawBarChart, drawLineChart, drawGroupedBars, drawHBarChart, drawDonut } from './charts.js';

const fmtPct = (v) => `${String(v).replace('.', ',')}%`;
const fmtNum = (v) => formatId(v, v % 1 === 0 ? 0 : 2);

function sourceNote(text) {
  return `<p class="source-note"><b>Sumber:</b> ${text}</p>`;
}

function kpiCards() {
  return HEADLINES.map(
    (k) => `<a class="kpi" href="${k.route}">
      <div class="k-label">${k.label}</div>
      <div class="k-value">${k.value} <small>${k.unit}</small></div>
      <div><span class="k-delta">${k.delta}</span></div>
      <p class="k-detail">${k.detail}</p>
      <p class="k-source">${k.source}</p>
    </a>`,
  ).join('');
}

// ---------------------------------------------------------------- home ---
export function homeView() {
  const releases = RELEASES.map(
    (r) => `<li><span class="d">${r.date}</span><span>${r.title}</span><span class="s">${r.source}</span></li>`,
  ).join('');
  const society = SOCIETY.map(
    (s) => `<li><span>${s.label}<span class="n">${s.detail}</span></span><span class="v">${s.value}</span></li>`,
  ).join('');
  return {
    title: 'NusaData — Statistik Indonesia',
    html: `
    <section class="hero">
      <h1>Indonesia dalam <em>angka</em>, tanpa berbelit.</h1>
      <p class="lede">Penduduk, ekonomi, pekerjaan, dan kemiskinan — angka resmi terbaru dari
      Badan Pusat Statistik dan sumber resmi lainnya, lengkap dengan sumber dan tahunnya.</p>
      <p class="updated">Diperbarui <b>${META.updated}</b> · ${META.note}</p>
      <div class="kpi-grid">${kpiCards()}</div>
    </section>
    <section class="card">
      <div class="card-head"><h3>Pertumbuhan ekonomi 2016–2025</h3><p>PDB, % yoy</p></div>
      <div class="chart-wrap"><canvas id="homeGrowth" class="chart" aria-label="Grafik batang pertumbuhan ekonomi Indonesia 2016 sampai 2025"></canvas></div>
      <p class="source-note"><b>Sumber:</b> ${GDP_GROWTH.source}. ${GDP_GROWTH.note}</p>
    </section>
    <div class="two-col">
      <section class="card">
        <h3>Rilis terbaru</h3>
        <ul class="release-list">${releases}</ul>
      </section>
      <section class="card">
        <h3>Sekilas masyarakat</h3>
        <ul class="stat-list">${society}</ul>
        ${sourceNote('APJII 2024; BPS SUPAS 2025 &amp; Pariwisata 2024.')}
      </section>
    </div>
    <nav class="quick-links" aria-label="Jalan pintas">
      <a href="#/ekonomi">Lihat Ekonomi →</a>
      <a href="#/penduduk">Lihat Penduduk →</a>
      <a href="#/kerja">Lihat Ketenagakerjaan →</a>
      <a href="#/daerah">Lihat Provinsi →</a>
    </nav>`,
    mount(root) {
      drawBarChart(root.querySelector('#homeGrowth'), {
        labels: GDP_GROWTH.years,
        values: GDP_GROWTH.values,
        fmt: fmtPct,
      });
    },
  };
}

// ------------------------------------------------------------- ekonomi ---
export function ekonomiView() {
  const gdpRows = GDP_LEVEL.map((r) => {
    const g = GDP_GROWTH.values[GDP_GROWTH.years.indexOf(r.year)];
    return `<tr><td>${r.year}</td><td class="num">${formatId(r.nominal, 1)}</td>
      <td class="num ${g < 0 ? 'neg' : 'pos'}">${fmtPct(g)}</td>
      <td class="num">${r.perCapitaRp === null ? '—' : `Rp${formatId(r.perCapitaRp, 1)} jt`}</td>
      <td class="num">${r.perCapitaUsd === null ? '—' : `US$${formatId(r.perCapitaUsd, 0)}`}</td></tr>`;
  }).join('');
  const destRows = TRADE_2025.destinations.map(
    (d, i) => `<tr><td>${i + 1}</td><td>${d.country}</td><td class="num">US$${formatId(d.value, 2)} miliar</td>
      <td class="bar-cell"><span class="mini-bar" style="width:${Math.round((d.value / 64.82) * 100)}%"></span></td></tr>`,
  ).join('');
  return {
    title: 'Ekonomi — NusaData',
    html: `
    <section class="hero">
      <h1>Ekonomi</h1>
      <p class="lede">Seberapa besar ekonomi Indonesia, seberapa cepat ia tumbuh, dan apa yang
      dijual Indonesia ke dunia — dari PDB sampai neraca perdagangan.</p>
    </section>
    <section class="card">
      <div class="card-head"><h3>Pertumbuhan ekonomi</h3>
        <div class="toggle-row" role="group" aria-label="Jenis grafik">
          <span class="lbl">Tampilan:</span>
          <button class="chip on" type="button" data-gtype="bar">Batang</button>
          <button class="chip" type="button" data-gtype="line">Garis</button>
          <span class="lbl">Periode:</span>
          <button class="chip on" type="button" data-grange="10">10 tahun</button>
          <button class="chip" type="button" data-grange="5">5 tahun</button>
        </div>
      </div>
      <div class="chart-wrap"><canvas id="gdpChart" class="chart tall" aria-label="Grafik pertumbuhan ekonomi"></canvas></div>
      ${sourceNote(`${GDP_GROWTH.source}. ${GDP_GROWTH.note}`)}
    </section>
    <section class="card">
      <h3>PDB dan PDB per kapita</h3>
      <table class="data">
        <thead><tr><th>Tahun</th><th class="num">PDB (Rp triliun)</th><th class="num">Tumbuh</th><th class="num">Per kapita</th><th class="num">Per kapita (US$)</th></tr></thead>
        <tbody>${gdpRows}</tbody>
      </table>
      ${sourceNote('BPS, PDB harga berlaku &amp; harga konstan 2010. Tanda “—” berarti BPS tidak merilis angka itu dalam rilis yang dikutip situs ini.')}
    </section>
    <div class="two-col">
      <section class="card">
        <h3>Perdagangan 2025</h3>
        <ul class="stat-list">
          <li><span>Ekspor <span class="n">Naik ${fmtPct(TRADE_2025.exportsGrowth)} dari 2024</span></span><span class="v">US$${formatId(TRADE_2025.exports, 2)} M</span></li>
          <li><span>Impor <span class="n">Naik ${fmtPct(TRADE_2025.importsGrowth)} dari 2024</span></span><span class="v">US$${formatId(TRADE_2025.imports, 2)} M</span></li>
          <li><span>Surplus neraca <span class="n">Rekor tahunan; 68 bulan surplus beruntun</span></span><span class="v pos">US$${formatId(TRADE_2025.surplus, 2)} M</span></li>
          <li><span>Ekspor nonmigas <span class="n">Dari total ekspor 2025</span></span><span class="v">US$${formatId(TRADE_2025.nonOilExports, 2)} M</span></li>
          <li><span>Ekspor migas <span class="n">Turun 17,69% dari 2024</span></span><span class="v">US$${formatId(TRADE_2025.oilExports, 2)} M</span></li>
        </ul>
        ${sourceNote('BPS, Perdagangan Luar Negeri 2025 (rilis 2 Feb 2026).')}
      </section>
      <section class="card">
        <h3>Tujuan ekspor terbesar 2025</h3>
        <table class="data">
          <thead><tr><th>#</th><th>Negara</th><th class="num">Nilai</th><th></th></tr></thead>
          <tbody>${destRows}</tbody>
        </table>
        ${sourceNote(TRADE_2025.destinationsNote)}
      </section>
    </div>
    <section class="card">
      <div class="card-head"><h3>Ekspor vs impor, 2020–2025</h3><p>US$ miliar</p></div>
      <div class="chart-wrap"><canvas id="tradeChart" class="chart" aria-label="Grafik batang ekspor dan impor 2020 sampai 2025"></canvas></div>
      ${sourceNote(`${TRADE.source}. ${TRADE.note}`)}
    </section>
    <section class="card">
      <div class="card-head"><h3>Inflasi tahun kalender</h3><p>yoy, %</p></div>
      <div class="chart-wrap"><canvas id="inflChart" class="chart" aria-label="Grafik garis inflasi 2016 sampai 2025"></canvas></div>
      ${sourceNote(`${INFLATION.source}. ${INFLATION.note}`)}
    </section>`,
    mount(root) {
      let gtype = 'bar';
      let grange = 10;
      const drawGrowth = () => {
        const years = GDP_GROWTH.years.slice(-grange);
        const values = GDP_GROWTH.values.slice(-grange);
        const canvas = root.querySelector('#gdpChart');
        if (gtype === 'bar') drawBarChart(canvas, { labels: years, values, fmt: fmtPct });
        else drawLineChart(canvas, { labels: years, values, fmt: fmtPct });
      };
      drawGrowth();
      root.querySelectorAll('[data-gtype]').forEach((btn) => {
        btn.addEventListener('click', () => {
          root.querySelectorAll('[data-gtype]').forEach((b) => b.classList.remove('on'));
          btn.classList.add('on');
          gtype = btn.dataset.gtype;
          drawGrowth();
        });
      });
      root.querySelectorAll('[data-grange]').forEach((btn) => {
        btn.addEventListener('click', () => {
          root.querySelectorAll('[data-grange]').forEach((b) => b.classList.remove('on'));
          btn.classList.add('on');
          grange = Number(btn.dataset.grange);
          drawGrowth();
        });
      });
      drawGroupedBars(root.querySelector('#tradeChart'), {
        labels: TRADE.years,
        a: TRADE.exports,
        b: TRADE.imports,
        labelA: 'Ekspor',
        labelB: 'Impor',
        fmt: (v) => `${fmtNum(v)}`,
      });
      drawLineChart(root.querySelector('#inflChart'), {
        labels: INFLATION.years,
        values: INFLATION.values,
        fmt: fmtPct,
      });
    },
  };
}

// ------------------------------------------------------------ penduduk ---
export function pendudukView() {
  const provRows = PROVINCES.map(
    (p, i) => `<tr><td>${i + 1}</td><td>${p.name}</td><td class="num">${formatId(p.pop, 2)}</td>
      <td class="num">${fmtPct(p.share)}</td>
      <td class="bar-cell"><span class="mini-bar" style="width:${Math.round((p.pop / 50.35) * 100)}%"></span></td></tr>`,
  ).join('');
  const hdiRows = HDI.components2024.map(
    (c) => `<li><span>${c.name}</span><span class="v">${c.value}</span></li>`,
  ).join('');
  return {
    title: 'Penduduk & Sosial — NusaData',
    html: `
    <section class="hero">
      <h1>Penduduk &amp; Sosial</h1>
      <p class="lede">Siapa tinggal di mana, seberapa sejahtera mereka, dan ke mana arahnya —
      penduduk, kemiskinan, ketimpangan, dan pembangunan manusia.</p>
    </section>
    <div class="two-col">
      <section class="card">
        <div class="card-head"><h3>Jumlah penduduk</h3><p>juta jiwa</p></div>
        <div class="chart-wrap"><canvas id="popChart" class="chart short" aria-label="Grafik batang jumlah penduduk 2010 sampai 2025"></canvas></div>
        ${sourceNote(`${POPULATION.source}. ${POPULATION.note}`)}
      </section>
      <section class="card">
        <div class="card-head"><h3>Generasi terbesar</h3><p>% penduduk, SUPAS 2025</p></div>
        <div class="chart-wrap"><canvas id="genChart" class="chart short" aria-label="Grafik generasi penduduk"></canvas></div>
        ${sourceNote('BPS, SUPAS 2025. Dua generasi terbesar dipublikasikan BPS; sisanya digabung dari selisih keduanya terhadap 100%.')}
      </section>
    </div>
    <section class="card">
      <h3>10 provinsi terpadat</h3>
      <p class="section-sub">Proyeksi pertengahan 2025. Jawa Barat, Jawa Timur, dan Jawa Tengah
      menampung hampir setengah penduduk Indonesia.</p>
      <table class="data">
        <thead><tr><th>#</th><th>Provinsi</th><th class="num">Penduduk (juta)</th><th class="num">Pangsa</th><th></th></tr></thead>
        <tbody>${provRows}</tbody>
      </table>
      <p class="source-note"><b>Sumber:</b> BPS, proyeksi penduduk pertengahan 2025. <a href="#/daerah">Buka halaman Provinsi untuk mencari &amp; mengurutkan →</a></p>
    </section>
    <div class="two-col">
      <section class="card">
        <div class="card-head"><h3>Kemiskinan menurun</h3><p>%, Maret</p></div>
        <div class="chart-wrap"><canvas id="povChart" class="chart" aria-label="Grafik garis persentase penduduk miskin 2016 sampai 2025"></canvas></div>
        ${sourceNote(`${POVERTY.source}. ${POVERTY.note}`)}
      </section>
      <section class="card">
        <h3>Pembangunan manusia 2024</h3>
        <p class="section-sub">IPM <b>75,02</b> (2024) → <b>75,90</b> (2025), kategori tinggi. Empat komponen pembentuknya:</p>
        <ul class="stat-list">${hdiRows}</ul>
        ${sourceNote(`${HDI.source}. ${HDI.note}`)}
      </section>
    </div>
    <section class="card">
      <div class="card-head"><h3>Ketimpangan pengeluaran</h3><p>Gini ratio, Maret</p></div>
      <div class="chart-wrap"><canvas id="giniChart" class="chart short" aria-label="Grafik garis gini ratio 2020 sampai 2025"></canvas></div>
      ${sourceNote(`${GINI.source}. ${GINI.note}`)}
    </section>`,
    mount(root) {
      drawBarChart(root.querySelector('#popChart'), {
        labels: POPULATION.years,
        values: POPULATION.values,
        fmt: (v) => `${fmtNum(v)} jt`,
      });
      drawHBarChart(root.querySelector('#genChart'), {
        labels: GENERATIONS.map((g) => g.name),
        values: GENERATIONS.map((g) => g.share),
        fmt: fmtPct,
      });
      drawLineChart(root.querySelector('#povChart'), {
        labels: POVERTY.years,
        values: POVERTY.values,
        fmt: fmtPct,
      });
      drawLineChart(root.querySelector('#giniChart'), {
        labels: GINI.years,
        values: GINI.values,
        fmt: (v) => String(v).replace('.', ','),
      });
    },
  };
}

// --------------------------------------------------------------- kerja ---
export function kerjaView() {
  const cards = LABOUR_2025.map(
    (l) => `<li><span>${l.label}<span class="n">${l.note}</span></span><span class="v">${l.value}</span></li>`,
  ).join('');
  return {
    title: 'Ketenagakerjaan — NusaData',
    html: `
    <section class="hero">
      <h1>Ketenagakerjaan</h1>
      <p class="lede">Berapa orang bekerja, berapa yang menganggur, dan bagaimana kondisi
      pekerjaan mereka — dari Survei Angkatan Kerja Nasional BPS.</p>
    </section>
    <section class="card">
      <div class="card-head"><h3>Tingkat pengangguran terbuka</h3><p>%, Agustus</p></div>
      <div class="chart-wrap"><canvas id="tptChart" class="chart tall" aria-label="Grafik garis tingkat pengangguran terbuka 2016 sampai 2025"></canvas></div>
      ${sourceNote(`${UNEMPLOYMENT.source}. ${UNEMPLOYMENT.note}`)}
    </section>
    <div class="two-col">
      <section class="card">
        <h3>Potret angkatan kerja, Agustus 2025</h3>
        <ul class="stat-list">${cards}</ul>
        ${sourceNote('BPS, Sakernas Agustus 2025 (rilis 5 Nov 2025).')}
      </section>
      <section class="card">
        <h3>Formal vs informal</h3>
        <div class="chart-wrap"><canvas id="formalChart" class="chart short" aria-label="Donat pekerja formal dan informal"></canvas></div>
        <ul class="stat-list">
          <li><span><span style="color:#17706a">■</span> Formal</span><span class="v">42,20%</span></li>
          <li><span><span style="color:#e39a2d">■</span> Informal</span><span class="v">57,80%</span></li>
        </ul>
        <div class="callout"><b>Lebih dari separuh pekerja Indonesia masih informal</b> — 84,58 juta
        orang bekerja tanpa perlindungan formal penuh. Inilah tantangan terbesar pasar kerja Indonesia.</div>
        ${sourceNote('BPS, Sakernas Agustus 2025. Pangsa formal = 100% − 57,80%.')}
      </section>
    </div>`,
    mount(root) {
      drawLineChart(root.querySelector('#tptChart'), {
        labels: UNEMPLOYMENT.years,
        values: UNEMPLOYMENT.values,
        fmt: fmtPct,
      });
      drawDonut(root.querySelector('#formalChart'), {
        parts: [
          { label: 'Formal', value: 42.2, valueText: '42,20%', color: '#17706a' },
          { label: 'Informal', value: 57.8, valueText: '57,80%', color: '#e39a2d' },
        ],
      });
    },
  };
}

// -------------------------------------------------------------- daerah ---
export function daerahView() {
  const rows = PROVINCES.map(
    (p, i) => `<tr data-name="${p.name.toLowerCase()}"><td>${i + 1}</td><td>${p.name}</td>
      <td class="num">${formatId(p.pop, 2)}</td><td class="num">${fmtPct(p.share)}</td>
      <td class="bar-cell"><span class="mini-bar" style="width:${Math.round((p.pop / 50.35) * 100)}%"></span></td></tr>`,
  ).join('');
  return {
    title: 'Provinsi — NusaData',
    html: `
    <section class="hero">
      <h1>Provinsi</h1>
      <p class="lede">Sepuluh provinsi terpadat di Indonesia, proyeksi pertengahan 2025.
      Ketik untuk mencari, klik judul kolom untuk mengurutkan.</p>
    </section>
    <section class="card">
      <label for="provSearch"><b>Cari provinsi</b></label><br>
      <input class="search-box" id="provSearch" type="search" placeholder="cth: jawa, sumatera, banten…" autocomplete="off">
      <table class="data" id="provTable">
        <thead><tr>
          <th>#</th>
          <th class="sortable" data-sort="name">Provinsi ↕</th>
          <th class="num sortable" data-sort="pop">Penduduk (juta) ↕</th>
          <th class="num sortable" data-sort="share">Pangsa ↕</th>
          <th></th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <p class="source-note" id="provCount"></p>
      ${sourceNote('BPS, proyeksi penduduk pertengahan 2025 (Statistik Indonesia 2025). Total nasional 284,44 juta jiwa; Pulau Jawa menampung 55,65% penduduk (SUPAS 2025).')}
      <div class="callout"><b>Mengapa Jawa begitu padat?</b> Tiga provinsi di Jawa — Barat,
      Timur, dan Tengah — menampung 45,9% penduduk Indonesia di atas lahan yang
      jauh lebih kecil dari Kalimantan atau Papua. Ketimpangan sebaran inilah yang
      mendorong program pemerataan dan ibu kota baru, Nusantara.</div>
    </section>`,
    mount(root) {
      const input = root.querySelector('#provSearch');
      const table = root.querySelector('#provTable');
      const tbody = table.querySelector('tbody');
      const count = root.querySelector('#provCount');
      let sortKey = null;
      let sortDir = 1;
      const applyFilter = () => {
        const q = input.value.trim().toLowerCase();
        let shown = 0;
        tbody.querySelectorAll('tr').forEach((tr) => {
          const hit = tr.dataset.name.includes(q);
          tr.style.display = hit ? '' : 'none';
          if (hit) shown += 1;
        });
        count.textContent = q
          ? `Menampilkan ${shown} dari ${PROVINCES.length} provinsi untuk “${input.value.trim()}”.`
          : `Menampilkan ${PROVINCES.length} provinsi.`;
      };
      input.addEventListener('input', applyFilter);
      applyFilter();
      table.querySelectorAll('th.sortable').forEach((th) => {
        th.addEventListener('click', () => {
          const key = th.dataset.sort;
          if (sortKey === key) sortDir *= -1;
          else {
            sortKey = key;
            sortDir = key === 'name' ? 1 : -1;
          }
          const rows = [...tbody.querySelectorAll('tr')];
          const val = (tr, k) => {
            if (k === 'name') return tr.dataset.name;
            const idx = k === 'pop' ? 2 : 3;
            return Number(tr.children[idx].textContent.replace(/[^\d,]/g, '').replace(',', '.'));
          };
          rows.sort((a, b) => {
            const va = val(a, key);
            const vb = val(b, key);
            return (va < vb ? -1 : va > vb ? 1 : 0) * sortDir;
          });
          rows.forEach((tr, i) => {
            tr.children[0].textContent = String(i + 1);
            tbody.appendChild(tr);
          });
          applyFilter();
        });
      });
    },
  };
}

// -------------------------------------------------------------- sumber ---
export function sumberView() {
  const src = SOURCES.map(
    (s) => `<section class="card"><h3>${s.name} <span style="font-size:13px;color:var(--ink-soft)">· ${s.urlText}</span></h3>
      <ul class="stat-list">${s.items.map((i) => `<li><span>${i}</span></li>`).join('')}</ul></section>`,
  ).join('');
  return {
    title: 'Sumber Data — NusaData',
    html: `
    <section class="hero">
      <h1>Sumber Data</h1>
      <p class="lede">Setiap angka di situs ini punya sumber dan periode acuan. Ini daftarnya —
      plus cara kami bekerja, supaya Anda bisa memeriksa sendiri.</p>
    </section>
    ${src}
    <section class="card">
      <h3>${ABOUT.title}</h3>
      ${ABOUT.paragraphs.map((p) => `<p>${p}</p>`).join('')}
      <div class="callout"><b>Cara membaca angka di sini.</b> “Maret” atau “Agustus” pada
      sebuah indikator adalah bulan surveinya, bukan bulan rilisnya. Rilis BPS untuk
      angka 2025 umumnya keluar awal 2026 — itulah yang dipakai situs ini.</div>
    </section>`,
    mount() {},
  };
}

export const VIEWS = {
  home: homeView,
  ekonomi: ekonomiView,
  penduduk: pendudukView,
  kerja: kerjaView,
  daerah: daerahView,
  sumber: sumberView,
};

export function notFoundView() {
  return {
    title: 'Tidak ditemukan — NusaData',
    html: `<section class="hero"><h1>Halaman tidak ditemukan</h1>
      <p class="lede">Tautan itu tidak mengarah ke halaman mana pun di situs ini.</p>
      <nav class="quick-links"><a href="#/">← Kembali ke Beranda</a></nav></section>`,
    mount() {},
  };
}
