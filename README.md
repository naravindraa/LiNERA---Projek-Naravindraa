# LINERA
Kalkulator Aljabar Linear berbasis web: MEBT, determinan, invers, dan SPL dengan pecahan eksak serta langkah OBE.

Identitas: [NAMA MAHASISWA] / [NIM MAHASISWA]

## Teknologi
HTML5, CSS3, JavaScript Vanilla. Tanpa framework, backend, database, library, `Math`, atau `BigInt`.

## Struktur
    index.html          halaman aplikasi
    gaya/               tema.css, layout.css, komponen.css
    program/            logika dan antarmuka
    pengujian/          pengujian.js

## Modul
- `pecahan.js`: pecahan, FPB, operasi hitung, validasi angka.
- `matriks.js`: operasi baris, identitas, perkalian.
- `reduksi.js`: Gauss-Jordan hingga MEBT (maksimal 8 × 8).
- `determinan.js`: eliminasi Gauss dan tanda pertukaran baris.
- `invers.js`: [A | I] dan verifikasi A × A⁻¹ = I.
- `spl.js`: solusi tunggal, tidak ada, atau parametrik (maksimal 4 × 5).
- `tampilan.js`: navigasi, input, tombol, dan hasil.

Batas input: bilangan bulat sampai 6 digit, desimal sampai 4 angka di belakang koma, atau pecahan. Jika perhitungan melewati batas presisi JavaScript, muncul pesan kesalahan (bukan hasil yang keliru).

## Menjalankan di VS Code
1. Ekstrak ZIP, lalu pilih File > Open Folder > `LINERA`.
2. Buka `index.html` langsung di browser, atau pasang ekstensi Live Server, klik kanan `index.html` > Open with Live Server.

## Pengujian
1. Pasang Node.js.
2. Di terminal VS Code, dari folder `LINERA`: `node pengujian/pengujian.js`

Pengujian antarmuka (manual, centang setelah dicoba):
- [ ] Jalankan, Data Sampel, dan Kosongkan di keempat modul
- [ ] Kotak kosong atau huruf memunculkan pesan
- [ ] Semua menu sidebar dan penanda menu aktif
- [ ] Lebar desktop, tablet, dan ponsel (DevTools: Ctrl+Shift+M)

## Mengunggah ke GitHub
1. Di github.com, buat repository publik `LINERA` tanpa README.
2. Di terminal:

       git init
       git add .
       git commit -m "Proyek akhir LINERA"
       git branch -M main
       git remote add origin https://github.com/USERNAME/LINERA.git
       git push -u origin main

Ganti `USERNAME`. Pastikan `index.html` berada di akar repository.

## GitHub Pages
1. Buka repository > Settings > Pages.
2. Source: Deploy from a branch. Branch: `main`, folder `/ (root)`, lalu Save.
3. Tunggu beberapa menit, lalu buka `https://USERNAME.github.io/LINERA/`.
