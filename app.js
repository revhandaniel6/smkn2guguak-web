/* v5 (8 Des 2026): versi app.js?v=33 — kelas tombol & ukuran huruf diseragamkan, aman dipakai di profil.html */
/**
 * ============================================================================
 * SMK NEGERI 2 KEC. GUGUAK - INTERACTIVE APPLICATION CONTROLLER
 * Synthesizing: Westbourne Intro, Stratford Layout, BMCHS Features, ISZL Motion
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initWestbourneIntro();
  initStratfordNavigation();
  initBMCHSCounters();
  initProgramFilterAndModal();
  initCampusFacilitiesTour();
  initISZLScrollEffects();
  initPPDBModal();
  initInquireModal();
  initPortalSiswaModal();
  initNewsModal();
  initVisiMisiModal();
  initFAQAccordion();
  initModalScrollProtection();
});

/* ============================================================================
   1. LOGO ASSEMBLY INTRO ANIMATION CONTROLLER (OPTIMIZED TIMING)
   ============================================================================ */
function initWestbourneIntro() {
  const introOverlay = document.getElementById('westbourne-intro-overlay');
  if (!introOverlay) return;

  // PERBAIKAN V3: hilang saat window "load" (min. 1,35 dtk animasi), batas maksimal 3 dtk,
  // dan langsung dilewati jika pengguna memilih "kurangi animasi".
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let dismissed = false;
  const dismissIntro = () => {
    if (dismissed) return;
    dismissed = true;
    introOverlay.classList.add('hide-intro');
    introOverlay.setAttribute('aria-hidden', 'true');
    // Remove from render tree after slide-up so infinite HUD rings stop using GPU on Android 10 & below
    setTimeout(() => {
      introOverlay.style.display = 'none';
    }, 600);
  };
  if (reduceMotion) {
    dismissed = true;
    introOverlay.style.display = 'none';
    introOverlay.setAttribute('aria-hidden', 'true');
    return;
  }
  const introStart = Date.now();
  const onPageLoad = () => setTimeout(dismissIntro, Math.max(0, 1350 - (Date.now() - introStart)));
  if (document.readyState === 'complete') onPageLoad();
  else window.addEventListener('load', onPageLoad, { once: true });
  setTimeout(dismissIntro, 3000); // fallback: jangan pernah lebih dari 3 detik
}

/* ============================================================================
   2. STRATFORD ACADEMY SIGNATURE TWO-TIER HEADER & MOBILE DRAWER
   ============================================================================ */
function initStratfordNavigation() {
  const siteHeader = document.getElementById('site-header') || document.getElementById('iszl-site-header');
  const sideDock = document.getElementById('stratford-side-dock');
  const mobileMenuBtn = document.getElementById('btn-mobile-menu');
  const mobileMenuDrawer = document.getElementById('mobile-drawer');
  const closeMobileMenuBtn = document.getElementById('btn-close-mobile-menu');
  const centerMenuBtn = document.getElementById('btn-iszl-center-menu');

  // Sticky header background transition & dynamic side dock on scroll
  const handleScroll = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    if (scrollY > 35) {
      siteHeader?.classList.add('scrolled');
    } else {
      siteHeader?.classList.remove('scrolled');
    }

    // Stratford dynamic side dock: horizontal at top of page, morphs into vertical tabs on scroll
    if (scrollY > 150) {
      sideDock?.classList.add('dock-scrolled');
    } else {
      sideDock?.classList.remove('dock-scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Navigation Drawer toggle (Stratford mobile menu & drawer)
  const openDrawer = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (!mobileMenuDrawer) return;
    mobileMenuDrawer.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    if (window.lenis) window.lenis.stop();
    else if (window.iszlScroller?.stop) window.iszlScroller.stop();
    if (window.lucide) window.lucide.createIcons();
  };

  const closeDrawer = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (!mobileMenuDrawer) return;
    mobileMenuDrawer.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
    if (window.lenis) window.lenis.start();
    else if (window.iszlScroller?.start) window.iszlScroller.start();
  };

  const toggleDrawer = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (!mobileMenuDrawer) return;
    const isHidden = mobileMenuDrawer.classList.contains('hidden');
    if (isHidden) {
      openDrawer(e);
    } else {
      closeDrawer(e);
    }
  };

  window.openSchoolMenu = openDrawer;
  window.closeSchoolMenu = closeDrawer;

  if (centerMenuBtn) {
    centerMenuBtn.addEventListener('click', toggleDrawer);
  }
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', toggleDrawer);
  }

  if (closeMobileMenuBtn && mobileMenuDrawer) {
    closeMobileMenuBtn.addEventListener('click', closeDrawer);
  }

  // Close drawer if clicking outside the sidebar container
  if (mobileMenuDrawer) {
    mobileMenuDrawer.addEventListener('click', (e) => {
      if (e.target === mobileMenuDrawer) {
        closeDrawer(e);
      }
    });
  }

  // Portal Dropdown Toggle & Auto-Close
  const portalBtn = document.getElementById('btn-toggle-portal');
  const portalDropdown = document.getElementById('portal-dropdown');
  const portalChevron = document.getElementById('portal-chevron-icon');

  if (portalBtn && portalDropdown) {
    portalBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isHidden = portalDropdown.classList.contains('hidden');
      portalDropdown.classList.toggle('hidden');
      portalBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
      if (portalChevron) {
        portalChevron.style.transform = isHidden ? 'rotate(180deg)' : 'rotate(0deg)';
      }
    });

    // Close portal dropdown on click outside
    document.addEventListener('click', (e) => {
      if (!portalBtn.contains(e.target) && !portalDropdown.contains(e.target)) {
        portalDropdown.classList.add('hidden');
        portalBtn.setAttribute('aria-expanded', 'false');
        if (portalChevron) portalChevron.style.transform = 'rotate(0deg)';
      }
    });
  }

  // Search Modal Controller
  const openSearchBtn = document.getElementById('btn-open-search');
  const openSearchMobileBtn = document.getElementById('btn-open-search-mobile');
  const searchModal = document.getElementById('search-modal');
  const closeSearchBtn = document.getElementById('btn-close-search');
  const searchInput = document.getElementById('search-input');
  const searchTagLinks = document.querySelectorAll('.search-tag-link');

  const openSearch = () => {
    if (!searchModal) return;
    searchModal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    if (window.lenis) window.lenis.stop();
    else if (window.iszlScroller?.stop) window.iszlScroller.stop();
    setTimeout(() => searchInput?.focus(), 100);
  };

  const closeSearch = () => {
    if (!searchModal) return;
    searchModal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
    if (window.lenis) window.lenis.start();
    else if (window.iszlScroller?.start) window.iszlScroller.start();
  };

  window.closeSearchModal = closeSearch;

  if (openSearchBtn) openSearchBtn.addEventListener('click', openSearch);
  if (openSearchMobileBtn) openSearchMobileBtn.addEventListener('click', openSearch);
  if (closeSearchBtn) closeSearchBtn.addEventListener('click', closeSearch);

  if (searchModal) {
    searchModal.addEventListener('click', (e) => {
      if (e.target === searchModal) closeSearch();
    });
  }

  searchTagLinks.forEach(tag => {
    tag.addEventListener('click', () => {
      closeSearch();
    });
  });

  // Keyboard accessibility: ESC key closes modals & drawer
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (portalDropdown && !portalDropdown.classList.contains('hidden')) {
        portalDropdown.classList.add('hidden');
        portalBtn?.setAttribute('aria-expanded', 'false');
        if (portalChevron) portalChevron.style.transform = 'rotate(0deg)';
      }
      if (searchModal && !searchModal.classList.contains('hidden')) {
        closeSearch();
      }
      if (mobileMenuDrawer && !mobileMenuDrawer.classList.contains('hidden')) {
        mobileMenuDrawer.classList.add('hidden');
        document.body.classList.remove('overflow-hidden');
        if (window.lenis) window.lenis.start();
        else if (window.iszlScroller?.start) window.iszlScroller.start();
      }
    }
  });

  // Search Input Quick Filter
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      searchTagLinks.forEach(tag => {
        const text = tag.textContent.toLowerCase();
        if (!query || text.includes(query)) {
          tag.style.display = 'inline-flex';
        } else {
          tag.style.display = 'none';
        }
      });
    });
  }
}

/* ============================================================================
   3. BMCHS STYLE: AT A GLANCE COUNTERS (INTERSECTION OBSERVER)
   ============================================================================ */
function initBMCHSCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');
  let hasAnimated = false;

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasAnimated) {
        hasAnimated = true;
        statNumbers.forEach(counter => {
          const target = +counter.getAttribute('data-target');
          const prefix = counter.getAttribute('data-prefix') || '';
          const suffix = counter.getAttribute('data-suffix') || '';
          let count = 0;
          const duration = 2000;
          const stepTime = 20;
          const increment = target / (duration / stepTime);

          const timer = setInterval(() => {
            count += increment;
            if (count >= target) {
              counter.innerText = prefix + target.toLocaleString('id-ID') + suffix;
              clearInterval(timer);
            } else {
              counter.innerText = prefix + Math.floor(count).toLocaleString('id-ID') + suffix;
            }
          }, stepTime);
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.getElementById('at-a-glance-section');
  if (statsSection) counterObserver.observe(statsSection);
}

/* ============================================================================
   4. BMCHS & ISZL: INTERACTIVE PROGRAM EXPLORER & MODAL DETAILS
   ============================================================================ */
const PROGRAM_DATABASE = {
  pplg: {
    title: 'Pengembangan Perangkat Lunak dan Gim (PPLG)',
    alias: 'Rekayasa Perangkat Lunak (RPL)',
    category: 'Teknologi Informasi & Komunikasi',
    badge: 'Unggulan IT & Pemrograman',
    icon: 'code-2',
    description: 'Konsentrasi keahlian yang membekali siswa dengan kemampuan rekayasa perangkat lunak modern, pengembangan web frontend/backend, aplikasi mobile Android/iOS, basis data, dan arsitektur logika sistem gim berstandar industri.',
    competencies: [
      'Pemrograman Berorientasi Objek (OOP) & Kode Bersih',
      'Pengembangan Web Fullstack (HTML5, Tailwind, JS, PHP/Node.js, MySQL)',
      'Pengembangan Aplikasi Mobile (Flutter / React Native)',
      'Desain UI/UX & Prototipe dengan Figma',
      'Manajemen Versi Kode dengan Git & GitHub',
      'Pengujian Perangkat Lunak (Jaminan Kualitas)'
    ],
    facilities: 'Laboratorium Perangkat Lunak & Pemrograman ber-AC dengan PC Core i7, koneksi serat optik gigabit, dan monitor pintar presentasi.',
    careers: ['Pemrogram Muda', 'Pengembang Web', 'Pengembang Aplikasi Mobile', 'Desainer UI/UX', 'Penguji Perangkat Lunak (QA)', 'Wirausaha Teknologi / Pekerja Lepas'],
    certification: 'Sertifikasi Profesi BNSP Skema Pemrogram Web Muda & LSP-P1 SMKN 2 Guguak'
  },
  tjkt: {
    title: 'Teknik Jaringan Komputer & Telekomunikasi (TJKT)',
    alias: 'Teknik Komputer dan Jaringan (TKJ)',
    category: 'Teknologi Informasi & Komunikasi',
    badge: 'Jaringan & Infrastruktur Server',
    icon: 'network',
    description: 'Mempersiapkan siswa menjadi teknisi andal dalam perancangan, instalasi, dan administrasi jaringan kabel & nirkabel, konfigurasi router/switch skala perusahaan (MikroTik/Cisco), server awan, serta dasar pertahanan siber.',
    competencies: [
      'Instalasi & Konfigurasi Jaringan LAN, WAN, & Nirkabel',
      'Perutean & Switching (Standar MikroTik MTCNA & Cisco CCNA)',
      'Administrasi Server Linux & Windows Server (DNS, Web, Surat Elektronik, FTP)',
      'Penyambungan Serat Optik, OTDR & Pengkabelan Terstruktur',
      'Dasar Keamanan Siber (Firewall, VPN, IDS/IPS)',
      'Dasar Virtualisasi & Komputasi Awan'
    ],
    facilities: 'Lab Cisco & MikroTik Academy, rak server blade, alat penyambung serat optik, dan penguji kabel berstandar industri.',
    careers: ['Administrator Jaringan', 'Teknisi Komputer & Jaringan', 'Administrator Sistem', 'Spesialis Serat Optik', 'Dukungan Teknis IT'],
    certification: 'MikroTik Certified Network Associate (MTCNA) & BNSP Teknisi Madya Jaringan'
  },
  dkv: {
    title: 'Desain Komunikasi Visual (DKV)',
    alias: 'Multimedia Kreatif',
    category: 'Teknologi Informasi & Seni Kreatif',
    badge: 'Media Digital & Industri Kreatif',
    icon: 'palette',
    description: 'Mengasah daya cipta visual dan estetika digital siswa dalam bidang desain grafis, ilustrasi, fotografi profesional, videografi komersial, animasi 2D/3D, serta manajemen konten media sosial.',
    competencies: [
      'Desain Grafis Komersial (Adobe Photoshop, Illustrator, CorelDRAW)',
      'Produksi Audio & Penyuntingan Video (Adobe Premiere Pro & After Effects)',
      'Fotografi Studio & Pencahayaan Profesional',
      'Animasi 2D & Grafis Gerak',
      'Branding, Desain Kemasan & Penulisan Kreatif',
      'Pembuatan Konten Media Sosial & Produksi Podcast'
    ],
    facilities: 'Studio Fotografi & Layar Hijau, Ruang Podcast Kedap Suara, dan Komputer Apple iMac / PC Render bertenaga GPU RTX.',
    careers: ['Desainer Grafis', 'Editor Video / Videografer', 'Animator Grafis Gerak', 'Kreator Konten', 'Fotografer', 'Direktur Kreatif Agensi'],
    certification: 'Sertifikasi BNSP Skema Desainer Grafis Muda & Operator Kamera Video'
  },
  akl: {
    title: 'Akuntansi dan Keuangan Lembaga (AKL)',
    alias: 'Akuntansi Digital & Perbankan',
    category: 'Bisnis dan Manajemen',
    badge: 'Keuangan & Teknologi Finansial',
    icon: 'bar-chart-3',
    description: 'Mencetak tenaga ahli keuangan yang teliti, jujur, dan terampil mengoperasikan sistem akuntansi modern, perpajakan, komputer akuntansi (MYOB/Accurate/Spreadsheet), serta administrasi perbankan syariah dan konvensional.',
    competencies: [
      'Penyusunan Laporan Keuangan Jasa, Dagang, & Manufaktur',
      'Komputer Akuntansi (MYOB Accounting, Accurate, & Excel Lanjutan)',
      'Administrasi Perpajakan (PPh, PPN, dan e-Faktur/e-SPT)',
      'Pengelolaan Kas Kecil & Rekonsiliasi Bank',
      'Akuntansi Lembaga / Instansi Pemerintahan',
      'Layanan Perbankan & Lembaga Keuangan Mikro'
    ],
    facilities: 'Bank Mini SMKN 2 Guguak (Simulasi Teller & Layanan Nasabah), Lab Komputer Akuntansi lengkap dengan perangkat lunak akuntansi berlisensi resmi.',
    careers: ['Staf Akuntansi / Pembukuan', 'Staf Administrasi Keuangan Perusahaan', 'Teller / Layanan Nasabah Bank', 'Staf Pajak', 'Kasir & Pengelola UMKM'],
    certification: 'Sertifikasi BNSP Teknisi Akuntansi Yunior & Sertifikasi MYOB Resmi'
  },
  mplb: {
    title: 'Manajemen Perkantoran dan Layanan Bisnis (MPLB)',
    alias: 'Otomatisasi Tata Kelola Perkantoran (OTKP)',
    category: 'Bisnis dan Manajemen',
    badge: 'Administrasi & Tata Kelola Kantor',
    icon: 'briefcase',
    description: 'Mendidik sekretaris dan administrator kantor modern yang memiliki kecakapan komunikasi bisnis prima, kearsipan elektronik, keprotokolan, manajemen rapat virtual, dan penguasaan bahasa asing untuk lingkungan kerja perusahaan.',
    competencies: [
      'Korespondensi Bahasa Indonesia & Bahasa Inggris Bisnis',
      'Otomatisasi Perkantoran (Google Workspace & Microsoft 365)',
      'Kearsipan Elektronik & Manajemen Dokumen Digital',
      'Tata Kelola Rapat, Notulensi & Keprotokolan',
      'Kehumasan, Penampilan Profesional & Etika Pelayanan Prima',
      'Pengelolaan Kas Kecil & Administrasi Kepegawaian'
    ],
    facilities: 'Ruang Simulasi Kantor Modern (Lab MPLB), peralatan presentasi interaktif, mesin kearsipan modern, dan ruang rapat mini.',
    careers: ['Sekretaris Eksekutif', 'Staf Administrasi Perkantoran', 'Layanan Pelanggan', 'Penyelenggara Acara / Protokoler', 'Arsiparis Digital'],
    certification: 'Sertifikasi BNSP Skema Asisten Sekretaris & Administrasi Perkantoran Modern'
  },
  kecantikan: {
    title: 'Kecantikan dan Spa (KDS)',
    alias: 'Tata Kecantikan Kulit, Rambut & Spa',
    category: 'Pariwisata & Kecantikan',
    badge: 'Kecantikan, Tata Rias & Spa',
    icon: 'sparkles',
    description: 'Membekali peserta didik dengan keterampilan perawatan kulit wajah dan tubuh, tata rias wajah dan pengantin, penataan rambut profesional, layanan spa, serta manajemen usaha kecantikan modern.',
    competencies: [
      'Perawatan Kulit Wajah (Facial) & Perawatan Tubuh (Spa)',
      'Tata Rias Wajah Sehari-hari, Pesta, Karakter & Pengantin',
      'Pemangkasan, Pewarnaan, & Penataan Rambut Modern',
      'Perawatan Tangan, Kaki & Seni Rias Kuku (Manicure & Pedicure)',
      'Higienitas, Sanitasi & Keamanan Alat Kecantikan',
      'Kewirausahaan & Pengelolaan Usaha Salon dan Spa'
    ],
    facilities: 'Lab KDS (Kecantikan dan Spa) lengkap dengan kursi salon, cermin rias berpencahayaan, peralatan facial & spa, serta perangkat praktik penataan rambut.',
    careers: ['Penata Rias (MUA)', 'Terapis Kecantikan & Spa', 'Penata Rambut Profesional', 'Konsultan Perawatan Kulit', 'Pemilik Usaha Salon & Spa'],
    certification: 'Sertifikasi Profesi BNSP Bidang Tata Kecantikan Kulit, Rambut & Spa'
  }
};

function initProgramFilterAndModal() {
  const filterBtns = document.querySelectorAll('.program-filter-btn');
  const programCards = document.querySelectorAll('.program-card');
  const modal = document.getElementById('program-detail-modal');
  const modalContent = document.getElementById('modal-program-content');
  const closeModalBtn = document.getElementById('btn-close-program-modal');

  // Filter functionality
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active', 'bg-emerald-800', 'text-white'));
      btn.classList.add('active', 'bg-emerald-800', 'text-white');
      
      const filter = btn.getAttribute('data-filter');
      programCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'block';
          card.classList.add('fade-in-delayed');
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Modal open trigger
  document.querySelectorAll('.btn-open-program-detail').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const programKey = btn.getAttribute('data-program');
      const data = PROGRAM_DATABASE[programKey];
      if (!data) return;

      modalContent.innerHTML = `
        <div class="p-6 md:p-8">
          <div class="flex items-start justify-between border-b border-slate-100 pb-5">
            <div>
              <span class="inline-block px-3 py-1 bg-emerald-100 text-emerald-800 text-sm font-semibold rounded-full mb-2">
                ${data.category}
              </span>
              <h3 class="text-2xl md:text-3xl font-bold text-slate-900 font-serif-title">${data.title}</h3>
              <p class="text-emerald-700 font-medium text-sm mt-1">Dikenal juga sebagai: ${data.alias}</p>
            </div>
          </div>

          <div class="mt-6 space-y-6">
            <div>
              <h4 class="text-sm text-slate-400 font-semibold mb-2">Deskripsi Program</h4>
              <p class="text-slate-700 leading-relaxed">${data.description}</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-5 rounded-xl border border-slate-200">
              <div>
                <h4 class="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <span class="w-2 h-2 rounded-full bg-emerald-600"></span> Kompetensi Inti
                </h4>
                <ul class="space-y-2 text-sm text-slate-600">
                  ${data.competencies.map(comp => `<li class="flex items-start gap-2">✓ <span>${comp}</span></li>`).join('')}
                </ul>
              </div>
              <div>
                <h4 class="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <span class="w-2 h-2 rounded-full bg-amber-500"></span> Prospek Karier & Lulusan
                </h4>
                <ul class="space-y-2 text-sm text-slate-600">
                  ${data.careers.map(car => `<li class="flex items-start gap-2">💼 <span>${car}</span></li>`).join('')}
                </ul>
              </div>
            </div>

            <div class="border-t border-slate-200 pt-5 space-y-4">
              <div>
                <h4 class="text-sm font-bold text-slate-500 mb-1">Fasilitas Praktik Unggulan</h4>
                <p class="text-sm text-slate-700">🔬 ${data.facilities}</p>
              </div>
              <div>
                <h4 class="text-sm font-bold text-slate-500 mb-1">Standar Sertifikasi</h4>
                <p class="text-sm text-emerald-800 font-medium">📜 ${data.certification}</p>
              </div>
            </div>

            <div class="pt-4 flex flex-wrap gap-4 items-center justify-between border-t border-slate-200">
              <button type="button" onclick="document.getElementById('program-detail-modal').classList.remove('active'); document.getElementById('ppdb-modal').classList.add('active');" class="btn-ui btn-primary">
                Daftar Jurusan Ini di PPDB
              </button>
              <span class="text-sm text-slate-500">SMK Pusat Keunggulan TIK & Bisman Lima Puluh Kota</span>
            </div>
          </div>
        </div>
      `;

      modal.classList.add('active');
      document.body.classList.add('overflow-hidden');
      if (window.lenis) window.lenis.stop();
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => {
      modal.classList.remove('active');
      document.body.classList.remove('overflow-hidden');
      if (window.lenis) window.lenis.start();
    });
  }

  // Click outside to close
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
      document.body.classList.remove('overflow-hidden');
      if (window.lenis) window.lenis.start();
    }
  });
}

