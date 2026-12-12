# Kenken Studio (PWA offline)

Ganti nama dari **meja-akun** → **Kenken Studio**. Satu halaman: daftar akun AI (alias saja) +
papan alur 5 tahap DUNIA_MK + Studio (Character Bible, daftar adegan, FFmpeg). Jalan offline di
hp/tablet, dipasang dari GitHub Pages.

## Isi folder (4 file wajib + 3 aset ikon)

| File | Fungsi |
|---|---|
| `index.html` | seluruh aplikasi (HTML + CSS + JS inline, tidak butuh internet setelah load pertama) |
| `manifest.webmanifest` | data PWA: nama "Kenken Studio", short_name "Kenken", ikon, warna tema |
| `sw.js` | service worker: cache-first supaya bisa offline; versi cache `kenken-studio-v1` |
| `icon-192.png` `icon-512.png` `icon.svg` | ikon aplikasi (gelap + merah darah) |
| `README.md` | file ini |

## 1. Pasang ke GitHub Pages (repo lama tetap dipakai)

Buka repo `meja-akun` punyamu: `https://github.com/h3ndrakenai-dev/meja-akun`

**Cara A — lewat web (paling gampang, tanpa Git):**
1. Ke halaman repo → **Add file → Upload files**.
2. Seret: `index.html`, `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`, `icon.svg`, `README.md`.
3. **Commit directly to the `main` branch** → **Commit changes**.
4. Cek **Settings → Pages**: Source = `Deploy from a branch`, Branch = `main` / `/ (root)` → Save.
5. Tunggu 1–2 menit, buka: `https://h3ndrakenai-dev.github.io/meja-akun/`

> Nama repo boleh tetap `meja-akun` (URL tidak berubah). Yang dilihat pengguna adalah judul halaman:
> **Kenken Studio**. Kalau mau URL ikut ganti, rename repo di Settings → General → Repository name,
> lalu URL baru jadi `https://h3ndrakenai-dev.github.io/nama-baru/`.

**Cara B — lewat Git di PC:**
```bat
cd D:\web\meja-akun
copy C:\Users\KEN\Downloads\index.html .
copy C:\Users\KEN\Downloads\manifest.webmanifest .
copy C:\Users\KEN\Downloads\sw.js .
copy C:\Users\KEN\Downloads\icon-192.png .
copy C:\Users\KEN\Downloads\icon-512.png .
copy C:\Users\KEN\Downloads\icon.svg .
git add .
git commit -m "Rename ke Kenken Studio + PWA offline + Studio DUNIA_MK"
git push origin main
```

**Cara C — branch `gh-pages` (kalau Pages-mu memang pakai branch itu):**
```bat
git checkout -b gh-pages
git add . && git commit -m "Kenken Studio" && git push -u origin gh-pages
```
lalu Settings → Pages → Branch = `gh-pages` / `/ (root)`.

## 2. Pasang di hp/tablet (Add to Home Screen)

**Chrome Android / tablet:**
1. Buka `https://h3ndrakenai-dev.github.io/meja-akun/` **sekali saat online**.
2. Muncul banner **Install app** / titik tiga → **Add to Home screen** → **Install**.
   (Bisa juga tombol **Pasang aplikasi** di header halaman.)
3. Ikon **Kenken Studio** muncul di layar utama. Buka dari situ = mode aplikasi, tetap jalan tanpa internet.

**Safari iPhone / iPad:** Share → **Add to Home Screen**.

**Setelah dipasang:** coba matikan data/Wi-Fi lalu buka dari ikon — semua tab, modal, checklist,
Character Bible, dan tombol salin harus tetap jalan.

## 3. Update halaman

1. Edit file (paling sering cuma `index.html`).
2. Upload/commit lagi ke branch yang sama.
3. Di hp/tablet: tarik-tarik halaman (pull to refresh) atau tutup-buka aplikasinya.
   Versi baru ambil otomatis karena `sw.js` menyimpan cache dengan nama versi.
4. **Kalau banyak berubah:** naikkan versi supaya cache lama dibuang.
   - di `sw.js`: `var VERSI = "kenken-studio-v2";`
   - di `index.html` (baris `var SWVER = "kenken-studio-v1";`): samakan jadi `kenken-studio-v2`.
   - atau tekan tombol **Cek pembaruan** di kartu "Offline & pasang".

## 4. Aturan aman (kenapa tidak ada yang bocor)

- **Tidak ada rahasia login sama sekali**: tanpa kata sandi, token, kunci API, kode pemulihan,
  email, atau nama akun asli. Semua akun pakai **alias** (`flow-utama-01`, `aistudio-utama`,
  `antigravity-pc`, `dunia-mk`).
- **Kredit diisi manual** (angka catatan pribadi), bukan sambungan API, jadi tidak ada data akun
  yang menarik keluar.
- **Semua data hanya di perangkat**: masuk ke `localStorage` browser hp/tablet-mu. Halaman ini tidak
  pernah mengirim apa pun ke server. Tidak ada analitik, tidak ada fetch ke domain lain.
- **Foto Character Bible tidak pernah diunggah**: yang disimpan cuma **nama file**-nya. Pratinjau
  gambar hidup di memori browser dan hilang saat tab ditutup. Simpan foto asli di folder HP,
  mis. `DCIM/Kenken/raka/`.
- `localStorage` = catatan, **bukan** tempat rahasia. Kalau butuh simpan kredensial, pakai password
  manager sungguhan.
- Login layanan selalu dibuka di **tab Chrome eksternal** — halaman ini tidak menyimpan sesi.
- File PWA ini publik kalau di-push ke repo publik. Aman selama isinya alias; kalau mau pasti,
  set repo ke **Private** (Pages tetap jalan untuk akun publik... kalau private, Pages perlu
  plan berbayar — jadi paling praktis: tetap publik, tetap isi alias).

## 5. Cara pakai singkat

1. Tab **Alur** → klik tahap 01–05, tiap tahap ada alat, hasil, dan aturan bakunya.
2. Tab **Studio** → isi proyek (judul + prefix + rasio), **Character Bible** (tokoh + deskripsi kata
   per kata + 5 slot foto), lalu **Daftar adegan** (1 baris = 1 klip ±10 detik).
3. Tombol **Salin BRIEFING 0** → tempel ke Flow. **Salin prompt** per adegan → tempel ke Flow.
4. Klip terkumpul → blok **FFmpeg** siap copy → jalankan di PC (Antigravity).
5. **Salin Ringkasan Alur** di header = satu tempelan lengkap (akun + 5 tahap + checklist + status +
   Character Bible + adegan + FFmpeg) buat nanya ke assistant lain tanpa menjelaskan ulang.
6. URL bisa dipakai sebagai tautan dalam: `...#tab=studio`, `...#stage=3`, `...#svc=flow`.
