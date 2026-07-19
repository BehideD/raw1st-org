/**
 * gallery.js — RAW1ST Slideshow
 *
 * วิธีเพิ่มรูป (ผลงาน / กล่องสไลด์ใหญ่):
 *  1. วางไฟล์ลงในโฟลเดอร์ port/
 *  2. เพิ่ม object ใน PORT_IMAGES array ด้านล่าง
 *     { src: "ชื่อไฟล์.jpg", title: "ชื่องาน", tag: "work" }
 *  3. รีเฟรชหน้าเว็บ
 *
 * กดที่รูปในสไลด์โชว์ผลงานเพื่อเปิดดูแบบเต็มจอ (lightbox)
 * ใช้ลูกศร/คลิกพื้นหลัง/ปุ่ม ESC เพื่อเลื่อน/ปิดได้
 *
 * วิธีเพิ่มรูป (hero กล่องเล็กซ้ายบน):
 *  วางไฟล์ในโฟลเดอร์ slide/ แล้วเพิ่มใน IMAGES array
 */

const IMAGES = [
  { src: "1.png", title: "ผลงาน 01", tag: "highlight" },
  { src: "2.png", title: "ผลงาน 02", tag: "highlight" },
  { src: "3.png", title: "ผลงาน 03", tag: "highlight" },
  { src: "4.png", title: "ผลงาน 04", tag: "highlight" },
  { src: "5.gif", title: "ผลงาน 05", tag: "highlight" },
];

const PORT_IMAGES = [
  { src: "Easy-group-Rov.jpg", title: "Easy group Rov", tag: "work" },
  { src: "Warzone-StudentPro.jpg", title: "Warzone StudentPro", tag: "work" },
  { src: "กินด้งADS-R2.jpg", title: "กินด้งADS R2", tag: "work" },
  { src: "กินด้งADS-R3.jpg", title: "กินด้งADS R3", tag: "work" },
  { src: "กินด้งADS-R4.jpg", title: "กินด้งADS R4", tag: "work" },
  { src: "กินด้งADS-V1.jpg", title: "กินด้งADS V1", tag: "work" },
  { src: "กินด้งADS-V2.jpg", title: "กินด้งADS V2", tag: "work" },
  { src: "กินด้งADS-V3.jpg", title: "กินด้งADS V3", tag: "work" },
  { src: "กินด้งADS-V4.jpg", title: "กินด้งADS V4", tag: "work" },
  { src: "คู่มือ.jpg", title: "คู่มือ", tag: "work" },
  { src: "คู่มือครบเช็ต.jpg", title: "คู่มือครบเช็ต", tag: "work" },
  { src: "คู่มือภาษี.jpg", title: "คู่มือภาษี", tag: "work" },
  { src: "คู่มือภาษีพื้นฐาน.jpg", title: "คู่มือภาษีพื้นฐาน", tag: "work" },
  { src: "คู่มือภาษีมูลค่าเพิ่ม.jpg", title: "คู่มือภาษีมูลค่าเพิ่ม", tag: "work" },
  { src: "คู่มือภาษีเด็กบ้านมั่งคั่งได้.jpg", title: "คู่มือภาษีเด็กบ้านมั่งคั่งได้", tag: "work" },
  { src: "ถาษีฟรีแลนซ์.jpg", title: "ถาษีฟรีแลนซ์", tag: "work" },
  { src: "ปกคู่มือภาษี.jpg", title: "ปกคู่มือภาษี", tag: "work" },
  { src: "ปกคู่มือภาษี1.jpg", title: "ปกคู่มือภาษี1", tag: "work" },
  { src: "ร้านอาหาร-&-คาเฟ่.jpg", title: "ร้านอาหาร & คาเฟ่", tag: "work" },
  { src: "สำหรับคนทำธุรกิจขายของ.jpg", title: "สำหรับคนทำธุรกิจขายของ", tag: "work" },
  { src: "แป๊ะ-สวนสน.jpg", title: "แป๊ะ สวนสน", tag: "work" },
  { src: "แป๊ะ2026-2.jpg", title: "แป๊ะ2026 2", tag: "work" },
  { src: "แป๊ะ2026.jpg", title: "แป๊ะ2026", tag: "work" },
  { src: "แป๊ะEarly-Bird.jpg", title: "แป๊ะEarly Bird", tag: "work" },
  { src: "แป๊ะGemini.jpg", title: "แป๊ะGemini", tag: "work" },
  { src: "แป๊ะV3.jpg", title: "แป๊ะV3", tag: "work" },
];

