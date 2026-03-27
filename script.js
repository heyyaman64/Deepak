/* ============================================================
   WANDERING LENS — PORTFOLIO JS
   ============================================================ */

/* ── LOADER ── */
(function () {
  var fill = document.getElementById('lFill');
  var txt  = document.getElementById('lTxt');
  var msgs = ['Loading...', 'Preparing gallery...', 'Almost ready...'];
  var p = 0;
  var iv = setInterval(function () {
    p += Math.random() * 14 + 4;
    if (p >= 100) { p = 100; clearInterval(iv); }
    fill.style.width = p + '%';
    if (p > 40) txt.textContent = msgs[1];
    if (p > 75) txt.textContent = msgs[2];
  }, 120);
  window.addEventListener('load', function () {
    fill.style.width = '100%';
    setTimeout(function () {
      document.getElementById('loader').classList.add('gone');
    }, 500);
  });
})();

/* ── NAV SCROLL ── */
window.addEventListener('scroll', function () {
  document.getElementById('mainNav').classList.toggle('scrolled', window.scrollY > 60);
});

/* ── MOBILE NAV ── */
function toggleNav() {
  var drawer  = document.getElementById('navDrawer');
  var overlay = document.getElementById('navOverlay');
  var toggle  = document.getElementById('navToggle');
  var isOpen  = drawer.classList.toggle('open');
  overlay.classList.toggle('open', isOpen);
  toggle.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
}
function closeNav() {
  document.getElementById('navDrawer').classList.remove('open');
  document.getElementById('navOverlay').classList.remove('open');
  document.getElementById('navToggle').classList.remove('open');
  document.body.style.overflow = '';
}

/* ── SCROLL REVEAL ── */
var rvObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) e.target.classList.add('on');
  });
}, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.rv, .rv-l, .rv-r').forEach(function (el, i) {
  el.style.transitionDelay = (i % 5 * 0.08) + 's';
  rvObserver.observe(el);
});

/* ── GALLERY LIGHTBOX ── */
var galleryImgs = [];
document.querySelectorAll('.g-item img').forEach(function (img) {
  galleryImgs.push(img.src);
});

document.querySelectorAll('.g-item').forEach(function (item) {
  item.addEventListener('click', function () {
    var idx = parseInt(this.getAttribute('data-idx'));
    document.getElementById('lbImg').src = galleryImgs[idx];
    document.getElementById('lightbox').classList.add('open');
  });
});
document.getElementById('lbClose').addEventListener('click', function () {
  document.getElementById('lightbox').classList.remove('open');
});
document.getElementById('lightbox').addEventListener('click', function (e) {
  if (e.target === this) this.classList.remove('open');
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') document.getElementById('lightbox').classList.remove('open');
});

/* ── VIDEO REEL ── */
var mainVid  = document.getElementById('mainVid');
var rOverlay = document.getElementById('rOverlay');
var thumbEls = document.querySelectorAll('.r-thumb');

/* Switch main player to selected reel */
function switchReel(thumb) {
  thumbEls.forEach(function (t) { t.classList.remove('active'); });
  thumb.classList.add('active');
  var src = thumb.getAttribute('data-src');
  mainVid.src = src;
  mainVid.load();
  mainVid.play().catch(function () {});
  /* briefly show overlay then hide */
  rOverlay.classList.remove('hidden');
  setTimeout(function () { rOverlay.classList.add('hidden'); }, 800);
}

thumbEls.forEach(function (thumb) {
  var v = thumb.querySelector('video');
  thumb.addEventListener('click', function () { switchReel(thumb); });
  thumb.addEventListener('mouseenter', function () { v.play().catch(function () {}); });
  thumb.addEventListener('mouseleave', function () { v.pause(); v.currentTime = 0; });
});

/* Click main player area to toggle pause */
document.getElementById('reelPlayer').addEventListener('click', function (e) {
  if (e.target.closest('.play-btn')) return;
  if (mainVid.paused) {
    mainVid.play().catch(function () {});
    rOverlay.classList.add('hidden');
  } else {
    mainVid.pause();
    rOverlay.classList.remove('hidden');
  }
});

/* Play button */
document.querySelector('.play-btn').addEventListener('click', function (e) {
  e.stopPropagation();
  mainVid.play().catch(function () {});
  rOverlay.classList.add('hidden');
});

/* Auto-hide overlay once video starts playing */
mainVid.addEventListener('play', function () {
  setTimeout(function () { rOverlay.classList.add('hidden'); }, 500);
});

/* Start hidden since video autoplays */
rOverlay.classList.add('hidden');
