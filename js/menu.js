// Three-line menu for phones and tablets
var header = document.querySelector('header');
var nav = header && header.querySelector('nav');
if (nav) {
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'menu-btn';
  btn.innerHTML = '<span></span><span></span><span></span>';
  nav.id = 'menu';
  btn.setAttribute('aria-controls', 'menu');
  header.querySelector('.wrap').insertBefore(btn, nav);
  header.classList.add('js-menu');
  function setMenu(open) {
    header.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  setMenu(false);
  btn.addEventListener('click', function () { setMenu(!header.classList.contains('open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
}
