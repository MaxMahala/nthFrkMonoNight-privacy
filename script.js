(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- year ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = '© ' + new Date().getFullYear();

  /* ---------- scroll progress + sticky nav ---------- */
  var bar = document.getElementById('progress');
  var nav = document.getElementById('nav');
  var ticking = false;
  function onScroll() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var p = h > 0 ? window.scrollY / h : 0;
    if (bar) bar.style.transform = 'scaleX(' + p + ')';
    if (nav) nav.classList.toggle('is-stuck', window.scrollY > 10);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ---------- reveal on scroll ---------- */
  var items = document.querySelectorAll('.rv');
  if (!('IntersectionObserver' in window) || reduce) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e, i) {
        if (e.isIntersecting) {
          var el = e.target;
          setTimeout(function () { el.classList.add('in'); }, i * 70);
          io.unobserve(el);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- destination marquee ---------- */
  var track = document.getElementById('track');
  if (track) {
    var places = [
      'Las Vegas · United States', 'Monaco · Monaco', 'Baden-Baden · Germany',
      'Deauville · France', 'Paradise Island · Bahamas', 'Macau · China',
      'Venice · Italy', 'Marrakesh · Morocco', 'Sydney · Australia',
      'Lisbon · Portugal', 'San Juan · Puerto Rico', 'Montréal · Canada'
    ];
    var html = places.map(function (p) {
      return '<span class="chip"><i class="pin"></i>' + p + '</span>';
    }).join('');
    track.innerHTML = html + html;
  }

  /* ---------- hero parallax ---------- */
  var cluster = document.getElementById('cluster');
  if (cluster && !reduce && window.matchMedia('(pointer:fine)').matches) {
    var phones = cluster.querySelectorAll('.phone');
    var base = [-7, -1, 7];
    cluster.addEventListener('mousemove', function (e) {
      var r = cluster.getBoundingClientRect();
      var nx = (e.clientX - r.left) / r.width - 0.5;
      var ny = (e.clientY - r.top) / r.height - 0.5;
      phones.forEach(function (ph, i) {
        var d = parseFloat(ph.getAttribute('data-depth') || '12');
        var extra = i === 1 ? ' translateY(16px) scale(1.06)' : '';
        ph.style.transition = 'transform .18s ease-out';
        ph.style.transform =
          'rotate(' + base[i] + 'deg) translate3d(' + (nx * d) + 'px,' + (ny * d) + 'px,0)' +
          ' rotateY(' + (nx * 9) + 'deg) rotateX(' + (-ny * 7) + 'deg)' + extra;
      });
    });
    cluster.addEventListener('mouseleave', function () {
      phones.forEach(function (ph, i) {
        var extra = i === 1 ? ' translateY(16px) scale(1.06)' : '';
        ph.style.transition = 'transform .9s cubic-bezier(.22,1,.36,1)';
        ph.style.transform = 'rotate(' + base[i] + 'deg)' + extra;
      });
    });
  }

  /* ---------- copy email ---------- */
  var copyBtn = document.getElementById('copy');
  var toast = document.getElementById('toast');
  function flash(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(function () { toast.classList.remove('show'); }, 2200);
  }
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var mail = document.getElementById('mail').textContent.trim();
      var done = function () {
        copyBtn.textContent = 'Copied';
        copyBtn.classList.add('done');
        flash('Email copied to clipboard');
        setTimeout(function () {
          copyBtn.textContent = 'Copy';
          copyBtn.classList.remove('done');
        }, 2200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(mail).then(done, function () { fallback(mail, done); });
      } else { fallback(mail, done); }
    });
  }
  function fallback(text, cb) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); cb(); } catch (e) { flash('Copy failed — select it manually'); }
    document.body.removeChild(ta);
  }

  /* ---------- active section in the policy table of contents ---------- */
  var toc = document.getElementById('toc');
  if (toc && 'IntersectionObserver' in window) {
    var links = {};
    toc.querySelectorAll('a').forEach(function (a) {
      links[a.getAttribute('href').slice(1)] = a;
    });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var a = links[e.target.id];
        if (!a) return;
        if (e.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove('active'); });
          a.classList.add('active');
        }
      });
    }, { rootMargin: '-25% 0px -65% 0px' });
    Object.keys(links).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  /* ---------- gallery: drag to scroll ---------- */
  var rail = document.getElementById('rail');
  if (rail) {
    var down = false, startX = 0, startLeft = 0;
    rail.addEventListener('pointerdown', function (e) {
      down = true; startX = e.clientX; startLeft = rail.scrollLeft;
      rail.setPointerCapture(e.pointerId);
      rail.style.cursor = 'grabbing';
    });
    rail.addEventListener('pointermove', function (e) {
      if (!down) return;
      rail.scrollLeft = startLeft - (e.clientX - startX);
    });
    ['pointerup', 'pointercancel'].forEach(function (ev) {
      rail.addEventListener(ev, function () { down = false; rail.style.cursor = ''; });
    });
  }
})();