/* ============================================================================
   5. ISZL STYLE: INTERACTIVE CAMPUS FACILITIES & VIRTUAL TOUR
   ============================================================================ */
function initCampusFacilitiesTour() {
  const facilityTabs = Array.from(document.querySelectorAll('.facility-tab-btn'));
  const facilityCard = document.getElementById('facility-display-card');
  const facilityImage = document.getElementById('facility-display-image');
  const facilityTitle = document.getElementById('facility-display-title');
  const facilityDesc = document.getElementById('facility-display-desc');
  const facilityTag = document.getElementById('facility-display-tag');
  const facilityCounter = document.getElementById('facility-display-counter');
  const facilityDotsContainer = document.getElementById('facility-dots');
  const facilityPrevBtn = document.getElementById('facility-prev-btn');
  const facilityNextBtn = document.getElementById('facility-next-btn');

  const FACILITIES_DATA = {
    labor_rpl: {
      title: 'Lab PPLG (Pengembangan Perangkat Lunak & Gim)',
      desc: 'Laboratorium komputer tempat siswa PPLG berlatih pemrograman, pengembangan aplikasi web, mobile, dan gim, serta perakitan dan perawatan perangkat komputer.',
      tag: 'Praktik Rekayasa Perangkat Lunak',
      img: 'assets/lab-pplg.webp',
      pos: 'center 45%'
    },
    labor_tkj: {
      title: 'Lab TJKT (Teknik Jaringan Komputer & Telekomunikasi)',
      desc: 'Ruang laboratorium komputer untuk praktik jaringan komputer dan telekomunikasi, dilengkapi deretan unit PC untuk latihan instalasi, konfigurasi jaringan, dan administrasi server.',
      tag: 'Praktik Jaringan & Server',
      img: 'assets/lab-tkj.webp',
      pos: 'center 55%'
    },
    labor_kecantikan: {
      title: 'Lab KDS (Kecantikan dan Spa)',
      desc: 'Ruang praktik kecantikan dengan deretan meja rias bercermin untuk latihan tata rias, penataan rambut, serta perawatan kulit wajah dan spa.',
      tag: 'Praktik Kecantikan & Spa',
      img: 'assets/lab-kecantikan.webp',
      pos: 'center 45%'
    },
    labor_dkv: {
      title: 'Lab DKV (Desain Komunikasi Visual)',
      desc: 'Laboratorium komputer tempat siswa DKV berlatih desain grafis, pengolahan gambar, dan produksi media digital.',
      tag: 'Praktik Desain & Multimedia',
      img: 'assets/lab-dkv.webp',
      pos: 'center 60%'
    },
    labor_mplb: {
      title: 'Lab MPLB (Manajemen Perkantoran & Layanan Bisnis)',
      desc: 'Laboratorium komputer tempat siswa MPLB berlatih administrasi perkantoran, korespondensi bisnis, kearsipan digital, dan layanan bisnis.',
      tag: 'Praktik Administrasi Perkantoran',
      img: 'assets/lab-mplb.webp',
      pos: 'center 55%'
    },
    labor_akt: {
      title: 'Lab AKL (Akuntansi & Keuangan Lembaga)',
      desc: 'Laboratorium komputer tempat siswa AKL berlatih pembukuan dan akuntansi digital, administrasi perpajakan, serta pengelolaan keuangan lembaga.',
      tag: 'Praktik Akuntansi & Keuangan',
      img: 'assets/lab-akl.webp',
      pos: 'center 50%'
    }
  };

  if (!facilityTabs.length) return;

  // Preload lab photos so automatic and click transitions never flicker
  Object.values(FACILITIES_DATA).forEach(item => {
    const pre = new Image();
    pre.src = item.img;
  });

  let currentIndex = 0;
  let fadeTimer = null;
  let autoCycleTimer = null;
  const dotButtons = [];

  if (facilityDotsContainer) {
    facilityTabs.forEach((tab, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Tampilkan ${tab.textContent.trim()}`);
      dot.className = 'h-2 rounded-full transition-all cursor-pointer';
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        selectFacility(idx, true);
      });
      facilityDotsContainer.appendChild(dot);
      dotButtons.push(dot);
    });
  }

  function updateDots(activeIdx) {
    dotButtons.forEach((dot, idx) => {
      if (idx === activeIdx) {
        dot.classList.add('w-5', 'bg-stratford-gold-400');
        dot.classList.remove('w-2', 'bg-white/45', 'hover:bg-white/75');
      } else {
        dot.classList.remove('w-5', 'bg-stratford-gold-400');
        dot.classList.add('w-2', 'bg-white/45', 'hover:bg-white/75');
      }
    });
  }

  function selectFacility(index, resetTimer = false) {
    const total = facilityTabs.length;
    currentIndex = ((index % total) + total) % total;
    const activeTab = facilityTabs[currentIndex];
    const facilityKey = activeTab.getAttribute('data-facility');
    const data = FACILITIES_DATA[facilityKey];
    if (!data) return;

    facilityTabs.forEach((t, idx) => {
      const isSelected = idx === currentIndex;
      t.classList.toggle('bg-emerald-800', isSelected);
      t.classList.toggle('text-white', isSelected);
      t.classList.toggle('border-emerald-800', isSelected);
      t.classList.toggle('bg-white', !isSelected);
      t.classList.toggle('text-slate-800', !isSelected);
      t.classList.toggle('border-slate-200', !isSelected);

      const tIcon = t.querySelector('span svg, span i');
      if (tIcon) {
        tIcon.classList.toggle('text-stratford-gold-400', isSelected);
        tIcon.classList.toggle('text-slate-600', !isSelected);
      }
    });

    if (facilityImage) {
      clearTimeout(fadeTimer);
      facilityImage.style.opacity = '0';
      fadeTimer = setTimeout(() => {
        facilityImage.src = data.img;
        facilityImage.style.objectPosition = data.pos || 'center';
        facilityImage.alt = data.title;
        facilityImage.style.opacity = '1';
      }, 160);
    }
    if (facilityTitle) facilityTitle.innerText = data.title;
    if (facilityDesc) facilityDesc.innerText = data.desc;
    if (facilityTag) facilityTag.innerText = data.tag;
    if (facilityCounter) facilityCounter.innerText = `${currentIndex + 1} / ${total}`;
    updateDots(currentIndex);

    if (resetTimer) restartAutoCycle();
  }

  function restartAutoCycle() {
    clearInterval(autoCycleTimer);
    autoCycleTimer = setInterval(() => {
      if (!document.hidden) {
        selectFacility(currentIndex + 1, false);
      }
    }, 4000);
  }

  facilityTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectFacility(idx, true));
  });

  if (facilityCard) {
    facilityCard.addEventListener('click', () => selectFacility(currentIndex + 1, true));
  }

  if (facilityPrevBtn) {
    facilityPrevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      selectFacility(currentIndex - 1, true);
    });
  }

  if (facilityNextBtn) {
    facilityNextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      selectFacility(currentIndex + 1, true);
    });
  }

  updateDots(0);
  restartAutoCycle();
}

/* ============================================================================
   6. ISZL SWISS STYLE: LENIS INERTIA MOMENTUM SCROLL & KINETIC CHOREOGRAPHY
   ============================================================================ */

/**
 * Fallback Standalone Inertia Momentum Scroll Engine
 * Emulates the exact physics of Swiss agency web builds (ISZL / Lenis / Locomotive)
 * Runs if Lenis is not available; fully synchronized with scrollbars & keyboards.
 */
class ISZLSmoothScrollEngine {
  constructor(options = {}) {
    this.ease = options.ease || 0.082;
    this.wheelMultiplier = options.wheelMultiplier || 1.15;
    this.current = window.scrollY || window.pageYOffset || 0;
    this.target = this.current;
    this.isScrolling = false;
    this.isStopped = false;
    this.callbacks = [];

    this.init();
  }

  init() {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }

    // Keep target synchronized when user drags native browser scrollbar or touches
    window.addEventListener('scroll', () => {
      if (!this.isScrolling) {
        this.current = window.scrollY || window.pageYOffset || 0;
        this.target = this.current;
      }
    }, { passive: true });

    window.addEventListener('wheel', (e) => this.onWheel(e), { passive: false });
    window.addEventListener('keydown', (e) => this.onKeyDown(e));
    window.addEventListener('resize', () => this.updateMaxScroll());

    this.updateMaxScroll();
    this.startLoop();
  }

  updateMaxScroll() {
    this.maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }

  onWheel(e) {
    const openModal = document.querySelector('.modal-overlay.active, #mobile-drawer:not(.hidden), #search-modal:not(.hidden)');
    if (openModal && openModal.contains(e.target)) return;

    e.preventDefault();
    this.updateMaxScroll();

    let delta = e.deltaY;
    if (e.deltaMode === 1) delta *= 36; // lines to px
    else if (e.deltaMode === 2) delta *= window.innerHeight;

    this.target += delta * this.wheelMultiplier;
    this.target = Math.max(0, Math.min(this.target, this.maxScroll));
    this.isScrolling = true;
  }

  onKeyDown(e) {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    const openModal = document.querySelector('.modal-overlay.active, #mobile-drawer:not(.hidden), #search-modal:not(.hidden)');
    if (openModal) return;

    this.updateMaxScroll();
    let delta = 0;
    if (e.key === 'ArrowDown') delta = 100;
    else if (e.key === 'ArrowUp') delta = -100;
    else if (e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) delta = window.innerHeight * 0.85;
    else if (e.key === 'PageUp' || (e.key === ' ' && e.shiftKey)) delta = -window.innerHeight * 0.85;
    else if (e.key === 'Home') delta = -this.target;
    else if (e.key === 'End') delta = this.maxScroll - this.target;

    if (delta !== 0) {
      e.preventDefault();
      this.target = Math.max(0, Math.min(this.target + delta, this.maxScroll));
      this.isScrolling = true;
    }
  }

  scrollTo(targetY, options = {}) {
    this.updateMaxScroll();
    let dest = 0;
    if (typeof targetY === 'number') {
      dest = targetY;
    } else if (targetY instanceof HTMLElement) {
      const offset = options.offset || 0;
      dest = targetY.getBoundingClientRect().top + this.current + offset;
    }
    this.target = Math.max(0, Math.min(dest, this.maxScroll));
    this.isScrolling = true;
  }

  stop() {
    this.isStopped = true;
  }

  start() {
    this.isStopped = false;
  }

  on(event, cb) {
    if (event === 'scroll') this.callbacks.push(cb);
  }

  startLoop() {
    const tick = () => {
      if (this.isStopped) {
        requestAnimationFrame(tick);
        return;
      }

      const diff = this.target - this.current;

      if (Math.abs(diff) > 0.2) {
        this.current += diff * this.ease;
        window.scrollTo(0, this.current);

        const velocity = diff * this.ease;
        const progress = this.maxScroll > 0 ? this.current / this.maxScroll : 0;

        for (let i = 0; i < this.callbacks.length; i++) {
          this.callbacks[i]({
            scroll: this.current,
            target: this.target,
            velocity: velocity,
            progress: progress
          });
        }
      } else if (this.isScrolling) {
        this.current = this.target;
        window.scrollTo(0, this.current);
        this.isScrolling = false;

        const progress = this.maxScroll > 0 ? this.current / this.maxScroll : 0;
        for (let i = 0; i < this.callbacks.length; i++) {
          this.callbacks[i]({
            scroll: this.current,
            target: this.target,
            velocity: 0,
            progress: progress
          });
        }
      }

      requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }
}

let iszlScroller = null;

function initISZLScrollEffects() {
  const progressBar = document.getElementById('scroll-progress-bar');
  const floatingActions = document.getElementById('floating-scroll-actions');
  const scrollPercentageEl = document.getElementById('scroll-percentage');
  const backToTopBtn = document.getElementById('btn-back-to-top');
  const heroTrack = document.getElementById('hero-pinned-track');
  const heroMediaFrame = document.getElementById('hero-media-frame');
  const heroOverlay = document.getElementById('hero-overlay');
  const heroBg = document.getElementById('hero-bg-img');
  const heroContent = document.getElementById('hero-content');
  const heroGlassCard = document.getElementById('hero-editorial-glass-card');
  const siteHeader = document.getElementById('site-header');
  const heroScrollCue = document.getElementById('hero-scroll-cue');
  const manifestoSection = document.getElementById('manifesto-strip-section');
  const manifestoStrip = document.getElementById('manifesto-bg-strip');
  const manifestoCard = document.getElementById('manifesto-card');
  const aboutPhotoCol = document.getElementById('about-photo-col');
  const aboutYearsBadge = document.getElementById('about-years-badge');
  const photoRail = document.getElementById('iszl-photo-rail');
  const railPrevBtn = document.getElementById('manifesto-rail-prev');
  const railNextBtn = document.getElementById('manifesto-rail-next');
  const atAGlanceSection = document.getElementById('at-a-glance-section');
  const statSlotStudents = document.getElementById('stat-slot-students');
  const statSlotPartners = document.getElementById('stat-slot-partners');
  const statOrbitStudents = document.getElementById('stat-orbit-students');
  const statOrbitPartners = document.getElementById('stat-orbit-partners');
  const statSlotGold = document.getElementById('stat-slot-gold');
  const statScaleGold = document.getElementById('stat-scale-gold');
  const campusBadgeSlot = document.getElementById('campus-badge-slot');
  const campusPhotoBadge = document.getElementById('campus-photo-badge');
  const parallaxImages = document.querySelectorAll('.stratford-division-card img, .stratford-news-card img');

  let manualRailOffset = 0;
  let railDragState = 'idle';
  let railDragStartX = 0;
  let railDragStartY = 0;
  let railDragStartManualOffset = 0;
  let railSmoothTimeout = null;

  function syncManifestoStripBounds() {
    if (!manifestoStrip || !manifestoSection || !manifestoCard) return;
    if (window.innerWidth >= 768) {
      const secRect = manifestoSection.getBoundingClientRect();
      const cardRect = manifestoCard.getBoundingClientRect();
      const leftInsideCard = Math.max(0, Math.round(cardRect.left - secRect.left + 18));
      manifestoStrip.style.left = `${leftInsideCard}px`;
    } else {
      manifestoStrip.style.left = '';
    }
  }

  function getManifestoProgress() {
    if (!manifestoSection) return 0;
    const rect = manifestoSection.getBoundingClientRect();
    const totalTravel = window.innerHeight + rect.height;
    return Math.min(1, Math.max(0, (window.innerHeight - rect.top) / totalTravel));
  }

  function getManifestoMaxShift() {
    if (!photoRail || !manifestoStrip) return window.innerWidth >= 768 ? 1100 : 1400;
    const stripWidth = manifestoStrip.clientWidth || window.innerWidth;
    return Math.max(400, photoRail.scrollWidth - stripWidth);
  }

  function applyManifestoRailTransform(mProgress) {
    if (!photoRail) return;
    const maxShift = getManifestoMaxShift();
    const autoOffset = mProgress * maxShift;

    let totalOffset = autoOffset + manualRailOffset;
    if (totalOffset < 0) {
      totalOffset = 0;
      manualRailOffset = -autoOffset;
    } else if (totalOffset > maxShift) {
      totalOffset = maxShift;
      manualRailOffset = maxShift - autoOffset;
    }

    photoRail.style.transform = `translate3d(-${totalOffset.toFixed(1)}px, 0, 0)`;

    if (railPrevBtn) railPrevBtn.disabled = totalOffset <= 2;
    if (railNextBtn) railNextBtn.disabled = totalOffset >= maxShift - 2;
  }

  function nudgeManifestoRail(deltaPx) {
    if (!photoRail) return;
    clearTimeout(railSmoothTimeout);
    photoRail.style.transition = 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)';
    manualRailOffset += deltaPx;
    applyManifestoRailTransform(getManifestoProgress());
    railSmoothTimeout = setTimeout(() => {
      if (railDragState !== 'dragging') photoRail.style.transition = '';
    }, 360);
  }

  if (manifestoStrip && photoRail) {
    manifestoStrip.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      clearTimeout(railSmoothTimeout);
      railDragStartX = e.clientX;
      railDragStartY = e.clientY;
      railDragStartManualOffset = manualRailOffset;

      if (e.pointerType === 'mouse') {
        railDragState = 'dragging';
        manifestoStrip.classList.add('is-dragging');
        photoRail.style.transition = 'none';
        try { manifestoStrip.setPointerCapture(e.pointerId); } catch (_) {}
      } else {
        railDragState = 'pending';
      }
    });

    manifestoStrip.addEventListener('pointermove', (e) => {
      if (railDragState === 'idle') return;
      const dx = e.clientX - railDragStartX;
      const dy = e.clientY - railDragStartY;

      if (railDragState === 'pending') {
        if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          railDragState = 'dragging';
          manifestoStrip.classList.add('is-dragging');
          photoRail.style.transition = 'none';
          try { manifestoStrip.setPointerCapture(e.pointerId); } catch (_) {}
        } else if (Math.abs(dy) > 8) {
          railDragState = 'idle';
          return;
        } else {
          return;
        }
      }

      manualRailOffset = railDragStartManualOffset - dx;
      applyManifestoRailTransform(getManifestoProgress());
    });

    const endRailDrag = (e) => {
      if (railDragState === 'idle') return;
      railDragState = 'idle';
      manifestoStrip.classList.remove('is-dragging');
      photoRail.style.transition = '';
      if (e && e.pointerId !== undefined) {
        try {
          if (manifestoStrip.hasPointerCapture(e.pointerId)) {
            manifestoStrip.releasePointerCapture(e.pointerId);
          }
        } catch (_) {}
      }
    };

    manifestoStrip.addEventListener('pointerup', endRailDrag);
    manifestoStrip.addEventListener('pointercancel', endRailDrag);

    manifestoStrip.addEventListener('wheel', (e) => {
      const horizontalIntent = Math.abs(e.deltaX) > Math.abs(e.deltaY) || (e.shiftKey && e.deltaY !== 0);
      if (!horizontalIntent) return;
      e.preventDefault();
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      manualRailOffset += delta;
      applyManifestoRailTransform(getManifestoProgress());
    }, { passive: false });
  }

  if (railPrevBtn) railPrevBtn.addEventListener('click', () => nudgeManifestoRail(-300));
  if (railNextBtn) railNextBtn.addEventListener('click', () => nudgeManifestoRail(300));

  syncManifestoStripBounds();
  applyManifestoRailTransform(getManifestoProgress());
  window.addEventListener('resize', () => {
    syncManifestoStripBounds();
    applyManifestoRailTransform(getManifestoProgress());
  });

  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  // Unified visual feedback callback (ISZL Agency Standard)
  function onScrollUpdate(scrollY, progress, velocity) {
    // 1. Progress Bar Update
    if (progressBar) {
      progressBar.style.width = `${Math.min(100, Math.max(0, progress * 100))}%`;
    }

    // 2. Percentage in floating pill
    if (scrollPercentageEl) {
      scrollPercentageEl.innerText = `${Math.round(progress * 100)}%`;
    }

    // 3. Floating Action Visibility
    if (floatingActions) {
      if (scrollY > 300) {
        floatingActions.classList.add('visible');
      } else {
        floatingActions.classList.remove('visible');
      }
    }

    // 4. ISZL Hero Shrink-to-Frame & Frosted Glass Editorial Card Choreography (Desktop only; mobile uses stacked full-frame showcase)
    const isDesktop = window.innerWidth >= 768;
    if (!isDesktop) {
      if (heroMediaFrame) heroMediaFrame.style.clipPath = '';
      if (heroOverlay) heroOverlay.style.opacity = '';
      if (heroBg) heroBg.style.transform = '';
      if (heroContent) {
        heroContent.style.transform = '';
        heroContent.style.opacity = '';
        heroContent.style.pointerEvents = '';
      }
      if (heroGlassCard) {
        heroGlassCard.style.transform = '';
        heroGlassCard.style.opacity = '';
        heroGlassCard.style.filter = '';
        heroGlassCard.style.pointerEvents = '';
      }
    } else {
    const trackRange = heroTrack ? Math.max(1, heroTrack.offsetHeight - window.innerHeight) : 1200;
    const extendedHeroProgress = Math.max(0, scrollY / trackRange);
    const heroProgress = Math.min(1, extendedHeroProgress);

    if (scrollY <= trackRange + window.innerHeight * 0.9) {
      // Scroll Cue fades out early
      if (heroScrollCue) {
        const cueOpacity = Math.max(0, 1 - heroProgress / 0.14);
        heroScrollCue.style.opacity = `${cueOpacity}`;
        heroScrollCue.style.pointerEvents = cueOpacity > 0.1 ? 'auto' : 'none';
      }

      // Hero Headline & Action Buttons lift and fade out cleanly
      if (heroContent) {
        const contentFade = Math.min(1, heroProgress / 0.32);
        const contentEase = contentFade * (2 - contentFade);
        heroContent.style.transform = `translate3d(0, -${contentEase * 75}px, 0)`;
        const contentOpacity = Math.max(0, 1 - contentFade * 1.15);
        heroContent.style.opacity = `${contentOpacity}`;
        heroContent.style.pointerEvents = contentOpacity > 0.15 ? 'auto' : 'none';
      }

      // Hero Background Image Frame shrinks into centered Swiss editorial frame
      if (heroMediaFrame) {
        const shrinkRaw = Math.min(1, Math.max(0, (heroProgress - 0.10) / 0.56));
        const s = easeInOutCubic(shrinkRaw);

        if (isDesktop) {
          const top = s * 15;
          const right = s * 28;
          const bottom = s * 15;
          const left = s * 12;
          const radius = s * 16;
          heroMediaFrame.style.clipPath = `inset(${top}% ${right}% ${bottom}% ${left}% round ${radius}px)`;
        } else {
          const top = s * 12;
          const right = s * 6;
          const bottom = s * 28;
          const left = s * 6;
          const radius = s * 14;
          heroMediaFrame.style.clipPath = `inset(${top}% ${right}% ${bottom}% ${left}% round ${radius}px)`;
        }

        if (heroOverlay) {
          heroOverlay.style.opacity = `${Math.max(0.06, 1 - s * 0.94)}`;
        }
      }

      // Subtle scale-down on background photo inside frame
      if (heroBg) {
        heroBg.style.transform = `scale(${1.06 - heroProgress * 0.06})`;
      }

      // Frosted Glass Editorial Card: enters smoothly, rises upward with scroll, and blurs/vanishes past 1cm below the top navbar
      if (heroGlassCard) {
        const enterRaw = Math.min(1, Math.max(0, (extendedHeroProgress - 0.38) / 0.24));
        const enterEase = 1 - Math.pow(1 - enterRaw, 3);

        const riseProgress = Math.max(0, extendedHeroProgress - 0.46);
        const upRange = isDesktop
          ? Math.max(240, window.innerHeight * 0.36)
          : Math.max(220, window.innerHeight * 0.52);
        const yOffsetPx = (isDesktop ? 44 : 36) * (1 - enterEase) - riseProgress * upRange;
        const xOffsetPx = isDesktop ? (1 - enterEase) * 32 : 0;

        if (isDesktop) {
          heroGlassCard.style.transform = `translate3d(${xOffsetPx.toFixed(1)}px, calc(-50% + ${yOffsetPx.toFixed(1)}px), 0)`;
        } else {
          heroGlassCard.style.transform = `translate3d(0, ${yOffsetPx.toFixed(1)}px, 0)`;
        }

        const headerBottom = siteHeader ? siteHeader.getBoundingClientRect().bottom : 88;
        const cardTop = heroGlassCard.getBoundingClientRect().top;
        const gapToHeaderPx = cardTop - headerBottom;
        const oneCmPx = 38;
        const exitRaw = Math.min(1, Math.max(0, (oneCmPx - gapToHeaderPx) / 110));
        const exitEase = exitRaw * exitRaw * (3 - 2 * exitRaw);

        const cardOpacity = Math.max(0, enterEase * (1 - exitEase * 1.05));

        heroGlassCard.style.opacity = `${cardOpacity.toFixed(3)}`;
        heroGlassCard.style.pointerEvents = cardOpacity > 0.25 ? 'auto' : 'none';
      }
    } else if (heroGlassCard) {
      heroGlassCard.style.opacity = '0';
      heroGlassCard.style.pointerEvents = 'none';
    }
    }

    // 5. Manifesto Horizontal Photo Rail Scrubbing + Compositor-Only Smooth Exit
    if (photoRail && manifestoSection) {
      const mProgress = getManifestoProgress();
      applyManifestoRailTransform(mProgress);

      if (manifestoCard) {
        if (!isDesktop) {
          manifestoCard.style.opacity = '1';
          manifestoCard.style.transform = '';
          manifestoCard.style.pointerEvents = 'auto';
        } else {
          const vanishRaw = Math.min(1, Math.max(0, (mProgress - 0.68) / 0.24));
          const v = vanishRaw * vanishRaw * (3 - 2 * vanishRaw);
          const cardOpacity = Math.max(0, 1 - v * 1.05);
          const cardLift = v * 28;
          const cardScale = 1 - v * 0.04;

          manifestoCard.style.opacity = `${cardOpacity.toFixed(3)}`;
          manifestoCard.style.transform = `translate3d(0, -${cardLift.toFixed(1)}px, 0) scale(${cardScale.toFixed(4)})`;
          manifestoCard.style.pointerEvents = cardOpacity > 0.15 ? 'auto' : 'none';
        }
      }
    }

    // 5B. Smooth Compositor Reveal for "14+ Tahun" Stat Badge (Zero per-frame blur)
    if (aboutPhotoCol && aboutYearsBadge) {
      const colRect = aboutPhotoCol.getBoundingClientRect();
      const badgeAnchorY = colRect.top + Math.min(colRect.height, 440);
      const sharpBottomY = window.innerHeight * 0.66;
      const enterSpan = Math.max(160, window.innerHeight * 0.30);
      const easeRaw = Math.min(1, Math.max(0, (badgeAnchorY - sharpBottomY) / enterSpan));
      const easeVal = easeRaw * easeRaw * (3 - 2 * easeRaw);
      const badgeOpacity = Math.max(0.35, 1 - easeVal * 0.60);

      aboutYearsBadge.style.opacity = `${badgeOpacity.toFixed(3)}`;
      aboutYearsBadge.style.transform = `translate3d(0, ${(easeVal * 14).toFixed(1)}px, 0)`;
    }

    // 6. Continuous Orbital Rotation for Two Stat Circles ("1.250+" & "45+") While Visible on Scroll
    if (atAGlanceSection && statOrbitStudents && statOrbitPartners && statSlotStudents && statSlotPartners) {
      const slotARect = statSlotStudents.getBoundingClientRect();
      const slotBRect = statSlotPartners.getBoundingClientRect();
      const widthA = statOrbitStudents.offsetWidth || slotARect.width;
      const widthB = statOrbitPartners.offsetWidth || slotBRect.width;
      const circlesTop = Math.min(slotARect.top, slotBRect.top);
      const circlesBottom = Math.max(slotARect.top + widthA, slotBRect.top + widthB);

      if (circlesBottom > -40 && circlesTop < window.innerHeight + 40) {
        const angle = ((window.innerHeight * 0.52 - slotARect.top) / 340) * Math.PI;
        const swapT = (1 - Math.cos(angle)) / 2;
        const arcSin = Math.sin(angle);

        if (window.innerWidth >= 1024) {
          const centerAx = slotARect.left + slotARect.width / 2;
          const centerAy = slotARect.top + widthA / 2;
          const centerBx = slotBRect.left + slotBRect.width / 2;
          const centerBy = slotBRect.top + widthB / 2;

          const distX = centerBx - centerAx;
          const distY = centerBy - centerAy;
          const arcY = Math.min(68, Math.abs(distX) * 0.20);

          const ax = swapT * distX;
          const ay = swapT * distY - arcSin * arcY;
          const bx = -swapT * distX;
          const by = -swapT * distY + arcSin * arcY;

          const targetScaleA = widthA > 0 ? Math.max(0.72, widthB / widthA) : 0.78;
          const targetScaleB = widthB > 0 ? Math.min(1.25, widthA / widthB) : 1.2;
          const scaleA = 1 + (targetScaleA - 1) * swapT + arcSin * 0.05;
          const scaleB = 1 + (targetScaleB - 1) * swapT - arcSin * 0.05;

          statOrbitStudents.style.zIndex = arcSin >= 0 ? '25' : '15';
          statOrbitPartners.style.zIndex = arcSin >= 0 ? '15' : '25';
          statOrbitStudents.style.transform = `translate3d(${ax.toFixed(1)}px, ${ay.toFixed(1)}px, 0) scale(${scaleA.toFixed(3)})`;
          statOrbitPartners.style.transform = `translate3d(${bx.toFixed(1)}px, ${by.toFixed(1)}px, 0) scale(${scaleB.toFixed(3)})`;
        } else {
          const arcCos = Math.cos(angle);
          statOrbitStudents.style.zIndex = arcSin >= 0 ? '25' : '15';
          statOrbitPartners.style.zIndex = arcSin >= 0 ? '15' : '25';
          statOrbitStudents.style.transform = `translate3d(${(arcSin * 16).toFixed(1)}px, ${(-arcCos * 10).toFixed(1)}px, 0)`;
          statOrbitPartners.style.transform = `translate3d(${(-arcSin * 16).toFixed(1)}px, ${(arcCos * 10).toFixed(1)}px, 0)`;
        }
      }
    }

    // 7. Viewport-Centered Bell-Curve Scale for Gold Circle ("94.2%") & Campus Photo Badge
    function getCenterBellScale(slotEl, minScale, maxScale) {
      const slotRect = slotEl.getBoundingClientRect();
      const viewCenter = window.innerHeight * 0.54;
      const slotCenter = slotRect.top + slotRect.height / 2;
      const halfSpan = Math.max(260, window.innerHeight * 0.52);
      const distNorm = Math.min(1, Math.abs(viewCenter - slotCenter) / halfSpan);
      const bell = (1 + Math.cos(distNorm * Math.PI)) / 2;
      return minScale + bell * (maxScale - minScale);
    }

    if (statSlotGold && statScaleGold) {
      const scale = getCenterBellScale(statSlotGold, 0.68, 1.0);
      statScaleGold.style.transform = `scale(${scale.toFixed(3)})`;
    }

    if (campusBadgeSlot && campusPhotoBadge) {
      const scale = getCenterBellScale(campusBadgeSlot, 0.62, 1.0);
      campusPhotoBadge.style.transform = `scale(${scale.toFixed(3)})`;
    }

    // 8. Parallax scrubbing on cards (Desktop only, batched reads before writes to prevent reflow)
    if (isDesktop && parallaxImages.length) {
      const vh = window.innerHeight;
      const updates = [];
      for (let i = 0; i < parallaxImages.length; i++) {
        const img = parallaxImages[i];
        const rect = img.getBoundingClientRect();
        if (rect.top < vh && rect.bottom > 0) {
          const centerOffset = (rect.top + rect.height / 2) - vh / 2;
          updates.push([img, centerOffset * 0.08]);
        }
      }
      for (let i = 0; i < updates.length; i++) {
        updates[i][0].style.transform = `translate3d(0, ${updates[i][1].toFixed(1)}px, 0) scale(1.08)`;
      }
    }
  }

  // A. Initialize Engine: Official Lenis (Swiss agency standard) or Standalone Fallback
  if (typeof Lenis !== 'undefined') {
    const lenis = new Lenis({
      duration: 1.25, // Swiss velvet glide deceleration
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Apple / Swiss exponential easing
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.15, // Effortless and responsive momentum
      touchMultiplier: 1.5,
      infinite: false
    });

    window.lenis = lenis;
    iszlScroller = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    lenis.on('scroll', (e) => {
      onScrollUpdate(e.scroll, e.progress, e.velocity);
    });

    // Back to top button
    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        lenis.scrollTo(0, { duration: 1.4 });
      });
    }

    // Smooth Anchor Navigation Interception
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#' || !targetId) return;
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          lenis.scrollTo(targetEl, { offset: -70, duration: 1.35 });
        }
      });
    });

  } else {
    // Zero-dependency Fallback
    iszlScroller = new ISZLSmoothScrollEngine({
      ease: 0.082,
      wheelMultiplier: 1.15
    });

    iszlScroller.on('scroll', (data) => {
      onScrollUpdate(data.scroll, data.progress, data.velocity);
    });

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        iszlScroller.scrollTo(0);
      });
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#' || !targetId) return;
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          iszlScroller.scrollTo(targetEl, { offset: -70 });
        }
      });
    });
  }

  // B. ISZL Scroll-Triggered Reveals & Stagger
  const revealElements = document.querySelectorAll('.iszl-reveal');
  const staggerGroups = document.querySelectorAll('.iszl-stagger-group');

  const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        entry.target.querySelectorAll('.iszl-mask-text').forEach(mask => mask.classList.add('revealed'));
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => revealObserver.observe(el));

  // Staggered reveal for grid items
  staggerGroups.forEach(group => {
    const items = group.querySelectorAll('.iszl-stagger-item');
    const groupObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          items.forEach((item, index) => {
            setTimeout(() => {
              item.classList.add('revealed');
            }, index * 90);
          });
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    groupObserver.observe(group);
  });

  // C. ISZL Masked Typography Reveals (Observe stationary wrapper so translateY(115%) never blocks intersection)
  const maskTextElements = document.querySelectorAll('.iszl-mask-text');
  const maskObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const innerMask = entry.target.classList.contains('iszl-mask-text')
          ? entry.target
          : entry.target.querySelector('.iszl-mask-text');
        if (innerMask) innerMask.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.01, rootMargin: '0px 0px 60px 0px' });

  maskTextElements.forEach(el => maskObserver.observe(el.parentElement || el));

  // Auto reveal hero masked texts on page entry
  setTimeout(() => {
    document.querySelectorAll('#hero-content .iszl-mask-text').forEach((el, idx) => {
      setTimeout(() => el.classList.add('revealed'), idx * 90);
    });
  }, 1250);
}

/* ============================================================================
   7. PPDB ONLINE MODAL & SIMULATOR ALUR
   ============================================================================ */
function initPPDBModal() {
  const openPPDBBtns = document.querySelectorAll('.btn-open-ppdb-modal');
  const ppdbModal = document.getElementById('ppdb-modal');
  const closePPDBBtn = document.getElementById('btn-close-ppdb-modal');

  openPPDBBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (ppdbModal) {
        ppdbModal.classList.add('active');
        document.body.classList.add('overflow-hidden');
        if (window.lenis) window.lenis.stop();
        else if (iszlScroller?.stop) iszlScroller.stop();
      }
    });
  });

  if (closePPDBBtn && ppdbModal) {
    closePPDBBtn.addEventListener('click', () => {
      ppdbModal.classList.remove('active');
      document.body.classList.remove('overflow-hidden');
      if (window.lenis) window.lenis.start();
      else if (iszlScroller?.start) iszlScroller.start();
    });
  }

  if (ppdbModal) {
    ppdbModal.addEventListener('click', (e) => {
      if (e.target === ppdbModal) {
        ppdbModal.classList.remove('active');
        document.body.classList.remove('overflow-hidden');
        if (window.lenis) window.lenis.start();
        else if (iszlScroller?.start) iszlScroller.start();
      }
    });
  }
}

/* ============================================================================
   7.B STRATFORD SIGNATURE: INQUIRE MODAL FORM
   ============================================================================ */
function initInquireModal() {
  const openInquireBtns = document.querySelectorAll('.btn-open-inquire-modal');
  const inquireModal = document.getElementById('inquire-modal');
  const closeInquireBtn = document.getElementById('btn-close-inquire-modal');

  const openModal = () => {
    if (inquireModal) {
      inquireModal.classList.add('active');
      document.body.classList.add('overflow-hidden');
      if (window.lenis) window.lenis.stop();
      else if (iszlScroller?.stop) iszlScroller.stop();
    }
  };

  const closeModal = () => {
    if (inquireModal) {
      inquireModal.classList.remove('active');
      document.body.classList.remove('overflow-hidden');
      if (window.lenis) window.lenis.start();
      else if (iszlScroller?.start) iszlScroller.start();
    }
  };

  openInquireBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  if (closeInquireBtn) {
    closeInquireBtn.addEventListener('click', closeModal);
  }

  if (inquireModal) {
    inquireModal.addEventListener('click', (e) => {
      if (e.target === inquireModal) {
        closeModal();
      }
    });

    const inquireForm = inquireModal.querySelector('form');
    if (inquireForm) {
      // PERBAIKAN V3: validasi field wajib (termasuk isi spasi saja) & nomor WA
      inquireForm.addEventListener('input', (ev) => {
        if (ev.target && ev.target.setCustomValidity) ev.target.setCustomValidity('');
      });
      inquireForm.addEventListener('submit', (e) => {
        e.preventDefault();
        inquireForm.querySelectorAll('[required]').forEach(field => {
          field.setCustomValidity(field.value.trim() ? '' : 'Kolom ini wajib diisi.');
        });
        const waField = inquireForm.querySelector('input[type="tel"]');
        if (waField && waField.value.trim() && waField.value.replace(/\D/g, '').length < 9) {
          waField.setCustomValidity('Masukkan nomor WhatsApp yang valid (minimal 9 angka).');
        }
        if (!inquireForm.checkValidity()) {
          inquireForm.reportValidity();
          return;
        }
        const textInputs = inquireForm.querySelectorAll('input[type="text"]');
        const nama = textInputs[0]?.value.trim() || '-';
        const waPengirim = inquireForm.querySelector('input[type="tel"]')?.value.trim() || '-';
        const asalSekolah = textInputs[1]?.value.trim() || '-';
        const jurusan = inquireForm.querySelector('select')?.value || '-';
        const catatan = inquireForm.querySelector('textarea')?.value.trim() || '-';

        const pesan = [
          'Halo Panitia PPDB SMKN 2 Guguak,',
          '',
          '*Data Pertanyaan / Konsultasi:*',
          `• Nama Siswa/Orang Tua: ${nama}`,
          `• No. WhatsApp: ${waPengirim}`,
          `• Asal Sekolah: ${asalSekolah}`,
          `• Minat Jurusan: ${jurusan}`,
          `• Pertanyaan/Catatan: ${catatan}`
        ].join('\n');

        // VERIFIKASI: ganti 6283106763095 ke nomor WhatsApp panitia PPDB resmi
        const waUrl = `https://wa.me/6283106763095?text=${encodeURIComponent(pesan)}`;
        const statusEl = document.getElementById('inquire-status');
        if (statusEl) statusEl.textContent = 'Mengalihkan ke WhatsApp...';
        const opened = window.open(waUrl, '_blank');
        if (opened) {
          try { opened.opener = null; } catch (err) { /* abaikan */ }
        } else {
          window.location.href = waUrl;
          return;
        }
        setTimeout(() => {
          closeModal();
          if (statusEl) statusEl.textContent = '';
          inquireForm.reset();
        }, 1200);
      });
    }
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && inquireModal?.classList.contains('active')) {
      closeModal();
    }
  });
}

