# Weather App 🌤️

Aplikasi cuaca berbasis React yang memungkinkan pengguna untuk mencari informasi cuaca kota dan mengelola daftar kota favorit.

## Fitur Utama

- 🔍 **Pencarian Cuaca**: Cari informasi cuaca untuk kota manapun
- ⭐ **Kota Favorit**: Simpan dan kelola daftar kota favorit
- ✏️ **Edit Data**: Edit informasi cuaca kota favorit secara inline
- 🌡️ **Konversi Suhu**: Otomatis mengkonversi dari Kelvin ke Celsius
- 🇮🇩 **Bahasa Indonesia**: Deskripsi cuaca diterjemahkan ke Bahasa Indonesia
- 📱 **Responsive Design**: Menggunakan Bootstrap untuk tampilan yang responsif

## Teknologi yang Digunakan

- **React 18.3.1** - Library JavaScript untuk membangun user interface
- **Axios 1.7.7** - HTTP client untuk API requests
- **Bootstrap 5.3.3** - Framework CSS untuk styling
- **Google Translate API** - Untuk terjemahan deskripsi cuaca
- **Create React App** - Boilerplate dan build tools

## Prasyarat

Sebelum menjalankan aplikasi, pastikan Anda memiliki:

- Node.js (versi 14 atau lebih baru)
- npm atau yarn
- Backend server yang berjalan di `http://127.0.0.1:5545`

## Instalasi

1. Clone repository ini:
```bash
git clone <repository-url>
cd weather-app
```

2. Install dependencies:
```bash
npm install
```

3. Pastikan backend server berjalan di port 5545 dengan endpoint:
   - `GET /weather/{city}` - Mendapatkan data cuaca
   - `GET /locations` - Mendapatkan daftar kota favorit
   - `POST /locations` - Menambah kota favorit
   - `PUT /locations/{id}` - Update kota favorit

## Menjalankan Aplikasi

### Mode Development
```bash
npm start
```
Aplikasi akan berjalan di [http://localhost:3000](http://localhost:3000)

### Build untuk Production
```bash
npm run build
```
Membuat build yang dioptimasi di folder `build/`

### Menjalankan Tests
```bash
npm test
```
Menjalankan test runner dalam mode interaktif

## Struktur Aplikasi

```
src/
├── App.js          # Komponen utama aplikasi
├── App.css         # Styling untuk komponen App
├── index.js        # Entry point aplikasi
└── index.css       # Global styles
```

## API Endpoints

Aplikasi ini membutuhkan backend server dengan endpoints berikut:

- `GET /weather/{city}` - Mendapatkan data cuaca untuk kota tertentu
- `GET /locations` - Mendapatkan semua kota favorit
- `POST /locations` - Menambahkan kota baru ke favorit
- `PUT /locations/{id}` - Memperbarui data kota favorit

## Fitur Detail

### Pencarian Cuaca
- Input nama kota dan klik "Search Weather"
- Menampilkan suhu, deskripsi cuaca, dan kelembaban
- Suhu otomatis dikonversi dari Kelvin ke Celsius
- Deskripsi cuaca diterjemahkan ke Bahasa Indonesia

### Manajemen Kota Favorit
- Tambahkan kota ke favorit setelah mencari cuaca
- Lihat semua kota favorit dalam bentuk tabel
- Edit data kota favorit secara inline
- Data tersimpan di backend server

## Kontribusi

Untuk berkontribusi pada proyek ini:

1. Fork repository
2. Buat branch fitur baru (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## Lisensi

Proyek ini menggunakan lisensi MIT. Lihat file `LICENSE` untuk detail lebih lanjut.
