# LINERA
Kalkulator Aljabar Linear berbasis web: MEBT, determinan, invers, dan SPL dengan pecahan eksak serta langkah OBE.

Identitas: Rasca Nara Ravindra Y / 140810250085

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
