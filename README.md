# Proyek Belajar CI/CD (Node.js + GitHub Actions)

Proyek sederhana ini dibuat khusus untuk mempelajari konsep **CI/CD (Continuous Integration & Continuous Delivery/Deployment)** secara praktis tanpa dependensi eksternal yang rumit.

## 1. Apa itu CI/CD?

- **Continuous Integration (CI):** Kebiasaan menggabungkan kode ke repositori secara rutin, di mana setiap `push` atau `pull_request` otomatis memicu pemeriksaan sintaks (*lint*), pengujian (*unit & integration tests*), dan proses *build*. Tujuannya agar bug cepat ketahuan sebelum masuk ke branch utama.
- **Continuous Delivery / Deployment (CD):** Tahap lanjutan setelah CI lolos, yaitu menyiapkan hasil *build* (artifact) dan mengirimkannya (*deploy*) ke lingkungan *staging* atau *production* secara otomatis maupun dengan persetujuan manual.

## 2. Struktur Proyek

```text
.
├── .github/
│   └── workflows/
│       ├── ci.yml          # Pipeline CI: lint, test (Node 20 & 22), dan build artifact
│       └── cd.yml          # Pipeline CD: simulasi deploy ke staging & production
├── scripts/
│   ├── lint.js             # Pemeriksaan sintaks seluruh file JavaScript
│   └── build.js            # Membuat folder dist/ dan file build-info.json
├── src/
│   ├── calculator.js       # Logika kalkulator sederhana
│   └── server.js           # HTTP server API (/health dan /calc)
├── tests/
│   ├── calculator.test.js  # Unit test untuk modul kalkulator
│   └── server.test.js      # Integration test untuk HTTP server
├── Dockerfile              # Contoh konfigurasi container untuk deployment
└── package.json
```

## 3. Mencoba Secara Lokal

Jalankan perintah berikut di terminal:

```bash
# 1. Cek sintaks kode (Lint)
npm run lint

# 2. Jalankan automated tests
npm test

# 3. Build artifact ke folder dist/
npm run build

# 4. Jalankan server API
npm start
```

Saat server berjalan, coba akses:
- `http://localhost:3000/`
- `http://localhost:3000/health`
- `http://localhost:3000/calc?op=add&a=10&b=5`

## 4. Cara Mempelajari CI/CD di GitHub

1. **Push proyek ini ke GitHub.**
   Buka tab **Actions** di repositori GitHub Anda untuk melihat **CI Pipeline** berjalan otomatis.
2. **Latihan skenario CI gagal (Red) & berhasil (Green):**
   - Buat branch baru, misalnya `git checkout -b fitur-baru`.
   - Sengaja ubah `return a + b;` di `src/calculator.js` menjadi `return a - b;`.
   - Commit dan push branch tersebut, lalu buat **Pull Request** ke branch utama (`master` atau `main`).
   - Lihat di Pull Request: CI Pipeline akan **GAGAL** karena test `menjumlahkan dua angka dengan benar` tidak lolos.
   - Perbaiki kembali kodenya, push lagi, dan lihat CI berubah menjadi **HIJAU (lulus)**.
3. **Latihan CD Pipeline:**
   - Setelah PR di-merge ke `master`/`main` dan CI selesai sukses, **CD Pipeline** (`cd.yml`) akan otomatis berjalan untuk men-*deploy* ke `staging` lalu `production`.
   - Anda juga bisa menjalankannya manual dari tab **Actions -> CD Pipeline -> Run workflow**.
   - Untuk pengalaman dunia nyata, buka **Settings -> Environments** di GitHub, buat environment `production`, lalu aktifkan **Required reviewers** agar deploy ke production menunggu persetujuan Anda terlebih dahulu.
