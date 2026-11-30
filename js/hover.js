/*
  Hover-media: videor och GIF:ar spelar när man hovrar.
  Videor med data-autoplay spelar hela tiden (när de syns på skärmen).
  Bilden i HTML är stillbilden. Rörligt material läggs i images/media/
  och kopplas med data-attribut:
    data-video="images/media/namn.mp4"  på .gallery__item
    data-gif="images/media/namn.gif"    på en <img>
  Saknas filen visas stillbilden som vanligt.
  På pekskärmar (utan hover) startar och stoppar man med ett tryck.
*/
(function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover = window.matchMedia('(hover: hover)').matches;
  function bind(target, start, stop) {
    if (canHover) {
      target.addEventListener('mouseenter', start);
      target.addEventListener('mouseleave', stop);
    } else {
      var on = false;
      target.addEventListener('click', function () {
        on = !on;
        (on ? start : stop)();
      });
    }
  }

  // Pilen i en projektvy leder tillbaka till startsidan med alla projekt
  document.querySelectorAll('.project__back').forEach(function (link) {
    link.addEventListener('click', function () {
      var all = document.getElementById('filter-all');
      if (all) all.checked = true;
    });
  });

  // När ett projekt öppnas: lägg det på exakt samma plats som galleriet låg,
  // så att titeln hamnar i höjd med menyn. Webbläsarna scrollar olika långt
  // till #project-… på egen hand (Safari m.fl.), så vi sätter positionen själva.
  function placeProject() {
    if (location.hash.indexOf('#project-') !== 0) return;
    var project = document.getElementById(location.hash.slice(1));
    if (!project) return;
    var header = document.querySelector('.site-header');
    var desktop = window.matchMedia('(min-width: 64em)').matches;
    var headerOffset = !desktop && header && getComputedStyle(header).position === 'sticky' ? header.offsetHeight : 0;
    var margin = parseFloat(getComputedStyle(project).scrollMarginTop) || 0;
    var top = project.getBoundingClientRect().top + window.pageYOffset - headerOffset - margin;
    var root = document.documentElement;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, Math.max(0, top));
    root.style.scrollBehavior = '';
  }
  window.addEventListener('hashchange', placeProject);
  window.addEventListener('load', placeProject);

  // Byter man filter när ett projekt är öppet går man tillbaka till galleriet
  document.querySelectorAll('.case-filter__input').forEach(function (input) {
    input.addEventListener('change', function () {
      if (location.hash.indexOf('#project-') === 0) location.hash = 'case';
    });
  });

  if (reduceMotion) return;

  // Videor som spelar hela tiden (data-autoplay) – pausas när de inte syns
  var autoItems = document.querySelectorAll('[data-video][data-autoplay]');
  var observer = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var v = entry.target.querySelector('video');
      if (!v) return;
      if (entry.isIntersecting) {
        var p = v.play();
        if (p && p.then) p.then(function () { entry.target.classList.add('is-playing'); }).catch(function () {});
      } else {
        v.pause();
      }
    });
  }, { rootMargin: '200px' }) : null;

  autoItems.forEach(function (item) {
    var video = createVideo(item);
    video.autoplay = true;
    if (observer) observer.observe(item);
    else video.play().then(function () { item.classList.add('is-playing'); }).catch(function () {});
  });

  function createVideo(item) {
    var video = document.createElement('video');
    video.className = 'gallery__video';
    video.src = item.getAttribute('data-video');
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.setAttribute('aria-hidden', 'true');
    video.addEventListener('error', function () {
      video.remove();
      item.classList.remove('is-playing');
      item.removeAttribute('data-video');
    });
    item.appendChild(video);
    return video;
  }

  // Videor i galleriet som spelar vid hover
  document.querySelectorAll('[data-video]:not([data-autoplay])').forEach(function (item) {
    var video = null;

    function start() {
      if (!video) video = createVideo(item);
      var playing = video.play();
      if (playing && playing.then) {
        playing.then(function () { item.classList.add('is-playing'); }).catch(function () {});
      }
    }

    function stop() {
      item.classList.remove('is-playing');
      if (video) video.pause();
    }

    bind(item, start, stop);
  });

  // GIF:ar – byter stillbild mot GIF vid hover
  document.querySelectorAll('img[data-gif]').forEach(function (img) {
    var still = img.getAttribute('src');
    var gif = img.getAttribute('data-gif');
    var target = img.closest('li') || img;
    var ok = true;

    function start() {
      if (!ok) return;
      var test = new Image();
      test.onload = function () { img.src = gif; };
      test.onerror = function () { ok = false; };
      test.src = gif;
    }

    function stop() {
      img.src = still;
    }

    bind(target, start, stop);
  });
})();
