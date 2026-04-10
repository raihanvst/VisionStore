/* ================================================================
   PaymentPage/script.js — hanya pilih metode pembayaran
================================================================ */

const params     = new URLSearchParams(window.location.search);
const totalAngka = parseInt(params.get('total')) || 0;
const PAJAK      = 2500;
const grandTotal = totalAngka + PAJAK;

function formatRp(n) { return 'Rp' + n.toLocaleString('id-ID'); }

document.getElementById('summary-pesanan').textContent = formatRp(totalAngka);
document.getElementById('summary-total').textContent   = formatRp(grandTotal);
document.getElementById('footer-total').textContent    = formatRp(grandTotal);

const methodItems  = document.querySelectorAll('.method-item');
const btnPesan     = document.getElementById('btn-buat-pesanan');
let selectedMethod = null;

btnPesan.disabled = true;

methodItems.forEach(function(item) {
  item.addEventListener('click', function() {
    methodItems.forEach(function(el) { el.classList.remove('method-item--selected'); });
    item.classList.add('method-item--selected');
    selectedMethod = item.dataset.method;
    btnPesan.disabled = false;
  });
});

btnPesan.addEventListener('click', function() {
  if (!selectedMethod) return;
  const p = new URLSearchParams({ total: grandTotal, method: selectedMethod });
  window.location.href = '../SuccessPage/index.html?' + p.toString();
});