/**
 * วิธีเพิ่ม/แก้หน้าคอมมิค "เกี่ยวกับเฟิร์ส":
 *  1. วางไฟล์ลงในโฟลเดอร์ image/ ตั้งชื่อ page-01.jpg, page-02.jpg, ...
 *  2. เพิ่ม/ลบรายการใน COMIC_PAGES ด้านล่างให้ตรงกับจำนวนไฟล์
 *  3. รีเฟรชหน้าเว็บ — กดปุ่ม "เกี่ยวกับเฟิร์ส" เพื่อเปิดอ่าน
 */
const COMIC_PAGES = [
  { src: "page-01.jpg" }, { src: "page-02.jpg" }, { src: "page-03.jpg" },
  { src: "page-04.jpg" }, { src: "page-05.jpg" }, { src: "page-06.jpg" },
  { src: "page-07.jpg" }, { src: "page-08.jpg" }, { src: "page-09.jpg" },
  { src: "page-10.jpg" }, { src: "page-11.jpg" }, { src: "page-12.jpg" },
  { src: "page-13.jpg" }, { src: "page-14.jpg" },
];

const AUTOPLAY_MS = 4000; // ระยะเวลา auto-play ต่อสไลด์ (ms)
const HERO_AUTOPLAY_MS = 2200; // สไลด์โชว์ hero ฝั่งซ้าย ตัดภาพทันทีไม่หรี่ (ms)

/* =====================================================
   SLIDESHOW CLASS
   ===================================================== */
class Slideshow {
  constructor() {
    this.track       = document.getElementById('slideshowTrack');
    this.empty       = document.getElementById('galleryEmpty');
    this.currentNum  = document.getElementById('slideCurrentNum');
    this.totalNum    = document.getElementById('slideTotalNum');
    this.titleHud    = document.getElementById('slideTitleHud');
    this.progressFill= document.getElementById('slideProgressFill');

    this.heroImg      = document.getElementById('heroSlideImg');
    this.heroCounter  = document.getElementById('heroSlideCounter');
    this.heroFrame    = document.querySelector('.hero-slide-frame');
    this.heroIndex    = 0;
    this.heroTimer    = null;
    this.heroImages   = [...IMAGES];

    this.index      = 0;
    this.images     = [...PORT_IMAGES];
    this.autoTimer  = null;
    this.progTimer  = null;

    this.lightboxIndex = 0;

    this.init();
  }

  init() {
    if (this.images.length === 0) {
      this.empty.hidden = false;
      document.getElementById('slideshow').style.display = 'none';
      return;
    }

    this.build();
    this.goTo(0);
    this.bindReveal();
    this.startAutoplay();
    this.initHero();
    this.initLightbox();
    this.initPortModal();
    this.initComicModal();
  }

  /* ── Hero slideshow (left of hero copy) — hard-cut, no crossfade ── */
  initHero() {
    if (!this.heroImg || !this.heroFrame || this.heroImages.length === 0) return;

    this.updateHero();
    this.startHeroAutoplay();
  }

  updateHero() {
    const img = this.heroImages[this.heroIndex];
    if (!img) return;
    this.heroImg.src = `slide/${encodeURIComponent(img.src)}`;
    this.heroImg.alt = img.title;
    this.heroCounter.textContent = `${String(this.heroIndex + 1).padStart(2, '0')}/${String(this.heroImages.length).padStart(2, '0')}`;
  }

  startHeroAutoplay() {
    this.stopHeroAutoplay();
    this.heroTimer = setInterval(() => {
      this.heroIndex = (this.heroIndex + 1) % this.heroImages.length;
      this.updateHero();
    }, HERO_AUTOPLAY_MS);
  }

  stopHeroAutoplay() {
    clearInterval(this.heroTimer);
  }

