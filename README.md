<p align="center">
  <img src="docs/readme/readme-banner.svg" alt="Banner arsip latihan layout" width="100%" />
</p>

<h1 align="center">Latihan Layout Halaman Login, Arsip SMK</h1>

<p align="center">
  <strong>Latihan dasar HTML, CSS, dan JavaScript dari masa SMK.</strong><br>
  <em>Bukan halaman login resmi, bukan produk, dan tidak terhubung ke layanan apa pun.</em>
</p>

## Peringatan

Repo ini adalah arsip belajar membuat layout halaman login. Halaman di dalamnya meniru tampilan login sebuah layanan media sosial untuk latihan styling. Jangan memasukkan email atau kata sandi asli ke halaman ini, jangan mengunggahnya sebagai halaman login sungguhan, dan jangan memakainya untuk mengumpulkan kredensial orang lain. Pemakaian seperti itu adalah penipuan.

README ini sengaja tidak menampilkan screenshot tampilannya, tidak memberi tautan demo, dan tidak menjelaskan cara menangkap kredensial.

## Konteks

Project ini dibuat saat pemilik repo masih siswa SMKN 1 Banjarmasin, untuk memahami struktur layout dan styling antarmuka web. Nilai arsipnya ada pada proses belajar front-end dasar, bukan pada hasil akhirnya sebagai aplikasi.

## Yang Dipelajari

- Struktur form HTML dengan input email, password, dan nama.
- Styling dua file CSS untuk wadah login dan signup.
- JavaScript dasar: mencegah submit form dan berpindah tampilan antara dua form latihan.
- Halaman kedua sederhana sebagai latihan layout sesudah form, bukan bukti login berhasil.

## Temuan Keamanan dan Perbaikan

Pembacaan source lama menemukan hal yang harus dicatat terang:

- Form lama tidak punya tujuan pengiriman dan JavaScript mencegah submit bawaan. Tidak ditemukan pengiriman jaringan pada `index.html`, `script.js`, dan `facebook.html` yang dibaca.
- Namun script lama menyimpan nama, email, dan password signup apa adanya ke array di memori halaman, memeriksa login terhadap isi array itu, dan memuat satu pasangan kredensial contoh hardcoded. Nilainya tidak ditulis ulang di sini.
- Paket perbaikan ini menghapus array penyimpanan itu, menghapus perbandingan kredensial contoh, menonaktifkan form dan tombol masuk, membersihkan field password, dan mengganti label halaman menjadi latihan layout yang netral. Tidak ada autentikasi yang berjalan.
- Riwayat Git lama tetap memuat pola lama sampai pemilik memutuskan pembersihan riwayat, menjadikan repo private, atau mengarsipkannya. Kredensial contoh lama harus dianggap terekspos dan tidak boleh dipakai ulang di layanan mana pun.

Karena riwayat itu repo ini tetap berstatus arsip tidak dipromosikan, walaupun source pada branch perbaikan sudah tidak menyimpan password.

## Struktur Source

```text
HTML-Facebook-Login/
├── README.md
├── docs/readme/readme-banner.svg
├── index.html   # Form latihan yang dinonaktifkan
├── facebook.html# Halaman contoh netral, nama file lama dipertahankan
├── script.js    # Form nonaktif, tanpa penyimpanan kredensial
├── style.css
├── styles.css   # CSS yang dimuat index.html
└── user.png
```

## Status dan Batasan

- Status: arsip latihan masa SMK, tidak dikembangkan, tidak dipromosikan.
- Bukan halaman login resmi dan tidak terhubung ke layanan media sosial mana pun.
- Tidak ada backend, database, atau autentikasi sungguhan. Form dinonaktifkan dan pola penyimpanan password lama sudah dihapus dari source perbaikan, tetapi riwayat Git lama belum dibersihkan.
- Nama dan tampilan layanan pihak ketiga adalah milik pemiliknya.

## Lisensi

Tidak dilisensikan. Repo ini arsip belajar dan tidak ditawarkan untuk dipakai ulang.
