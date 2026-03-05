/* ================================================================
   main.js — Mulai dari Nol · Web Portfolio

   File ini punya 5 fitur utama:
   1. Navbar: berubah saat scroll + highlight menu aktif
   2. Hamburger menu: buka/tutup di mobile
   3. Scroll animation: elemen muncul saat di-scroll
   4. Modal gallery: tampilkan gambar besar
   5. Contact form: validasi + notifikasi sukses

   TIPS BELAJAR:
   Baca satu fitur dulu, pahami, baru lanjut ke berikutnya.
   Setiap fungsi sudah diberi komentar penjelasan.
================================================================ */


/* ----------------------------------------------------------------
   Tunggu sampai seluruh HTML selesai dibaca browser,
   baru jalankan semua kode JS di dalam fungsi ini.
   Ini mencegah error "cannot find element" karena elemen
   belum ada saat JS dieksekusi.
---------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', function () {


  /* ==============================================================
     FITUR 1: NAVBAR SCROLL EFFECT + ACTIVE LINK

     Dua hal terjadi saat user scroll:
     a) Navbar mendapat class "is-scrolled" → tambah bayangan
     b) Link navbar yang sesuai section aktif mendapat "is-active"
  ============================================================== */

  var navbar   = document.getElementById('navbar');
  var navLinks = document.querySelectorAll('.nav-link');

  /*
    IntersectionObserver untuk section:
    Mengamati kapan setiap <section> masuk ke area pandang layar.
    Saat masuk → update link navbar yang aktif.
  */
  var sections = document.querySelectorAll('section[id]');

  var sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var activeId = entry.target.id;

        // Hapus is-active dari semua link, lalu tambahkan ke yang cocok
        navLinks.forEach(function (link) {
          link.classList.remove('is-active');
          if (link.getAttribute('href') === '#' + activeId) {
            link.classList.add('is-active');
          }
        });
      }
    });
  }, {
    /*
      rootMargin: area deteksi diperluas.
      "-30% 0px -60% 0px" artinya section dianggap aktif
      saat berada di zona 30%–40% dari atas layar.
    */
    rootMargin: '-30% 0px -60% 0px'
  });

  sections.forEach(function (section) {
    sectionObserver.observe(section);
  });

  /*
    scroll event: tambahkan bayangan navbar saat halaman di-scroll.
    window.scrollY = posisi scroll vertikal saat ini (dalam piksel).
  */
  window.addEventListener('scroll', function () {
    if (window.scrollY > 20) {
      navbar.classList.add('is-scrolled');
    } else {
      navbar.classList.remove('is-scrolled');
    }
  });


  /* ==============================================================
     FITUR 2: HAMBURGER MENU (mobile)

     Klik tombol hamburger → toggle class "is-open" pada:
     - tombol hamburger sendiri (animasi → tanda ×)
     - panel mobile menu (muncul/hilang)

     "Toggle" = tambahkan class jika belum ada, hapus jika sudah ada.
  ============================================================== */

  var hamburger  = document.getElementById('hamburger');
  var mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('is-open');
    mobileMenu.classList.toggle('is-open');
  });

  /*
    Tutup mobile menu saat link di dalamnya diklik.
    Tanpa ini, menu tetap terbuka padahal sudah pindah section.
  */
  var mobileLinks = document.querySelectorAll('.mobile-link');
  mobileLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('is-open');
      mobileMenu.classList.remove('is-open');
    });
  });


  /* ==============================================================
     FITUR 3: SCROLL ANIMATION (fade-in saat elemen muncul di layar)

     Semua elemen dengan class "fade-in" mulai dari:
     - opacity: 0 (transparan)
     - translateY(28px) (sedikit di bawah posisi asli)

     IntersectionObserver menambahkan class "is-visible" saat
     elemen masuk ke area pandang layar → elemen muncul halus.

     Kenapa IntersectionObserver, bukan scroll event biasa?
     → Lebih efisien: tidak jalan setiap milidetik saat scroll,
       hanya jalan saat ada perubahan visibilitas elemen.
  ============================================================== */

  var fadeElements = document.querySelectorAll('.fade-in');

  var fadeObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        fadeObserver.unobserve(entry.target); // cukup sekali, stop amati
      }
    });
  }, {
    threshold: 0.12 // minimal 12% elemen harus terlihat dulu
  });

  fadeElements.forEach(function (el) {
    fadeObserver.observe(el);
  });


  /* ==============================================================
     FITUR 4: MODAL GALLERY (lightbox — gambar besar saat diklik)

     Cara kerja:
     1. Klik gambar di gallery → panggil openModal(src)
     2. openModal isi src di <img id="modalImg">
     3. Tambahkan is-open ke .modal-overlay → modal muncul
     4. Klik overlay atau tombol × → hapus is-open → modal hilang

     Fungsi openModal() dipanggil dari HTML via onclick="openModal(this.src)"
     Artinya fungsi ini perlu bisa diakses dari luar DOMContentLoaded.
     Makanya kita expose ke window (lihat di luar DOMContentLoaded di bawah).
  ============================================================== */

  var modalOverlay = document.getElementById('modalOverlay');
  var modalImg     = document.getElementById('modalImg');
  var modalClose   = document.getElementById('modalClose');

  // Klik background overlay (bukan gambar) → tutup modal
  modalOverlay.addEventListener('click', function (event) {
    /*
      event.target = elemen yang benar-benar diklik.
      Kita hanya tutup jika yang diklik adalah overlay-nya sendiri,
      bukan gambar di dalamnya (agar klik gambar tidak menutup modal).
    */
    if (event.target === modalOverlay) {
      closeModal();
    }
  });

  // Klik tombol × → tutup modal
  modalClose.addEventListener('click', closeModal);

  // Tombol Escape di keyboard → tutup modal
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeModal();
    }
  });

  function closeModal() {
    modalOverlay.classList.remove('is-open');
  }


  /* ==============================================================
     FITUR 5: CONTACT FORM
     Validasi sederhana + tampilkan pesan sukses.

     Catatan: form ini hanya simulasi (tidak benar-benar mengirim email).
     Untuk produksi nyata, butuh backend atau layanan seperti Formspree.
  ============================================================== */

  var contactForm   = document.getElementById('contactForm');
  var formSuccess   = document.getElementById('formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      /*
        event.preventDefault() = mencegah perilaku default form.
        Default form HTML: reload halaman saat submit.
        Kita cegah agar bisa menampilkan pesan sukses tanpa reload.
      */
      event.preventDefault();

      // Tampilkan pesan sukses
      formSuccess.classList.add('is-visible');

      // Reset semua field form ke kosong
      contactForm.reset();

      // Sembunyikan pesan sukses setelah 4 detik
      setTimeout(function () {
        formSuccess.classList.remove('is-visible');
      }, 4000);
    });
  }


}); // akhir DOMContentLoaded


