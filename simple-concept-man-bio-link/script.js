/* ================================================================
   script.js — Bio Link | Bagas - Coding Asik

   File ini punya 3 fitur:
   1. Animasi muncul bertahap (stagger reveal)
   2. Efek gelombang saat tombol diklik (ripple effect)
   3. Tooltip nama platform saat hover sosmed

   Catatan untuk pemula:
   Semua kode dibungkus dalam DOMContentLoaded agar JS
   tidak jalan sebelum seluruh elemen HTML selesai dibaca browser.
================================================================ */

document.addEventListener('DOMContentLoaded', function () {


  /* ==============================================================
     FITUR 1: STAGGER REVEAL
     Tombol muncul satu per satu dari bawah ke atas saat halaman dibuka.

     Cara kerja:
     - Semua tombol awalnya opacity: 0 (lihat CSS .btn, .social-btn)
     - Kita pakai IntersectionObserver untuk mendeteksi
       apakah elemen sudah masuk ke area pandang layar
     - Jika sudah masuk, tambahkan class "is-visible" → tombol muncul
     - transition-delay berbeda tiap tombol → efek bertahap
  ============================================================== */

  // Ambil semua tombol link dan tombol sosmed
  var allButtons = document.querySelectorAll('.btn, .social-btn');

  // Buat observer: fungsi yang mengawasi elemen di layar
  var observer = new IntersectionObserver(function (entries) {

    // entries = daftar elemen yang sedang diamati
    entries.forEach(function (entry) {

      // Kalau elemen sudah masuk area layar...
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible'); // tampilkan
        observer.unobserve(entry.target);         // stop mengamati (cukup sekali)
      }
    });

  }, { threshold: 0.1 }); // minimal 10% elemen harus terlihat

  // Daftarkan tiap tombol ke observer
  // index = urutan tombol (0, 1, 2, ...)
  allButtons.forEach(function (button, index) {
    // Jeda makin lama untuk tombol yang lebih ke bawah
    // contoh: tombol ke-0 = 300ms, ke-1 = 380ms, ke-2 = 460ms, dst.
    button.style.transitionDelay = (300 + index * 80) + 'ms';
    observer.observe(button);
  });


  /* ==============================================================
     FITUR 2: RIPPLE EFFECT
     Lingkaran muncul di titik klik, lalu membesar dan menghilang.

     Cara kerja:
     - Saat tombol ditekan (mousedown), buat elemen <span class="ripple">
     - Hitung posisi klik relatif terhadap tombol
     - Taruh lingkaran di posisi tersebut
     - Animasi CSS "ripple-expand" menjalankan efeknya
     - Hapus elemen setelah animasi selesai (600ms)

     Syarat: tombol harus punya position: relative + overflow: hidden
     (sudah ada di .btn di CSS)
  ============================================================== */

  document.querySelectorAll('.btn').forEach(function (button) {

    button.addEventListener('mousedown', function (event) {

      // Buat elemen lingkaran
      var ripple = document.createElement('span');
      ripple.classList.add('ripple');

      // Ukuran lingkaran = sisi terpanjang tombol
      var size = Math.max(button.offsetWidth, button.offsetHeight);

      // Posisi tombol relatif terhadap viewport (layar)
      var rect = button.getBoundingClientRect();

      // Posisi klik relatif terhadap sudut kiri-atas tombol
      var x = event.clientX - rect.left - size / 2;
      var y = event.clientY - rect.top  - size / 2;

      // Terapkan ukuran dan posisi
      ripple.style.width  = size + 'px';
      ripple.style.height = size + 'px';
      ripple.style.left   = x + 'px';
      ripple.style.top    = y + 'px';

      // Masukkan ke dalam tombol
      button.appendChild(ripple);

      // Hapus setelah animasi selesai (durasi di CSS = 0.6s = 600ms)
      setTimeout(function () {
        ripple.remove();
      }, 600);

    });
  });


  /* ==============================================================
     FITUR 3: TOOLTIP SOSIAL MEDIA
     Label nama platform muncul di atas ikon saat di-hover.

     Kenapa tidak pakai CSS ::after saja?
     Karena tooltip CSS sering terpotong oleh overflow dari parent.
     Solusi: buat elemen tooltip langsung di <body> dengan
     position: fixed, sehingga tidak terpengaruh parent manapun.

     Cara kerja:
     - Buat SATU elemen tooltip dan simpan di <body>
     - Saat hover masuk → isi teks, hitung posisi, tambah "is-visible"
     - Saat hover keluar → hapus "is-visible"
  ============================================================== */

  // Buat satu elemen tooltip, dipakai ulang untuk semua ikon
  var tooltip = document.createElement('div');
  tooltip.classList.add('tooltip');
  document.body.appendChild(tooltip);

  // Fungsi: tampilkan tooltip di atas tombol yang di-hover
  function showTooltip(button) {
    var label = button.getAttribute('aria-label');
    if (!label) return; // batal jika tidak ada label

    // Isi teks tooltip
    tooltip.textContent = label;
    tooltip.classList.add('is-visible');

    // Hitung posisi: di atas dan di tengah tombol
    var rect      = button.getBoundingClientRect();
    var tooltipW  = tooltip.offsetWidth;
    var leftPos   = rect.left + rect.width / 2 - tooltipW / 2;

    // Pastikan tidak melewati tepi layar kiri/kanan
    leftPos = Math.max(8, Math.min(leftPos, window.innerWidth - tooltipW - 8));

    tooltip.style.left = leftPos + 'px';
    tooltip.style.top  = (rect.top - 36) + 'px'; // 36px di atas tombol
  }

  // Fungsi: sembunyikan tooltip
  function hideTooltip() {
    tooltip.classList.remove('is-visible');
  }

  // Pasang event listener ke setiap tombol sosmed
  document.querySelectorAll('.social-btn').forEach(function (button) {
    button.addEventListener('mouseenter', function () { showTooltip(button); });
    button.addEventListener('mouseleave', hideTooltip);
  });


}); // akhir DOMContentLoaded


/* ----------------------------------------------------------------
   KAMUS ISTILAH JS — untuk pemula

   document.querySelector()    → ambil SATU elemen pertama yang cocok
   document.querySelectorAll() → ambil SEMUA elemen yang cocok
   element.classList.add()     → tambahkan class ke elemen
   element.classList.remove()  → hapus class dari elemen
   element.addEventListener()  → pantau event (klik, hover, dll)
   element.appendChild()       → masukkan elemen anak ke dalam elemen
   element.getBoundingClientRect() → posisi & ukuran elemen di layar
   setTimeout(fn, ms)          → jalankan fn setelah sekian ms
   Math.max(a, b)              → ambil nilai terbesar dari a atau b
   Math.min(a, b)              → ambil nilai terkecil dari a atau b
---------------------------------------------------------------- */
