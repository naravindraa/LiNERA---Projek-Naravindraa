// Reduksi Gauss-Jordan hingga MEBT

// Menyimpan keterangan OBE dan kondisi matriks
function catat(langkah, teks, M) {
  langkah.push({ teks: teks, matriks: salinMatriks(M) });
}

// Baris pertama dengan nilai bukan nol pada kolom, atau -1
function cariPivot(M, mulai, kolom) {
  for (let i = mulai; i < M.length; i++) {
    if (M[i][kolom].a !== 0) {
      return i;
    }
  }
  return -1;
}

// Memindahkan pivot ke baris r
function aturPivot(M, r, kolom, langkah) {
  const p = cariPivot(M, r, kolom);
  if (p < 0) {
    return false;
  }
  if (p !== r) {
    tukarBaris(M, r, p);
    catat(langkah, 'R' + (r + 1) + ' ↔ R' + (p + 1), M);
  }
  return true;
}

// Membuat pivot bernilai 1
function ubahPivotJadiSatu(M, r, kolom, langkah) {
  if (M[r][kolom].a !== M[r][kolom].b) {
    const k = bagiPecahan({ a: 1, b: 1 }, M[r][kolom]);
    kaliBaris(M, r, k);
    catat(langkah, 'R' + (r + 1) + ' ← (' + formatPecahan(k) + ') R' + (r + 1), M);
  }
}

// Menolkan elemen lain pada kolom pivot
function eliminasiKolom(M, r, kolom, langkah) {
  for (let i = 0; i < M.length; i++) {
    if (i !== r && M[i][kolom].a !== 0) {
      const k = { a: -M[i][kolom].a, b: M[i][kolom].b };
      tambahBaris(M, i, r, k);
      catat(langkah, 'R' + (i + 1) + ' ← R' + (i + 1) + ' + (' + formatPecahan(k) + ') R' + (r + 1), M);
    }
  }
}

// batas = banyak kolom yang boleh dijadikan pivot
function hitungMEBT(A, batas) {
  const M = salinMatriks(A);
  const langkah = [];
  const pivot = [];
  const akhir = batas === undefined ? M[0].length : batas;
  let r = 0;
  for (let c = 0; c < akhir && r < M.length; c++) {
    if (aturPivot(M, r, c, langkah)) {
      ubahPivotJadiSatu(M, r, c, langkah);
      eliminasiKolom(M, r, c, langkah);
      pivot.push(c);
      r++;
    }
  }
  return { hasil: M, langkah: langkah, pivot: pivot };
}
