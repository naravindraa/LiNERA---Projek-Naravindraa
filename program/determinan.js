// Determinan dengan eliminasi Gauss

// Membentuk matriks segitiga atas
function eliminasiGauss(A) {
  const U = salinMatriks(A);
  const langkah = [];
  let tukar = 0;
  for (let c = 0; c < U.length; c++) {
    const p = cariPivot(U, c, c);
    if (p < 0) {
      continue;
    }
    if (p !== c) {
      tukarBaris(U, c, p);
      tukar++;
      catat(langkah, 'R' + (c + 1) + ' ↔ R' + (p + 1) + ' (tanda determinan berubah)', U);
    }
    for (let i = c + 1; i < U.length; i++) {
      if (U[i][c].a !== 0) {
        const f = bagiPecahan(U[i][c], U[c][c]);
        const k = { a: -f.a, b: f.b };
        tambahBaris(U, i, c, k);
        catat(langkah, 'R' + (i + 1) + ' ← R' + (i + 1) + ' + (' + formatPecahan(k) + ') R' + (c + 1), U);
      }
    }
  }
  return { U: U, tukar: tukar, langkah: langkah };
}

// Hasil kali diagonal beserta tandanya
function hitungHasilDiagonal(U, tukar) {
  let hasil = { a: tukar % 2 === 0 ? 1 : -1, b: 1 };
  for (let i = 0; i < U.length; i++) {
    hasil = kaliPecahan(hasil, U[i][i]);
  }
  return hasil;
}

// Determinan matriks persegi
function hitungDeterminan(A) {
  if (A.length !== A[0].length) {
    throw new Error('Determinan hanya untuk matriks persegi.');
  }
  const e = eliminasiGauss(A);
  const diagonal = [];
  for (let i = 0; i < e.U.length; i++) {
    diagonal.push('(' + formatPecahan(e.U[i][i]) + ')');
  }
  const det = hitungHasilDiagonal(e.U, e.tukar);
  catat(e.langkah, 'det(A) = (-1)^' + e.tukar + ' × ' + diagonal.join(' × ') + ' = ' + formatPecahan(det), e.U);
  return { det: det, langkah: e.langkah };
}
