(function () {
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  var head = document.querySelector('.site-head');
  addEventListener('scroll', function () {
    if (!head) return;
    head.style.background = scrollY > 30
      ? 'rgba(5,6,7,.92)'
      : 'linear-gradient(#050607 20%,rgba(5,6,7,.7),transparent)';
  }, { passive: true });

  document.querySelectorAll('a[download]').forEach(function (a) {
    a.addEventListener('click', function () {
      var old = a.getAttribute('data-label') || a.innerHTML;
      a.setAttribute('data-label', old);
      a.classList.add('downloading');
      setTimeout(function () { a.classList.remove('downloading'); }, 2200);
    });
  });
})();
