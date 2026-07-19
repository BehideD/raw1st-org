// Position dots for `.works__track` horizontal scroll-snap rows on mobile.
// Desktop ignores this entirely (dots are display:none via CSS at ≥768px).
(function () {
  function setup(track) {
    var dotsHost = track.nextElementSibling;
    if (!dotsHost || !dotsHost.hasAttribute('data-works-dots')) return;

    var cards = Array.prototype.slice.call(track.children);
    if (cards.length < 2) return;

    dotsHost.innerHTML = '';
    var dots = cards.map(function () {
      var dot = document.createElement('span');
      dotsHost.appendChild(dot);
      return dot;
    });
    dots[0].classList.add('is-active');

    var ticking = false;
    function updateActiveDot() {
      ticking = false;
      var trackCenter = track.scrollLeft + track.clientWidth / 2;
      var closest = 0;
      var closestDist = Infinity;
      cards.forEach(function (card, i) {
        var cardCenter = card.offsetLeft + card.offsetWidth / 2;
        var dist = Math.abs(cardCenter - trackCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closest = i;
        }
      });
      dots.forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === closest);
      });
    }

    track.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateActiveDot);
      }
    }, { passive: true });

    window.addEventListener('resize', updateActiveDot);
  }

  document.querySelectorAll('[data-works-track]').forEach(setup);
})();
