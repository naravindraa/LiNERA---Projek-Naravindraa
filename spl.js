// Sistem Persamaan Linear

// Matriks augmented [A | b]
function buatMatriksSPL(A, b) {
  const M = [];
  for (let i = 0; i < A.length; i++) {
    M.push(A[i].concat([b[i]]));
  }
  return M;
}

// Menentukan jenis solusi
function cekSolusi(R, pivot, n) {
  for (let i = pivot.length; i < R.length; i++) {
    if (R[i][n].a !== 0) {
      return 'tidak ada';
    }
  }
  if (pivot.length === n) {
    return 'tunggal';
  }
  return 'tak hingga';
}

// Indeks kolom tanpa pivot
function cariVariabelBebas(pivot, n) {
  const bebas = [];
  for (let j = 0; j < n; j++) {
    if (pivot.indexOf(j) < 0) {
      bebas.push(j);
    }
  }
  return bebas;
}

// Daftar x1, x2, ... dalam konstanta dan parameter t
function buatSolusiParametrik(R, pivot, bebas, n) {
  const solusi = [];
  for (let j = 0; j < n; j++) {
    const nomor = bebas.indexOf(j);
    if (nomor >= 0) {
      solusi[j] = 'x' + (j + 1) + ' = t' + (nomor + 1);
      continue;
    }
    const r = pivot.indexOf(j);
    let teks = '';
    if (R[r][n].a !== 0) {
      teks = formatPecahan(R[r][n]);
    }
    for (let k = 0; k < bebas.length; k++) {
      const c = R[r][bebas[k]];
      if (c.a === 0) {
        continue;
      }
      const besar = { a: nilaiMutlak(c.a), b: c.b };
      let suku = 't' + (k + 1);
      if (besar.a !== 1 || besar.b !== 1) {
        suku = '(' + formatPecahan(besar) + ')' + suku;
      }
      // Tanda dibalik karena suku dipindah ruas
      if (teks === '') {
        teks = (c.a > 0 ? '-' : '') + suku;
      } else {
        teks = teks + (c.a > 0 ? ' - ' : ' + ') + suku;
      }
    }
    solusi[j] = 'x' + (j + 1) + ' = ' + (teks || '0');
  }
  return solusi;
}

// Menyelesaikan SPL
function hitungSPL(A, b) {
  if (A.length > 4 || A[0].length > 5) {
    throw new Error('Maksimal 4 persamaan dan 5 variabel.');
  }
  const n = A[0].length;
  const r = hitungMEBT(buatMatriksSPL(A, b), n);
  const jenis = cekSolusi(r.hasil, r.pivot, n);
  const bebas = cariVariabelBebas(r.pivot, n);
  let solusi = [];
  if (jenis !== 'tidak ada') {
    solusi = buatSolusiParametrik(r.hasil, r.pivot, bebas, n);
  }
  return { jenis: jenis, solusi: solusi, bebas: bebas, hasil: r.hasil, pivot: r.pivot, langkah: r.langkah };
}
