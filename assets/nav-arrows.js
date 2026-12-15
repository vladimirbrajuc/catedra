/* USARB Catedra de slavistică · Floating SVG Chevron Navigation (assets/nav-arrows.js) */
(function () {
  if (document.querySelector('.nav-arrows')) return;

  if (!document.body.id) {
    document.body.id = 'top';
  }

  var bottomAnchor = document.getElementById('bottom');
  if (!bottomAnchor) {
    bottomAnchor = document.createElement('div');
    bottomAnchor.id = 'bottom';
    document.body.appendChild(bottomAnchor);
  }

  var nav = document.createElement('nav');
  nav.className = 'nav-arrows';
  nav.setAttribute('aria-label', 'Навигация по странице');
  nav.innerHTML =
    '<a id="nav-up" class="nav-arrow is-hidden" href="#' + document.body.id + '" title="В начало страницы" aria-label="В начало страницы">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12,6.5 4,14.5 4,17.2 12,9.2 20,17.2 20,14.5"/></svg>' +
    '</a>' +
    '<a id="nav-down" class="nav-arrow" href="#bottom" title="В конец страницы" aria-label="В конец страницы">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12,17.5 4,9.5 4,6.8 12,14.8 20,6.8 20,9.5"/></svg>' +
    '</a>';

  document.body.appendChild(nav);

  var up = document.getElementById('nav-up');
  var down = document.getElementById('nav-down');

  function updateArrows() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    var winH = window.innerHeight || document.documentElement.clientHeight || 0;
    var docH = document.documentElement.scrollHeight || 0;

    if (scrollTop > 180) {
      up.classList.remove('is-hidden');
    } else {
      up.classList.add('is-hidden');
    }

    if (scrollTop + winH >= docH - 120) {
      down.classList.add('is-hidden');
    } else {
      down.classList.remove('is-hidden');
    }
  }

  window.addEventListener('scroll', updateArrows, { passive: true });
  window.addEventListener('resize', updateArrows, { passive: true });
  updateArrows();
})();