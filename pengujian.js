// Jalankan: node pengujian/pengujian.js
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const berkas = ['pecahan', 'matriks', 'reduksi', 'determinan', 'invers', 'spl'];
for (let i = 0; i < berkas.length; i++) {
  vm.runInThisContext(fs.readFileSync(path.join(__dirname, '..', 'program', berkas[i] + '.js'), 'utf8'));
}
let gagal = 0;

// Membandingkan hasil dengan jawaban yang diketahui
function uji(nama, dapat, harap) {
  const ok = JSON.stringify(dapat) === JSON.stringify(harap);
  if (!ok) {
    gagal++;
  }
  console.log((ok ? 'LULUS ' : 'GAGAL ') + nama + (ok ? '' : ' -> ' + JSON.stringify(dapat)));
}
// Angka biasa menjadi matriks pecahan
function m(data) {
  return data.map(function (baris) {
    return baris.map(buatPecahan);
  });
}
// Matriks pecahan menjadi teks
function t(M) {
  return M.map(function (baris) {
    return baris.map(formatPecahan);
  });
}
// SPL dari matriks augmented
function spl(data) {
  const M = m(data);
  return hitungSPL(M.map(function (r) { return r.slice(0, -1); }), M.map(function (r) { return r[r.length - 1]; }));
}

uji('identitas: MEBT', t(hitungMEBT(m([[1, 0], [0, 1]])).hasil), [['1', '0'], ['0', '1']]);
uji('identitas: determinan', formatPecahan(hitungDeterminan(m([[1, 0], [0, 1]])).det), '1');
uji('singular: determinan 0', formatPecahan(hitungDeterminan(m([[1, 2], [2, 4]])).det), '0');
uji('singular: tanpa invers', hitungInvers(m([[1, 2], [2, 4]])).invers, null);
uji('pivot nol: MEBT', t(hitungMEBT(m([[0, 1], [1, 0]])).hasil), [['1', '0'], ['0', '1']]);
uji('tukar baris: determinan negatif', formatPecahan(hitungDeterminan(m([[0, 1], [1, 0]])).det), '-1');
uji('determinan positif', formatPecahan(hitungDeterminan(m([[2, 1], [1, 3]])).det), '5');
uji('determinan contoh 3x3', formatPecahan(hitungDeterminan(m([[0, 2, 1], [3, 1, 2], [1, 0, 4]])).det), '-21');
const inv = hitungInvers(m([[4, 7], [2, 6]]));
uji('invers valid', t(inv.invers), [['3/5', '-7/10'], ['-1/5', '2/5']]);
uji('verifikasi invers', inv.cek.benar, true);
uji('SPL tunggal', spl([[1, 1, 1, 6], [2, -1, 1, 3], [1, 2, -1, 2]]).solusi, ['x1 = 1', 'x2 = 2', 'x3 = 3']);
uji('SPL tanpa solusi', spl([[1, 1, 2], [1, 1, 3]]).jenis, 'tidak ada');
uji('SPL tak hingga', spl([[1, 1, 2], [2, 2, 4]]).solusi, ['x1 = 2 - t1', 'x2 = t1']);
const besar = spl([[1, 0, 0, 0, 1, 1], [0, 1, 0, 0, 2, 2], [0, 0, 1, 0, -1, 3], [0, 0, 0, 1, 0, 4]]);
uji('SPL 4x5', besar.solusi, ['x1 = 1 - t1', 'x2 = 2 - (2)t1', 'x3 = 3 + t1', 'x4 = 4', 'x5 = t1']);
uji('desimal dan pecahan', [formatPecahan(buatPecahan('0,5')), formatPecahan(buatPecahan('2/-4'))], ['1/2', '-1/2']);
const salah = ['', 'abc', '1/0', '1//2'];
for (let i = 0; i < salah.length; i++) {
  let ditolak = false;
  try {
    buatPecahan(salah[i]);
  } catch (e) {
    ditolak = true;
  }
  uji('input ditolak "' + salah[i] + '"', ditolak, true);
}
console.log(gagal === 0 ? 'Semua pengujian lulus.' : gagal + ' pengujian gagal.');
process.exitCode = gagal === 0 ? 0 : 1;
