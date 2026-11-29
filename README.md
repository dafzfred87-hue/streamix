# 🎬 Streamix — YouTube-like Platform + Full Equalizer

Platform streaming audio/video dengan equalizer 10-band, preset, efek dinamis, dan visualizer real-time.

---

## 📦 Fitur

- 🎥 Grid video YouTube-style
- 🔍 Search & filter kategori
- 🎛 Equalizer 10-band (32Hz–16kHz), drag slider
- 🎚 Preset: Flat, Bass Boost, Treble, Vocal, Rock, Jazz, Club, Pop, Classical, Gaming
- 📊 Visualizer frekuensi real-time (Web Audio API)
- 🔊 Bass Enhance, 3D Spatial, Compressor, Reverb, Stereo Width, Master Gain
- ⏭ Prev/Next/Shuffle/Repeat/Speed
- 📥 Download track
- 🌙 Dark UI

---

## 🛠 Cara Pasang di Termux

### Step 1 — Install Termux dependency

```bash
# Update package
pkg update && pkg upgrade -y

# Install Node.js dan Git
pkg install nodejs git -y

# Verifikasi
node --version
npm --version
git --version
```

### Step 2 — Clone atau buat project

```bash
# Buat folder project
mkdir ~/streamix && cd ~/streamix

# ATAU kalau sudah ada file ZIP, extract dulu:
# pkg install unzip -y
# unzip streamix.zip -d ~/streamix && cd ~/streamix
```

### Step 3 — Upload file project ke Termux

Cara paling gampang: pakai **Termux:API** + file manager, atau salin manual lewat:

```bash
# Kalau pakai Termux dengan akses storage Android:
termux-setup-storage
cp /sdcard/Download/streamix/* ~/streamix/ -r
```

Atau buat langsung via GitHub (lihat Step Deploy).

### Step 4 — Install dependencies

```bash
cd ~/streamix
npm install
```

### Step 5 — Jalankan lokal

```bash
npm run dev
```

Akses di browser Termux atau HP: `http://localhost:3000`

---

## 🌐 Deploy ke Vercel

### Step 1 — Buat akun Vercel
Daftar di https://vercel.com (gratis)

### Step 2 — Upload ke GitHub dulu

```bash
# Di Termux, install git config
git config --global user.email "email@kamu.com"
git config --global user.name "Namamu"

# Init repo
cd ~/streamix
git init
git add .
git commit -m "first commit"
```

Buat repo baru di https://github.com/new, lalu:

```bash
git remote add origin https://github.com/USERNAMEMU/streamix.git
git branch -M main
git push -u origin main
```

Kalau diminta login GitHub di Termux:

```bash
# Generate token di GitHub: Settings → Developer settings → Personal access tokens
# Pakai token sebagai password saat push
```

### Step 3 — Import ke Vercel

1. Buka https://vercel.com/dashboard
2. Klik **"Add New → Project"**
3. Import repo GitHub `streamix`
4. Framework preset: **Other** (biarkan default)
5. Klik **Deploy**

Selesai! URL otomatis: `https://streamix-xxx.vercel.app`

---

## ⚡ Deploy via Vercel CLI (lebih cepat)

```bash
# Di Termux, install vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy dari folder project
cd ~/streamix
vercel

# Ikuti instruksi:
# ? Set up and deploy? Y
# ? Which scope? (pilih akun kamu)
# ? Link to existing project? N
# ? Project name? streamix
# ? In which directory? ./
# ? Override settings? N

# Production deploy:
vercel --prod
```

URL production akan muncul di output.

---

## 🔄 Update setelah edit

```bash
# Edit file, lalu:
vercel --prod
```

Atau kalau pakai GitHub, tinggal push → Vercel auto-deploy.

---

## 📁 Struktur File

```
streamix/
├── server.js          # Express server + API
├── package.json       # Dependencies
├── vercel.json        # Vercel config
├── .gitignore
├── README.md
└── public/
    └── index.html     # Full UI + Equalizer
```

---

## 🎛 Cara Pakai Equalizer

1. Buka video → klik thumbnail mana saja
2. Scroll ke bawah player → lihat panel **Equalizer**
3. Toggle **ON/OFF** pakai switch di kiri
4. Klik header untuk expand/collapse
5. **Drag slider vertikal** tiap band untuk adjust frekuensi
6. Pilih **preset** (Bass Boost, Rock, dll)
7. Adjust efek tambahan: Bass Enhance, Reverb, Compressor
8. Reset semua dengan tombol **↺ Reset All**

---

## 🐛 Troubleshooting

| Masalah | Solusi |
|--------|--------|
| `npm not found` | `pkg install nodejs -y` |
| Port 3000 sudah dipakai | `export PORT=3001 && npm start` |
| Audio tidak keluar | Klik Play manual (browser block autoplay) |
| Vercel error | Pastikan `vercel.json` ada dan benar |
| Push GitHub gagal | Gunakan Personal Access Token |
