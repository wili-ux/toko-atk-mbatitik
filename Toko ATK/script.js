document.addEventListener("DOMContentLoaded", () => {
  // --- Logika Navigasi Halaman ---
  const navItems = document.querySelectorAll(".nav-item");
  const pages = document.querySelectorAll(".page");

  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      const target = item.getAttribute("data-target");

      // Hapus class active dari semua menu dan halaman
      navItems.forEach((i) => i.classList.remove("active"));
      pages.forEach((p) => p.classList.remove("active"));

      // Tambahkan class active ke menu dan halaman yang diklik
      item.classList.add("active");
      document.getElementById(target).classList.add("active");
    });
  });

  // --- Logika Kalkulator Inventaris ---
  const priceInput = document.getElementById("price");
  const qtyInput = document.getElementById("qty");
  const resultDisplay = document.getElementById("result");

  function calculateTotal() {
    const price = parseFloat(priceInput.value) || 0;
    const qty = parseFloat(qtyInput.value) || 0;
    const total = price * qty;

    // Format ke Rupiah
    resultDisplay.innerText = new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(total);
  }

  // Jalankan kalkulasi setiap kali user mengetik
  priceInput.addEventListener("input", calculateTotal);
  qtyInput.addEventListener("input", calculateTotal);
});
