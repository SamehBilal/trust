/* TRUST demo — shared navigation.
   Include on every page:  <script src="<path>/shared/nav.js" data-page="home"></script>
   It finds the demo root from its own URL, so links work over file:// and on any host. */
(function () {
  var me = document.currentScript;
  var root = me.src.replace(/shared\/nav\.js.*$/, '');
  var page = me.getAttribute('data-page') || '';

  var pages = [
    ['home',      'Home',          'index.html'],
    ['projects',  'Projects',      'projects/index.html'],
    ['services',  'Services',      'services/index.html'],
    ['showroom',  'Showroom',      'showroom/index.html', '3D'],
    ['floorplan', 'Floor Plan',    'floorplan/index.html', '3D'],
    ['styles',    'Design Styles', 'styles/index.html'],
    ['lookbook',  'Lookbook',      'lookbook/index.html'],
    ['gallery',   'Gallery',       'gallery/index.html']
  ];

  var links = pages.map(function (p) {
    return '<li><a href="' + root + p[2] + '"' + (p[0] === page ? ' class="t-on"' : '') + '>' +
      p[1] + (p[3] ? '<sup>' + p[3] + '</sup>' : '') + '</a></li>';
  }).join('');

  var nav = document.createElement('header');
  nav.className = 't-nav';
  nav.innerHTML =
    '<a class="t-logo" href="' + root + 'index.html"><img src="' + root + 'shared/img/logo.png" alt="TRUST"><span>Interior &middot; Exterior &middot; Landscape</span></a>' +
    '<ul class="t-links">' + links + '</ul>' +
    '<div style="display:flex;gap:10px;align-items:center">' +
      '<a class="t-cta" href="' + root + 'index.html#contact">Book a consultation</a>' +
      '<button class="t-burger" aria-label="Menu">☰</button>' +
    '</div>';

  var ribbon = document.createElement('div');
  ribbon.className = 't-ribbon';
  ribbon.innerHTML = '<b>DEMO</b> · TRUST website concept · Sameh Bilal';

  function mount() {
    document.body.appendChild(nav);
    if (!me.hasAttribute('data-no-ribbon')) document.body.appendChild(ribbon);
    nav.querySelector('.t-burger').addEventListener('click', function () { nav.classList.toggle('t-open'); });
    if (me.hasAttribute('data-autohide')) {
      var last = 0;
      window.addEventListener('scroll', function () {
        var y = window.pageYOffset;
        nav.classList.toggle('t-hide', y > last && y > 200);
        last = y;
      }, { passive: true });
    }
  }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
