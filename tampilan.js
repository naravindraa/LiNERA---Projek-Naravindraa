// Navigasi, input, dan penampilan hasil

const JUDUL = { dashboard: 'Dashboard', reduksi: 'Reduksi Matriks', determinan: 'Determinan', invers: 'Invers Matriks', spl: 'Sistem Persamaan Linear', tentang: 'Tentang Aplikasi' };
const CONTOH = {
  reduksi: [[0, 2, 4, 2], [1, 1, 1, 3], [2, 3, 5, 8]],
  determinan: [[0, 2, 1], [3, 1, 2], [1, 0, 4]],
  invers: [[2, 1, 1], [1, 3, 2], [1, 0, 0]],
  spl: [[1, 1, 1, 6], [2, -1, 1, 3], [1, 2, -1, 2]]
};
let menuAktif = 'dashboard';

// Mengambil elemen berdasarkan id
function el(id) {
  return document.getElementById(id);
}

// Berpindah halaman atau modul
function pindahMenu(menu) {
  menuAktif = menu;
  const tombol = document.querySelectorAll('nav button');
  for (let i = 0; i < tombol.length; i++) {
    tombol[i].classList.toggle('aktif', tombol[i].dataset.menu === menu);
  }
  const hitungan = CONTOH[menu] !== undefined;
  el('dashboard').hidden = menu !== 'dashboard';
  el('tentang').hidden = menu !== 'tentang';
  el('kerja').hidden = !hitungan;
  el('judul').textContent = JUDUL[menu];
  el('sidebar').classList.remove('buka');
  if (hitungan) {
    el('namaModul').textContent = JUDUL[menu];
    const persegi = menu === 'determinan' || menu === 'invers';
    el('labelBaris').textContent = persegi ? 'Ordo' : (menu === 'spl' ? 'Persamaan' : 'Baris');
    el('labelKolom').textContent = menu === 'spl' ? 'Variabel' : 'Kolom';
    el('wadahKolom').hidden = persegi;
    aturUkuran(el('baris'), menu === 'spl' ? 4 : 8, 3);
    el('input').innerHTML = '';
    aturUkuran(el('kolom'), menu === 'spl' ? 5 : 8, 3);
    ubahUkuran();
  }
}

// Mengatur batas dan nilai awal kotak ukuran
function aturUkuran(kotak, maks, awal) {
  kotak.max = maks;
  kotak.value = awal;
}

// Memastikan ukuran berupa bilangan bulat dalam batas
function cekUkuran() {
  const daftar = [el('baris')];
  if (!el('wadahKolom').hidden) {
    daftar.push(el('kolom'));
  }
  for (let i = 0; i < daftar.length; i++) {
    const nilai = Number(daftar[i].value);
    const maks = Number(daftar[i].max);
    const salah = nilai % 1 !== 0 || nilai < 1 || nilai > maks;
    daftar[i].classList.toggle('salah', salah);
    if (salah) {
      throw new Error('Ukuran harus bilangan bulat dari 1 sampai ' + maks + '.');
    }
  }
}

// Membangun ulang grid jika ukuran valid
function ubahUkuran() {
  try {
    cekUkuran();
    buatInputMatriks();
  } catch (e) {
    hapusHasil();
    el('pesan').textContent = e.message;
  }
}

// Ukuran matriks input saat ini
function ambilUkuran() {
  const baris = Number(el('baris').value);
  let kolom = Number(el('kolom').value);
  if (menuAktif === 'determinan' || menuAktif === 'invers') {
    kolom = baris;
  }
  if (menuAktif === 'spl') {
    kolom = kolom + 1;
  }
  return { baris: baris, kolom: kolom };
}

// Membuat kotak input; nilai lama dipertahankan
function buatInputMatriks() {
  const u = ambilUkuran();
  const wadah = el('input');
  const lama = {};
  const kotakLama = wadah.querySelectorAll('input');
  for (let i = 0; i < kotakLama.length; i++) {
    lama[kotakLama[i].dataset.posisi] = kotakLama[i].value;
  }
  wadah.innerHTML = '';
  wadah.style.gridTemplateColumns = 'repeat(' + u.kolom + ', 64px)';
  if (menuAktif === 'spl') {
    for (let j = 0; j < u.kolom; j++) {
      const judul = document.createElement('small');
      judul.textContent = j === u.kolom - 1 ? 'b' : 'x' + (j + 1);
      wadah.appendChild(judul);
    }
  }
  for (let i = 0; i < u.baris; i++) {
    for (let j = 0; j < u.kolom; j++) {
      const kotak = document.createElement('input');
      kotak.dataset.posisi = i + ',' + j;
      kotak.value = lama[i + ',' + j] || '';
      kotak.setAttribute('aria-label', 'baris ' + (i + 1) + ' kolom ' + (j + 1));
      if (menuAktif === 'spl' && j === u.kolom - 1) {
        kotak.className = 'kanan-b';
      }
      wadah.appendChild(kotak);
    }
  }
  hapusHasil();
}

// Membaca dan memvalidasi input
function ambilNilaiMatriks() {
  const u = ambilUkuran();
  const kotak = el('input').querySelectorAll('input');
  const M = [];
  let galat = null;
  for (let i = 0; i < u.baris; i++) {
    M.push([]);
    for (let j = 0; j < u.kolom; j++) {
      const k = kotak[i * u.kolom + j];
      k.classList.remove('salah');
      try {
        M[i].push(buatPecahan(k.value));
      } catch (e) {
        k.classList.add('salah');
        galat = e;
      }
    }
  }
  if (galat) {
    throw galat;
  }
  return M;
}

