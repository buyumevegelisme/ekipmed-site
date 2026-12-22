(function () {
  // 8 saniye sonra mobil kullanıcıları ilgili uygulama mağazasına yönlendir
  var userAgent = navigator.userAgent || navigator.vendor || window.opera;

  function goStore() {
    if (/android/i.test(userAgent)) {
      window.location.replace('https://play.google.com/store/apps/details?id=com.buyumevegelisme.yavrum');
    } else if (/iPhone|iPad|iPod/.test(userAgent) && !window.MSStream) {
      window.location.replace('https://apps.apple.com/tr/app/ekipmed/id6746462280?l=tr');
    }
  }

  setTimeout(goStore, 8000);

  // Yıldız / parçacık arka plan animasyonu
  var starCanvas = document.getElementById('star-canvas');
  if (starCanvas) {
    var sctx = starCanvas.getContext('2d');
    var stars = Array.from({ length: 34 }, function (_, i) {
      return {
        x: ((i * 73) % 100) / 100,
        y: ((i * 41 + 17) % 100) / 100,
        r: (i % 3) * 0.45 + 0.5,
        speed: (i % 5) * 0.25 + 0.4,
        offset: i * 0.8,
      };
    });

    function resizeStars() {
      starCanvas.width = window.innerWidth;
      starCanvas.height = window.innerHeight;
    }

    resizeStars();
    window.addEventListener('resize', resizeStars);

    var t = 0;
    function drawStars() {
      t += 0.022;
      sctx.clearRect(0, 0, starCanvas.width, starCanvas.height);
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        var op = Math.max(0, Math.min(1, 0.12 + 0.38 * ((Math.sin(t * s.speed + s.offset) + 1) / 2)));
        sctx.fillStyle = 'rgba(255,255,255,' + op.toFixed(3) + ')';
        sctx.beginPath();
        sctx.arc(s.x * starCanvas.width, s.y * starCanvas.height, s.r, 0, Math.PI * 2);
        sctx.fill();
      }
      requestAnimationFrame(drawStars);
    }
    drawStars();
  }

  // Ekran Görüntüsü Karuseli & Sekmeler
  var track = document.getElementById('carousel-track');
  var slides = track ? Array.prototype.slice.call(track.querySelectorAll('.carousel-slide')) : [];
  var tabPills = Array.prototype.slice.call(document.querySelectorAll('.tab-pill'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('.carousel-dot'));
  var thumbs = Array.prototype.slice.call(document.querySelectorAll('.thumb-btn'));
  var prevBtn = document.getElementById('carousel-prev');
  var nextBtn = document.getElementById('carousel-next');
  var currentIndex = 0;

  function setActiveIndicators(index) {
    currentIndex = index;
    tabPills.forEach(function (btn, idx) {
      btn.classList.toggle('active', idx === index);
    });
    dots.forEach(function (dot, idx) {
      dot.classList.toggle('active', idx === index);
    });
    thumbs.forEach(function (thumb, idx) {
      thumb.classList.toggle('active', idx === index);
    });
  }

  function goToSlide(index) {
    if (!track || slides.length === 0) return;
    var safeIndex = (index + slides.length) % slides.length;
    var target = slides[safeIndex];
    track.scrollTo({
      left: target.offsetLeft,
      behavior: 'smooth',
    });
    setActiveIndicators(safeIndex);
  }

  tabPills.forEach(function (btn, idx) {
    btn.addEventListener('click', function () {
      goToSlide(idx);
    });
  });

  dots.forEach(function (dot, idx) {
    dot.addEventListener('click', function () {
      goToSlide(idx);
    });
  });

  thumbs.forEach(function (thumb, idx) {
    thumb.addEventListener('click', function () {
      goToSlide(idx);
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      goToSlide(currentIndex - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      goToSlide(currentIndex + 1);
    });
  }

  if (track) {
    var scrollTimer = null;
    track.addEventListener('scroll', function () {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(function () {
        var width = track.clientWidth || 1;
        var idx = Math.round(track.scrollLeft / width);
        if (idx >= 0 && idx < slides.length) {
          setActiveIndicators(idx);
        }
      }, 60);
    });
  }

  // Lightbox (Ekran görüntüsü büyütme)
  var lightboxModal = document.getElementById('lightbox-modal');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxClose = document.getElementById('lightbox-close');

  slides.forEach(function (slide) {
    var img = slide.querySelector('img');
    if (img && lightboxModal && lightboxImg) {
      img.addEventListener('click', function () {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxModal.classList.add('open');
      });
    }
  });

  if (lightboxClose && lightboxModal) {
    lightboxClose.addEventListener('click', function () {
      lightboxModal.classList.remove('open');
    });
    lightboxModal.addEventListener('click', function (e) {
      if (e.target === lightboxModal) {
        lightboxModal.classList.remove('open');
      }
    });
  }

  // Özellikler Modalı
  var featureModal = document.getElementById('feature-modal');
  var openFeatureBtn = document.getElementById('open-feature-modal');
  var closeFeatureBtn = document.getElementById('close-feature-modal');

  if (openFeatureBtn && featureModal) {
    openFeatureBtn.addEventListener('click', function () {
      featureModal.classList.add('open');
    });
  }

  if (closeFeatureBtn && featureModal) {
    closeFeatureBtn.addEventListener('click', function () {
      featureModal.classList.remove('open');
    });
    featureModal.addEventListener('click', function (e) {
      if (e.target === featureModal) {
        featureModal.classList.remove('open');
      }
    });
  }

  // Çerez Onayı
  var banner = document.getElementById('cookie-banner');
  var acceptBtn = document.getElementById('cookie-accept');
  if (banner && acceptBtn) {
    try {
      if (!localStorage.getItem('ekipmed_cookie_ok')) {
        banner.classList.add('show');
      }
      acceptBtn.addEventListener('click', function () {
        localStorage.setItem('ekipmed_cookie_ok', '1');
        banner.classList.remove('show');
      });
    } catch (_) {}
  }
})();