/* ============================================================================
   7.C PORTAL SISWA MODAL
   ============================================================================ */
function initPortalSiswaModal() {
  const openBtns = document.querySelectorAll('.btn-open-portal-siswa-modal');
  const portalModal = document.getElementById('portal-siswa-modal');
  const closeBtn = document.getElementById('btn-close-portal-siswa-modal');

  const openModal = () => {
    if (!portalModal) return;
    portalModal.classList.add('active');
    document.body.classList.add('overflow-hidden');
    if (window.lenis) window.lenis.stop();
    else if (iszlScroller?.stop) iszlScroller.stop();
  };

  const closeModal = () => {
    if (!portalModal) return;
    portalModal.classList.remove('active');
    document.body.classList.remove('overflow-hidden');
    if (window.lenis) window.lenis.start();
    else if (iszlScroller?.start) iszlScroller.start();
  };

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  if (portalModal) {
    portalModal.addEventListener('click', (e) => {
      if (e.target === portalModal) closeModal();
    });

    portalModal.querySelectorAll('.portal-jump-link').forEach(link => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');
        const targetEl = (targetId && targetId.startsWith('#') && targetId.length > 1) ? document.querySelector(targetId) : null;
        if (!targetEl) return;

        e.preventDefault();
        e.stopImmediatePropagation();
        closeModal();

        setTimeout(() => {
          if (window.lenis) {
            window.lenis.scrollTo(targetEl, { offset: -80, duration: 1.15, force: true });
          } else if (iszlScroller?.scrollTo) {
            iszlScroller.scrollTo(targetEl, { offset: -80 });
          } else {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 60);
      }, true);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && portalModal?.classList.contains('active')) {
      closeModal();
    }
  });
}

