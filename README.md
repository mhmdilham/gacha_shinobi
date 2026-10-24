# 🥷 Gacha Shinobi — Generator Silsilah Klan & Kartu Ninja

[![Deploy Status](https://img.shields.io/badge/Netlify-Live%20Demo-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://gacha-shinobi.netlify.app/)
[![React](https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite%208-646CFF?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript%206-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-amber.svg?style=for-the-badge)](LICENSE)

> 🌐 **Aplikasi Live Terdeploy:**  
> Mainkan langsung di browser: **[Gacha Shinobi — Generator Kartu Ninja & Silsilah Klan](https://gacha-shinobi.netlify.app/)**

---

## 📖 Tentang Proyek

**Gacha Shinobi** adalah aplikasi web interaktif yang mensimulasikan takdir kelahiran seorang shinobi berdasarkan aturan genetika, silsilah klan darah murni / campuran (*hybrid chakra*), kebangkitan Dojutsu bertingkat (*Sharingan, Byakugan, Rinnegan, Tenseigan*), transformasi alam, monster berekor (*Bijuu*), hingga mode pertempuran mistis sesuai lore resmi *Naruto Universe*.

Setiap roll berjalan secara **on-demand & progresif** dalam 8 tahap terpisah—tanpa hasil yang telah ditentukan sebelumnya. Di akhir perjalanan, karakter akan dinilai menggunakan formula *Power Score* transparan dan dicetak ke dalam sertifikat kartu ninja resmi beresolusi tinggi yang dapat diunduh (PNG) atau dibagikan ke media sosial.

---

## ⚡ 8 Alur Progresif Karakter (Step-by-Step)

```
[1. Identitas & Desa] ➔ [2. Silsilah Klan Ayah-Ibu] ➔ [3. Kebangkitan Dojutsu] ➔ [4. Afinitas Elemen]
                                                                                      │
[8. Grand Shinobi Card] ⬅ [7. Jutsu Taktis & Signature] ⬅ [6. Mode Tempur] ⬅ [5. Wadah Bijuu]
```

1. **Tahap 1: Inisiasi Identitas & Desa Asal (Kakure Sato)**
   - Input nama ninja kustom atau generator nama shinobi acak sekali sentuh.
   - Pilihan 6 afiliasi desa: *Konohagakure (Daun), Sunagakure (Pasir), Kirigakure (Kabut), Kumogakure (Awan), Iwagakure (Batu)*, atau *Nukenin / Akatsuki (Pelarian)*.

2. **Tahap 2: Silsilah Garis Darah (Garis Ayah & Garis Ibu)**
   - Dua slot putar independen untuk menentukan klan ayah dan klan ibu.
   - Klasifikasi rarity: **Common (30%)**, **Rare (50%)**, **Epic (17%)**, dan **Mythic (3%)**.
   - Efek petir & konfeti jika mendapatkan klan legendaris (*Uchiha, Senju, Uzumaki, Hyuga, Otsutsuki*).

3. **Tahap 3: Kebangkitan Dojutsu & Reinkarnasi (Awakening Event)**
   - Animasi dramatis layar meredup dengan rotasi pupil mata.
   - Evaluasi percabangan genetika (*Branching Logic*):
     - **Uchiha**: Belum Awakened, 1 Tomoe, 2 Tomoe, 3 Tomoe, Mangekyo Sharingan (MS), Eternal Mangekyo Sharingan (EMS).
     - **Rinnegan (Syarat Ketat)**: Memerlukan perpaduan darah *Uchiha + (Senju / Uzumaki)* **DAN** hasil roll *EMS*.
     - **Hyuga**: Cabang Utama vs Sampingan, Byakugan Standar, Pure Byakugan, hingga *Tenseigan* jika bersilang dengan *Otsutsuki*.
     - **Non-Dojutsu**: Memiliki peluang 1.5% mendapatkan mata cangkokan rampasan perang (*Transplanted Eye*).
     - **Reinkarnasi Jiwa**: Peluang 3% menjadi reinkarnasi *Asura*, *Indra*, atau keduanya (*Indra + Asura*).

4. **Tahap 4: Afinitas Transformasi Alam (Kertas Induksi Cakra)**
   - Uji kertas cakra dengan visual dinamis (terbakar, berkerut, terbelah, basah, atau hancur).
   - Penguasaan 1 hingga 2 elemen dasar: *Katon (Api), Fuuton (Angin), Raiton (Petir), Doton (Tanah), Suiton (Air)*.
   - Peluang khusus membuka elemen mistis primordial: *Onmyoton (Yin-Yang Chakra)*.

5. **Tahap 5: Wadah Monster Bijuu & Status Jinchuriki**
   - Menentukan apakah karakter menjadi wadah Bijuu (Ekor 1 s/d Ekor 9 Kurama Yin/Yang/Full).
   - Penentuan status penguasaan cakra: *Wadah Tidak Stabil, Jinchuriki Terkendali*, atau *Simbiosis Sempurna (Perfect Jinchuriki)*.
   - **Ten-Tails (Juubi)**: Terkunci khusus hanya bagi mereka yang memiliki *Rinnegan / Rikudo Chakra*.

6. **Tahap 6: Mode Transformasi Khusus & Senjutsu**
   - Penguasaan mode tempur legendaris:
     - *Sage Mode (Senjutsu Katak Myoboku, Ular Ryuchi, Siput Shikkotsu)*.
     - *Hachimon Tonkou — Gerbang Delapan Kematian (Taijutsu mutlak bagi non-Dojutsu)*.
     - *Segel Kutukan Orochimaru (Juinjutsu)*.
     - *Bijuu Chakra Cloak (KCM)* & *Six Paths Sage Mode (SPSM)*.

7. **Tahap 7: Arsenal Jutsu Taktis & Signature**
   - **Sintesis Kekkei Genkai Otomatis**: Kombinasi elemen otomatis melahirkan Kekkei Genkai baru (*Mokuton, Hyoton, Shakuton, Yoton, Futton, Jinton, Jikinton, Ranton*).
   - **Jutsu Signature Bertingkat**: Jurus pamungkas berdasarkan klan, dojutsu, dan elemen (Tingkat B-Rank s/d Kinjutsu Terlarang).
   - **Formasi Taktis & Mobilitas**: Jurus pendukung pertempuran (*Shunshin, Kage Bunshin, Kirigakure no Jutsu, dll*).

8. **Tahap 8: Grand Shinobi Card & Ekspor**
   - Papan kartu ninja koleksi bernuansa anime modern.
   - Animasi stempel segel resmi merah tua yang jatuh dramatis (*Stamp SFX*).
   - **Download Kartu (PNG)**: Mengubah komponen DOM kartu menjadi file gambar berkualitas tinggi dengan `html-to-image`.
   - **Salin Data Shinobi**: Menyalin rangkuman teks rapi untuk dibagikan ke forum atau pesan singkat.
   - Tombol inspeksi interaktif untuk membaca ensiklopedia mini tiap klan, dojutsu, jurus, dan elemen.

---

## 🏆 Sistem Power Score & Peringkat (Rank)

Formula kalkulasi total poin dihitung secara matematis dan transparan:

$$\text{Power Score} = \text{Klan} + \text{Dojutsu} + \text{Elemen} + \text{Kekkei Genkai} + \text{Bijuu} + \text{Mode} + \text{Jutsu Signature} + \text{Bonus Sinergi}$$

| Power Score (PTS) | Peringkat (Rank) | Gelar / Deskripsi |
| :--- | :--- | :--- |
| `< 1,500` | **[E] ACADEMY STUDENT** | Murid Akademi Ninja pemula |
| `1,500 – 2,499` | **[D] GENIN** | Shinobi tingkat dasar |
| `2,500 – 3,799` | **[C] CHUNIN** | Pemimpin regu taktis menengah |
| `3,800 – 4,999` | **[B] TOKUBETSU JONIN** | Spesialis teknik & intelijen |
| `5,000 – 6,499` | **[A] JONIN ELITE** | Ninja andalan desa berdaya tempur tinggi |
| `6,500 – 7,999` | **[S] KAGE / LEGEND** | Puncak pelindung desa selevel Lima Kage |
| `≥ 8,000` | **[TIER 0] GOD SHINOBI** | Dewa Perang Rikudo / Primordial Celestial |

---

## 🚀 Optimasi Performa & Aksesibilitas Modern

Proyek ini telah diaudit dan dioptimasi secara mendalam untuk mencapai metrik **Google Core Web Vitals** seluler maksimal:

- **Self-Hosted Font WOFF2**: Menghilangkan ketergantungan Google Fonts CDN eksternal, memangkas 2-hop DNS resolution & request chaining, serta mengeliminasi render-blocking font.
- **Dynamic Code Splitting**: Setiap modal dan alur tahap (*Step*) dimuat secara *lazy* menggunakan `React.lazy()` dan `<Suspense>`, menjaga initial JavaScript bundle di angka **~70 kB** (gzipped: **~22 kB**).
- **On-Demand Heavy Libraries**: Pustaka berat seperti `html-to-image` dan `canvas-confetti` dimuat secara dinamis hanya saat tombol ekspor ditekan.
- **Synthesizer Audio Prosedural (Web Audio API)**: Efek suara tick slot, gemuruh petir, dengungan Sharingan, raungan Bijuu, dan stempel dihasilkan 100% menggunakan kode sintesis gelombang audio murni—tanpa mengunduh aset file MP3 eksternal sama sekali.
- **Standar Aksesibilitas WCAG 2.1 AA**: Semua elemen interaktif memiliki `aria-label`, asosiasi `<label htmlFor>`, status `role="radiogroup"` / `role="radio"`, serta target sentuh minimal **44px × 44px** pada tampilan mobile.
- **Cache & Header Keamanan Netlify**: File statis hashed dilengkapi header `Cache-Control: public, max-age=31536000, immutable` pada [`public/_headers`](file:///c:/Users/Ilham/Documents/fun/minigames/gacha_shinobi/public/_headers).

---

## 🛠️ Tech Stack

| Kategori | Teknologi | Deskripsi |
| :--- | :--- | :--- |
| **Framework** | [React 19](https://react.dev/) | Library UI berbasis komponen reaktif terbaru |
| **Build Tool** | [Vite 8](https://vitejs.dev/) | Bundler modern super cepat dengan HMR instan |
| **Bahasa** | [TypeScript 6](https://www.typescriptlang.org/) | Type-safe static analysis & clean code contracts |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) | Engine utility-first CSS performa tinggi |
| **Icons** | [Lucide React](https://lucide.dev/) | Kumpulan ikon SVG modern dan ringan |
| **Audio** | Web Audio API | Synthesizer efek suara ninja bebas ketergantungan file |
| **Ekspor** | `html-to-image` | Konversi kanvas DOM menjadi file gambar PNG |
| **Linter** | [oxlint](https://oxc.rs/) | Linter JavaScript/TypeScript generasi baru super kencang |
| **Hosting** | [Netlify](https://www.netlify.com/) | Platform deployment otomatis via Git CI/CD |

---

## 💻 Panduan Instalasi Lokal

Ingin menjalankan atau memodifikasi kode ini di komputer lokal Anda? Ikuti langkah-langkah mudah berikut:

### Prasyarat
- [Node.js](https://nodejs.org/) (versi 18.0.0 atau lebih tinggi)
- npm, pnpm, atau yarn

### Langkah-Langkah

1. **Clone repository ini:**
   ```bash
   git clone https://github.com/mhmdilham/gacha_shinobi.git
   cd gacha_shinobi
   ```

2. **Install seluruh dependensi:**
   ```bash
   npm install
   ```

3. **Jalankan local development server:**
   ```bash
   npm run dev
   ```
   Buka peramban di `http://localhost:5173` untuk melihat aplikasi.

4. **Uji linting kode:**
   ```bash
   npm run lint
   ```

5. **Kompilasi build produksi:**
   ```bash
   npm run build
   ```
   File hasil kompilasi yang dioptimasi akan berada di folder `dist/`.

---

## 📂 Struktur Direktori Proyek

```text
gacha_shinobi/
├── public/
│   ├── cinzel-latin.woff2     # Self-hosted WOFF2 font (performa instan)
│   ├── favicon.svg            # Favicon ikon ninja
│   ├── _headers               # Konfigurasi cache & security headers Netlify
│   └── _redirects             # Fallback SPA routing Netlify
├── src/
│   ├── components/            # Komponen modular UI per tahap gacha
│   │   ├── bijuu/             # Komponen roda & visualisasi Bijuu
│   │   ├── finalCard/         # Kartu akhir, rincian skor, & modal detail jurus
│   │   ├── modeJutsu/         # Grid Kekkei Genkai & jurus signature
│   │   ├── Navbar.tsx         # Navigasi atas, kontrol audio, & rules
│   │   ├── RulesModal.tsx     # Ensiklopedia pohon peluang rates
│   │   ├── StepIdentity.tsx   # Tahap 1: Nama & Desa
│   │   ├── StepParentsRoll.tsx# Tahap 2: Silsilah Ayah & Ibu
│   │   ├── StepAwakening.tsx  # Tahap 3: Kebangkitan Dojutsu
│   │   ├── StepElements.tsx   # Tahap 4: Kertas Afinitas Elemen
│   │   ├── StepBijuu.tsx      # Tahap 5: Wadah Monster Ekor
│   │   ├── StepSpecialMode.tsx# Tahap 6: Mode Transformasi & Sage
│   │   ├── StepJutsuArsenal.tsx# Tahap 7: Jutsu Taktis & Signature
│   │   └── StepFinalCard.tsx  # Tahap 8: Kartu Shinobi & Export
│   ├── data/                  # Database data klan, desa, jurus, & bijuu
│   ├── types/                 # Definisi tipe TypeScript karakter ninja
│   ├── utils/                 # Mesin engine gacha, synthesizer audio, & confetti
│   ├── App.tsx                # State controller & progressive stepper
│   ├── index.css              # Custom styling, keyframes, & @font-face
│   └── main.tsx               # Entry point React
├── index.html                 # Dokumen HTML dengan preload & SEO meta tags
├── package.json               # Dependensi & skrip proyek
├── tsconfig.json              # Konfigurasi TypeScript
└── vite.config.ts             # Konfigurasi build Vite & manual chunk splitting
```

---

## 📜 Lisensi & Catatan Komunitas

Proyek ini dirilis di bawah lisensi [MIT License](LICENSE).

> **Disclaimer:** *Gacha Shinobi* adalah proyek penggemar non-komersial (*fan-made project*). Seluruh hak cipta nama klan, jutsu, karakter, dan konsep dunia ninja adalah milik **Masashi Kishimoto**, **Shueisha**, **Studio Pierrot**, dan **TV Tokyo**.