/* ================================================================
   FUNGSI GLOBAL — dipanggil dari HTML lewat onclick="..."

   Fungsi ini perlu berada di luar DOMContentLoaded agar
   bisa diakses dari atribut HTML onclick="openModal(this.src)".
   Fungsi di dalam DOMContentLoaded hanya bisa dipakai di dalam
   blok itu saja (scope terbatas).
================================================================ */

/*
  openModal(src): tampilkan modal dengan gambar dari src yang diklik.
  Dipanggil via onclick="openModal(this.src)" di setiap gambar gallery.
  "this.src" = URL gambar yang diklik.
*/
function openModal(src) {
  var modalOverlay = document.getElementById('modalOverlay');
  var modalImg     = document.getElementById('modalImg');

  modalImg.src = src;               // isi gambar modal
  modalOverlay.classList.add('is-open'); // tampilkan overlay
}


/* ----------------------------------------------------------------
   KAMUS ISTILAH JS (untuk pemula)

   document.getElementById(id)   → ambil elemen berdasarkan id
   document.querySelectorAll(sel) → ambil semua elemen yang cocok selector
   element.classList.add(class)   → tambahkan class ke elemen
   element.classList.remove(class)→ hapus class dari elemen
   element.classList.toggle(class)→ tambah jika belum ada, hapus jika sudah
   element.addEventListener(ev, fn) → pantau event pada elemen
   event.preventDefault()         → batalkan perilaku default browser
   event.target                   → elemen yang benar-benar memicu event
   window.scrollY                 → posisi scroll halaman (piksel dari atas)
   setTimeout(fn, ms)             → jalankan fn setelah sekian milidetik
   new IntersectionObserver(fn)   → amati apakah elemen masuk area layar
   observer.observe(el)           → mulai amati elemen tertentu
   observer.unobserve(el)         → stop mengamati elemen tertentu
---------------------------------------------------------------- */
