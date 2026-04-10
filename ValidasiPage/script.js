/* ================================================================
   ValidasiPage/script.js
   — Baca total dari URL, tampilkan ringkasan,
     validasi form, lalu kirim ke PaymentPage.
================================================================ */

const params     = new URLSearchParams(window.location.search);
const totalAngka = parseInt(params.get('total')) || 0;
const PAJAK      = 2500;
const grandTotal = totalAngka + PAJAK;

function formatRp(angka) {
  return 'Rp' + angka.toLocaleString('id-ID');
}

// Isi ringkasan harga
document.getElementById('summary-pesanan').textContent = formatRp(totalAngka);
document.getElementById('summary-total').textContent   = formatRp(grandTotal);
document.getElementById('footer-total').textContent    = formatRp(grandTotal);

// Referensi field & tombol
const fieldNama   = document.getElementById('field-nama');
const fieldHp     = document.getElementById('field-hp');
const fieldAlamat = document.getElementById('field-alamat');
const fieldKode   = document.getElementById('field-kode');
const btnLanjut   = document.getElementById('btn-lanjutkan');

// Cek semua field terisi → aktifkan tombol
function cekValidasi() {
  const ok = fieldNama.value.trim()   !== '' &&
             fieldHp.value.trim()     !== '' &&
             fieldAlamat.value.trim() !== '' &&
             fieldKode.value.trim()   !== '';
  btnLanjut.disabled = !ok;
}

[fieldNama, fieldHp, fieldAlamat, fieldKode].forEach(function(input) {
  input.addEventListener('input', cekValidasi);
});

// Tombol Lanjutkan → kirim total ke PaymentPage
btnLanjut.addEventListener('click', function() {
  if (btnLanjut.disabled) return;
  window.location.href = '../PaymentPage/index.html?total=' + totalAngka;
});