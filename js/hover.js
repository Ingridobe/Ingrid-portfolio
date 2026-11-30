/*
  Hover-media: videor och GIF:ar spelar när man hovrar.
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
  if (reduceMotion) return;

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

  // Videor i galleriet
  document.querySelectorAll('[data-video]').forEach(function (item) {
    var video = null;

    function start() {
      if (!video) {
        video = document.createElement('video');
        video.className = 'gallery__video';
        video.src = item.getAttribute('data-video');
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = 'auto';
        video.setAttribute('aria-hidden', 'true');
        video.addEventListener('error', function () {
          video.remove();
          video = null;
          item.removeAttribute('data-video');
        });
        item.appendChild(video);
      }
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