/* ============================================================================
   7.D NEWS DETAIL MODAL ("BACA SELENGKAPNYA")
   ============================================================================ */
const NEWS_DATABASE = {
  pkl: {
    category: 'Kemitraan DUDI',
    date: '20 November 2026',
    title: 'Pelepasan 180 Siswa Praktik Kerja Lapangan (PKL) ke Instansi Pemerintah & Industri Mitra',
    image: 'assets/berita-pkl.webp',
    imageAlt: 'Siswa dan guru berbaris di halaman sekolah saat pelepasan PKL SMKN 2 Guguak',
    paragraphs: [
      'SMK Negeri 2 Guguak resmi melepas 180 peserta didik kelas XI dan XII dari enam konsentrasi keahlian (PPLG, TJKT, DKV, AKL, MPLB, dan KDS) untuk mengikuti program Praktik Kerja Lapangan (PKL) di berbagai instansi pemerintah dan perusahaan mitra di Sumatera Barat dan Riau.',
      'Penempatan PKL tahun ini mencakup Pengadilan Tata Usaha Negara (PTUN), lembaga perbankan daerah, kantor pemerintahan Kabupaten Lima Puluh Kota, perusahaan teknologi informasi, studio kreatif, serta usaha kecantikan dan spa profesional.',
      'Kepala SMKN 2 Guguak menekankan bahwa program PKL bukan sekadar memenuhi kurikulum, melainkan jembatan nyata bagi siswa untuk merasakan ritme kerja profesional, membangun kedisiplinan, dan membuka peluang rekrutmen langsung setelah lulus melalui Bursa Kerja Khusus (BKK).'
    ]
  },
  lks: {
    category: 'Prestasi Siswa',
    date: '14 November 2026',
    title: 'Kontingen SMKN 2 Guguak Raih Juara 1 LKS Bidang Web Technologies Tingkat Kabupaten',
    image: 'assets/berita-lks.webp',
    imageAlt: 'Foto bersama kontingen LKS SMKN 2 Guguak',
    pos: 'center 60%',
    paragraphs: [
      'Prestasi membanggakan kembali ditorehkan oleh siswa jurusan Pengembangan Perangkat Lunak dan Gim (PPLG) SMKN 2 Guguak yang berhasil meraih Juara 1 pada ajang Lomba Kompetensi Siswa (LKS) bidang Web Technologies tingkat Kabupaten Lima Puluh Kota.',
      'Dalam kompetisi tersebut, peserta ditantang membangun aplikasi web responsif secara penuh mulai dari perancangan antarmuka modern, logika back-end, hingga integrasi basis data dalam batas waktu yang ketat.',
      'Dengan kemenangan ini, kontingen SMKN 2 Guguak resmi melaju mewakili Kabupaten Lima Puluh Kota ke tingkat Provinsi Sumatera Barat dengan pendampingan intensif dari guru produktif RPL dan praktisi industri mitra.'
    ]
  },
  uks: {
    category: 'Penghargaan Provinsi',
    date: '02 Mei 2025',
    title: 'SMKN 2 Guguak Terima Penghargaan Sekolah UKS Strata Optimal dari Gubernur Sumbar',
    image: 'assets/gedung-smkn2guguak.webp',
    imageAlt: 'Gedung utama SMKN 2 Guguak',
    paragraphs: [
      'SMK Negeri 2 Guguak kembali mengharumkan nama Kabupaten Lima Puluh Kota dengan meraih penghargaan predikat Sekolah UKS Strata Optimal tingkat Provinsi Sumatera Barat.',
      'Penghargaan tersebut diserahkan langsung oleh Gubernur Sumatera Barat pada momentum peringatan Hari Pendidikan Nasional sebagai bentuk apresiasi atas pembinaan kesehatan lingkungan, kebersihan ruang praktik, dan budaya sekolah sehat.',
      'Lingkungan sekolah yang asri di Nagari VII Koto Talago terus dijaga bersama seluruh warga sekolah demi menciptakan suasana belajar yang sehat, aman, dan produktif.'
    ]
  }
};

