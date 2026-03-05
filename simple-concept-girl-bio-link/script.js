/* ================================================================
   girl-script.js — Bio Link | Nadia Putri

   Fitur yang sama dengan versi cowok:
   1. Animasi muncul bertahap (stagger reveal)
   2. Efek gelombang saat tombol diklik (ripple effect)
   3. Tooltip nama platform saat hover sosmed

   Kode JS ini sengaja dibuat identik strukturnya dengan versi cowok
   agar kamu bisa membandingkan keduanya dan belajar bahwa
   logika JS bisa dipakai ulang meskipun tampilan CSS berbeda.
================================================================ */

document.addEventListener('DOMContentLoaded', function () {


  /* ==============================================================
     FITUR 1: STAGGER REVEAL
     Tombol muncul satu per satu dari bawah ke atas.

     IntersectionObserver mengamati apakah elemen sudah masuk
     ke area pandang layar. Kalau sudah, tambah class "is-visible".
  ============================================================== */

  // Ambil semua tombol link dan tombol sosmed
  var allButtons = document.querySelectorAll('.btn, .social-btn');

  // Buat observer (pengamat elemen di layar)
  var observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

      // Jika elemen sudah masuk ke area layar
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // stop amati, cukup sekali
      }
    });

  }, { threshold: 0.1 }); // minimal 10% elemen harus kelihatan

  // Daftarkan tiap tombol ke observer dengan jeda berbeda
  allButtons.forEach(function (button, index) {
    // Jeda bertambah 80ms untuk tiap tombol berikutnya
    button.style.transitionDelay = (280 + index * 80) + 'ms';
    observer.observe(button);
  });


  /* ==============================================================
     FITUR 2: RIPPLE EFFECT
     Lingkaran muncul di titik klik, membesar, lalu menghilang.

     Perbedaan kecil dari versi cowok:
     Kita cari elemen .btn-ripple-wrap di dalam tombol
     sebagai "container" tempat ripple dimasukkan.
     Ini agar ripple lebih terkontrol posisinya.
     
     Tapi kalau tidak ada .btn-ripple-wrap, kita masukkan langsung ke tombol.
  ============================================================== */

  document.querySelectorAll('.btn').forEach(function (button) {

    button.addEventListener('mousedown', function (event) {

      // Buat elemen lingkaran ripple
      var ripple = document.createElement('span');
      ripple.classList.add('ripple');

      // Ukuran ripple = sisi terpanjang tombol
      var size = Math.max(button.offsetWidth, button.offsetHeight);

      // Posisi klik relatif terhadap tombol
      var rect = button.getBoundingClientRect();
      var x    = event.clientX - rect.left  - size / 2;
      var y    = event.clientY - rect.top   - size / 2;

      // Terapkan ukuran dan posisi
      ripple.style.width  = size + 'px';
      ripple.style.height = size + 'px';
      ripple.style.left   = x + 'px';
      ripple.style.top    = y + 'px';

      // Masukkan ripple ke dalam tombol
      button.appendChild(ripple);

      // Hapus elemen ripple setelah animasi selesai (600ms)
      setTimeout(function () {
        ripple.remove();
      }, 600);

    });
  });


  /* ==============================================================
     FITUR 3: TOOLTIP SOSIAL MEDIA
     Label nama platform muncul di atas ikon saat di-hover.

     Sama persis dengan versi cowok.
     Ini membuktikan bahwa satu fungsi JS bisa dipakai
     di dua proyek yang berbeda tampilannya.
  ============================================================== */

  // Buat satu elemen tooltip, ditaruh di <body>
  var tooltip = document.createElement('div');
  tooltip.classList.add('tooltip');
  document.body.appendChild(tooltip);

  // Fungsi: tampilkan tooltip di atas tombol yang di-hover
  function showTooltip(button) {
    var label = button.getAttribute('aria-label');
    if (!label) return;

    tooltip.textContent = label;
    tooltip.classList.add('is-visible');

    // Hitung posisi: di atas dan di tengah horizontal tombol
    var rect     = button.getBoundingClientRect();
    var tooltipW = tooltip.offsetWidth;
    var leftPos  = rect.left + rect.width / 2 - tooltipW / 2;

    // Pastikan tidak melewati tepi layar
    leftPos = Math.max(8, Math.min(leftPos, window.innerWidth - tooltipW - 8));

    tooltip.style.left = leftPos + 'px';
    tooltip.style.top  = (rect.top - 36) + 'px';
  }

  // Fungsi: sembunyikan tooltip
  function hideTooltip() {
    tooltip.classList.remove('is-visible');
  }

  // Pasang event ke tiap tombol sosmed
  document.querySelectorAll('.social-btn').forEach(function (button) {
    button.addEventListener('mouseenter', function () { showTooltip(button); });
    button.addEventListener('mouseleave', hideTooltip);
  });


}); // akhir DOMContentLoaded


/* ----------------------------------------------------------------
   PERBANDINGAN: Versi Cowok vs Versi Cewek

   HTML  : Struktur berbeda (versi cewek punya banner + 2 baris teks tombol)
   CSS   : Tema berbeda (dark/biru vs light/rose), tapi pola class sama
   JS    : Hampir IDENTIK — karena logikanya sama, hanya selector yang sama

   Pelajaran: Pisahkan tampilan (CSS) dari logika (JS).
   Satu file JS bisa melayani banyak tampilan yang berbeda.
---------------------------------------------------------------- */