// Tabel HTML matriks
function tabel(M, desimal) {
  let html = '<div class="gulir"><table>';
  for (let i = 0; i < M.length; i++) {
    html += '<tr>';
    for (let j = 0; j < M[i].length; j++) {
      html += '<td>' + (desimal ? ubahKeDesimal(M[i][j]) : formatPecahan(M[i][j])) + '</td>';
    }
    html += '</tr>';
  }
  return html + '</table></div>';
}

// Daftar tahapan yang bisa dibuka tutup
function tampilkanLangkah(awal, langkah) {
  let html = '<details open><summary>Matriks awal</summary>' + tabel(awal) + '</details>';
  for (let i = 0; i < langkah.length; i++) {
    html += '<details><summary>' + (i + 1) + '. ' + langkah[i].teks + '</summary>' + tabel(langkah[i].matriks) + '</details>';
  }
  if (langkah.length === 0) {
    html += '<p>Tidak diperlukan operasi baris.</p>';
  }
  el('langkah').innerHTML = html;
}

// Menampilkan ringkasan dan matriks hasil
function tampilkanHasil(ringkasan, M) {
  let html = '<p class="teks">' + ringkasan + '</p>';
  if (M) {
    html += '<h3>Pecahan</h3>' + tabel(M) + '<h3>Desimal</h3>' + tabel(M, true);
  }
  el('hasil').innerHTML = html;
}

// Mengosongkan hasil agar tidak basi
function hapusHasil() {
  el('hasil').innerHTML = '<p>Isi matriks, lalu tekan Jalankan.</p>';
  el('langkah').innerHTML = '<p>Belum ada langkah.</p>';
  el('pesan').textContent = '';
}

// Menjalankan modul yang aktif
function prosesHitung() {
  hapusHasil();
  try {
    cekUkuran();
    const M = ambilNilaiMatriks();
    let langkah = [];
    if (menuAktif === 'reduksi') {
      const r = hitungMEBT(M);
      langkah = r.langkah;
      tampilkanHasil('MEBT diperoleh. Rank = ' + r.pivot.length + '.', r.hasil);
    } else if (menuAktif === 'determinan') {
      const r = hitungDeterminan(M);
      langkah = r.langkah;
      tampilkanHasil('det(A) = ' + formatPecahan(r.det) + '\nDesimal: ' + ubahKeDesimal(r.det));
    } else if (menuAktif === 'invers') {
      const r = hitungInvers(M);
      langkah = r.langkah;
      if (r.invers === null) {
        tampilkanHasil('Matriks singular, sehingga tidak memiliki invers.');
      } else {
        tampilkanHasil('Invers A⁻¹ ditemukan. Verifikasi A × A⁻¹ = I: ' + (r.cek.benar ? 'benar.' : 'gagal.'), r.invers);
        el('hasil').innerHTML += '<h3>A × A⁻¹</h3>' + tabel(r.cek.hasil);
      }
    } else {
      const A = [];
      const b = [];
      for (let i = 0; i < M.length; i++) {
        A.push(M[i].slice(0, -1));
        b.push(M[i][M[i].length - 1]);
      }
      const r = hitungSPL(A, b);
      langkah = r.langkah;
      let teks = 'Tidak memiliki solusi (ada baris 0 = bukan nol).';
      if (r.jenis === 'tunggal') {
        const desimal = [];
        for (let i = 0; i < A[0].length; i++) {
          desimal.push('x' + (i + 1) + ' ≈ ' + ubahKeDesimal(r.hasil[i][A[0].length]));
        }
        teks = 'Solusi tunggal\n' + r.solusi.join('\n') + '\n\nDesimal\n' + desimal.join('\n');
      } else if (r.jenis === 'tak hingga') {
        teks = 'Tak hingga banyak solusi\n' + r.solusi.join('\n') + '\nt1, t2, ... adalah bilangan real sembarang.';
      }
      tampilkanHasil(teks, r.hasil);
    }
    tampilkanLangkah(M, langkah);
  } catch (e) {
    hapusHasil();
    el('pesan').textContent = e.message;
  }
}

// Mengisi contoh sesuai modul
function isiContoh() {
  const data = CONTOH[menuAktif];
  el('baris').value = data.length;
  el('kolom').value = menuAktif === 'spl' ? data[0].length - 1 : data[0].length;
  el('baris').classList.remove('salah');
  el('kolom').classList.remove('salah');
  buatInputMatriks();
  const kotak = el('input').querySelectorAll('input');
  for (let i = 0; i < data.length; i++) {
    for (let j = 0; j < data[0].length; j++) {
      kotak[i * data[0].length + j].value = data[i][j];
    }
  }
}

// Mengosongkan input dan hasil
function resetInput() {
  el('input').innerHTML = '';
  try {
    cekUkuran();
  } catch (e) {
    el('baris').value = 3;
    el('kolom').value = 3;
  }
  ubahUkuran();
}

// Menghubungkan semua tombol
const tombolNav = document.querySelectorAll('nav button');
for (let i = 0; i < tombolNav.length; i++) {
  tombolNav[i].onclick = function () {
    pindahMenu(this.dataset.menu);
  };
}
el('tombolMenu').onclick = function () {
  el('sidebar').classList.toggle('buka');
};
el('baris').onchange = ubahUkuran;
el('kolom').onchange = ubahUkuran;
el('input').oninput = hapusHasil;
el('hitung').onclick = prosesHitung;
el('contoh').onclick = isiContoh;
el('reset').onclick = resetInput;
pindahMenu('dashboard');