  /* ── Build slides ── */
  build() {
    this.totalNum.textContent = String(this.images.length).padStart(2, '0');

    this.images.forEach((img, i) => {
      const slide = document.createElement('div');
      slide.className = 'slide';
      slide.setAttribute('role', 'button');
      slide.setAttribute('tabindex', '0');
      slide.setAttribute('aria-label', `เปิดดูรูป ${img.title}`);

      const slideImg = document.createElement('img');
      slideImg.src = `port/${encodeURIComponent(img.src)}`;
      slideImg.alt = img.title;
      slideImg.draggable = false;
      slide.appendChild(slideImg);

      const overlay = document.createElement('div');
      overlay.className = 'slide-overlay';
      slide.appendChild(overlay);

      const viewHint = document.createElement('span');
      viewHint.className = 'slide-view-hint';
      viewHint.textContent = 'กดดูรูป';
      slide.appendChild(viewHint);

      slide.addEventListener('click', () => this.openLightbox(i));
      slide.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.openLightbox(i);
        }
      });

      this.track.appendChild(slide);
    });
  }

  /* ── Navigate to slide ── */
  goTo(idx) {
    const slides = this.track.querySelectorAll('.slide');

    slides[this.index]?.classList.remove('is-active');
    this.index = (idx + this.images.length) % this.images.length;
    slides[this.index]?.classList.add('is-active');

    /* Update HUD */
    this.currentNum.textContent = String(this.index + 1).padStart(2, '0');
    this.titleHud.textContent   = this.images[this.index].title;
  }

  /* ── Autoplay + progress bar ── */
  startAutoplay() {
    this.stopAutoplay();
    this.animateProgress();
    this.autoTimer = setInterval(() => {
      this.goTo(this.index + 1);
      this.animateProgress();
    }, AUTOPLAY_MS);
  }

  stopAutoplay() {
    clearInterval(this.autoTimer);
    clearTimeout(this.progTimer);
    this.progressFill.style.transition = 'none';
    this.progressFill.style.width = '0%';
  }

  animateProgress() {
    this.progressFill.style.transition = 'none';
    this.progressFill.style.width = '0%';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        this.progressFill.style.transition = `width ${AUTOPLAY_MS}ms linear`;
        this.progressFill.style.width = '100%';
      });
    });
  }

  /* ── Lightbox — click a slide to view it full-size ── */
  initLightbox() {
    this.lightbox         = document.getElementById('lightbox');
    this.lightboxBackdrop = document.getElementById('lightboxBackdrop');
    this.lightboxImg      = document.getElementById('lightboxImg');
    this.lightboxCounter  = document.getElementById('lightboxCounter');
    this.lightboxTitle    = document.getElementById('lightboxTitle');
    this.lightboxClose    = document.getElementById('lightboxClose');
    this.lightboxPrev     = document.getElementById('lightboxPrev');
    this.lightboxNext     = document.getElementById('lightboxNext');

    if (!this.lightbox) return;

    this.lightboxClose.addEventListener('click', () => this.closeLightbox());
    this.lightboxBackdrop.addEventListener('click', () => this.closeLightbox());
    this.lightboxPrev.addEventListener('click', () => this.showLightbox(this.lightboxIndex - 1));
    this.lightboxNext.addEventListener('click', () => this.showLightbox(this.lightboxIndex + 1));

    document.addEventListener('keydown', (e) => {
      if (this.lightbox.hidden) return;
      if (e.key === 'Escape')    this.closeLightbox();
      if (e.key === 'ArrowLeft') this.showLightbox(this.lightboxIndex - 1);
      if (e.key === 'ArrowRight')this.showLightbox(this.lightboxIndex + 1);
    });
  }

  openLightbox(idx) {
    if (!this.lightbox) return;
    this.stopAutoplay();
    this.showLightbox(idx);
    this.lightbox.hidden = false;
    requestAnimationFrame(() => this.lightbox.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
  }

  closeLightbox() {
    if (!this.lightbox || this.lightbox.hidden) return;
    this.lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
    clearTimeout(this._lightboxCloseTimer);
    this._lightboxCloseTimer = setTimeout(() => { this.lightbox.hidden = true; }, 200);
    this.startAutoplay();
  }

  showLightbox(idx) {
    this.lightboxIndex = (idx + this.images.length) % this.images.length;
    const img = this.images[this.lightboxIndex];
    this.lightboxImg.src = `port/${encodeURIComponent(img.src)}`;
    this.lightboxImg.alt = img.title;
    this.lightboxCounter.textContent = `${String(this.lightboxIndex + 1).padStart(2, '0')}/${String(this.images.length).padStart(2, '0')}`;
    this.lightboxTitle.textContent = img.title;
  }

  /* ── Portfolio grid popup — กดปุ่ม "สำรวจผลงาน" ──
     4-column contact-sheet of every image in port/.
     Clicking a card opens the same full-screen lightbox. */
  initPortModal() {
    this.portModal         = document.getElementById('portModal');
    this.portModalBackdrop = document.getElementById('portModalBackdrop');
    this.portModalGrid     = document.getElementById('portModalGrid');
    this.portModalCount    = document.getElementById('portModalCount');
    this.portModalClose    = document.getElementById('portModalClose');
    this.exploreBtn        = document.getElementById('exploreBtn');

    if (!this.portModal || !this.exploreBtn) return;

    this.buildPortModalGrid();

    this.exploreBtn.addEventListener('click', (e) => {
      e.preventDefault();
      this.openPortModal();
    });

    this.portModalClose.addEventListener('click', () => this.closePortModal());
    this.portModalBackdrop.addEventListener('click', () => this.closePortModal());

    document.addEventListener('keydown', (e) => {
      if (this.portModal.hidden || e.key !== 'Escape') return;
      if (this.lightbox && !this.lightbox.hidden) return; // let lightbox handle ESC first
      this.closePortModal();
    });
  }

  buildPortModalGrid() {
    this.portModalCount.textContent = `${this.images.length} ชิ้น`;

    this.images.forEach((img, i) => {
      const card = document.createElement('div');
      card.className = 'port-card';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', `เปิดดูรูป ${img.title}`);

      const cardImg = document.createElement('img');
      cardImg.src = `port/${encodeURIComponent(img.src)}`;
      cardImg.alt = img.title;
      cardImg.loading = 'lazy';
      cardImg.draggable = false;
      card.appendChild(cardImg);

      const overlay = document.createElement('div');
      overlay.className = 'port-card-overlay';
      card.appendChild(overlay);

      const title = document.createElement('span');
      title.className = 'port-card-title';
      title.textContent = img.title;
      card.appendChild(title);

      const hint = document.createElement('span');
      hint.className = 'port-card-hint';
      hint.textContent = 'กดดูรูป';
      card.appendChild(hint);

      const open = () => this.openLightbox(i);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });

      this.portModalGrid.appendChild(card);
    });
  }

  openPortModal() {
    if (!this.portModal) return;
    this.portModal.hidden = false;
    requestAnimationFrame(() => this.portModal.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
  }

  closePortModal() {
    if (!this.portModal || this.portModal.hidden) return;
    this.portModal.classList.remove('is-open');
    document.body.style.overflow = '';
    clearTimeout(this._portModalCloseTimer);
    this._portModalCloseTimer = setTimeout(() => { this.portModal.hidden = true; }, 200);
  }

  /* ── Comic reader popup — กดปุ่ม "เกี่ยวกับเฟิร์ส" ──
     One page fills the frame at a time; scroll/swipe or the
     up-down arrows glide (scroll-snap) to the next page, straight
     through image/page-01.jpg … page-14.jpg, story-style. */
  initComicModal() {
    this.comicModal      = document.getElementById('comicModal');
    this.comicBackdrop   = document.getElementById('comicModalBackdrop');
    this.comicScroll     = document.getElementById('comicModalScroll');
    this.comicHint       = document.getElementById('comicModalHint');
    this.comicCurrent    = document.getElementById('comicModalCurrent');
    this.comicTotal      = document.getElementById('comicModalTotal');
    this.comicClose      = document.getElementById('comicModalClose');
    this.comicPrev       = document.getElementById('comicModalPrev');
    this.comicNext       = document.getElementById('comicModalNext');
    this.comicDots       = document.getElementById('comicModalDots');
    this.aboutFirstBtn   = document.getElementById('aboutFirstBtn');

    if (!this.comicModal || !this.aboutFirstBtn || COMIC_PAGES.length === 0) return;

    this.comicPages = [...COMIC_PAGES];
    this.comicIndex = 0;
    this.comicHasScrolled = false;
    this.comicTotal.textContent = String(this.comicPages.length).padStart(2, '0');

    this.comicPages.forEach((page, i) => {
      const panel = document.createElement('div');
      panel.className = 'comic-modal-page';

      const img = document.createElement('img');
      img.src = `image/${encodeURIComponent(page.src)}`;
      img.alt = `หน้า ${i + 1}`;
      img.draggable = false;
      img.loading = i === 0 ? 'eager' : 'lazy';
      panel.appendChild(img);

      this.comicScroll.appendChild(panel);

      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'comic-modal-dot';
      dot.setAttribute('aria-label', `หน้า ${i + 1}`);
      dot.addEventListener('click', () => this.goToComicPage(i));
      this.comicDots.appendChild(dot);
    });

    this.aboutFirstBtn.addEventListener('click', () => this.openComicModal());
    this.comicClose.addEventListener('click', () => this.closeComicModal());
    this.comicBackdrop.addEventListener('click', () => this.closeComicModal());
    this.comicPrev.addEventListener('click', () => this.goToComicPage(this.comicIndex - 1));
    this.comicNext.addEventListener('click', () => this.goToComicPage(this.comicIndex + 1));

    this.comicScroll.addEventListener('scroll', () => {
      if (!this.comicHasScrolled) {
        this.comicHasScrolled = true;
        this.comicHint?.classList.add('is-hidden');
      }
      this.syncComicIndexFromScroll();
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
      if (this.comicModal.hidden) return;
      if (e.key === 'Escape')    this.closeComicModal();
      if (e.key === 'ArrowDown') { e.preventDefault(); this.goToComicPage(this.comicIndex + 1); }
      if (e.key === 'ArrowUp')   { e.preventDefault(); this.goToComicPage(this.comicIndex - 1); }
    });
  }

  syncComicIndexFromScroll() {
    clearTimeout(this._comicScrollTimer);
    this._comicScrollTimer = setTimeout(() => {
      const panelH = this.comicScroll.clientHeight;
      if (!panelH) return;
      const idx = Math.round(this.comicScroll.scrollTop / panelH);
      this.setComicIndex(Math.max(0, Math.min(idx, this.comicPages.length - 1)));
    }, 80);
  }

  setComicIndex(idx) {
    this.comicIndex = idx;
    this.comicCurrent.textContent = String(idx + 1).padStart(2, '0');

    this.comicDots.querySelectorAll('.comic-modal-dot').forEach((dot, i) => {
      dot.classList.toggle('is-active', i === idx);
    });

    this.comicPrev.disabled = idx === 0;
    this.comicNext.disabled = idx === this.comicPages.length - 1;
  }

  goToComicPage(idx) {
    const clamped = Math.max(0, Math.min(idx, this.comicPages.length - 1));
    this.comicHasScrolled = true;
    this.comicHint?.classList.add('is-hidden');
    const panels = this.comicScroll.querySelectorAll('.comic-modal-page');
    panels[clamped]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    this.setComicIndex(clamped);
  }

  openComicModal() {
    if (!this.comicModal) return;
    this.comicScroll.scrollTop = 0;
    this.comicHasScrolled = false;
    this.comicHint?.classList.remove('is-hidden');
    this.setComicIndex(0);
    this.comicModal.hidden = false;
    requestAnimationFrame(() => this.comicModal.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
  }

  closeComicModal() {
    if (!this.comicModal || this.comicModal.hidden) return;
    this.comicModal.classList.remove('is-open');
    document.body.style.overflow = '';
    clearTimeout(this._comicModalCloseTimer);
    this._comicModalCloseTimer = setTimeout(() => { this.comicModal.hidden = true; }, 200);
  }

  /* ── Scroll reveal for non-gallery sections ── */
  bindReveal() {
    const targets = document.querySelectorAll('.hero-content, .about-text, .about-accent, .contact-inner');
    targets.forEach(el => el.classList.add('reveal'));
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    targets.forEach(el => obs.observe(el));
  }
}

document.addEventListener('DOMContentLoaded', () => new Slideshow());
