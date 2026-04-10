/* ================================================================
   HomePage/script.js — Logika Khusus Homepage
   Menangani: modal detail produk + event klik kartu produk.

   Cara load di HTML (urutan penting!):
     <script src="../shared/cart.js"></script>   ← load dulu
     <script src="script.js"></script>            ← baru ini
================================================================ */

// ── Referensi elemen modal ────────────────────────────────────
const modalOverlay = document.getElementById('modal-overlay');
const modalClose   = document.getElementById('modal-close');
const modalImg     = document.getElementById('modal-img');
const modalBrand   = document.getElementById('modal-brand');
const modalName    = document.getElementById('modal-name');
const modalOrig    = document.getElementById('modal-original');
const modalPrice   = document.getElementById('modal-price');
const modalScore   = document.getElementById('modal-score');
const modalCount   = document.getElementById('modal-count');
const modalDesc    = document.getElementById('modal-desc');
const qtyValue     = document.getElementById('qty-value');
const qtyMinus     = document.getElementById('qty-minus');
const qtyPlus      = document.getElementById('qty-plus');

// ── openModal(card) ───────────────────────────────────────────
// Membaca data-* dari elemen .card, mengisi modal, lalu menampilkannya.
function openModal(card) {
  const original = card.dataset.original || '';

  modalImg.src           = card.dataset.img;
  modalImg.alt           = card.dataset.name;
  modalBrand.textContent = card.dataset.brand;
  modalName.textContent  = card.dataset.name;
  modalScore.textContent = card.dataset.score;
  modalCount.textContent = card.dataset.count;
  modalPrice.textContent = card.dataset.price;
  modalDesc.textContent  = card.dataset.desc;

  // Harga coret hanya tampil kalau ada
  if (original) {
    modalOrig.textContent    = original;
    modalOrig.style.display  = 'inline';
  } else {
    modalOrig.textContent    = '';
    modalOrig.style.display  = 'none';
  }

  qtyValue.textContent = '1';  // reset qty setiap buka

  modalOverlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

// ── closeModal() ──────────────────────────────────────────────
function closeModal() {
  modalOverlay.classList.add('hidden');
  document.body.style.overflow = '';
}

// ── Event: tombol tutup modal ─────────────────────────────────
modalClose.addEventListener('click', closeModal);

// Klik di luar card modal (area overlay)
modalOverlay.addEventListener('click', function(e) {
  if (e.target === modalOverlay) closeModal();
});

// ── Event: quantity di modal ──────────────────────────────────
qtyMinus.addEventListener('click', function() {
  let val = parseInt(qtyValue.textContent);
  if (val > 1) qtyValue.textContent = val - 1;
});

qtyPlus.addEventListener('click', function() {
  qtyValue.textContent = parseInt(qtyValue.textContent) + 1;
});

// ── Tombol "Beli" di modal → navigasi ke PaymentPage ─────────
// Baca harga dari teks modal, kirim lewat URL parameter.
// Contoh: "Rp 999.000" → strip semua non-digit → 999000
// Lalu kirim sebagai: PaymentPage/index.html?total=999000
document.querySelector('.modal__btn-beli').addEventListener('click', function() {
  const hargaText  = document.getElementById('modal-price').textContent;
  const totalAngka = parseInt(hargaText.replace(/[^\d]/g, '')) || 0;
  window.location.href = '../ValidasiPage/index.html?total=' + totalAngka;
});

// ── Event delegation: semua klik di halaman ───────────────────
// Satu listener menangani semua tombol kartu produk.
document.addEventListener('click', function(e) {

  // "Beli Sekarang" → buka modal detail
  if (e.target.classList.contains('card__btn-buy')) {
    const card = e.target.closest('.card');
    if (card) openModal(card);
    return;
  }

  // Ikon cart di kartu → tambah ke keranjang (dari shared/cart.js)
  const cartBtn = e.target.closest('.card__btn-cart');
  if (cartBtn) {
    const card = cartBtn.closest('.card');
    if (card) addToCart(card);
    return;
  }

  // Tombol full-width Sport → juga tambah ke keranjang
  const fullBtn = e.target.closest('.card__btn-full');
  if (fullBtn) {
    const card = fullBtn.closest('.card');
    if (card) addToCart(card);
    return;
  }
});

// ── Tutup modal dengan Escape ─────────────────────────────────
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeModal();
});