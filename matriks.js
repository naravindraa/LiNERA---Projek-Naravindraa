// Operasi dasar matriks

// Salinan matriks
function salinMatriks(M) {
  const salinan = [];
  for (let i = 0; i < M.length; i++) {
    salinan.push(M[i].slice());
  }
  return salinan;
}

// Menukar dua baris
function tukarBaris(M, i, j) {
  const sementara = M[i];
  M[i] = M[j];
  M[j] = sementara;
}

// Baris i dikali k
function kaliBaris(M, i, k) {
  for (let j = 0; j < M[i].length; j++) {
    M[i][j] = kaliPecahan(M[i][j], k);
  }
}

// Baris target ditambah k kali baris sumber
function tambahBaris(M, target, sumber, k) {
  for (let j = 0; j < M[target].length; j++) {
    M[target][j] = tambahPecahan(M[target][j], kaliPecahan(k, M[sumber][j]));
  }
}

// Matriks identitas n × n
function buatMatriksIdentitas(n) {
  const I = [];
  for (let i = 0; i < n; i++) {
    I.push([]);
    for (let j = 0; j < n; j++) {
      I[i].push({ a: i === j ? 1 : 0, b: 1 });
    }
  }
  return I;
}

// Perkalian A × B
function kaliMatriks(A, B) {
  const C = [];
  for (let i = 0; i < A.length; i++) {
    C.push([]);
    for (let j = 0; j < B[0].length; j++) {
      let jumlah = { a: 0, b: 1 };
      for (let k = 0; k < B.length; k++) {
        jumlah = tambahPecahan(jumlah, kaliPecahan(A[i][k], B[k][j]));
      }
      C[i].push(jumlah);
    }
  }
  return C;
}
