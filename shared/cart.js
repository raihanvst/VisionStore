/* ================================================================
   shared/cart.js — Logika Keranjang Belanja
   Dipakai oleh SEMUA halaman yang punya navbar + cart sidebar.

   Cara pakai di HTML:
     <script src="../shared/cart.js"></script>
   (harus dipanggil SETELAH elemen cart sidebar ada di DOM)

   Yang diexport (tersedia secara global):
     - cartItems      → array state keranjang
     - addToCart(card) → tambah produk dari elemen .card
     - renderCart()   → gambar ulang isi sidebar
     - openCart()     → buka sidebar
     - closeCart()    → tutup sidebar
================================================================ */

// ── State ─────────────────────────────────────────────────────
// Array ini menyimpan semua produk di keranjang.
// Setiap item: { id, img, name, brand, price, qty }
let cartItems = [];

// Ongkir flat sesuai desain
const ONGKIR = 2500;

// ── Referensi elemen DOM ──────────────────────────────────────
const cartSidebar  = document.getElementById('cart-sidebar');
const cartOverlay  = document.getElementById('cart-overlay');
const cartClose    = document.getElementById('cart-close');
const cartList     = document.getElementById('cart-list');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartTotal    = document.getElementById('cart-total');
const cartBadge    = document.getElementById('cart-badge');
const navCartBtn   = document.getElementById('nav-cart-btn');

// ── Helper: format angka ke Rupiah ────────────────────────────
// 999000 → "Rp999.000"
function formatRp(angka) {
  return 'Rp' + angka.toLocaleString('id-ID');
}

// ── Helper: parse string harga ke angka ──────────────────────
// "Rp 999.000" → 999000
function parseHarga(str) {
  return parseInt(str.replace(/[^\d]/g, '')) || 0;
}

// ── openCart() ────────────────────────────────────────────────
function openCart() {
  cartSidebar.classList.remove('hidden');
  cartOverlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

// ── closeCart() ───────────────────────────────────────────────
function closeCart() {
  cartSidebar.classList.add('hidden');
  cartOverlay.classList.add('hidden');
  document.body.style.overflow = '';
}

// ── renderCart() ──────────────────────────────────────────────
// Dipanggil setiap ada perubahan di cartItems.
// Menghapus isi list lalu menggambar ulang dari array.
function renderCart() {
  cartList.innerHTML = '';

  if (cartItems.length === 0) {
    cartList.innerHTML = '<p class="cart-empty">Keranjang kosong.</p>';
    cartSubtotal.textContent = formatRp(0);
    cartTotal.textContent    = formatRp(0);
    cartBadge.textContent    = '0';
    return;
  }

  let subtotal = 0;

  cartItems.forEach(function(item, index) {
    subtotal += item.price * item.qty;

    // Background selang-seling
    const bgClass = index % 2 === 0 ? 'cart-item--light' : '';

    const el = document.createElement('div');
    el.className = 'cart-item ' + bgClass;
    el.innerHTML =
      '<img class="cart-item__img" src="' + item.img + '" alt="' + item.name + '" />' +
      '<div class="cart-item__info">' +
        '<div class="cart-item__name">' + item.name + '</div>' +
        '<div class="cart-item__brand">' + item.brand + '</div>' +
        '<div class="cart-item__qty-row">' +
          '<button class="cart-qty-btn" data-index="' + index + '" data-action="minus">-</button>' +
          '<span class="cart-qty-val">' + item.qty + '</span>' +
          '<button class="cart-qty-btn" data-index="' + index + '" data-action="plus">+</button>' +
        '</div>' +
      '</div>' +
      '<div class="cart-item__price">' + formatRp(item.price * item.qty) + '</div>';

    cartList.appendChild(el);
  });

  cartSubtotal.textContent = formatRp(subtotal);
  cartTotal.textContent    = formatRp(subtotal + ONGKIR);

  // Update badge angka di navbar
  const totalQty = cartItems.reduce(function(sum, i) { return sum + i.qty; }, 0);
  cartBadge.textContent = totalQty;
}

// ── addToCart(card) ───────────────────────────────────────────
// Menerima elemen .card, baca data-*, tambah ke cartItems.
// Kalau produk sudah ada (id sama), cukup naikkan qty-nya.
function addToCart(card) {
  const id    = card.dataset.img;  // URL gambar sebagai ID unik
  const name  = card.dataset.name;
  const brand = card.dataset.brand;
  const img   = card.dataset.img;
  const price = parseHarga(card.dataset.price);

  const existing = cartItems.find(function(i) { return i.id === id; });
  if (existing) {
    existing.qty += 1;
  } else {
    cartItems.push({ id, img, name, brand, price, qty: 1 });
  }

  renderCart();
  openCart();
}

// ── Event listeners cart ──────────────────────────────────────
// Tombol buka dari navbar
navCartBtn.addEventListener('click', openCart);

// Tombol tutup (×)
cartClose.addEventListener('click', closeCart);

// Klik area gelap di luar sidebar
cartOverlay.addEventListener('click', closeCart);

// Tombol +/- di dalam sidebar (event delegation)
cartList.addEventListener('click', function(e) {
  const btn = e.target.closest('.cart-qty-btn');
  if (!btn) return;

  const idx    = parseInt(btn.dataset.index);
  const action = btn.dataset.action;

  if (action === 'plus') {
    cartItems[idx].qty += 1;
  } else {
    cartItems[idx].qty -= 1;
    if (cartItems[idx].qty <= 0) {
      cartItems.splice(idx, 1);  // hapus kalau qty jadi 0
    }
  }
  renderCart();
});

// Render awal (kosong)
renderCart();

// ── Event: tombol Check Out ───────────────────────────────────
// Ambil subtotal dari cartItems, kirim ke PaymentPage lewat URL param.
// Kalau keranjang kosong, tidak melakukan apa-apa.
document.querySelector('.cart-checkout-btn').addEventListener('click', function() {
  if (cartItems.length === 0) return;

  const subtotal = cartItems.reduce(function(sum, i) {
    return sum + i.price * i.qty;
  }, 0);

  // Cari root folder (satu level di atas folder halaman aktif)
  // window.location.pathname contoh: /visionstore/HomePage/index.html
  // Kita ambil bagian sampai nama folder terakhir, lalu ganti ke PaymentPage
  const pathParts = window.location.pathname.split('/');
  pathParts[pathParts.length - 2] = 'ValidasiPage';
  pathParts[pathParts.length - 1] = 'index.html';
  window.location.href = pathParts.join('/') + '?total=' + subtotal;
});