function initNewsModal() {
  const newsModal = document.getElementById('news-detail-modal');
  const newsContent = document.getElementById('modal-news-content');
  const closeBtn = document.getElementById('btn-close-news-modal');
  const allNewsBtn = document.getElementById('btn-lihat-semua-berita');
  const prestasiNewsBtn = document.getElementById('btn-lihat-berita-prestasi');

  const openModalContainer = () => {
    newsModal.classList.add('active');
    document.body.classList.add('overflow-hidden');
    if (window.lenis) window.lenis.stop();
    else if (iszlScroller?.stop) iszlScroller.stop();
  };

  const openNews = (key) => {
    const item = NEWS_DATABASE[key];
    if (!item || !newsModal || !newsContent) return;

    newsContent.innerHTML = `
      <div class="w-full h-56 sm:h-64 overflow-hidden bg-slate-100">
        <img src="${item.image}" alt="${item.imageAlt || item.title}" style="object-position: ${item.pos || 'center'}" class="w-full h-full object-cover">
      </div>
      <div class="p-6 md:p-8">
        <div class="flex items-center gap-2 text-sm text-slate-500 mb-2">
          <span class="px-2.5 py-0.5 rounded-full bg-[#00923F]/10 text-[#00923F] font-bold">${item.category}</span>
          <span>•</span>
          <span>${item.date}</span>
        </div>
        <h3 class="text-xl sm:text-2xl font-bold font-serif text-[#004d22] leading-snug mb-4">${item.title}</h3>
        <div class="space-y-3.5 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
          ${item.paragraphs.map(p => `<p>${p}</p>`).join('')}
        </div>
        <div class="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500">
          <button type="button" id="btn-back-all-news" class="text-[#00923F] font-bold hover:underline cursor-pointer">← Lihat Semua Berita</button>
          <button type="button" onclick="document.getElementById('btn-close-news-modal').click()" class="btn-ui btn-secondary">
            Tutup Berita
          </button>
        </div>
      </div>
    `;

    const backBtn = document.getElementById('btn-back-all-news');
    if (backBtn) backBtn.addEventListener('click', openAllNews);

    openModalContainer();
  };

  const openNewsList = (filterKeys = null, heading = 'Semua Berita &amp; Informasi SMKN 2 Guguak', eyebrow = 'Arsip Kabar Sekolah') => {
    if (!newsModal || !newsContent) return;
    const entries = Object.entries(NEWS_DATABASE).filter(([key]) => !filterKeys || filterKeys.includes(key));
    newsContent.innerHTML = `
      <div class="p-6 md:p-8">
        <div class="border-b border-slate-100 pb-4 mb-5 pr-10">
          <span class="text-[#D8AD0F] font-crest text-sm font-bold">${eyebrow}</span>
          <h3 class="text-2xl font-bold font-serif text-[#004d22] mt-1">${heading}</h3>
        </div>
        <div class="space-y-4">
          ${entries.map(([key, item]) => `
            <button type="button" data-news-pick="${key}" class="w-full text-left p-4 rounded-xl border border-slate-200 hover:border-[#00923F] hover:bg-emerald-50/40 transition-all flex flex-col sm:flex-row gap-4 cursor-pointer">
              <img src="${item.image}" alt="${item.imageAlt || item.title}" style="object-position: ${item.pos || 'center'}" class="w-full sm:w-32 h-24 object-cover rounded-lg shrink-0">
              <div>
                <div class="flex items-center gap-2 text-sm text-slate-500 mb-1">
                  <span class="text-[#00923F] font-bold">${item.category}</span>
                  <span>•</span>
                  <span>${item.date}</span>
                </div>
                <h4 class="font-bold text-sm sm:text-base text-[#004d22] leading-snug">${item.title}</h4>
                <p class="text-sm text-slate-600 mt-1 line-clamp-2">${item.paragraphs[0]}</p>
              </div>
            </button>
          `).join('')}
        </div>
      </div>
    `;

    newsContent.querySelectorAll('[data-news-pick]').forEach(btn => {
      btn.addEventListener('click', () => openNews(btn.getAttribute('data-news-pick')));
    });

    openModalContainer();
  };

  const openAllNews = () => openNewsList();

  if (allNewsBtn) {
    allNewsBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openAllNews();
    });
  }

  if (prestasiNewsBtn) {
    prestasiNewsBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openNewsList(['lks', 'uks'], 'Berita Prestasi &amp; Penghargaan SMKN 2 Guguak', 'Prestasi Sekolah');
    });
  }

  const closeNews = () => {
    if (!newsModal) return;
    newsModal.classList.remove('active');
    document.body.classList.remove('overflow-hidden');
    if (window.lenis) window.lenis.start();
    else if (iszlScroller?.start) iszlScroller.start();
  };

  document.querySelectorAll('.stratford-news-card[data-news], .btn-open-news[data-news]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openNews(el.getAttribute('data-news'));
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeNews);
  if (newsModal) {
    newsModal.addEventListener('click', (e) => {
      if (e.target === newsModal) closeNews();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && newsModal?.classList.contains('active')) closeNews();
  });
}

