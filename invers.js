// Invers dengan [A | I]

// Menggabungkan A dengan identitas
function buatMatriksGabungan(A) {
  const I = buatMatriksIdentitas(A.length);
  const G = [];
  for (let i = 0; i < A.length; i++) {
    G.push(A[i].concat(I[i]));
  }
  return G;
}

// Gauss-Jordan pada bagian kiri
function reduksiMatriksGabungan(G) {
  return hitungMEBT(G, G.length);
}

// Mengambil bagian kanan
function ambilHasilInvers(G) {
  const B = [];
  for (let i = 0; i < G.length; i++) {
    B.push(G[i].slice(G.length));
  }
  return B;
}

// Memeriksa A × B = I
function cekInvers(A, B) {
  const C = kaliMatriks(A, B);
  let benar = true;
  for (let i = 0; i < C.length; i++) {
    for (let j = 0; j < C.length; j++) {
      if (C[i][j].a !== (i === j ? 1 : 0) || C[i][j].b !== 1) {
        benar = false;
      }
    }
  }
  return { hasil: C, benar: benar };
}

// Proses lengkap. invers bernilai null jika A singular
function hitungInvers(A) {
  if (A.length !== A[0].length) {
    throw new Error('Invers hanya untuk matriks persegi.');
  }
  const r = reduksiMatriksGabungan(buatMatriksGabungan(A));
  if (r.pivot.length < A.length) {
    return { invers: null, langkah: r.langkah };
  }
  const B = ambilHasilInvers(r.hasil);
  return { invers: B, cek: cekInvers(A, B), langkah: r.langkah };
}
