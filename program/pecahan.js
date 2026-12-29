// Operasi pecahan eksak. Bentuk pecahan: { a: pembilang, b: penyebut }

// Nilai tanpa tanda negatif
function nilaiMutlak(x) {
  if (x < 0) {
    return -x;
  }
  return x;
}

// Menolak angka yang tidak lagi tepat di JavaScript
function cekAman(x) {
  if (nilaiMutlak(x) > Number.MAX_SAFE_INTEGER) {
    throw new Error('Angka terlalu besar untuk dihitung secara tepat. Gunakan nilai yang lebih kecil.');
  }
  return x;
}

// FPB dengan algoritma Euclid
function cariFPB(a, b) {
  a = nilaiMutlak(a);
  b = nilaiMutlak(b);
  while (b !== 0) {
    const sisa = a % b;
    a = b;
    b = sisa;
  }
  return a;
}

// Menyederhanakan dan menjaga penyebut positif
function sederhanakan(a, b) {
  if (b === 0) {
    throw new Error('Penyebut tidak boleh nol.');
  }
  if (b < 0) {
    a = -a;
    b = -b;
  }
  const f = cariFPB(a, b);
  return { a: a / f + 0, b: b / f };
}

// Mengubah teks (3, -2, 1/2, 0,5) menjadi pecahan
function buatPecahan(nilai) {
  const teks = String(nilai).trim().replace(',', '.');
  if (!/^-?\d{1,6}(\/-?\d{1,6}|\.\d{1,4})?$/.test(teks)) {
    throw new Error('Isi semua kotak dengan angka yang valid, misalnya 3, -2, 0,5, atau 1/2.');
  }
  if (teks.indexOf('/') >= 0) {
    const bagian = teks.split('/');
    return sederhanakan(Number(bagian[0]), Number(bagian[1]));
  }
  const titik = teks.indexOf('.');
  let penyebut = 1;
  if (titik >= 0) {
    for (let i = titik + 1; i < teks.length; i++) {
      penyebut = penyebut * 10;
    }
  }
  return sederhanakan(Number(teks.replace('.', '')), penyebut);
}

// x + y
function tambahPecahan(x, y) {
  const f = cariFPB(x.b, y.b);
  const kiri = cekAman(x.a * (y.b / f));
  const kanan = cekAman(y.a * (x.b / f));
  return sederhanakan(cekAman(kiri + kanan), cekAman((x.b / f) * y.b));
}

// x - y
function kurangPecahan(x, y) {
  return tambahPecahan(x, { a: -y.a, b: y.b });
}

// x × y, disilang dulu agar angkanya tetap kecil
function kaliPecahan(x, y) {
  const f = cariFPB(x.a, y.b);
  const g = cariFPB(y.a, x.b);
  return sederhanakan(cekAman((x.a / f) * (y.a / g)), cekAman((x.b / g) * (y.b / f)));
}

// x ÷ y
function bagiPecahan(x, y) {
  return kaliPecahan(x, sederhanakan(y.b, y.a));
}

// Teks pecahan
function formatPecahan(p) {
  if (p.b === 1) {
    return String(p.a);
  }
  return p.a + '/' + p.b;
}

// Nilai desimal, maksimal 6 angka di belakang koma
function ubahKeDesimal(p) {
  return String(Number((p.a / p.b).toFixed(6)));
}