/* ============================================================================
   7.E VISI & MISI MODAL
   ============================================================================ */
function initVisiMisiModal() {
  const openBtns = document.querySelectorAll('.btn-open-visi-misi-modal');
  const visiModal = document.getElementById('visi-misi-modal');
  const closeBtn = document.getElementById('btn-close-visi-misi-modal');

  const openModal = () => {
    if (!visiModal) return;
    visiModal.classList.add('active');
    document.body.classList.add('overflow-hidden');
    if (window.lenis) window.lenis.stop();
    else if (iszlScroller?.stop) iszlScroller.stop();
  };

  const closeModal = () => {
    if (!visiModal) return;
    visiModal.classList.remove('active');
    document.body.classList.remove('overflow-hidden');
    if (window.lenis) window.lenis.start();
    else if (iszlScroller?.start) iszlScroller.start();
  };

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  if (visiModal) {
    visiModal.addEventListener('click', (e) => {
      if (e.target === visiModal) closeModal();
    });

    visiModal.querySelectorAll('.visi-misi-jump-link').forEach(link => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');
        const targetEl = (targetId && targetId.startsWith('#') && targetId.length > 1) ? document.querySelector(targetId) : null;
        if (!targetEl) return;

        e.preventDefault();
        e.stopImmediatePropagation();
        closeModal();

        setTimeout(() => {
          if (window.lenis) {
            window.lenis.scrollTo(targetEl, { offset: -80, duration: 1.15, force: true });
          } else if (iszlScroller?.scrollTo) {
            iszlScroller.scrollTo(targetEl, { offset: -80 });
          } else {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 60);
      }, true);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && visiModal?.classList.contains('active')) closeModal();
  });
}

