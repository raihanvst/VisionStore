/* ================================================================
   PaymentPage/script.js — Logika Halaman Pembayaran

   Yang ditangani di sini:
   1. Baca total dari URL parameter (dikirim dari HomePage)
   2. Tampilkan ringkasan harga
   3. Pilih metode pembayaran (klik → highlight)
   4. Tombol "Buat Pesanan" hanya aktif kalau metode sudah dipilih
================================================================ */

// ── 1. Baca total dari URL parameter ─────────────────────────
// Contoh URL: PaymentPage/index.html?total=999000
// URL parameter adalah cara paling sederhana kirim data antar halaman
// tanpa database. Di sini kita pakai URLSearchParams bawaan browser.

const params      = new URLSearchParams(window.location.search);
const totalAngka  = parseInt(params.get('total')) || 0;
const PAJAK       = 2500;
const grandTotal  = totalAngka + PAJAK;

// ── Helper: format angka ke Rupiah ────────────────────────────
function formatRp(angka) {
  return 'Rp' + angka.toLocaleString('id-ID');
}

// ── 2. Isi elemen ringkasan dengan data ───────────────────────
document.getElementById('summary-pesanan').textContent = formatRp(totalAngka);
document.getElementById('summary-total').textContent   = formatRp(grandTotal);
document.getElementById('footer-total').textContent    = formatRp(grandTotal);

// ── 3. Pilih metode pembayaran ────────────────────────────────
// Variabel untuk menyimpan metode yang sedang dipilih
let selectedMethod = null;

const methodItems  = document.querySelectorAll('.method-item');
const btnPesan     = document.getElementById('btn-buat-pesanan');

// Tombol disabled dulu — aktif setelah metode dipilih
btnPesan.disabled = true;

// Loop setiap opsi metode, pasang event klik
methodItems.forEach(function(item) {
  item.addEventListener('click', function() {

    // Hapus class selected dari semua item dulu
    methodItems.forEach(function(el) {
      el.classList.remove('method-item--selected');
    });

    // Tambahkan ke yang diklik
    item.classList.add('method-item--selected');

    // Simpan metode yang dipilih
    selectedMethod = item.dataset.method;  // "gopay" atau "bca"

    // Aktifkan tombol setelah metode dipilih
    btnPesan.disabled = false;
  });
});

// ── 4. Tombol "Buat Pesanan" ──────────────────────────────────
// Kalau diklik dan metode sudah dipilih → arahkan ke SuccessPage
btnPesan.addEventListener('click', function() {
  if (!selectedMethod) return;

  // Kirim data ke SuccessPage lewat URL parameter
  const params = new URLSearchParams({
    total  : grandTotal,
    method : selectedMethod
  });

  window.location.href = '../SuccessPage/index.html?' + params.toString();
});