/* ============================================================================
   8. FAQ ACCORDION (STRATFORD & BMCHS INQUIRY STYLE)
   ============================================================================ */
function initFAQAccordion() {
  const accordionHeaders = document.querySelectorAll('.faq-header');

  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const content = header.nextElementSibling;
      const icon = header.querySelector('.faq-icon');

      const isOpen = !content.classList.contains('hidden');

      // Close all
      document.querySelectorAll('.faq-content').forEach(c => c.classList.add('hidden'));
      document.querySelectorAll('.faq-icon').forEach(i => i.style.transform = 'rotate(0deg)');

      if (!isOpen) {
        content.classList.remove('hidden');
        if (icon) icon.style.transform = 'rotate(180deg)';
      }
    });
  });
}

/* ============================================================================
   9. MODAL SCROLL ISOLATION & WHEEL PROTECTION
   Ensures inner modal containers scroll freely via mouse wheel, trackpad & touch,
   preventing Lenis or window scroll listeners from hijacking or canceling events.
   ============================================================================ */
function initModalScrollProtection() {
  const scrollableContainers = document.querySelectorAll(
    '.modal-container, #mobile-drawer > div, #search-modal > div'
  );
  const modalOverlays = document.querySelectorAll(
    '.modal-overlay, #mobile-drawer, #search-modal'
  );

  // 1. Isolate scrollable dialog containers
  scrollableContainers.forEach(container => {
    container.setAttribute('data-lenis-prevent', 'true');

    // Stop wheel events from bubbling up to window where Lenis captures them
    container.addEventListener('wheel', (e) => {
      e.stopPropagation();
    }, { passive: true });

    // Stop touch gestures from bubbling up to Lenis
    container.addEventListener('touchmove', (e) => {
      e.stopPropagation();
    }, { passive: true });
  });

  // 2. Isolate overlays & route wheel on backdrop directly to internal container
  modalOverlays.forEach(overlay => {
    overlay.setAttribute('data-lenis-prevent', 'true');

    overlay.addEventListener('wheel', (e) => {
      e.stopPropagation();
      if (e.target === overlay) {
        const targetContainer = overlay.querySelector('.modal-container') || overlay.querySelector('.overflow-y-auto');
        if (targetContainer) {
          targetContainer.scrollTop += e.deltaY;
        }
      }
    }, { passive: true });

    overlay.addEventListener('touchmove', (e) => {
      e.stopPropagation();
    }, { passive: true });
  });
}

/* PERBAIKAN 7 DES 2026: tombol Esc menutup jendela jurusan & PPDB juga */
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  [['program-detail-modal', 'btn-close-program-modal'], ['ppdb-modal', 'btn-close-ppdb-modal']].forEach(([m, c]) => {
    const modal = document.getElementById(m);
    if (modal && modal.classList.contains('active')) document.getElementById(c)?.click();
  });
});

/* ============================================================================
   PERBAIKAN V3 (7 DES 2026): TAHUN OTOMATIS, AGENDA LEWAT, KEBIJAKAN PRIVASI,
   FOKUS MODAL, aria-expanded MENU
   ============================================================================ */
document.addEventListener('DOMContentLoaded', () => {
  // 1. "15 Tahun" dst: tahun sekarang dikurangi tahun berdiri (2011)
  const yearsEl = document.getElementById('about-years-count');
  if (yearsEl) {
    const since = parseInt(yearsEl.getAttribute('data-since'), 10) || 2011;
    yearsEl.textContent = String(new Date().getFullYear() - since);
  }

  // 2. Agenda yang tanggalnya sudah lewat diberi class "past" (redup)
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  document.querySelectorAll('#bkk-section time[datetime]').forEach(t => {
    const parts = (t.getAttribute('datetime') || '').split('-').map(Number);
    if (parts.length !== 3) return;
    const eventDay = new Date(parts[0], parts[1] - 1, parts[2]);
    if (eventDay < today) {
      const card = t.closest('.iszl-card') || t.parentElement;
      if (card && !card.classList.contains('past')) {
        card.classList.add('past');
        const title = card.querySelector('h5');
        if (title) title.insertAdjacentHTML('beforeend', '<span class="sr-only"> (sudah lewat)</span>');
      }
    }
  });

  // 3. Modal Kebijakan Privasi (pola sama dengan modal Visi & Misi)
  const privModal = document.getElementById('privasi-modal');
  const privClose = document.getElementById('btn-close-privasi-modal');
  const anyOtherModalOpen = () => Array.from(document.querySelectorAll('.modal-overlay.active')).some(m => m !== privModal);
  const openPriv = () => {
    if (!privModal) return;
    privModal.classList.add('active');
    document.body.classList.add('overflow-hidden');
    if (window.lenis) window.lenis.stop();
    else if (iszlScroller?.stop) iszlScroller.stop();
  };
  const closePriv = () => {
    if (!privModal) return;
    privModal.classList.remove('active');
    if (anyOtherModalOpen()) return; // mis. dibuka dari dalam formulir konsultasi
    document.body.classList.remove('overflow-hidden');
    if (window.lenis) window.lenis.start();
    else if (iszlScroller?.start) iszlScroller.start();
  };
  document.querySelectorAll('.btn-open-privasi-modal').forEach(btn => {
    btn.addEventListener('click', (e) => { e.preventDefault(); openPriv(); });
  });
  if (privClose) privClose.addEventListener('click', closePriv);
  if (privModal) privModal.addEventListener('click', (e) => { if (e.target === privModal) closePriv(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && privModal?.classList.contains('active')) {
      e.stopImmediatePropagation();
      closePriv();
    }
  }, true);

  // 4. Semua modal: role dialog, fokus ke tombol tutup saat dibuka,
  //    fokus kembali ke tombol pemicu saat ditutup.
  let lastPointerTrigger = null;
  document.addEventListener('click', (e) => {
    const t = e.target.closest && e.target.closest('a, button');
    if (t) lastPointerTrigger = t;
  }, true);
  const triggers = new WeakMap();
  const isUsable = (el) => el && el.isConnected && !el.closest('.modal-overlay:not(.active)') && el.offsetParent !== null;
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    let wasActive = modal.classList.contains('active');
    new MutationObserver(() => {
      const nowActive = modal.classList.contains('active');
      if (nowActive === wasActive) return;
      wasActive = nowActive;
      if (nowActive) {
        const active = document.activeElement;
        triggers.set(modal, (active && active !== document.body && !modal.contains(active)) ? active : lastPointerTrigger);
        const heading = modal.querySelector('h3');
        if (heading) modal.setAttribute('aria-label', heading.textContent.trim());
        setTimeout(() => {
          const focusTarget = modal.querySelector('button, a[href], input, select, textarea');
          if (focusTarget) focusTarget.focus({ preventScroll: true });
        }, 60);
      } else {
        let back = triggers.get(modal);
        // pemicu ada di modal lain yang sudah tertutup -> pakai pemicu modal itu
        const parentModal = back && back.closest && back.closest('.modal-overlay');
        if (parentModal && !parentModal.classList.contains('active')) back = triggers.get(parentModal);
        if (isUsable(back)) back.focus({ preventScroll: true });
      }
    }).observe(modal, { attributes: true, attributeFilter: ['class'] });
  });

  // 5. Tombol menu HP: aria-expanded mengikuti drawer, fokus masuk & kembali
  const drawer = document.getElementById('mobile-drawer');
  const menuBtn = document.getElementById('btn-mobile-menu');
  if (drawer && menuBtn) {
    new MutationObserver(() => {
      const open = !drawer.classList.contains('hidden');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        setTimeout(() => document.getElementById('btn-close-mobile-menu')?.focus({ preventScroll: true }), 60);
      } else if (drawer.contains(document.activeElement) || document.activeElement === document.body) {
        if (menuBtn.offsetParent !== null) menuBtn.focus({ preventScroll: true });
      }
    }).observe(drawer, { attributes: true, attributeFilter: ['class'] });
  }
});
